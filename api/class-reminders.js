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

const GREACH_LOGO_URL = 'https://greachimpact.com/images/greach-logo.jpg';
const FOUNDER_PHOTO_URL = 'https://greachimpact.com/images/emmanuel.jpg';
const GREACH_EMAIL_LOGO_PILL_CENTER = `<div style="display:inline-block; background:#ffffff; border-radius:14px; padding:6px 12px; margin-bottom:12px; box-shadow:0 4px 14px rgba(0,0,0,0.18);"><img src="${GREACH_LOGO_URL}" alt="Greach Impact Academy" width="76" style="display:block; width:76px; height:auto;" /></div><br/>`;
const GREACH_EMAIL_LOGO_PILL_LEFT = `<div style="display:inline-block; background:#ffffff; border-radius:12px; padding:5px 10px; margin-bottom:10px; box-shadow:0 4px 12px rgba(0,0,0,0.18);"><img src="${GREACH_LOGO_URL}" alt="Greach Impact Academy" width="70" style="display:block; width:70px; height:auto;" /></div>`;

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
  python: { label: 'Python for Beginners', checklist: 'No install needed — our Pyodide Python 3 lab runs live inside your browser classroom.' },
  complete_package: { label: 'Complete Analytics Suite (All 7 Tracks)', checklist: 'Sign into your classroom hub to access Excel, SQL, Power BI, Statistics, and Python studios.' }
};

const COURSE_CAREER_HUBS = {
  excel_beginners: {
    trackTitle: 'Microsoft Excel for Beginners',
    roles: 'Junior Data Analyst • Operations & Reporting Assistant • Data Entry & Excel Specialist',
    nigeria: [
      { label: 'LinkedIn Nigeria — Excel & Junior Data Analyst Jobs', url: 'https://www.linkedin.com/jobs/search/?keywords=Excel%20Data%20Analyst&location=Nigeria' },
      { label: 'Jobberman Nigeria — Excel & Data Operations Roles', url: 'https://www.jobberman.com/jobs?q=excel+data+analyst' },
      { label: 'MyJobMag Nigeria — Entry-Level Data Analyst Openings', url: 'https://www.myjobmag.com/jobs-in-nigeria/data-analyst' }
    ],
    global: [
      { label: 'LinkedIn Worldwide Remote — Junior Data & Excel Analyst', url: 'https://www.linkedin.com/jobs/search/?keywords=Junior%20Data%20Analyst%20Excel&f_WT=2' },
      { label: 'Remotive Global Remote — Data & Analytics Jobs', url: 'https://remotive.com/remote-jobs/data' },
      { label: 'We Work Remotely — Global Remote Data & Operations', url: 'https://weworkremotely.com/remote-jobs/search?term=excel+analyst' }
    ]
  },
  excel_advanced: {
    trackTitle: 'Microsoft Excel Advanced & Analytics',
    roles: 'Financial & Business Analyst • FP&A Analyst • Senior Excel Reporting Specialist',
    nigeria: [
      { label: 'LinkedIn Nigeria — Financial & Business Analyst (Excel)', url: 'https://www.linkedin.com/jobs/search/?keywords=Financial%20Analyst%20Excel&location=Nigeria' },
      { label: 'Jobberman Nigeria — Financial & Business Analyst Jobs', url: 'https://www.jobberman.com/jobs?q=financial+analyst' },
      { label: 'MyJobMag Nigeria — Data & Business Analysis Hub', url: 'https://www.myjobmag.com/jobs-by-field/data-analysis' }
    ],
    global: [
      { label: 'LinkedIn Worldwide Remote — Business & Financial Analyst', url: 'https://www.linkedin.com/jobs/search/?keywords=Business%20Analyst%20Excel&f_WT=2' },
      { label: 'Remotive Global Remote — Data & Analytics Roles', url: 'https://remotive.com/remote-jobs/data' },
      { label: 'We Work Remotely — Global Financial & Data Analyst', url: 'https://weworkremotely.com/remote-jobs/search?term=financial+analyst' }
    ]
  },
  excel_dashboard: {
    trackTitle: 'Executive Interactive Dashboard Design',
    roles: 'MIS Reporting Officer • KPI Dashboard Specialist • Executive Reporting Analyst',
    nigeria: [
      { label: 'LinkedIn Nigeria — Reporting & KPI Dashboard Analyst', url: 'https://www.linkedin.com/jobs/search/?keywords=Reporting%20Analyst%20Dashboard&location=Nigeria' },
      { label: 'Jobberman Nigeria — MIS & Reporting Analyst Jobs', url: 'https://www.jobberman.com/jobs?q=reporting+analyst' },
      { label: 'MyJobMag Nigeria — Data & BI Reporting Roles', url: 'https://www.myjobmag.com/jobs-in-nigeria/data-analyst' }
    ],
    global: [
      { label: 'LinkedIn Worldwide Remote — Dashboard & Reporting Analyst', url: 'https://www.linkedin.com/jobs/search/?keywords=Reporting%20Analyst%20Dashboard&f_WT=2' },
      { label: 'Remotive Global Remote — Analytics & BI Openings', url: 'https://remotive.com/remote-jobs/data' },
      { label: 'We Work Remotely — Global Reporting & Analytics', url: 'https://weworkremotely.com/remote-jobs/search?term=reporting+analyst' }
    ]
  },
  sql_beginners: {
    trackTitle: 'SQL for Data Analytics & Databases',
    roles: 'SQL Data Analyst • Database & Product Analyst • Business Intelligence Analyst',
    nigeria: [
      { label: 'LinkedIn Nigeria — SQL Data Analyst Openings', url: 'https://www.linkedin.com/jobs/search/?keywords=SQL%20Data%20Analyst&location=Nigeria' },
      { label: 'Jobberman Nigeria — SQL & Database Analyst Jobs', url: 'https://www.jobberman.com/jobs?q=sql+data+analyst' },
      { label: 'MyJobMag Nigeria — Data Analysis & Database Roles', url: 'https://www.myjobmag.com/jobs-by-field/data-analysis' }
    ],
    global: [
      { label: 'LinkedIn Worldwide Remote — SQL Data Analyst', url: 'https://www.linkedin.com/jobs/search/?keywords=SQL%20Data%20Analyst&f_WT=2' },
      { label: 'Remotive Global Remote — Data & SQL Jobs', url: 'https://remotive.com/remote-jobs/data' },
      { label: 'We Work Remotely — Global SQL & Analytics Roles', url: 'https://weworkremotely.com/remote-jobs/search?term=sql+analyst' }
    ]
  },
  power_bi: {
    trackTitle: 'Power BI for Business Intelligence',
    roles: 'Power BI Developer • Business Intelligence Analyst • Executive BI Consultant',
    nigeria: [
      { label: 'LinkedIn Nigeria — Power BI & BI Analyst Jobs', url: 'https://www.linkedin.com/jobs/search/?keywords=Power%20BI%20Analyst&location=Nigeria' },
      { label: 'Jobberman Nigeria — Power BI & Business Intelligence', url: 'https://www.jobberman.com/jobs?q=power+bi' },
      { label: 'MyJobMag Nigeria — BI & Data Analytics Openings', url: 'https://www.myjobmag.com/jobs-by-field/data-analysis' }
    ],
    global: [
      { label: 'LinkedIn Worldwide Remote — Power BI Developer / Analyst', url: 'https://www.linkedin.com/jobs/search/?keywords=Power%20BI%20Developer&f_WT=2' },
      { label: 'Remotive Global Remote — BI & Data Analytics', url: 'https://remotive.com/remote-jobs/data' },
      { label: 'We Work Remotely — Global Power BI & Analytics', url: 'https://weworkremotely.com/remote-jobs/search?term=power+bi' }
    ]
  },
  statistics: {
    trackTitle: 'Statistics for Data Analysts',
    roles: 'Quantitative Analyst • M&E & Research Data Analyst • Experimentation Analyst',
    nigeria: [
      { label: 'LinkedIn Nigeria — M&E, Research & Quantitative Analyst', url: 'https://www.linkedin.com/jobs/search/?keywords=Monitoring%20Evaluation%20Data%20Analyst&location=Nigeria' },
      { label: 'Jobberman Nigeria — Research & Data Analyst Jobs', url: 'https://www.jobberman.com/jobs?q=research+data+analyst' },
      { label: 'MyJobMag Nigeria — Research & Data Analysis Hub', url: 'https://www.myjobmag.com/jobs-by-field/data-analysis' }
    ],
    global: [
      { label: 'LinkedIn Worldwide Remote — Quantitative & Research Analyst', url: 'https://www.linkedin.com/jobs/search/?keywords=Quantitative%20Data%20Analyst&f_WT=2' },
      { label: 'Remotive Global Remote — Data Science & Analytics', url: 'https://remotive.com/remote-jobs/data' },
      { label: 'We Work Remotely — Global Data Science & Research', url: 'https://weworkremotely.com/remote-jobs/search?term=data+analyst' }
    ]
  },
  python: {
    trackTitle: 'Python for Beginners',
    roles: 'Junior Python Data Analyst • Analytics Engineer • Data Automation Specialist',
    nigeria: [
      { label: 'LinkedIn Nigeria — Python Data Analyst Jobs', url: 'https://www.linkedin.com/jobs/search/?keywords=Python%20Data%20Analyst&location=Nigeria' },
      { label: 'Jobberman Nigeria — Python & Data Tech Openings', url: 'https://www.jobberman.com/jobs?q=python+data' },
      { label: 'MyJobMag Nigeria — Python & Data Analysis Roles', url: 'https://www.myjobmag.com/jobs-by-field/data-analysis' }
    ],
    global: [
      { label: 'LinkedIn Worldwide Remote — Python Data Analyst', url: 'https://www.linkedin.com/jobs/search/?keywords=Python%20Data%20Analyst&f_WT=2' },
      { label: 'Remotive Global Remote — Python & Data Jobs', url: 'https://remotive.com/remote-jobs/data' },
      { label: 'We Work Remotely — Global Python & Data Roles', url: 'https://weworkremotely.com/remote-jobs/search?term=python+data' }
    ]
  },
  complete_package: {
    trackTitle: 'Complete Data Analytics Suite',
    roles: 'Full-Stack Data Analyst • Business Intelligence Analyst • Analytics Consultant',
    nigeria: [
      { label: 'LinkedIn Nigeria — All Data Analyst & BI Openings', url: 'https://www.linkedin.com/jobs/search/?keywords=Data%20Analyst&location=Nigeria' },
      { label: 'Jobberman Nigeria — Data & Analytics Roles', url: 'https://www.jobberman.com/jobs?q=data+analyst' },
      { label: 'MyJobMag Nigeria — Data Analyst Jobs Across Nigeria', url: 'https://www.myjobmag.com/jobs-in-nigeria/data-analyst' }
    ],
    global: [
      { label: 'LinkedIn Worldwide Remote — Global Data Analyst Jobs', url: 'https://www.linkedin.com/jobs/search/?keywords=Data%20Analyst&f_WT=2' },
      { label: 'Remotive Global Remote — Curated Data & Analytics Jobs', url: 'https://remotive.com/remote-jobs/data' },
      { label: 'We Work Remotely — Worldwide Remote Data Analyst', url: 'https://weworkremotely.com/remote-jobs/search?term=data+analyst' }
    ]
  }
};

