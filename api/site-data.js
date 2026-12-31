// Vercel Serverless API: /api/site-data
// Universal Central Cloud Data Store with Supabase PostgreSQL Integration
// Supports:
//   - Public GET: course prices, schedules, impactStats, classroomStates
//   - Public POST (action: track_visit | track_event): real visitor analytics collection
//   - Authenticated Student/Admin POST (action: classroom_heartbeat): real multi-device presence
//   - Verified Super Admin GET (action: analytics_summary | classroom_presence)
//   - Verified Super Admin POST: update prices, schedules, impactStats, classroomStates

import crypto from 'crypto';

// Strict Environment-Driven Supabase Configuration (Zero Staging-to-Production Fallback)
const hasStagingVars = Object.keys(process.env).some(k => k.startsWith('STAGING_'));
const isExplicitStaging = process.env.APP_ENV === 'staging' || process.env.STAGING === 'true';

if (hasStagingVars && !isExplicitStaging) {
  throw new Error('[CONFIGURATION AMBIGUITY] STAGING_* environment variables are present, but explicit staging mode (APP_ENV=staging or STAGING=true) is not set. Ambiguous environment mode. Fail closed.');
}

if (isExplicitStaging && process.env.APP_ENV && process.env.APP_ENV !== 'staging') {
  throw new Error(`[CONFIGURATION AMBIGUITY] Conflicting environment flags detected: APP_ENV='${process.env.APP_ENV}' combined with STAGING=true. Fail closed.`);
}

let SUPABASE_URL;
let SUPABASE_KEY;
let SUPABASE_SERVICE_ROLE_KEY;
let AUTH_SECRET;

if (isExplicitStaging) {
  const missingStaging = [];
  if (!process.env.STAGING_SUPABASE_URL || !process.env.STAGING_SUPABASE_URL.trim()) missingStaging.push('STAGING_SUPABASE_URL');
  if (!process.env.STAGING_SUPABASE_ANON_KEY || !process.env.STAGING_SUPABASE_ANON_KEY.trim()) missingStaging.push('STAGING_SUPABASE_ANON_KEY');
  if (!process.env.STAGING_SUPABASE_SERVICE_ROLE_KEY || !process.env.STAGING_SUPABASE_SERVICE_ROLE_KEY.trim()) missingStaging.push('STAGING_SUPABASE_SERVICE_ROLE_KEY');
  if (!process.env.STAGING_AUTH_SECRET || !process.env.STAGING_AUTH_SECRET.trim()) missingStaging.push('STAGING_AUTH_SECRET');

  if (missingStaging.length > 0) {
    throw new Error(`[STAGING CONFIGURATION FAILURE] Missing required staging variables in api/site-data.js: ${missingStaging.join(', ')}. Fail closed.`);
  }
  if (process.env.STAGING_SUPABASE_URL.includes('fkltvxhqizqrbvogodxv')) {
    throw new Error('[STAGING CONFIGURATION VIOLATION] STAGING_SUPABASE_URL points to production project fkltvxhqizqrbvogodxv in api/site-data.js. Execution aborted.');
  }

  SUPABASE_URL = process.env.STAGING_SUPABASE_URL.trim();
  SUPABASE_KEY = process.env.STAGING_SUPABASE_ANON_KEY.trim();
  SUPABASE_SERVICE_ROLE_KEY = process.env.STAGING_SUPABASE_SERVICE_ROLE_KEY.trim();
  AUTH_SECRET = process.env.STAGING_AUTH_SECRET.trim();
} else {
  SUPABASE_URL = (process.env.SUPABASE_URL || '').trim();
  SUPABASE_KEY = (process.env.SUPABASE_ANON_KEY || '').trim();
  SUPABASE_SERVICE_ROLE_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  AUTH_SECRET = (process.env.AUTH_SECRET || '').trim();
}

const SUPER_ADMIN_EMAIL = (isExplicitStaging ? process.env.STAGING_ADMIN_EMAIL || '' : process.env.ADMIN_EMAIL || '').toLowerCase().trim();

let inMemorySiteData = null;
const inMemoryAnalyticsEvents = [];
const inMemoryPresence = new Map();
const analyticsRateWindow = new Map();

function isAllowedOrigin(origin) {
  if (!origin) return true;
  try {
    const host = new URL(origin).hostname.toLowerCase();
    return (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === 'greachimpact.com' ||
      host.endsWith('.greachimpact.com') ||
      host === 'greach-impact-website.vercel.app' ||
      (host.startsWith('greach-impact-website-') && host.endsWith('.vercel.app'))
    );
  } catch (e) {
    return false;
  }
}

function sanitizeText(val, maxLen = 120) {
  return String(val == null ? '' : val).replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, maxLen);
}

function getClientIp(req) {
  const fwd = req.headers?.['x-forwarded-for'] || req.headers?.['x-real-ip'] || '';
  return String(fwd).split(',')[0].trim() || 'unknown';
}

function checkLightweightRateLimit(ip, limit = 60, windowMs = 60000) {
  const now = Date.now();
  const entry = analyticsRateWindow.get(ip) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 1;
    entry.resetAt = now + windowMs;
  } else {
    entry.count += 1;
  }
  analyticsRateWindow.set(ip, entry);
  return entry.count <= limit;
}

function serviceHeaders(extra = {}) {
  const key = SUPABASE_SERVICE_ROLE_KEY || SUPABASE_KEY;
  return {
    'apikey': key,
    'Authorization': `Bearer ${key}`,
    'Content-Type': 'application/json',
    ...extra
  };
}

async function sbFetch(path, options = {}) {
  if (!SUPABASE_URL || !(SUPABASE_SERVICE_ROLE_KEY || SUPABASE_KEY)) return null;
  try {
    return await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      ...options,
      headers: serviceHeaders(options.headers || {}),
      signal: options.signal || AbortSignal.timeout(5500)
    });
  } catch (err) {
    console.warn('[SiteData] Supabase fetch warning:', err.message);
    return null;
  }
}

