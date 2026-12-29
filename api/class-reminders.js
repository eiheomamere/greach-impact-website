// Vercel Serverless API: /api/class-reminders
// Greach Impact Academy — Automated Pre-Class Countdown & Instant Live-Class Student Email Engine
// Supports:
//   1. Daily Vercel Cron (07:00 UTC / 08:00 WAT):
//      - 3 Days Before Class Start ("3 Days to Go" preparation reminder)
//      - Morning of Class Start ("Starts in a Few Hours" day-of reminder)
//   2. Instant Lecturer / Super Admin Triggers:
//      - "We Are LIVE Now!" automatic email blast when clicking Go Live & Publish
//      - 1-Click "2-Hour / Pre-Class Reminder" email blast for recurring weekly sessions
// Uses strict course isolation (Excel Beginners vs Excel Advanced never cross-notify),
// idempotency tracking in email_notifications, and clean hooks ready for future Termii SMS.

import crypto from 'crypto';

const isExplicitStaging = process.env.APP_ENV === 'staging' || process.env.STAGING === 'true';
const SUPABASE_URL = (isExplicitStaging ? process.env.STAGING_SUPABASE_URL : process.env.SUPABASE_URL || '').trim();
const SUPABASE_SERVICE_ROLE_KEY = (isExplicitStaging ? process.env.STAGING_SUPABASE_SERVICE_ROLE_KEY : process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const AUTH_SECRET = (isExplicitStaging ? process.env.STAGING_AUTH_SECRET : process.env.AUTH_SECRET || '').trim();
const SUPER_ADMIN_EMAIL = (isExplicitStaging ? process.env.STAGING_ADMIN_EMAIL : process.env.ADMIN_EMAIL || '').toLowerCase().trim();
const BREVO_API_KEY = (isExplicitStaging ? process.env.STAGING_BREVO_API_KEY : process.env.BREVO_API_KEY || '').trim();
const CRON_SECRET = (process.env.CRON_SECRET || '').trim();

const COURSE_META = {
  excel_beginners: { label: 'Microsoft Excel for Beginners', checklist: 'Have Microsoft Excel open (or use our browser-native Excel Studio directly inside your classroom).' },
  excel_advanced: { label: 'Microsoft Excel Advanced & Analytics', checklist: 'Open your Excel Advanced workbook and review your previous XLOOKUP / PivotTable notes.' },
  excel_dashboard: { label: 'Executive Interactive Dashboard Design', checklist: 'Prepare your dataset tab and get ready to build dynamic slicers and executive KPI cards.' },
  sql_beginners: { label: 'SQL for Data Analytics & Databases', checklist: 'No installation required — our interactive SQLite WASM Query Lab runs directly inside your browser.' },
  power_bi: { label: 'Power BI for Business Intelligence', checklist: 'Open Power BI Desktop (or follow along inside our interactive Power BI Studio).' },
  statistics: { label: 'Statistics for Data Analysts', checklist: 'Open your Statistics Studio & live browser calculator lab for hands-on probability & A/B testing.' },
  python: { label: 'Python for Beginners', checklist: 'No install needed — our Pyodide Python 3 lab runs live inside your browser classroom.' }
};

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
  } catch (_) {
    return false;
  }
}

function sanitizeText(val, maxLen = 180) {
  return String(val == null ? '' : val).replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, maxLen);
}