function parseCustomJobLinks(rawText) {
  const out = [];
  String(rawText || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 8).forEach(line => {
    let label = '';
    let url = '';
    if (line.includes('|')) {
      const parts = line.split('|');
      label = sanitizeText(parts[0], 90);
      url = String(parts.slice(1).join('|')).trim();
    } else {
      url = line;
      label = 'Featured Opportunity';
    }
    if (/^https?:\/\/[^\s]+$/i.test(url)) {
      out.push({ label: label || url.replace(/^https?:\/\//i, '').slice(0, 50), url });
    }
  });
  return out;
}

function buildCourseCareerLinksHtml(courseKey, customJobLinksRaw = '') {
  const key = COURSE_CAREER_HUBS[courseKey] ? courseKey : 'complete_package';
  const hub = COURSE_CAREER_HUBS[key];
  const customLinks = parseCustomJobLinks(customJobLinksRaw);

  const renderLinks = (items, color) => items.map(item => `
    <li style="margin:6px 0;">
      <a href="${escapeHtml(item.url)}" style="color:${color}; font-weight:700; text-decoration:none;">${escapeHtml(item.label)} &rarr;</a>
    </li>
  `).join('');

  return `
    <div style="background:#f8fafc; border:1.5px solid #cbd5e1; border-top:4px solid #0E9AA7; border-radius:12px; padding:18px 20px; margin:22px 0;">
      <div style="font-size:11px; font-weight:800; color:#0E9AA7; text-transform:uppercase; letter-spacing:1px;">2027 Career Launchpad &bull; Matched to Your Course</div>
      <h3 style="margin:5px 0 4px; font-size:16px; color:#0A0A5E;">Live Job &amp; Recruitment Links — ${escapeHtml(hub.trackTitle)}</h3>
      <p style="margin:0 0 12px; font-size:12.5px; color:#475569;"><strong>Target Roles:</strong> ${escapeHtml(hub.roles)}</p>

      <div style="margin-bottom:12px;">
        <div style="font-size:12px; font-weight:800; color:#15803d; text-transform:uppercase; margin-bottom:4px;">🇳🇬 Nigeria Recruitment Boards (Live Filtered)</div>
        <ul style="margin:0; padding-left:18px; font-size:13px; line-height:1.55;">
          ${renderLinks(hub.nigeria, '#0A0A5E')}
        </ul>
      </div>

      <div style="margin-bottom:${customLinks.length ? '12px' : '4px'};">
        <div style="font-size:12px; font-weight:800; color:#0369a1; text-transform:uppercase; margin-bottom:4px;">🌍 Global &amp; Remote-Worldwide Hiring Boards</div>
        <ul style="margin:0; padding-left:18px; font-size:13px; line-height:1.55;">
          ${renderLinks(hub.global, '#0369a1')}
        </ul>
      </div>

      ${customLinks.length ? `
        <div style="margin-top:12px; padding-top:10px; border-top:1px dashed #cbd5e1;">
          <div style="font-size:12px; font-weight:800; color:#b45309; text-transform:uppercase; margin-bottom:4px;">⭐ Special Handpicked Openings from Your Instructor</div>
          <ul style="margin:0; padding-left:18px; font-size:13px; line-height:1.55;">
            ${renderLinks(customLinks, '#b45309')}
          </ul>
        </div>
      ` : ''}

      <p style="margin:10px 0 0; font-size:11.5px; color:#64748b;">
        <em>Career Tip:</em> Attach your Greach Impact verified certificate link and capstone dashboard screenshots to your LinkedIn &amp; CV to stand out in interviews!
      </p>
    </div>
  `;
}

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
          ${GREACH_EMAIL_LOGO_PILL_CENTER}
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

const DEFAULT_NEW_YEAR_2027 = {
  enabled: true,
  subject: 'Happy New Year 2027! Thank You for Growing With Greach Impact in 2026',
  message: `As we step into 2027, I want to personally pause and say a huge THANK YOU for trusting Greach Impact Academy with your growth in 2026.

Every formula you debugged, every dashboard you built, every SQL query you wrote, and every late evening you invested in mastering your skills meant the world to us. Watching our students grow in confidence and career impact has been the greatest highlight of 2026.

As 2027 begins, remember that you have Lifetime Access to your course studios, batch replay videos, and certificates anytime you want to refresh or level up. We have even bigger practical projects, live sessions, and career resources coming your way this year.

May 2027 bring you clarity, favour, career breakthroughs, and abundant joy for you and your family. Happy New Year!

Warm regards,
Emmanuel Iheomamere
Founder & Lead Instructor, Greach Impact Academy`,
  extraEmails: '',
  includeBrevoContacts: true,
  includeJobLinks: true,
  customJobLinks: '',
  scheduledAtIso: '2027-01-01T00:00:00+01:00'
};

async function readSiteConfigValue(key, fallback) {
  try {
    const r = await sbFetch(`site_config?config_key=eq.${encodeURIComponent(key)}&select=config_value`);
    if (r && r.ok) {
      const rows = await r.json();
      if (Array.isArray(rows) && rows[0] && rows[0].config_value !== undefined) {
        return rows[0].config_value;
      }
    }
  } catch (_) {}
  return fallback;
}

async function writeSiteConfigValue(key, value, actor) {
  const r = await sbFetch('site_config', {
    method: 'POST',
    headers: { 'Prefer': 'resolution=merge-duplicates' },
    body: JSON.stringify({
      config_key: key,
      config_value: value,
      updated_by: actor || 'Super Admin',
      updated_at: new Date().toISOString()
    })
  });
  return Boolean(r && r.ok);
}

async function getAllStudentRecipientsForBroadcast(extraEmailsRaw = '', includeBrevoContacts = false) {
  const byEmail = new Map();
  const add = (email, name, source, courseRaw = '', phoneRaw = '') => {
    if (!isRealEmail(email)) return;
    const e = String(email).trim().toLowerCase();
    const cleanCourse = sanitizeText(courseRaw || '', 90);
    const courseKey = cleanCourse ? normalizeCourseKey(cleanCourse) : '';
    const cleanPhone = sanitizeText(phoneRaw || '', 30);
    const existing = byEmail.get(e);
    if (!existing) {
      byEmail.set(e, {
        email: e,
        name: sanitizeText(name || 'Valued Student', 80) || 'Valued Student',
        source: source || 'Supabase',
        course: cleanCourse || 'Complete Analytics Suite',
        courseKey: courseKey || 'complete_package',
        phone: cleanPhone
      });
    } else {
      if ((!existing.courseKey || existing.courseKey === 'complete_package') && courseKey) {
        existing.course = cleanCourse;
        existing.courseKey = courseKey;
      }
      if (!existing.phone && cleanPhone) {
        existing.phone = cleanPhone;
      }
    }
  };

  const [stuRes, acRes, ordRes] = await Promise.all([
    sbFetch('students?select=full_name,registered_email,enrolled_course,phone&limit=1000').catch(() => null),
    sbFetch('access_codes?select=label,student_email,course_name&limit=1000').catch(() => null),
    sbFetch('orders?select=customer_name,student_name,customer_email,student_email,course_name,customer_phone,phone&limit=1000').catch(() => null)
  ]);

  if (stuRes && stuRes.ok) {
    (await stuRes.json().catch(() => [])).forEach(r => add(r.registered_email, r.full_name, 'Supabase Student', r.enrolled_course, r.phone));
  }
  if (acRes && acRes.ok) {
    (await acRes.json().catch(() => [])).forEach(r => add(r.student_email, String(r.label || '').replace(/^Pass\s*-\s*/i, ''), 'Access Code', r.course_name));
  }
  if (ordRes && ordRes.ok) {
    (await ordRes.json().catch(() => [])).forEach(r => add(r.customer_email || r.student_email, r.customer_name || r.student_name, 'Course Order', r.course_name, r.customer_phone || r.phone));
  }

  // Optional: merge Brevo CRM Contacts (past 2026 signups/students)
  if (includeBrevoContacts && BREVO_API_KEY) {
    try {
      const cRes = await fetch('https://api.brevo.com/v3/contacts?limit=250', {
        headers: { 'accept': 'application/json', 'api-key': BREVO_API_KEY },
        signal: AbortSignal.timeout(7000)
      });
      if (cRes.ok) {
        const cData = await cRes.json().catch(() => ({}));
        (Array.isArray(cData.contacts) ? cData.contacts : []).forEach(c => {
          if (c && c.email && !c.emailBlacklisted) {
            add(c.email, c.attributes?.FIRSTNAME || c.attributes?.NAME || 'Valued Student', 'Brevo CRM');
          }
        });
      }
    } catch (_) {}
  }

  // Merge any extra emails pasted by Emmanuel (supports "Name <email>" or plain emails separated by comma/newline)
  String(extraEmailsRaw || '').split(/[\n,;]+/).map(s => s.trim()).filter(Boolean).forEach(entry => {
    const m = entry.match(/^(.*?)\s*<([^>]+)>$/);
    if (m) add(m[2], m[1], 'Extra List');
    else add(entry, 'Valued Student', 'Extra List');
  });

  // Always include Emmanuel so he receives his own copy at midnight
  if (SUPER_ADMIN_EMAIL) add(SUPER_ADMIN_EMAIL, 'Emmanuel Iheomamere', 'Admin Copy');
  return Array.from(byEmail.values());
}

function buildNewYear2027Html(studentName, subject, rawMessage, options = {}) {
  const safeName = escapeHtml(studentName || 'Valued Student');
  const paragraphs = String(rawMessage || DEFAULT_NEW_YEAR_2027.message)
    .split(/\n{2,}/)
    .map(p => `<p style="font-size:15px; line-height:1.75; color:#1e293b; margin:0 0 14px;">${escapeHtml(p.trim()).replace(/\n/g, '<br/>')}</p>`)
    .join('');
  const careerHtml = options.includeJobLinks === false
    ? ''
    : buildCourseCareerLinksHtml(options.courseKey || 'complete_package', options.customJobLinks || '');

  return {
    subject: sanitizeText(subject || DEFAULT_NEW_YEAR_2027.subject, 160),
    html: `
      <!DOCTYPE html>
      <html><body style="font-family:'Segoe UI',Arial,sans-serif; background:#f8fafc; color:#0f172a; margin:0; padding:20px;">
        <div style="max-width:620px; margin:0 auto; background:#ffffff; border-radius:18px; border:1px solid #e2e8f0; overflow:hidden; box-shadow:0 14px 36px rgba(10,10,94,0.12);">
          <div style="background:linear-gradient(135deg,#07073e 0%,#0A0A5E 55%,#0E9AA7 100%); color:#ffffff; padding:34px 28px; text-align:center;">
            ${GREACH_EMAIL_LOGO_PILL_CENTER}
            <div style="display:inline-block; background:rgba(250,204,21,0.2); border:1px solid rgba(250,204,21,0.55); color:#fde047; padding:5px 14px; border-radius:999px; font-size:11px; font-weight:800; letter-spacing:1.4px; text-transform:uppercase;">Happy New Year 2027</div>
            <h1 style="margin:12px 0 6px; font-size:28px; line-height:1.2;">Thank You for an Incredible 2026!</h1>
            <p style="margin:0; font-size:14px; color:#cbd5e1;">Greach Impact Academy &bull; Wishing You Growth &amp; Breakthroughs in 2027</p>
          </div>
          <div style="padding:30px 28px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#f8fafc 0%,#ecfeff 100%); border:1.5px solid #cbd5e1; border-left:4px solid #0A0A5E; border-radius:14px; margin:0 0 22px; overflow:hidden;">
              <tr>
                <td width="126" valign="middle" style="padding:14px 0 14px 14px;">
                  <img src="${FOUNDER_PHOTO_URL}" alt="Emmanuel Iheomamere — Founder, Greach Impact Academy" width="110" style="display:block; width:110px; height:auto; border-radius:12px; border:2.5px solid #0E9AA7; box-shadow:0 6px 16px rgba(10,10,94,0.16);" />
                </td>
                <td valign="middle" style="padding:14px 16px;">
                  <div style="font-size:10.5px; font-weight:800; color:#0E9AA7; text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">Personal Note from Your Founder</div>
                  <div style="font-size:17px; font-weight:800; color:#0A0A5E; margin-bottom:2px;">Emmanuel Iheomamere</div>
                  <div style="font-size:12.5px; font-weight:600; color:#475569; margin-bottom:8px;">Founder &amp; Lead Instructor &bull; Greach Impact Academy</div>
                  <div style="font-size:12.5px; font-style:italic; color:#334155; line-height:1.5;">&ldquo;Thank you for trusting us with your growth in 2026. Here is to an extraordinary, career-defining 2027!&rdquo;</div>
                </td>
              </tr>
            </table>
            <p style="font-size:16px; margin:0 0 16px; color:#0A0A5E;">Dear <strong>${safeName}</strong>,</p>
            ${paragraphs}
            ${careerHtml}
            <div style="background:#f0fdf4; border-left:4px solid #107C41; border-radius:10px; padding:16px 18px; margin:22px 0; font-size:13.5px; color:#1e293b;">
              <strong>Your 2027 Head Start:</strong> Your Lifetime Classroom Access is always open whenever you want to revisit your studios, download datasets, or watch class replays.
            </div>
            <div style="text-align:center; margin:24px 0 10px;">
              <a href="https://greachimpact.com/classroom" style="display:inline-block; background:#0A0A5E; color:#ffffff !important; text-decoration:none; font-weight:800; padding:14px 30px; border-radius:999px; font-size:14px;">Visit Your Classroom Portal &rarr;</a>
            </div>
          </div>
          <div style="background:#f8fafc; padding:14px; text-align:center; font-size:12px; color:#94a3b8; border-top:1px solid #e2e8f0;">
            Greach Impact Academy &bull; help@greachimpact.com &bull; https://greachimpact.com
          </div>
        </div>
      </body></html>
    `
  };
}

function buildCareerJobsEmailHtml(studentName, courseKey, customJobLinksRaw = '') {
  const safeName = escapeHtml(studentName || 'Valued Student');
  const hub = COURSE_CAREER_HUBS[courseKey] || COURSE_CAREER_HUBS.complete_package;
  return {
    subject: `Career & Job Opportunities (Nigeria & Global) — ${hub.trackTitle}`,
    html: `
      <!DOCTYPE html>
      <html><body style="font-family:'Segoe UI',Arial,sans-serif; background:#f8fafc; color:#0f172a; margin:0; padding:20px;">
        <div style="max-width:620px; margin:0 auto; background:#ffffff; border-radius:18px; border:1px solid #e2e8f0; overflow:hidden; box-shadow:0 12px 32px rgba(10,10,94,0.1);">
          <div style="background:linear-gradient(135deg,#0A0A5E 0%,#0E9AA7 100%); color:#ffffff; padding:30px 26px; text-align:center;">
            ${GREACH_EMAIL_LOGO_PILL_CENTER}
            <div style="display:inline-block; background:rgba(255,255,255,0.18); color:#ffffff; padding:4px 12px; border-radius:999px; font-size:11px; font-weight:800; letter-spacing:1.2px; text-transform:uppercase;">Greach Impact Career Desk</div>
            <h1 style="margin:10px 0 4px; font-size:23px; line-height:1.25;">Live Job &amp; Recruitment Opportunities for Your Track</h1>
            <p style="margin:0; font-size:13px; color:#dbeafe;">Curated Nigeria &amp; Worldwide Remote Roles &bull; ${escapeHtml(hub.trackTitle)}</p>
          </div>
          <div style="padding:26px;">
            <p style="font-size:15px; margin:0 0 12px; color:#0A0A5E;">Dear <strong>${safeName}</strong>,</p>
            <p style="font-size:14px; line-height:1.68; color:#334155;">As part of our commitment to your career success at <strong>Greach Impact Academy</strong>, here are direct live recruitment boards filtered specifically for your training track (<strong>${escapeHtml(hub.trackTitle)}</strong>) across both Nigeria and global remote employers:</p>
            ${buildCourseCareerLinksHtml(courseKey, customJobLinksRaw)}
            <div style="text-align:center; margin:22px 0 8px;">
              <a href="https://greachimpact.com/classroom" style="display:inline-block; background:#107C41; color:#ffffff !important; text-decoration:none; font-weight:800; padding:13px 28px; border-radius:999px; font-size:14px;">Refresh Your Skills in Classroom Portal &rarr;</a>
            </div>
          </div>
          <div style="background:#f8fafc; padding:14px; text-align:center; font-size:12px; color:#94a3b8; border-top:1px solid #e2e8f0;">
            Greach Impact Academy &bull; help@greachimpact.com &bull; https://greachimpact.com
          </div>
        </div>
      </body></html>
    `
  };
}

async function dispatchNewYear2027Broadcast({ scheduledAt = null, testOnlyEmail = null } = {}) {
  if (!BREVO_API_KEY) return { success: false, error: 'BREVO_API_KEY is not configured.' };
  const savedCfg = await readSiteConfigValue('new_year_2027_campaign', {});
  const cfg = { ...DEFAULT_NEW_YEAR_2027, ...(savedCfg && typeof savedCfg === 'object' ? savedCfg : {}) };

  const senderObj = {
    name: (process.env.BREVO_SENDER_NAME || 'Emmanuel from Greach Impact Academy').trim(),
    email: (process.env.BREVO_SENDER_EMAIL || 'greachimpact@gmail.com').trim()
  };

  if (testOnlyEmail) {
    const mail = buildNewYear2027Html('Emmanuel Iheomamere', '[PREVIEW] ' + cfg.subject, cfg.message, {
      courseKey: 'excel_beginners',
      includeJobLinks: cfg.includeJobLinks !== false,
      customJobLinks: cfg.customJobLinks || ''
    });
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'accept': 'application/json', 'api-key': BREVO_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({
        sender: senderObj,
        replyTo: { email: 'help@greachimpact.com', name: 'Greach Impact Academy' },
        to: [{ email: testOnlyEmail, name: 'Emmanuel Iheomamere' }],
        subject: mail.subject,
        htmlContent: mail.html
      }),
      signal: AbortSignal.timeout(10000)
    });
    const d = await r.json().catch(() => ({}));
    return { success: r.ok, testSentTo: testOnlyEmail, messageId: d.messageId || null, error: r.ok ? null : (d.message || `HTTP ${r.status}`) };
  }

  const recipients = await getAllStudentRecipientsForBroadcast(cfg.extraEmails, cfg.includeBrevoContacts !== false);
  const batch = recipients.slice(0, 250);
  let sent = 0;
  let skipped = 0;
  let failed = 0;
  let lastError = null;

  for (const rec of batch) {
    const idemKey = `ny2027_${rec.email}`;
    const claimRes = await sbFetch('email_notifications', {
      method: 'POST',
      headers: { 'Prefer': 'return=representation' },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        notification_type: scheduledAt ? 'new_year_2027_scheduled' : 'new_year_2027',
        recipient_email: rec.email,
        recipient_name: rec.name,
        status: 'pending',
        idempotency_key: idemKey,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
    });
    if (!claimRes.ok) {
      const et = await claimRes.text().catch(() => '');
      if (et.includes('23505') || et.includes('duplicate')) {
        skipped++;
        continue;
      }
    }
    const claimRows = claimRes.ok ? await claimRes.json().catch(() => []) : [];
    const notifId = claimRows[0]?.id || null;

    const mail = buildNewYear2027Html(rec.name, cfg.subject, cfg.message, {
      courseKey: rec.courseKey || 'complete_package',
      includeJobLinks: cfg.includeJobLinks !== false,
      customJobLinks: cfg.customJobLinks || ''
    });
    const payload = {
      sender: senderObj,
      replyTo: { email: 'help@greachimpact.com', name: 'Greach Impact Academy' },
      to: [{ email: rec.email, name: rec.name }],
      subject: mail.subject,
      htmlContent: mail.html
    };
    if (scheduledAt) {
      payload.scheduledAt = scheduledAt;
    }

    try {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'accept': 'application/json', 'api-key': BREVO_API_KEY, 'content-type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(9000)
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok) {
        sent++;
        if (notifId) {
          await sbFetch(`email_notifications?id=eq.${encodeURIComponent(notifId)}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: 'sent', provider_message_id: d.messageId || null, sent_at: new Date().toISOString(), updated_at: new Date().toISOString() })
          }).catch(() => {});
        }
      } else {
        failed++;
        lastError = d?.message || `HTTP ${r.status}`;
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
    totalRecipients: recipients.length,
    sent,
    skipped,
    failed,
    scheduledAt: scheduledAt || 'immediate',
    ...(lastError ? { lastError } : {})
  };
}

async function sendInstructorPrepAndActivitiesDigest(forceSend = false) {
  if (!BREVO_API_KEY) return { success: false, error: 'BREVO_API_KEY is not configured.' };
  const targetEmail = SUPER_ADMIN_EMAIL || 'emmanuel@greachimpact.com';
  const watNow = new Date(Date.now() + 60 * 60 * 1000);
  const todayYmd = watNow.toISOString().slice(0, 10);
  const todayMidnight = Date.parse(todayYmd + 'T00:00:00Z');

  const [schedules, rawActivities, ordRes, qaThreads, capRes, finTrkRes] = await Promise.all([
    loadAllCourseSchedules(),
    readSiteConfigValue('instructor_activities', []),
    sbFetch('orders?status=eq.pending_verification&select=order_reference,customer_name,course_name,amount_paid,currency&limit=20').catch(() => null),
    readSiteConfigValue('lesson_qa_threads', []),
    sbFetch('project_submissions?select=id,student_name,status&limit=50').catch(() => null),
    sbFetch('finance_fund_trackers?status=neq.done&select=title,target_amount,funded_amount,due_date&limit=20').catch(() => null)
  ]);

  // 1. Upcoming Classes to Prepare For (next 14 days, highlighting TODAY & TOMORROW)
  const upcomingClasses = [];
  for (const [ck, sch] of Object.entries(schedules)) {
    if (!COURSE_META[ck]) continue;
    const startYmd = parseScheduleDateToYmd(sch.startDate);
    if (!startYmd) continue;
    const diffDays = Math.round((Date.parse(startYmd + 'T00:00:00Z') - todayMidnight) / 86400000);
    if (diffDays >= 0 && diffDays <= 14) {
      upcomingClasses.push({
        courseKey: ck,
        label: COURSE_META[ck].label,
        startDate: sch.startDate,
        timeSlot: sch.timeSlot || 'Scheduled WAT Session',
        diffDays,
        checklist: COURSE_META[ck].checklist
      });
    }
  }
  upcomingClasses.sort((a, b) => a.diffDays - b.diffDays);

  // 2. Personal Activities / Prep Reminders
  const activities = (Array.isArray(rawActivities) ? rawActivities : []).filter(a => a && !a.done);
  activities.sort((a, b) => String(a.dueDate || '9999-12-31').localeCompare(String(b.dueDate || '9999-12-31')));

  // 3. Live Academy Operational Items
  const pendingOrders = (ordRes && ordRes.ok) ? (await ordRes.json().catch(() => [])) : [];
  const unansweredQa = (Array.isArray(qaThreads) ? qaThreads : []).filter(q => q && q.status !== 'answered');
  const allCaps = (capRes && capRes.ok) ? (await capRes.json().catch(() => [])) : [];
  const pendingCaps = (Array.isArray(allCaps) ? allCaps : []).filter(c => c && !/approved|graded|passed/i.test(String(c.status || '')));
  const pendingFunds = (finTrkRes && finTrkRes.ok) ? (await finTrkRes.json().catch(() => [])) : [];

  const hasAnything = upcomingClasses.length > 0 || activities.length > 0 || pendingOrders.length > 0 || unansweredQa.length > 0 || pendingCaps.length > 0 || pendingFunds.length > 0;
  if (!forceSend && !hasAnything) {
    return { success: true, skipped: true, reason: 'No upcoming classes or pending activities today.' };
  }

  const classRowsHtml = upcomingClasses.length
    ? upcomingClasses.map(c => {
        const badge = c.diffDays === 0
          ? '<span style="background:#dc2626;color:#fff;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;">TODAY</span>'
          : (c.diffDays === 1
            ? '<span style="background:#d97706;color:#fff;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;">TOMORROW</span>'
            : `<span style="background:#0284c7;color:#fff;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;">IN ${c.diffDays} DAYS</span>`);
        return `<tr>
          <td style="padding:10px; border-bottom:1px solid #e2e8f0;"><strong>${escapeHtml(c.label)}</strong><div style="font-size:12px; color:#64748b; margin-top:2px;">Prep: ${escapeHtml(c.checklist)}</div></td>
          <td style="padding:10px; border-bottom:1px solid #e2e8f0; white-space:nowrap;"><strong>${escapeHtml(c.startDate)}</strong><div style="font-size:12px; color:#475569;">${escapeHtml(c.timeSlot)}</div></td>
          <td style="padding:10px; border-bottom:1px solid #e2e8f0; text-align:right;">${badge}</td>
        </tr>`;
      }).join('')
    : '<tr><td colspan="3" style="padding:12px; color:#64748b; text-align:center;">No dated cohort launches in the next 14 days. Update your dates anytime in Course Schedules.</td></tr>';

  const activityRowsHtml = activities.length
    ? activities.slice(0, 15).map(a => {
        const isOverdue = a.dueDate && a.dueDate < todayYmd;
        const isToday = a.dueDate === todayYmd;
        const tagColor = isOverdue ? '#dc2626' : (isToday ? '#d97706' : '#0E9AA7');
        return `<tr>
          <td style="padding:9px 10px; border-bottom:1px solid #e2e8f0;"><strong>${escapeHtml(a.title)}</strong>${a.notes ? `<div style="font-size:12px;color:#64748b;">${escapeHtml(a.notes)}</div>` : ''}</td>
          <td style="padding:9px 10px; border-bottom:1px solid #e2e8f0; font-size:12px; color:#475569;">${escapeHtml(a.category || 'Class Prep')}</td>
          <td style="padding:9px 10px; border-bottom:1px solid #e2e8f0; text-align:right; white-space:nowrap; font-weight:700; color:${tagColor};">${escapeHtml(a.dueDate || 'Flexible')}${a.dueTime ? ' · ' + escapeHtml(a.dueTime) : ''}${isOverdue ? ' (OVERDUE)' : ''}</td>
        </tr>`;
      }).join('')
    : '<tr><td colspan="3" style="padding:12px; color:#64748b; text-align:center;">No custom personal reminders pending. Add tasks in Admin → Brevo &amp; Emails → My Daily Activities!</td></tr>';

  const subjectPrefix = upcomingClasses.some(c => c.diffDays === 0)
    ? 'CLASS TODAY + Prep Digest'
    : (upcomingClasses.some(c => c.diffDays === 1) ? 'Class Tomorrow + Prep Digest' : 'Daily Instructor Prep & Activities Digest');

  const html = `
    <!DOCTYPE html>
    <html><body style="font-family:'Segoe UI',Arial,sans-serif; background:#f8fafc; color:#0f172a; margin:0; padding:20px;">
      <div style="max-width:660px; margin:0 auto; background:#ffffff; border-radius:16px; border:1px solid #e2e8f0; overflow:hidden; box-shadow:0 10px 28px rgba(10,10,94,0.08);">
        <div style="background:linear-gradient(135deg,#0A0A5E,#0E9AA7); color:#ffffff; padding:24px 28px;">
          ${GREACH_EMAIL_LOGO_PILL_LEFT}
          <div style="font-size:11px; text-transform:uppercase; letter-spacing:1.2px; color:#7ee8f5; font-weight:800;">Greach Impact Daily Briefing</div>
          <h2 style="margin:6px 0 4px; font-size:22px;">Instructor Class Prep &amp; Activities Reminder</h2>
          <p style="margin:0; font-size:13px; color:#dbeafe;">Good morning Emmanuel &bull; Date: <strong>${todayYmd} (WAT)</strong></p>
        </div>
        <div style="padding:24px 28px;">
          <h3 style="margin:0 0 10px; font-size:15px; color:#0A0A5E; border-bottom:2px solid #0A0A5E; padding-bottom:6px;">1. Upcoming Classes to Prepare For (Date &amp; Time)</h3>
          <table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px; border-collapse:collapse; margin-bottom:20px;">
            <thead><tr style="background:#f1f5f9; text-align:left;"><th style="padding:8px 10px;">Course &amp; Prep</th><th style="padding:8px 10px;">Date &amp; Time</th><th style="padding:8px 10px; text-align:right;">Countdown</th></tr></thead>
            <tbody>${classRowsHtml}</tbody>
          </table>

          <h3 style="margin:0 0 10px; font-size:15px; color:#0A0A5E; border-bottom:2px solid #0E9AA7; padding-bottom:6px;">2. Your Activities &amp; Tasks Checklist (${activities.length} Open)</h3>
          <table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px; border-collapse:collapse; margin-bottom:20px;">
            <thead><tr style="background:#f1f5f9; text-align:left;"><th style="padding:8px 10px;">Activity</th><th style="padding:8px 10px;">Category</th><th style="padding:8px 10px; text-align:right;">Due Date / Time</th></tr></thead>
            <tbody>${activityRowsHtml}</tbody>
          </table>

          <h3 style="margin:0 0 10px; font-size:15px; color:#0A0A5E; border-bottom:2px solid #f59e0b; padding-bottom:6px;">3. Live Academy Attention Items</h3>
          <ul style="font-size:13.5px; line-height:1.75; color:#334155; padding-left:18px; margin:0 0 20px;">
            <li><strong>Pending Bank Transfers to Verify:</strong> ${pendingOrders.length}</li>
            <li><strong>Unanswered Student Q&amp;A Threads:</strong> ${unansweredQa.length}</li>
            <li><strong>Pending Capstone Submissions to Grade:</strong> ${pendingCaps.length}</li>
            <li><strong>Active Finance Fund / Bill Trackers:</strong> ${pendingFunds.length}</li>
          </ul>

          <div style="text-align:center; margin:20px 0 8px;">
            <a href="https://greachimpact.com/admin.html" style="display:inline-block; background:#0A0A5E; color:#ffffff !important; text-decoration:none; font-weight:800; padding:12px 26px; border-radius:999px; font-size:14px; margin-right:8px;">Open Admin Console &rarr;</a>
            <a href="https://greachimpact.com/classroom/lecturer.html" style="display:inline-block; background:#0E9AA7; color:#ffffff !important; text-decoration:none; font-weight:800; padding:12px 22px; border-radius:999px; font-size:14px;">Open Lecturer Workbench &rarr;</a>
          </div>
        </div>
        <div style="background:#f8fafc; padding:12px; text-align:center; font-size:11px; color:#94a3b8; border-top:1px solid #e2e8f0;">
          Greach Impact Academy &bull; Automated Daily 8:00 AM WAT Instructor Prep Digest
        </div>
      </div>
    </body></html>
  `;

  const senderObj = {
    name: (process.env.BREVO_SENDER_NAME || 'Greach Impact Academy').trim(),
    email: (process.env.BREVO_SENDER_EMAIL || 'greachimpact@gmail.com').trim()
  };

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'accept': 'application/json', 'api-key': BREVO_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({
      sender: senderObj,
      replyTo: { email: 'emmanuel@greachimpact.com', name: 'Emmanuel Iheomamere' },
      to: [{ email: targetEmail, name: 'Emmanuel Iheomamere' }],
      subject: `${subjectPrefix} — ${todayYmd}`,
      htmlContent: html
    }),
    signal: AbortSignal.timeout(10000)
  });
  const d = await r.json().catch(() => ({}));
  return {
    success: r.ok,
    recipient: targetEmail,
    upcomingClassesCount: upcomingClasses.length,
    openActivitiesCount: activities.length,
    messageId: d.messageId || null,
    error: r.ok ? null : (d.message || `HTTP ${r.status}`)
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

      const instructorDigest = await sendInstructorPrepAndActivitiesDigest(false).catch(e => ({ success: false, error: e.message }));

      return res.status(200).json({
        success: true,
        todayWat: todayYmd,
        checkedCourses: Object.keys(schedules).length,
        dispatches: report,
        instructorDigest
      });
    } catch (err) {
      console.error('[API Class Reminders Cron Error]:', err);
      return res.status(500).json({ success: false, error: err.message || 'Class reminders cron failed.' });
    }
  }

  // =========================================================================
  // 1B. AUTOMATED NEW YEAR 2027 MIDNIGHT CRON (Dec 31 23:00 UTC = Jan 1 00:00 WAT)
  // =========================================================================
  if (action === 'cron_new_year_2027') {
    const isCron = verifyCronRequest(req);
    const actor = isCron ? { role: 'cron' } : await verifyLecturerOrSuperAdmin(req);
    if (!isCron && !actor) {
      return res.status(401).json({ success: false, error: 'Unauthorized New Year cron invocation.' });
    }
    const savedCfg = await readSiteConfigValue('new_year_2027_campaign', DEFAULT_NEW_YEAR_2027);
    if (isCron && savedCfg && savedCfg.enabled === false) {
      return res.status(200).json({ success: true, skipped: true, reason: 'New Year 2027 campaign disabled in Admin.' });
    }
    const result = await dispatchNewYear2027Broadcast({ scheduledAt: null });
    return res.status(result.success ? 200 : 502).json(result);
  }

  // =========================================================================
  // 1C. SUPER ADMIN: NEW YEAR 2027 CAMPAIGN + INSTRUCTOR PREP ACTIVITIES CRUD
  // =========================================================================
  if (['get_campaign_and_activities', 'save_new_year_2027', 'test_new_year_2027', 'schedule_new_year_2027_brevo', 'send_career_jobs_blast', 'send_instructor_digest', 'add_activity', 'toggle_activity_done', 'delete_activity'].includes(action)) {
    const actor = await verifyLecturerOrSuperAdmin(req);
    if (!actor || actor.role !== 'super_admin') {
      return res.status(403).json({ success: false, error: 'Verified Super Administrator session required.' });
    }
    const body = req.body || {};

    if (action === 'get_campaign_and_activities') {
      const savedCfg = await readSiteConfigValue('new_year_2027_campaign', {});
      const campaign = { ...DEFAULT_NEW_YEAR_2027, ...(savedCfg && typeof savedCfg === 'object' ? savedCfg : {}) };
      const activities = await readSiteConfigValue('instructor_activities', []);
      const recipients = await getAllStudentRecipientsForBroadcast(campaign.extraEmails, campaign.includeBrevoContacts !== false);
      return res.status(200).json({
        success: true,
        campaign,
        recipientCount: recipients.length,
        recipients,
        activities: Array.isArray(activities) ? activities : []
      });
    }

    if (action === 'save_new_year_2027') {
      const existing = await readSiteConfigValue('new_year_2027_campaign', {});
      const updated = {
        ...DEFAULT_NEW_YEAR_2027,
        ...(existing && typeof existing === 'object' ? existing : {}),
        enabled: body.enabled !== false,
        subject: sanitizeText(body.subject || DEFAULT_NEW_YEAR_2027.subject, 160),
        message: String(body.message || DEFAULT_NEW_YEAR_2027.message).trim().slice(0, 4000),
        extraEmails: String(body.extraEmails || '').trim().slice(0, 8000),
        includeBrevoContacts: body.includeBrevoContacts !== false,
        includeJobLinks: body.includeJobLinks !== false,
        customJobLinks: String(body.customJobLinks || '').trim().slice(0, 4000),
        scheduledAtIso: '2027-01-01T00:00:00+01:00'
      };
      const saved = await writeSiteConfigValue('new_year_2027_campaign', updated, actor.email);
      const recipients = await getAllStudentRecipientsForBroadcast(updated.extraEmails, updated.includeBrevoContacts);
      return res.status(saved ? 200 : 500).json({ success: saved, campaign: updated, recipientCount: recipients.length, recipients });
    }

    if (action === 'test_new_year_2027') {
      const result = await dispatchNewYear2027Broadcast({ testOnlyEmail: SUPER_ADMIN_EMAIL || 'emmanuel@greachimpact.com' });
      return res.status(result.success ? 200 : 502).json(result);
    }

    if (action === 'schedule_new_year_2027_brevo') {
      // Exact 12:00 AM WAT on Jan 1, 2027 using Brevo's native scheduledAt (up to 72h ahead)
      const targetIso = '2027-01-01T00:00:00+01:00';
      const targetMs = Date.parse(targetIso);
      const useScheduled = Number.isFinite(targetMs) && (targetMs - Date.now() > 5 * 60 * 1000) && (targetMs - Date.now() <= 71 * 3600 * 1000);
      const result = await dispatchNewYear2027Broadcast({ scheduledAt: useScheduled ? targetIso : null });
      return res.status(result.success ? 200 : 502).json({
        ...result,
        message: result.sent > 0
          ? `Queued ${result.sent} New Year 2027 email(s) ${useScheduled ? 'for exact delivery at 12:00 AM WAT (Jan 1, 2027)' : 'immediately'}!`
          : (result.skipped > 0 ? 'All recipients are already scheduled for New Year 2027 (zero duplicates).' : (result.lastError || 'Could not queue broadcast.'))
      });
    }

    if (action === 'send_career_jobs_blast') {
      if (!BREVO_API_KEY) return res.status(503).json({ success: false, error: 'BREVO_API_KEY is not configured.' });
      const savedCfg = await readSiteConfigValue('new_year_2027_campaign', {});
      const cfg = { ...DEFAULT_NEW_YEAR_2027, ...(savedCfg && typeof savedCfg === 'object' ? savedCfg : {}) };
      const recipients = await getAllStudentRecipientsForBroadcast(cfg.extraEmails, cfg.includeBrevoContacts !== false);
      const batch = recipients.slice(0, 200);
      const senderObj = {
        name: (process.env.BREVO_SENDER_NAME || 'Greach Impact Academy').trim(),
        email: (process.env.BREVO_SENDER_EMAIL || 'greachimpact@gmail.com').trim()
      };
      let sent = 0;
      let failed = 0;
      let lastError = null;
      for (const rec of batch) {
        const mail = buildCareerJobsEmailHtml(rec.name, rec.courseKey || 'complete_package', cfg.customJobLinks || '');
        try {
          const r = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: { 'accept': 'application/json', 'api-key': BREVO_API_KEY, 'content-type': 'application/json' },
            body: JSON.stringify({
              sender: senderObj,
              replyTo: { email: 'help@greachimpact.com', name: 'Greach Impact Career Support' },
              to: [{ email: rec.email, name: rec.name }],
              subject: mail.subject,
              htmlContent: mail.html
            }),
            signal: AbortSignal.timeout(9000)
          });
          if (r.ok) sent++;
          else {
            failed++;
            const d = await r.json().catch(() => ({}));
            lastError = d?.message || `HTTP ${r.status}`;
          }
        } catch (err) {
          failed++;
          lastError = err.message;
        }
      }
      return res.status(sent > 0 || failed === 0 ? 200 : 502).json({
        success: sent > 0 || failed === 0,
        totalRecipients: recipients.length,
        sent,
        failed,
        message: sent > 0 ? `Sent course-matched Nigeria & Global job recruitment links to ${sent} student(s)!` : (lastError || 'No emails sent.')
      });
    }

    if (action === 'send_instructor_digest') {
      const result = await sendInstructorPrepAndActivitiesDigest(true);
      return res.status(result.success ? 200 : 502).json(result);
    }

    if (action === 'add_activity') {
      const title = sanitizeText(body.title || '', 160);
      if (!title || title.length < 2) return res.status(400).json({ success: false, error: 'Activity title is required.' });
      const list = await readSiteConfigValue('instructor_activities', []);
      const arr = Array.isArray(list) ? list.slice() : [];
      arr.unshift({
        id: 'act_' + Date.now() + '_' + crypto.randomBytes(2).toString('hex'),
        title,
        category: sanitizeText(body.category || 'Class Prep', 50),
        dueDate: /^\d{4}-\d{2}-\d{2}$/.test(String(body.dueDate || '')) ? String(body.dueDate) : '',
        dueTime: sanitizeText(body.dueTime || '', 25),
        notes: sanitizeText(body.notes || '', 300),
        done: false,
        createdAt: new Date().toISOString()
      });
      const saved = await writeSiteConfigValue('instructor_activities', arr.slice(0, 150), actor.email);
      return res.status(saved ? 200 : 500).json({ success: saved, activities: arr.slice(0, 150) });
    }

    if (action === 'toggle_activity_done') {
      const id = sanitizeText(body.id || '', 60);
      const list = await readSiteConfigValue('instructor_activities', []);
      const arr = (Array.isArray(list) ? list : []).map(a => {
        if (!a || a.id !== id) return a;
        const nextDone = !a.done;
        return { ...a, done: nextDone, completedAt: nextDone ? new Date().toISOString() : null };
      });
      const saved = await writeSiteConfigValue('instructor_activities', arr, actor.email);
      return res.status(saved ? 200 : 500).json({ success: saved, activities: arr });
    }

    if (action === 'delete_activity') {
      const id = sanitizeText(body.id || '', 60);
      const list = await readSiteConfigValue('instructor_activities', []);
      const arr = (Array.isArray(list) ? list : []).filter(a => a && a.id !== id);
      const saved = await writeSiteConfigValue('instructor_activities', arr, actor.email);
      return res.status(saved ? 200 : 500).json({ success: saved, activities: arr });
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