async function verifyLiveSuperAdmin(payload) {
  const isUuid = payload && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(payload.sub || '');
  if (!isUuid || payload.role !== 'super_admin' || payload.mfaVerified !== true || !SUPABASE_SERVICE_ROLE_KEY) {
    return false;
  }
  try {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${encodeURIComponent(payload.sub)}`, {
      headers: {
        'apikey': SUPABASE_SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`
      },
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return false;
    const user = await response.json();
    return user.app_metadata?.role === 'super_admin' &&
      (user.email || '').toLowerCase().trim() === SUPER_ADMIN_EMAIL;
  } catch (error) {
    console.warn('[SiteDataAuth] Live Super Admin verification failed; write denied.', error);
    return false;
  }
}

async function verifyLiveLecturerOrSuperAdmin(payload) {
  const isUuid = payload && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(payload.sub || '');
  if (!isUuid || !SUPABASE_SERVICE_ROLE_KEY) return false;
  if (payload.role === 'super_admin') return verifyLiveSuperAdmin(payload);
  if (payload.role !== 'sub_admin') return false;
  try {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${encodeURIComponent(payload.sub)}`, {
      headers: {
        'apikey': SUPABASE_SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`
      },
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return false;
    const user = await response.json();
    return user.app_metadata?.role === 'sub_admin' && !user.banned_until;
  } catch (error) {
    console.warn('[SiteDataAuth] Live Lecturer verification failed; write denied.', error);
    return false;
  }
}

function verifyToken(token, secret) {
  if (!token || !secret) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [dataStr, signature] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(dataStr).digest('base64url');
  if (signature.length !== expectedSig.length ||
      !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSig))) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(dataStr, 'base64url').toString('utf8'));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch (e) {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const list = {};
  if (!cookieHeader) return list;
  cookieHeader.split(';').forEach(cookie => {
    const parts = cookie.split('=');
    if (parts.length >= 2) {
      list[parts[0].trim()] = decodeURIComponent(parts.slice(1).join('=').trim());
    }
  });
  return list;
}

function extractBearerToken(req) {
  const headers = req.headers || {};
  const authHeader = headers['authorization'] || headers['Authorization'] || '';
  if (typeof authHeader === 'string' && /^Bearer\s+/i.test(authHeader)) {
    return authHeader.replace(/^Bearer\s+/i, '').trim();
  }
  const cookies = parseCookies(headers.cookie || headers.Cookie || '');
  return cookies['gi_session'] || '';
}

async function requireSuperAdmin(req, res) {
  if (!AUTH_SECRET || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !SUPER_ADMIN_EMAIL) {
    res.status(500).json({ success: false, error: 'Server site-data authorization configuration is unavailable.' });
    return null;
  }
  const hasBodyToken = Boolean(req.body && (req.body.token || req.body.adminToken));
  const hasQueryToken = Boolean(req.query && (req.query.token || req.query.adminToken));
  if (hasBodyToken || hasQueryToken) {
    res.status(401).json({
      success: false,
      error: 'Unauthorized: Admin authentication token must be provided exclusively via HTTP Authorization header (Bearer <token>).'
    });
    return null;
  }
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ success: false, error: 'Unauthorized: Administrative Bearer token required.' });
    return null;
  }
  const payload = verifyToken(token, AUTH_SECRET);
  if (!payload || !(await verifyLiveSuperAdmin(payload))) {
    res.status(403).json({ success: false, error: 'Verified Super Administrator authorization with TOTP MFA required.' });
    return null;
  }
  return payload;
}

async function readSiteConfigMap() {
  const configMap = {};
  const cfgRes = await sbFetch('site_config?select=config_key,config_value,updated_at,updated_by');
  if (cfgRes && cfgRes.ok) {
    const rows = await cfgRes.json();
    if (Array.isArray(rows)) {
      rows.forEach(r => {
        if (r && r.config_key) configMap[r.config_key] = r.config_value;
      });
    }
  }
  return configMap;
}

async function upsertSiteConfig(configKey, configValue, updatedBy) {
  const res = await sbFetch('site_config', {
    method: 'POST',
    headers: { 'Prefer': 'resolution=merge-duplicates' },
    body: JSON.stringify([{
      config_key: configKey,
      config_value: configValue,
      updated_by: updatedBy || 'Super Admin',
      updated_at: new Date().toISOString()
    }])
  });
  return Boolean(res && res.ok);
}

function toWatYmd(input) {
  const ms = input ? new Date(input).getTime() : Date.now();
  const safeMs = Number.isFinite(ms) ? ms : Date.now();
  return new Date(safeMs + 60 * 60 * 1000).toISOString().slice(0, 10);
}

function computeGrowthDelta(todayVal, yesterdayVal) {
  const t = Number(todayVal) || 0;
  const y = Number(yesterdayVal) || 0;
  const diff = t - y;
  let pct = 0;
  if (y > 0) pct = Math.round((diff / y) * 100);
  else if (t > 0) pct = 100;
  const direction = diff > 0 ? 'up' : (diff < 0 ? 'down' : 'flat');
  return { today: t, yesterday: y, diff, pct, direction };
}