function escapeHtml(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

function normalizeCourseKey(raw) {
  const s = String(raw || '').toLowerCase().trim();
  if (s.includes('complete') || s.includes('suite') || s.includes('bundle') || s.includes('all 7') || s.includes('all tracks')) return 'complete_package';
  if (s.includes('python')) return 'python';
  if (s.includes('stat')) return 'statistics';
  if (s.includes('power') || s.includes('pbi')) return 'power_bi';
  if (s.includes('sql')) return 'sql_beginners';
  if (s.includes('dashboard')) return 'excel_dashboard';
  if (s.includes('advanced')) return 'excel_advanced';
  return 'excel_beginners';
}

function isRealEmail(email) {
  const e = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return false;
  if (e.endsWith('.local') || e === 'student@greachimpact.com' || e === 'guest@greachimpact.com') return false;
  return true;
}

function verifyToken(token, secret) {
  if (!token || !secret) return null;
  const parts = String(token).split('.');
  if (parts.length !== 2) return null;
  const [dataStr, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(dataStr).digest('base64url');
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const payload = JSON.parse(Buffer.from(dataStr, 'base64url').toString('utf8'));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch (_) {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  cookieHeader.split(';').forEach(c => {
    const idx = c.indexOf('=');
    if (idx > 0) out[c.slice(0, idx).trim()] = decodeURIComponent(c.slice(idx + 1).trim());
  });
  return out;
}

function extractBearerToken(req) {
  const headers = req.headers || {};
  const authHeader = headers.authorization || headers.Authorization || '';
  if (typeof authHeader === 'string' && /^Bearer\s+/i.test(authHeader)) {
    return authHeader.replace(/^Bearer\s+/i, '').trim();
  }
  const cookies = parseCookies(headers.cookie || headers.Cookie || '');
  return cookies.gi_session || '';
}

async function verifyLecturerOrSuperAdmin(req) {
  if (!AUTH_SECRET || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return null;
  const token = extractBearerToken(req);
  if (!token) return null;
  const payload = verifyToken(token, AUTH_SECRET);
  const isUuid = payload && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(payload.sub || '');
  if (!isUuid) return null;
  if (payload.role !== 'super_admin' && payload.role !== 'sub_admin') return null;
  if (payload.role === 'super_admin' && payload.mfaVerified !== true) return null;

  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${encodeURIComponent(payload.sub)}`, {
      headers: {
        'apikey': SUPABASE_SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`
      },
      signal: AbortSignal.timeout(5500)
    });
    if (!res.ok) return null;
    const user = await res.json();
    const liveEmail = (user.email || '').toLowerCase().trim();
    if (payload.role === 'super_admin' && user.app_metadata?.role === 'super_admin' && liveEmail === SUPER_ADMIN_EMAIL) {
      return { ...payload, email: liveEmail, role: 'super_admin' };
    }
    if (payload.role === 'sub_admin' && user.app_metadata?.role === 'sub_admin' && !user.banned_until) {
      return { ...payload, email: liveEmail, role: 'sub_admin' };
    }
  } catch (_) {}
  return null;
}

function verifyCronRequest(req) {
  const authHeader = (req.headers && (req.headers.authorization || req.headers.Authorization)) || '';
  return Boolean(CRON_SECRET && authHeader === `Bearer ${CRON_SECRET}`);
}

async function sbFetch(path, options = {}) {
  return fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      'apikey': SUPABASE_SERVICE_ROLE_KEY,
      'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    signal: options.signal || AbortSignal.timeout(7500)
  });
}

async function getEnrolledStudentsForCourse(targetCourseKey, batchFilter = '') {
  const target = normalizeCourseKey(targetCourseKey);
  const normBatch = (b) => String(b || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const wantBatch = normBatch(batchFilter);

  const [acRes, stuRes] = await Promise.all([
    sbFetch('access_codes?is_active=eq.true&is_session_pass=eq.false&select=code,label,course_name,cohort,student_email,student_id,expires_at&limit=500'),
    sbFetch('students?status=eq.Active&select=id,full_name,registered_email,enrolled_course,cohort,secret_password,expires_at,phone&limit=500')
  ]);

  const byEmail = new Map();
  const now = Date.now();

  const consider = (rec) => {
    if (!isRealEmail(rec.email)) return;
    if (rec.expiresAt) {
      const exp = new Date(rec.expiresAt).getTime();
      if (Number.isFinite(exp) && exp < now) return;
    }
    const ck = normalizeCourseKey(rec.course);
    // Strict course isolation: match exact course OR Complete Suite all-access
    if (ck !== target && ck !== 'complete_package') return;
    if (wantBatch && wantBatch !== 'all' && rec.cohort && normBatch(rec.cohort) !== wantBatch) return;

    const emailKey = rec.email.trim().toLowerCase();
    const existing = byEmail.get(emailKey);
    if (!existing || (!existing.accessCode && rec.accessCode)) {
      byEmail.set(emailKey, {
        email: emailKey,
        name: sanitizeText(rec.name || 'Student', 90) || 'Student',
        accessCode: sanitizeText(rec.accessCode || '', 60),
        course: rec.course || (COURSE_META[target]?.label || target),
        cohort: rec.cohort || 'Batch 2: 2026 Masterclass',
        studentId: rec.studentId || null,
        phone: rec.phone || ''
      });
    }
  };

  if (acRes.ok) {
    const acRows = await acRes.json();
    (Array.isArray(acRows) ? acRows : []).forEach(r => {
      consider({
        email: r.student_email,
        name: String(r.label || '').replace(/^Pass\s*-\s*/i, '').trim(),
        accessCode: r.code,
        course: r.course_name,
        cohort: r.cohort,
        studentId: r.student_id,
        expiresAt: r.expires_at
      });
    });
  }

  if (stuRes.ok) {
    const stuRows = await stuRes.json();
    (Array.isArray(stuRows) ? stuRows : []).forEach(r => {
      consider({
        email: r.registered_email,
        name: r.full_name,
        accessCode: r.secret_password,
        course: r.enrolled_course,
        cohort: r.cohort,
        studentId: r.id,
        expiresAt: r.expires_at,
        phone: r.phone
      });
    });
  }

  return Array.from(byEmail.values());
}

function buildClassReminderEmail(alertType, courseKey, student, meta = {}) {
  const info = COURSE_META[courseKey] || { label: student.course || 'Greach Impact Masterclass', checklist: 'Log into your classroom portal to access your lessons and live lab.' };
  const safeName = escapeHtml(student.name || 'Student');
  const safeCourse = escapeHtml(info.label);
  const safeTopic = escapeHtml(meta.topic || '');
  const safeTime = escapeHtml(meta.timeLabel || '');
  const safeCode = escapeHtml(student.accessCode || '');
  const classroomUrl = student.accessCode
    ? `https://greachimpact.com/classroom?code=${encodeURIComponent(student.accessCode)}`
    : 'https://greachimpact.com/classroom';

  let subject = '';
  let badgeText = '';
  let bannerBg = 'linear-gradient(135deg,#0A0A5E,#0E9AA7)';
  let headline = '';
  let leadText = '';
  let ctaText = 'Open Classroom Portal &rarr;';
  let ctaBg = '#107C41';

  if (alertType === 'live_now') {
    subject = `LIVE NOW: ${info.label}${meta.topic ? ' — ' + meta.topic : ''}`;
    badgeText = '● CLASS IS LIVE RIGHT NOW';
    bannerBg = 'linear-gradient(135deg,#991b1b,#dc2626)';
    headline = `Your ${safeCourse} Live Class Has Started!`;
    leadText = `Your instructor has just gone <strong>LIVE</strong>${safeTopic ? ` on <strong>${safeTopic}</strong>` : ''}. Click the button below right now to enter your classroom and join the session.`;
    ctaText = 'Join Live Classroom Now &rarr;';
    ctaBg = '#dc2626';
  } else if (alertType === 'three_day') {
    subject = `3 Days to Go! Your ${info.label} Class Starts Soon`;
    badgeText = '3-DAY COUNTDOWN REMINDER';
    headline = `3 Days Until ${safeCourse} Begins!`;
    leadText = `Your upcoming cohort for <strong>${safeCourse}</strong> starts in <strong>3 days</strong>${safeTime ? ` (${safeTime})` : ''}. Test your classroom login ahead of time so you are 100% ready on Day 1.`;
  } else {
    // 'pre_class' or 'dayof'
    subject = `Starting Soon: ${info.label}${meta.topic ? ' — ' + meta.topic : ' Class Reminder'}`;
    badgeText = 'CLASS STARTS IN A FEW HOURS';
    bannerBg = 'linear-gradient(135deg,#0A0A5E,#1d4ed8)';
    headline = `${safeCourse} Starts Soon!`;
    leadText = `Friendly reminder that your <strong>${safeCourse}</strong> live session${safeTopic ? ` (<strong>${safeTopic}</strong>)` : ''} starts ${safeTime ? `<strong>${safeTime}</strong>` : 'in a few hours'}. Get your workstation ready and sign in early.`;
    ctaText = 'Enter Classroom Portal &rarr;';
  }

  const html = `
    <!DOCTYPE html>
    <html><body style="font-family:'Segoe UI',Arial,sans-serif; background:#f8fafc; color:#0f172a; margin:0; padding:20px;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:16px; border:1px solid #e2e8f0; overflow:hidden; box-shadow:0 10px 26px rgba(10,10,94,0.08);">
        <div style="background:${bannerBg}; color:#ffffff; padding:24px 26px; text-align:center;">
          <div style="display:inline-block; background:rgba(255,255,255,0.18); padding:4px 12px; border-radius:999px; font-size:11px; font-weight:800; letter-spacing:1px; text-transform:uppercase;">${badgeText}</div>
          <h2 style="margin:10px 0 4px; font-size:21px;">${headline}</h2>
          <p style="margin:0; font-size:13px; color:#e2e8f0;">Greach Impact Academy &bull; ${escapeHtml(student.cohort || '2026 Masterclass')}</p>
        </div>
        <div style="padding:26px;">
          <p style="margin-top:0; font-size:15px;">Dear <strong>${safeName}</strong>,</p>
          <p style="font-size:14px; line-height:1.65; color:#334155;">${leadText}</p>

          ${safeCode ? `
            <div style="background:#f0fdf4; border-left:4px solid #107C41; border-radius:8px; padding:14px 16px; margin:18px 0;">
              <div style="font-size:12px; color:#475569; font-weight:700; text-transform:uppercase;">Your Personal Classroom Access Code</div>
              <div style="font-family:monospace; font-size:22px; font-weight:800; color:#107C41; letter-spacing:1.5px; margin-top:4px;">${safeCode}</div>
            </div>
          ` : ''}

          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px 16px; margin:16px 0; font-size:13px; color:#334155; line-height:1.6;">
            <strong>Quick Class Checklist:</strong><br/>
            &bull; ${escapeHtml(info.checklist)}<br/>
            &bull; Click the button below — your access code will pre-fill automatically.<br/>
            &bull; Can't attend live? Your batch replay will be saved inside your studio with Lifetime Access.
          </div>

          <div style="text-align:center; margin:22px 0 10px;">
            <a href="${classroomUrl}" style="display:inline-block; background:${ctaBg}; color:#ffffff !important; text-decoration:none; font-weight:800; padding:14px 30px; border-radius:999px; font-size:15px;">${ctaText}</a>
          </div>

          <p style="font-size:12px; color:#64748b; text-align:center; margin-top:18px;">
            Need assistance? Reply to this email or contact <a href="mailto:help@greachimpact.com" style="color:#0E9AA7;">help@greachimpact.com</a>.
          </p>
        </div>
        <div style="background:#f8fafc; padding:12px; text-align:center; font-size:11px; color:#94a3b8; border-top:1px solid #e2e8f0;">
          Greach Impact Academy &bull; https://greachimpact.com
        </div>
      </div>
    </body></html>
  `;

  return { subject, html };
}

async function sendBatchReminders({ courseKey, alertType, students, idempotencyScope, meta }) {
  if (!BREVO_API_KEY) {
    return { success: false, error: 'BREVO_API_KEY is not configured on the server.', totalMatched: students.length, sent: 0, skipped: 0, failed: 0 };
  }
  const senderObj = {
    name: (process.env.BREVO_SENDER_NAME || 'Greach Impact Academy').trim(),
    email: (process.env.BREVO_SENDER_EMAIL || 'greachimpact@gmail.com').trim()
  };

  // Cap at 200 per trigger to stay safely within Brevo Free 300/day quota
  const targetList = students.slice(0, 200);
  let sent = 0;
  let skipped = 0;
  let failed = 0;
  let lastError = null;

  for (const stu of targetList) {
    const idemKey = `clsrem_${alertType}_${courseKey}_${idempotencyScope}_${stu.email}`;

    // Atomic duplicate protection via email_notifications unique idempotency_key
    const claimRes = await sbFetch('email_notifications', {
      method: 'POST',
      headers: { 'Prefer': 'return=representation' },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        notification_type: `class_${alertType}`,
        recipient_email: stu.email,
        recipient_name: stu.name,
        student_id: stu.studentId,
        status: 'pending',
        idempotency_key: idemKey,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
    });

    if (!claimRes.ok) {
      const errTxt = await claimRes.text().catch(() => '');
      if (errTxt.includes('23505') || errTxt.includes('duplicate')) {
        skipped++;
        continue;
      }
    }
    const claimRows = claimRes.ok ? await claimRes.json().catch(() => []) : [];
    const notifId = claimRows[0]?.id || null;

    const mail = buildClassReminderEmail(alertType, courseKey, stu, meta);
    try {
      const bRes = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': BREVO_API_KEY,
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          sender: senderObj,
          replyTo: { email: 'help@greachimpact.com', name: 'Greach Impact Student Support' },
          to: [{ email: stu.email, name: stu.name }],
          subject: mail.subject,
          htmlContent: mail.html
        }),
        signal: AbortSignal.timeout(9000)
      });
      const bData = await bRes.json().catch(() => ({}));
      if (bRes.ok) {
        sent++;
        if (notifId) {
          await sbFetch(`email_notifications?id=eq.${encodeURIComponent(notifId)}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: 'sent', provider_message_id: bData.messageId || null, sent_at: new Date().toISOString(), updated_at: new Date().toISOString() })
          }).catch(() => {});
        }
      } else {
        failed++;
        lastError = bData?.message || `HTTP ${bRes.status}`;
        if (notifId) {
          await sbFetch(`email_notifications?id=eq.${encodeURIComponent(notifId)}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: 'failed', error_message: lastError, updated_at: new Date().toISOString() })
          }).catch(() => {});
        }
      }
    } catch (err) {
      failed++;
      lastError = err.message;
    }
  }

  return {
    success: failed === 0 || sent > 0,
    totalMatched: students.length,
    sent,
    skipped,
    failed,
    ...(lastError ? { lastError } : {})
  };
}