function buildAnalyticsSummaryFromEvents(events, days = 7) {
  const pageViews = {};
  const devices = { Desktop: 0, Mobile: 0, Tablet: 0 };
  const sources = {};
  const daily = {};
  const uniqueByDay = {};
  const conversionsByDay = {};
  const conversions = { enroll: 0, whatsapp: 0, classroom: 0 };
  const uniqueSet = new Set();
  const recentVisits = [];
  let totalViews = 0;

  const sorted = [...events].sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));

  sorted.forEach(ev => {
    const evType = ev.event_type || 'pageview';
    const dayKey = toWatYmd(ev.created_at || Date.now());
    if (ev.visitor_id) {
      uniqueSet.add(ev.visitor_id);
      if (!uniqueByDay[dayKey]) uniqueByDay[dayKey] = new Set();
      uniqueByDay[dayKey].add(ev.visitor_id);
    }

    if (evType === 'conversion') {
      const k = ev.conversion_kind || 'enroll';
      if (conversions[k] !== undefined) conversions[k]++;
      else conversions[k] = 1;
      conversionsByDay[dayKey] = (conversionsByDay[dayKey] || 0) + 1;
      return;
    }

    totalViews++;
    const pg = ev.page_path || '/';
    pageViews[pg] = (pageViews[pg] || 0) + 1;
    const dev = ev.device_type || 'Desktop';
    devices[dev] = (devices[dev] || 0) + 1;
    const src = ev.traffic_source || 'Direct';
    sources[src] = (sources[src] || 0) + 1;
    daily[dayKey] = (daily[dayKey] || 0) + 1;

    if (recentVisits.length < 25) {
      recentVisits.push({
        time: ev.created_at || new Date().toISOString(),
        page: pg,
        device: dev,
        source: src,
        visitorId: ev.visitor_id || 'anon'
      });
    }
  });

  const dailySeries = [];
  const nowMs = Date.now();
  for (let i = days - 1; i >= 0; i--) {
    const dMs = nowMs - i * 86400000;
    const key = toWatYmd(dMs);
    const labelDate = new Date(Date.parse(key + 'T12:00:00Z'));
    dailySeries.push({
      date: key,
      label: labelDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
      views: daily[key] || 0,
      uniqueVisitors: uniqueByDay[key] ? uniqueByDay[key].size : 0,
      conversions: conversionsByDay[key] || 0
    });
  }

  const todayKey = toWatYmd(nowMs);
  const yesterdayKey = toWatYmd(nowMs - 86400000);
  const todayViews = daily[todayKey] || 0;
  const yesterdayViews = daily[yesterdayKey] || 0;
  const todayUniqueVisitors = uniqueByDay[todayKey] ? uniqueByDay[todayKey].size : 0;
  const yesterdayUniqueVisitors = uniqueByDay[yesterdayKey] ? uniqueByDay[yesterdayKey].size : 0;
  const todayConversions = conversionsByDay[todayKey] || 0;
  const yesterdayConversions = conversionsByDay[yesterdayKey] || 0;

  const topPages = Object.entries(pageViews)
    .map(([page, views]) => ({ page, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 12);
  const topSources = Object.entries(sources)
    .map(([source, count]) => ({ source, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return {
    totalViews,
    uniqueVisitors: uniqueSet.size,
    todayViews,
    yesterdayViews,
    todayUniqueVisitors,
    yesterdayUniqueVisitors,
    todayConversions,
    yesterdayConversions,
    dayComparison: {
      todayDate: todayKey,
      yesterdayDate: yesterdayKey,
      views: computeGrowthDelta(todayViews, yesterdayViews),
      uniqueVisitors: computeGrowthDelta(todayUniqueVisitors, yesterdayUniqueVisitors),
      conversions: computeGrowthDelta(todayConversions, yesterdayConversions)
    },
    topPages,
    dailySeries,
    devices,
    topSources,
    conversions,
    recentVisits,
    lastUpdated: new Date().toISOString()
  };
}

export default async function handler(req, res) {
  const origin = req.headers.origin;
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
  } else if (origin) {
    return res.status(403).json({ success: false, error: 'Cross-origin request rejected.' });
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, apikey');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const action = sanitizeText(req.query?.action || req.body?.action || '', 50).toLowerCase();

  // =========================================================================
  // GET ROUTES
  // =========================================================================
  if (req.method === 'GET') {
    // A. Admin-only Real Cloud Website Analytics Summary
    if (action === 'analytics_summary') {
      const adminPayload = await requireSuperAdmin(req, res);
      if (!adminPayload) return;

      let events = [];
      let source = 'memory';
      const sinceIso = new Date(Date.now() - 30 * 86400000).toISOString();
      const sbRes = await sbFetch(
        `site_analytics_events?select=event_type,page_path,visitor_id,device_type,traffic_source,conversion_kind,created_at&created_at=gte.${encodeURIComponent(sinceIso)}&order=created_at.desc&limit=2500`
      );
      if (sbRes && sbRes.ok) {
        const rows = await sbRes.json();
        if (Array.isArray(rows)) {
          events = rows;
          source = 'supabase_postgres';
        }
      } else {
        events = inMemoryAnalyticsEvents;
      }

      const summary = buildAnalyticsSummaryFromEvents(events, 7);
      return res.status(200).json({ success: true, source, summary });
    }

    // B. Lecturer & Super Admin Real Cloud Classroom Presence & States
    if (action === 'classroom_presence') {
      const token = extractBearerToken(req);
      const candidate = verifyToken(token, AUTH_SECRET);
      if (!candidate || !(await verifyLiveLecturerOrSuperAdmin(candidate))) {
        return res.status(403).json({ success: false, error: 'Verified Lecturer or Super Administrator authorization required.' });
      }

      const configMap = await readSiteConfigMap();
      const classroomStates = configMap.classroom_states || (inMemorySiteData && inMemorySiteData.classroomStates) || {};
      const cutoffIso = new Date(Date.now() - 5 * 60 * 1000).toISOString();

      let onlineSessions = [];
      let source = 'memory';
      const pRes = await sbFetch(
        `student_presence?select=*&status=eq.online&last_heartbeat=gte.${encodeURIComponent(cutoffIso)}&order=last_heartbeat.desc&limit=200`
      );
      if (pRes && pRes.ok) {
        const rows = await pRes.json();
        if (Array.isArray(rows)) {
          onlineSessions = rows.map(r => ({
            sessionId: r.session_id,
            studentId: r.student_id,
            studentName: r.student_name,
            studentEmail: r.student_email,
            course: r.course_name,
            status: r.status,
            deviceInfo: r.device_info,
            loginTime: r.login_time,
            lastHeartbeat: r.last_heartbeat
          }));
          source = 'supabase_postgres';
        }
      } else {
        const cutoffMs = Date.now() - 5 * 60 * 1000;
        for (const [k, v] of inMemoryPresence.entries()) {
          if (new Date(v.lastHeartbeat).getTime() >= cutoffMs) onlineSessions.push(v);
          else inMemoryPresence.delete(k);
        }
      }

      return res.status(200).json({
        success: true,
        source,
        classroomStates,
        onlineSessions,
        timestamp: new Date().toISOString()
      });
    }

    // B1b. Lecturer & Super Admin Cloud Gradebook (student_progress + access roster)
    if (action === 'lecturer_gradebook') {
      const token = extractBearerToken(req);
      const candidate = verifyToken(token, AUTH_SECRET);
      if (!candidate || !(await verifyLiveLecturerOrSuperAdmin(candidate))) {
        return res.status(403).json({ success: false, error: 'Verified Lecturer or Super Administrator authorization required.' });
      }
      let progressRows = [];
      let passRows = [];
      const [progRes, passRes] = await Promise.all([
        sbFetch('student_progress?select=student_id,student_email,course_key,completed_lessons,last_lesson,updated_at&order=updated_at.desc&limit=500'),
        sbFetch('access_passes?select=student_id,student_name,student_email,course_name,cohort,status,created_at&order=created_at.desc&limit=500')
      ]);
      if (progRes && progRes.ok) {
        const d = await progRes.json().catch(() => []);
        if (Array.isArray(d)) progressRows = d;
      }
      if (passRes && passRes.ok) {
        const d2 = await passRes.json().catch(() => []);
        if (Array.isArray(d2)) passRows = d2;
      }
      return res.status(200).json({
        success: true,
        progressRows,
        rosterRows: passRows,
        timestamp: new Date().toISOString()
      });
    }

    // B1c. Class Announcements Feed (public/student read)
    if (action === 'announcements') {
      const configMap = await readSiteConfigMap();
      const list = Array.isArray(configMap.class_announcements) ? configMap.class_announcements : [];
      const courseKey = sanitizeText(req.query?.courseKey || '', 60).toLowerCase();
      const filtered = courseKey
        ? list.filter(a => a && (a.courseKey === 'all' || String(a.courseKey || '').toLowerCase() === courseKey))
        : list;
      return res.status(200).json({ success: true, announcements: filtered.slice(0, 30) });
    }

    // B1d. Student Lesson Q&A Threads (read by course or all for Lecturers)
    if (action === 'lesson_qa') {
      const configMap = await readSiteConfigMap();
      const list = Array.isArray(configMap.lesson_qa_threads) ? configMap.lesson_qa_threads : [];
      const courseKey = sanitizeText(req.query?.courseKey || '', 60).toLowerCase();
      const filtered = courseKey
        ? list.filter(q => q && String(q.courseKey || '').toLowerCase() === courseKey)
        : list;
      return res.status(200).json({ success: true, questions: filtered.slice(0, 120) });
    }

    // B1e. Batch-Isolated Multi-Session Class Replay Library (Auth-Required!)
    if (action === 'class_replays') {
      const token = extractBearerToken(req);
      const payload = verifyToken(token, AUTH_SECRET);
      if (!payload) {
        return res.status(401).json({ success: false, replays: [], error: 'Sign in required to access batch class replays.' });
      }
      const configMap = await readSiteConfigMap();
      const list = Array.isArray(configMap.class_replays) ? configMap.class_replays : [];
      const reqCourseKey = sanitizeText(req.query?.courseKey || '', 60).toLowerCase();

      const isLecturerOrAdmin = await verifyLiveLecturerOrSuperAdmin(payload);
      if (isLecturerOrAdmin) {
        const filtered = reqCourseKey
          ? list.filter(r => r && String(r.courseKey || '').toLowerCase() === reqCourseKey)
          : list;
        return res.status(200).json({ success: true, role: payload.role, replays: filtered.slice(0, 150) });
      }

      if (payload.role !== 'student') {
        return res.status(403).json({ success: false, replays: [], error: 'Unauthorized replay access.' });
      }

      // Tamper-proof server-side Course + Batch isolation derived strictly from signed student JWT
      const normBatch = (b) => String(b || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const normCourse = (c) => {
        const s = String(c || '').toLowerCase();
        if (s.includes('complete') || s.includes('suite') || s.includes('bundle') || s.includes('all 7')) return 'complete_package';
        if (s.includes('python')) return 'python';
        if (s.includes('stat')) return 'statistics';
        if (s.includes('power') || s.includes('pbi')) return 'power_bi';
        if (s.includes('sql')) return 'sql_beginners';
        if (s.includes('dashboard')) return 'excel_dashboard';
        if (s.includes('advanced')) return 'excel_advanced';
        return 'excel_beginners';
      };

      const stuBatch = normBatch(payload.cohort);
      const stuCourse = normCourse(payload.course);

      const filtered = list.filter(r => {
        if (!r || !r.videoUrl) return false;
        const rk = normCourse(r.courseKey);
        // 1. Strict course check (Excel Beginners & Excel Advanced strictly isolated unless Complete Suite)
        if (stuCourse !== 'complete_package' && rk !== stuCourse) return false;
        if (reqCourseKey && reqCourseKey !== 'all' && rk !== normCourse(reqCourseKey)) {
          if (!(stuCourse === 'complete_package' && reqCourseKey === 'excel_all' && (rk === 'excel_beginners' || rk === 'excel_advanced'))) {
            return false;
          }
        }
        // 2. Strict batch isolation unless explicitly shared by Admin/Lecturer
        if (r.sharedWithAll === true) return true;
        const repBatch = normBatch(r.batch);
        if (stuBatch && repBatch && repBatch === stuBatch) return true;
        const extra = Array.isArray(r.sharedBatches) ? r.sharedBatches.map(normBatch) : [];
        if (stuBatch && extra.includes(stuBatch)) return true;
        return false;
      });

      return res.status(200).json({
        success: true,
        role: 'student',
        studentBatch: payload.cohort || '',
        replays: filtered.slice(0, 100)
      });
    }

    // B2. Public Published Blog Posts Feed (server-side Supabase query, zero browser key needed)
    if (action === 'blog_posts') {
      const bRes = await sbFetch('blog_posts?status=eq.Published&order=created_at.desc&select=id,title,category,excerpt,summary,content,author,publish_date,read_time,created_at&limit=100');
      if (bRes && bRes.ok) {
        const rows = await bRes.json();
        if (Array.isArray(rows)) {
          const deriveSummary = (r) => {
            const explicit = String(r.excerpt || r.summary || '').trim();
            if (explicit) return explicit;
            const rawHtml = String(r.content || '');
            const withoutLeadHeading = rawHtml.replace(/^\s*<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>\s*/i, '');
            const plain = (withoutLeadHeading || rawHtml)
              .replace(/<[^>]+>/g, ' ')
              .replace(/&nbsp;/gi, ' ')
              .replace(/&amp;/gi, '&')
              .replace(/&quot;/gi, '"')
              .replace(/&#39;|&apos;/gi, "'")
              .replace(/\s+/g, ' ')
              .trim();
            if (!plain) return '';
            return plain.length > 165 ? plain.slice(0, 162).replace(/\s+\S*$/, '') + '…' : plain;
          };
          return res.status(200).json({
            success: true,
            source: 'supabase_postgres',
            posts: rows.map(r => ({
              id: r.id,
              title: r.title || '',
              category: r.category || 'Analytics',
              summary: deriveSummary(r),
              content: r.content || '',
              author: r.author || 'Greach Impact Team',
              date: r.publish_date || '',
              readTime: r.read_time || '5 min read'
            }))
          });
        }
      }
      return res.status(200).json({ success: true, source: 'fallback', posts: [] });
    }

    // C. Public Universal Site Data (Prices + Schedules + Impact Stats + Classroom States)
    const responseData = {};
    let source = 'fallback';

    const sbPriceRes = await sbFetch('course_prices?select=*');
    if (sbPriceRes && sbPriceRes.ok) {
      const prices = await sbPriceRes.json();
      if (Array.isArray(prices) && prices.length > 0) {
        responseData.prices = prices.map(p => ({
          id: p.course_id,
          name: p.course_name,
          originalPrice: p.original_price,
          promoPrice: p.promo_price,
          discountPct: p.discount_pct
        }));
        source = 'supabase_postgres';
      }
    }

    const configMap = await readSiteConfigMap();
    if (configMap.impact_stats) {
      responseData.impactStats = configMap.impact_stats;
      source = 'supabase_postgres';
    }
    if (configMap.classroom_states) {
      responseData.classroomStates = configMap.classroom_states;
      source = 'supabase_postgres';
    }
    if (configMap.course_schedules) {
      responseData.schedules = configMap.course_schedules;
      source = 'supabase_postgres';
    }
    if (configMap.live_broadcasts) {
      responseData.liveBroadcasts = configMap.live_broadcasts;
      source = 'supabase_postgres';
    }
    // Note: class_replays are intentionally excluded from unauthenticated public site-data
    // so batch-locked replay links are served strictly via authenticated ?action=class_replays.

    if (Object.keys(responseData).length > 0) {
      if (inMemorySiteData) {
        if (!responseData.schedules && inMemorySiteData.schedules) responseData.schedules = inMemorySiteData.schedules;
        if (!responseData.impactStats && inMemorySiteData.impactStats) responseData.impactStats = inMemorySiteData.impactStats;
        if (!responseData.classroomStates && inMemorySiteData.classroomStates) responseData.classroomStates = inMemorySiteData.classroomStates;
        if (!responseData.liveBroadcasts && inMemorySiteData.liveBroadcasts) responseData.liveBroadcasts = inMemorySiteData.liveBroadcasts;
      }
      return res.status(200).json({ success: true, source, data: responseData });
    }

    if (inMemorySiteData) {
      return res.status(200).json({ success: true, data: inMemorySiteData, source: 'memory' });
    }

    try {
      const fs = await import('fs');
      const path = await import('path');
      const dataFilePath = path.join(process.cwd(), 'site-data.json');
      if (fs.existsSync(dataFilePath)) {
        const raw = fs.readFileSync(dataFilePath, 'utf8');
        inMemorySiteData = JSON.parse(raw);
        return res.status(200).json({ success: true, data: inMemorySiteData, source: 'disk' });
      }
    } catch (e) {
      console.warn('Could not read site-data.json from disk:', e);
    }

    return res.status(200).json({
      success: true,
      message: 'Universal Site Data API Active',
      data: inMemorySiteData || null
    });
  }

  // =========================================================================
  // POST ROUTES
  // =========================================================================
  if (req.method === 'POST') {
    const clientIp = getClientIp(req);

    // 1. Public Lightweight Visitor Analytics Beacon (No sensitive data, rate-limited)
    if (action === 'track_visit' || action === 'track_event') {
      if (!checkLightweightRateLimit(clientIp, 90, 60000)) {
        return res.status(429).json({ success: false, error: 'Too many analytics events.' });
      }
      const body = req.body || {};
      const row = {
        event_type: action === 'track_event' ? 'conversion' : 'pageview',
        page_path: sanitizeText(body.page || '/', 200) || '/',
        visitor_id: sanitizeText(body.visitorId || 'anon', 80) || 'anon',
        device_type: ['Desktop', 'Mobile', 'Tablet'].includes(body.device) ? body.device : 'Desktop',
        traffic_source: sanitizeText(body.source || 'Direct', 100) || 'Direct',
        conversion_kind: action === 'track_event' ? sanitizeText(body.conversionKind || 'enroll', 40) : null,
        created_at: new Date().toISOString()
      };

      inMemoryAnalyticsEvents.unshift(row);
      if (inMemoryAnalyticsEvents.length > 500) inMemoryAnalyticsEvents.length = 500;

      const sbRes = await sbFetch('site_analytics_events', {
        method: 'POST',
        body: JSON.stringify([row])
      });

      return res.status(200).json({
        success: true,
        persisted: Boolean(sbRes && sbRes.ok)
      });
    }

    // 2. Authenticated Student / Admin Live Classroom Presence Heartbeat
    if (action === 'classroom_heartbeat') {
      if (!AUTH_SECRET) {
        return res.status(500).json({ success: false, error: 'Server auth secret unavailable.' });
      }
      const token = extractBearerToken(req);
      const payload = verifyToken(token, AUTH_SECRET);
      if (!payload || !payload.sub || !['student', 'super_admin', 'sub_admin'].includes(payload.role)) {
        return res.status(401).json({ success: false, error: 'Valid student or admin Bearer token required for presence heartbeat.' });
      }
      if (!checkLightweightRateLimit(`hb:${payload.sub}`, 20, 60000)) {
        return res.status(429).json({ success: false, error: 'Heartbeat throttled.' });
      }

      const body = req.body || {};
      const nowIso = new Date().toISOString();
      const classroomKey = sanitizeText(body.classroomKey || body.course || payload.course || 'general', 100);
      const sessionId = sanitizeText(body.sessionId || `SESS-${payload.sub}-${classroomKey}`, 95);
      const presenceRow = {
        session_id: sessionId,
        student_id: sanitizeText(payload.sub, 95),
        student_name: sanitizeText(payload.name || payload.user || 'Verified Participant', 120),
        student_email: sanitizeText(payload.email || '', 150),
        course_name: sanitizeText(body.course || classroomKey, 150),
        status: 'online',
        device_info: sanitizeText(body.deviceInfo || 'Web Studio', 180),
        last_heartbeat: nowIso
      };

      inMemoryPresence.set(sessionId, {
        sessionId,
        studentId: presenceRow.student_id,
        studentName: presenceRow.student_name,
        studentEmail: presenceRow.student_email,
        course: presenceRow.course_name,
        status: 'online',
        deviceInfo: presenceRow.device_info,
        loginTime: nowIso,
        lastHeartbeat: nowIso
      });

      const sbRes = await sbFetch('student_presence', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates' },
        body: JSON.stringify([presenceRow])
      });

      return res.status(200).json({
        success: true,
        persisted: Boolean(sbRes && sbRes.ok),
        timestamp: nowIso
      });
    }

    // 2b. Publish or Delete Class Announcement (Verified Lecturer or Super Admin)
    if (action === 'publish_announcement' || action === 'delete_announcement') {
      const token = extractBearerToken(req);
      const candidate = verifyToken(token, AUTH_SECRET);
      if (!candidate || !(await verifyLiveLecturerOrSuperAdmin(candidate))) {
        return res.status(403).json({ success: false, error: 'Verified Lecturer or Super Administrator authorization required.' });
      }
      const configMap = await readSiteConfigMap();
      let list = Array.isArray(configMap.class_announcements) ? configMap.class_announcements : [];
      if (action === 'delete_announcement') {
        const targetId = sanitizeText(req.body?.id || '', 80);
        list = list.filter(a => a && a.id !== targetId);
      } else {
        const title = sanitizeText(req.body?.title || '', 140);
        const message = sanitizeText(req.body?.message || '', 800);
        const courseKey = sanitizeText(req.body?.courseKey || 'all', 60).toLowerCase() || 'all';
        const priority = ['normal', 'urgent', 'live'].includes(req.body?.priority) ? req.body.priority : 'normal';
        if (!message || message.length < 4) {
          return res.status(400).json({ success: false, error: 'Announcement message is required.' });
        }
        const entry = {
          id: 'ANN-' + crypto.randomBytes(6).toString('hex').toUpperCase(),
          courseKey,
          title: title || 'Class Announcement',
          message,
          priority,
          authorName: sanitizeText(candidate.name || candidate.email || 'Lecturer', 100),
          authorRole: candidate.role === 'super_admin' ? 'Lead Instructor' : 'Lecturer',
          createdAt: new Date().toISOString()
        };
        list = [entry, ...list].slice(0, 40);
      }
      const saved = await upsertSiteConfig('class_announcements', list, candidate.email || 'Lecturer');
      return res.status(200).json({ success: true, persisted: saved, announcements: list });
    }

    // 2c. Student Ask Lesson Question (Verified Student, Lecturer or Super Admin)
    if (action === 'ask_lesson_question') {
      const token = extractBearerToken(req);
      const payload = verifyToken(token, AUTH_SECRET);
      if (!payload || !payload.sub || !['student', 'sub_admin', 'super_admin'].includes(payload.role)) {
        return res.status(401).json({ success: false, error: 'Sign in with your student access code to ask a lesson question.' });
      }
      if (!checkLightweightRateLimit(`qa:${payload.sub}`, 8, 60000)) {
        return res.status(429).json({ success: false, error: 'Please wait a moment before posting another question.' });
      }
      const courseKey = sanitizeText(req.body?.courseKey || 'general', 60).toLowerCase();
      const lessonTitle = sanitizeText(req.body?.lessonTitle || 'General Lesson', 160);
      const question = sanitizeText(req.body?.question || '', 1000);
      if (question.length < 6) {
        return res.status(400).json({ success: false, error: 'Please write a clear question (at least 6 characters).' });
      }
      const configMap = await readSiteConfigMap();
      const list = Array.isArray(configMap.lesson_qa_threads) ? configMap.lesson_qa_threads : [];
      const item = {
        id: 'QA-' + crypto.randomBytes(6).toString('hex').toUpperCase(),
        courseKey,
        lessonTitle,
        question,
        studentId: sanitizeText(payload.sub, 80),
        studentName: sanitizeText(payload.name || payload.user || 'Student', 100),
        status: 'open',
        createdAt: new Date().toISOString(),
        replies: []
      };
      const updated = [item, ...list].slice(0, 150);
      const saved = await upsertSiteConfig('lesson_qa_threads', updated, payload.email || payload.sub);
      return res.status(201).json({ success: true, persisted: saved, item });
    }

    // 2d. Lecturer Reply or Delete Lesson Q&A (Verified Lecturer or Super Admin)
    if (action === 'reply_lesson_question' || action === 'delete_lesson_question') {
      const token = extractBearerToken(req);
      const candidate = verifyToken(token, AUTH_SECRET);
      if (!candidate || !(await verifyLiveLecturerOrSuperAdmin(candidate))) {
        return res.status(403).json({ success: false, error: 'Verified Lecturer or Super Administrator authorization required.' });
      }
      const qId = sanitizeText(req.body?.id || '', 80);
      const configMap = await readSiteConfigMap();
      let list = Array.isArray(configMap.lesson_qa_threads) ? configMap.lesson_qa_threads : [];
      if (action === 'delete_lesson_question') {
        list = list.filter(q => q && q.id !== qId);
      } else {
        const replyText = sanitizeText(req.body?.reply || '', 1500);
        if (replyText.length < 2) {
          return res.status(400).json({ success: false, error: 'Reply cannot be empty.' });
        }
        let found = false;
        list = list.map(q => {
          if (!q || q.id !== qId) return q;
          found = true;
          const replies = Array.isArray(q.replies) ? q.replies.slice() : [];
          replies.push({
            id: 'REP-' + crypto.randomBytes(4).toString('hex').toUpperCase(),
            authorName: sanitizeText(candidate.name || candidate.email || 'Lecturer', 100),
            authorRole: candidate.role === 'super_admin' ? 'Lead Instructor' : 'Lecturer',
            text: replyText,
            createdAt: new Date().toISOString()
          });
          return { ...q, status: 'answered', replies };
        });
        if (!found) return res.status(404).json({ success: false, error: 'Question thread not found.' });
      }
      const saved = await upsertSiteConfig('lesson_qa_threads', list, candidate.email || 'Lecturer');
      return res.status(200).json({ success: true, persisted: saved, questions: list });
    }

    // 2f. Lecturer / Super Admin Batch-Isolated Class Replay Library (YouTube / Google Drive / Vimeo / Loom)
    if (action === 'add_class_replay' || action === 'delete_class_replay' || action === 'update_class_replay_sharing') {
      const token = extractBearerToken(req);
      const candidate = verifyToken(token, AUTH_SECRET);
      if (!candidate || !(await verifyLiveLecturerOrSuperAdmin(candidate))) {
        return res.status(403).json({ success: false, error: 'Verified Lecturer or Super Administrator authorization required.' });
      }
      const configMap = await readSiteConfigMap();
      let list = Array.isArray(configMap.class_replays) ? configMap.class_replays : [];

      if (action === 'delete_class_replay') {
        const delId = sanitizeText(req.body?.id || '', 80);
        list = list.filter(r => r && r.id !== delId);
      } else if (action === 'update_class_replay_sharing') {
        const repId = sanitizeText(req.body?.id || '', 80);
        const sharedWithAll = Boolean(req.body?.sharedWithAll);
        const rawExtra = Array.isArray(req.body?.sharedBatches)
          ? req.body.sharedBatches
          : String(req.body?.sharedBatches || '').split(',');
        const cleanExtra = rawExtra.map(s => sanitizeText(s, 90)).filter(Boolean).slice(0, 20);
        const updatedBatch = sanitizeText(req.body?.batch || '', 90);
        let found = false;
        list = list.map(r => {
          if (!r || r.id !== repId) return r;
          found = true;
          return {
            ...r,
            batch: updatedBatch || r.batch || 'Batch 2: 2026 Masterclass',
            sharedWithAll,
            sharedBatches: cleanExtra
          };
        });
        if (!found) return res.status(404).json({ success: false, error: 'Replay record not found.' });
      } else {
        const courseKey = sanitizeText(req.body?.courseKey || 'excel_beginners', 60).toLowerCase();
        const title = sanitizeText(req.body?.title || '', 160);
        const weekLabel = sanitizeText(req.body?.weekLabel || '', 50);
        const batch = sanitizeText(req.body?.batch || 'Batch 2: 2026 Masterclass', 90) || 'Batch 2: 2026 Masterclass';
        const sharedWithAll = Boolean(req.body?.sharedWithAll);
        const rawExtra = Array.isArray(req.body?.sharedBatches)
          ? req.body.sharedBatches
          : String(req.body?.sharedBatches || '').split(',');
        const sharedBatches = rawExtra.map(s => sanitizeText(s, 90)).filter(Boolean).slice(0, 20);
        const notes = sanitizeText(req.body?.notes || '', 600);
        const rawUrl = String(req.body?.videoUrl || '').trim().slice(0, 500);
        let safeUrl = '';
        try {
          const parsedUrl = new URL(rawUrl);
          if (parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:') safeUrl = parsedUrl.toString();
        } catch (_) {}
        if (!safeUrl) {
          return res.status(400).json({ success: false, error: 'Valid https:// YouTube, Google Drive, Vimeo, or Loom video URL is required.' });
        }
        if (!title || title.length < 3) {
          return res.status(400).json({ success: false, error: 'Session title is required (at least 3 characters).' });
        }
        // Deduplicate by courseKey + batch + exact videoUrl
        const existingIdx = list.findIndex(r => r && String(r.courseKey || '').toLowerCase() === courseKey && String(r.batch || '').toLowerCase() === batch.toLowerCase() && r.videoUrl === safeUrl);
        const item = {
          id: existingIdx >= 0 ? list[existingIdx].id : ('rep_' + Date.now() + '_' + crypto.randomBytes(3).toString('hex')),
          courseKey,
          batch,
          sharedWithAll,
          sharedBatches,
          title,
          weekLabel: weekLabel || 'Recorded Session',
          videoUrl: safeUrl,
          notes,
          instructorName: sanitizeText(candidate.name || candidate.email || 'Lecturer', 80),
          recordedAt: sanitizeText(req.body?.recordedAt || new Date().toISOString(), 40),
          createdAt: existingIdx >= 0 ? list[existingIdx].createdAt : new Date().toISOString()
        };
        if (existingIdx >= 0) {
          list.splice(existingIdx, 1);
        }
        list.unshift(item);
        if (list.length > 150) list = list.slice(0, 150);
      }

      const saved = await upsertSiteConfig('class_replays', list, candidate.email || 'Lecturer');
      return res.status(200).json({ success: true, persisted: saved, replays: list });
    }

    // 3. Verified Super Admin (or Lecturer for Live Classroom Controls / Broadcasts only)
    const { prices, schedules, blogPosts, impactStats, classroomStates, liveBroadcasts, updatedBy } = req.body || {};
    const isClassroomOnlyWrite = Boolean((classroomStates || liveBroadcasts) && !prices && !schedules && !blogPosts && !impactStats);

    let adminPayload = null;
    if (isClassroomOnlyWrite) {
      const token = extractBearerToken(req);
      const candidate = verifyToken(token, AUTH_SECRET);
      if (candidate && (await verifyLiveLecturerOrSuperAdmin(candidate))) {
        adminPayload = candidate;
      } else {
        return res.status(403).json({ success: false, error: 'Verified Lecturer or Super Administrator authorization required.' });
      }
    } else {
      adminPayload = await requireSuperAdmin(req, res);
      if (!adminPayload) return;
    }

    if (!prices && !schedules && !blogPosts && !impactStats && !classroomStates && !liveBroadcasts) {
      return res.status(400).json({ success: false, error: 'No update data provided.' });
    }

    const actor = sanitizeText(updatedBy || adminPayload.email || 'Super Admin', 120);
    if (!inMemorySiteData) inMemorySiteData = {};
    if (prices) inMemorySiteData.prices = prices;
    if (schedules) inMemorySiteData.schedules = schedules;
    if (blogPosts) inMemorySiteData.blogPosts = blogPosts;
    if (impactStats) inMemorySiteData.impactStats = impactStats;
    if (classroomStates) inMemorySiteData.classroomStates = classroomStates;

    let cleanLiveBroadcasts = null;
    if (liveBroadcasts && typeof liveBroadcasts === 'object' && !Array.isArray(liveBroadcasts)) {
      cleanLiveBroadcasts = {};
      const sanitizeHttpsUrl = (raw) => {
        const s = String(raw || '').trim().slice(0, 400);
        if (!s) return '';
        try {
          const u = new URL(s);
          return (u.protocol === 'https:' || u.protocol === 'http:') ? u.toString() : '';
        } catch (_) {
          return '';
        }
      };
      for (const [k, v] of Object.entries(liveBroadcasts)) {
        const ck = sanitizeText(k, 50).toLowerCase();
        if (!ck || !v || typeof v !== 'object') continue;
        const cleanUrl = sanitizeHttpsUrl(v.url);
        const cleanMeetingUrl = sanitizeHttpsUrl(v.meetingUrl);
        const cleanStreamUrl = sanitizeHttpsUrl(v.streamUrl);
        cleanLiveBroadcasts[ck] = {
          isLive: Boolean(v.isLive),
          title: sanitizeText(v.title || '', 140),
          batch: sanitizeText(v.batch || '', 90),
          url: cleanUrl || cleanStreamUrl || cleanMeetingUrl,
          meetingUrl: cleanMeetingUrl,
          streamUrl: cleanStreamUrl,
          replayUrl: sanitizeHttpsUrl(v.replayUrl),
          platform: sanitizeText(v.platform || 'auto', 30).toLowerCase(),
          meetingId: sanitizeText(v.meetingId || '', 60),
          passcode: sanitizeText(v.passcode || '', 60),
          updatedAt: new Date().toISOString(),
          updatedBy: actor
        };
      }
      inMemorySiteData.liveBroadcasts = cleanLiveBroadcasts;
    }

    inMemorySiteData.lastUpdated = new Date().toISOString();
    inMemorySiteData.updatedBy = actor;

    const synced = { prices: false, schedules: false, impactStats: false, classroomStates: false, liveBroadcasts: false };

    try {
      if (prices && Array.isArray(prices)) {
        const rows = prices.map(p => ({
          course_id: p.id,
          course_name: p.name,
          original_price: Number(p.originalPrice) || 0,
          promo_price: Number(p.promoPrice) || 0,
          discount_pct: Number(p.discountPct) || 0,
          updated_by: actor,
          updated_at: inMemorySiteData.lastUpdated
        }));
        const pRes = await sbFetch('course_prices', {
          method: 'POST',
          headers: { 'Prefer': 'resolution=merge-duplicates' },
          body: JSON.stringify(rows)
        });
        synced.prices = Boolean(pRes && pRes.ok);
      }
      if (schedules) {
        synced.schedules = await upsertSiteConfig('course_schedules', schedules, actor);
      }
      if (impactStats) {
        synced.impactStats = await upsertSiteConfig('impact_stats', impactStats, actor);
      }
      if (classroomStates) {
        synced.classroomStates = await upsertSiteConfig('classroom_states', classroomStates, actor);
      }
      if (cleanLiveBroadcasts) {
        synced.liveBroadcasts = await upsertSiteConfig('live_broadcasts', cleanLiveBroadcasts, actor);
      }
    } catch (err) {
      console.warn('Supabase post sync warning:', err.message);
    }

    return res.status(200).json({
      success: true,
      synced,
      message: 'Universal site data updated and synchronized to cloud store.',
      timestamp: inMemorySiteData.lastUpdated
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