function parseScheduleDateToYmd(rawStr) {
  const s = String(rawStr || '').trim();
  if (!s || /self-paced|anytime|on-demand|rolling|tba/i.test(s)) return null;
  const isoMatch = s.match(/(\d{4}-\d{2}-\d{2})/);
  if (isoMatch) return isoMatch[1];
  const parsed = Date.parse(s);
  if (Number.isFinite(parsed)) {
    return new Date(parsed).toISOString().slice(0, 10);
  }
  return null;
}

async function loadAllCourseSchedules() {
  const schedules = {};
  const [tblRes, cfgRes] = await Promise.all([
    sbFetch('course_schedules?select=*').catch(() => null),
    sbFetch('site_config?config_key=eq.course_schedules&select=config_value').catch(() => null)
  ]);

  if (cfgRes && cfgRes.ok) {
    const rows = await cfgRes.json().catch(() => []);
    const val = rows[0]?.config_value;
    if (val && typeof val === 'object') {
      Object.entries(val).forEach(([k, v]) => {
        if (v && typeof v === 'object') {
          schedules[normalizeCourseKey(k)] = {
            startDate: v.startDate || v.start_date || '',
            timeSlot: v.timeSlot || v.time_slot || v.deliveryMode || ''
          };
        }
      });
    }
  }

  if (tblRes && tblRes.ok) {
    const rows = await tblRes.json().catch(() => []);
    (Array.isArray(rows) ? rows : []).forEach(r => {
      if (!r) return;
      const k = normalizeCourseKey(r.course_id || r.course_key || r.course_name);
      schedules[k] = {
        startDate: r.start_date || schedules[k]?.startDate || '',
        timeSlot: r.time_slot || r.delivery_mode || schedules[k]?.timeSlot || ''
      };
    });
  }

  return schedules;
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
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(503).json({ success: false, error: 'Database configuration unavailable.' });
  }

  const action = String((req.query && req.query.action) || (req.body && req.body.action) || '').trim();

  // =========================================================================
  // 1. DAILY CRON: 3-Days-Before & Day-Of (Hours Before) Class Reminders
  // =========================================================================
  if (action === 'cron_daily') {
    const isCron = verifyCronRequest(req);
    const actor = isCron ? { role: 'cron' } : await verifyLecturerOrSuperAdmin(req);
    if (!isCron && !actor) {
      return res.status(401).json({ success: false, error: 'Unauthorized cron invocation.' });
    }

    try {
      const schedules = await loadAllCourseSchedules();
      // Compute today's date in WAT (UTC+1)
      const watNow = new Date(Date.now() + 60 * 60 * 1000);
      const todayYmd = watNow.toISOString().slice(0, 10);
      const todayMidnight = Date.parse(todayYmd + 'T00:00:00Z');

      const report = [];
      for (const [courseKey, sch] of Object.entries(schedules)) {
        if (!COURSE_META[courseKey]) continue;
        const startYmd = parseScheduleDateToYmd(sch.startDate);
        if (!startYmd) continue;
        const startMidnight = Date.parse(startYmd + 'T00:00:00Z');
        const diffDays = Math.round((startMidnight - todayMidnight) / 86400000);

        if (diffDays === 3 || diffDays === 0) {
          const alertType = diffDays === 3 ? 'three_day' : 'pre_class';
          const students = await getEnrolledStudentsForCourse(courseKey);
          if (!students.length) {
            report.push({ courseKey, diffDays, alertType, totalMatched: 0, sent: 0 });
            continue;
          }
          const result = await sendBatchReminders({
            courseKey,
            alertType,
            students,
            idempotencyScope: startYmd,
            meta: {
              timeLabel: `${sch.startDate}${sch.timeSlot ? ' · ' + sch.timeSlot : ''}`
            }
          });
          report.push({ courseKey, diffDays, alertType, startYmd, ...result });
        }
      }

      return res.status(200).json({
        success: true,
        todayWat: todayYmd,
        checkedCourses: Object.keys(schedules).length,
        dispatches: report
      });
    } catch (err) {
      console.error('[API Class Reminders Cron Error]:', err);
      return res.status(500).json({ success: false, error: err.message || 'Class reminders cron failed.' });
    }
  }

  // =========================================================================
  // 2. INSTANT LECTURER / SUPER ADMIN TRIGGER: Go-Live or 2-Hour Pre-Class Blast
  // =========================================================================
  if (req.method === 'POST' && action === 'send_class_alert') {
    const actor = await verifyLecturerOrSuperAdmin(req);
    if (!actor) {
      return res.status(403).json({ success: false, error: 'Verified Lecturer or Super Admin session required.' });
    }

    const body = req.body || {};
    const courseKey = normalizeCourseKey(body.courseKey || 'excel_beginners');
    const alertType = ['live_now', 'pre_class', 'three_day'].includes(body.alertType) ? body.alertType : 'live_now';
    const topic = sanitizeText(body.topic || '', 140);
    const batch = sanitizeText(body.batch || '', 90);
    const timeLabel = sanitizeText(body.timeLabel || '', 90);

    try {
      // Match all active students in this course (if batch filter matches none, fall back to all course students so nobody enrolled is missed)
      let students = batch ? await getEnrolledStudentsForCourse(courseKey, batch) : [];
      if (!students.length) {
        students = await getEnrolledStudentsForCourse(courseKey, '');
      }

      if (!students.length) {
        return res.status(200).json({
          success: true,
          totalMatched: 0,
          sent: 0,
          skipped: 0,
          failed: 0,
          message: 'No active students with registered emails found for this course yet.'
        });
      }

      // 30-minute window scope so double-clicking Go Live won't spam, while next session sends cleanly
      const halfHourSlot = Math.floor(Date.now() / (30 * 60 * 1000));
      const result = await sendBatchReminders({
        courseKey,
        alertType,
        students,
        idempotencyScope: String(halfHourSlot),
        meta: { topic, timeLabel }
      });

      return res.status(200).json({
        ...result,
        courseKey,
        alertType,
        message: result.sent > 0
          ? `Emailed ${result.sent} enrolled student(s) for ${COURSE_META[courseKey]?.label || courseKey}!`
          : (result.skipped > 0 ? 'Alert was already sent to enrolled students within the last 30 minutes.' : (result.lastError || 'No emails sent.'))
      });
    } catch (err) {
      console.error('[API Class Alert Error]:', err);
      return res.status(500).json({ success: false, error: err.message || 'Could not send class alert.' });
    }
  }

  return res.status(400).json({ success: false, error: 'Unsupported class reminder action.' });
}
