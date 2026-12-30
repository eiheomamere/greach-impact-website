// Vercel Serverless API: /api/finance
// Greach Impact Academy — Executive Financial & Stewardship Command Center API
// Handles:
//   - Super Admin MFA-verified Financial Ledger (Income, Expenses, Stewardship Allocations, Fund Trackers, Budgets)
//   - Auto-syncing confirmed course registration revenue from public.orders
//   - 1-Click "Mark Done" for Tithe (10%), Kingdom Investment (20%), Tax, Bills & Custom Fund Trackers
//   - Automated Weekly (Sunday), Monthly (1st), and Friday Tithe/Kingdom Reminder Emails via Vercel Cron + Brevo SMTP

import crypto from 'crypto';

const GREACH_LOGO_URL = 'https://greachimpact.com/images/greach-logo.jpg';
const GREACH_EMAIL_LOGO_PILL_LEFT = `<div style="display:inline-block; background:#ffffff; border-radius:12px; padding:5px 10px; margin-bottom:10px; box-shadow:0 4px 12px rgba(0,0,0,0.18);"><img src="${GREACH_LOGO_URL}" alt="Greach Impact Academy" width="70" style="display:block; width:70px; height:auto;" /></div>`;

const isExplicitStaging = process.env.APP_ENV === 'staging' || process.env.STAGING === 'true';
const SUPABASE_URL = (isExplicitStaging ? process.env.STAGING_SUPABASE_URL : process.env.SUPABASE_URL || '').trim();
const SUPABASE_SERVICE_ROLE_KEY = (isExplicitStaging ? process.env.STAGING_SUPABASE_SERVICE_ROLE_KEY : process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const AUTH_SECRET = (isExplicitStaging ? process.env.STAGING_AUTH_SECRET : process.env.AUTH_SECRET || '').trim();
const SUPER_ADMIN_EMAIL = (isExplicitStaging ? process.env.STAGING_ADMIN_EMAIL : process.env.ADMIN_EMAIL || '').toLowerCase().trim();
const BREVO_API_KEY = (isExplicitStaging ? process.env.STAGING_BREVO_API_KEY : process.env.BREVO_API_KEY || '').trim();
const CRON_SECRET = (process.env.CRON_SECRET || '').trim();

const DEFAULT_EXPENSE_CATEGORIES = [
  { key: 'salaries', label: 'Salaries & Staff Stipends', icon: 'fa-users' },
  { key: 'maintenance', label: 'Maintenance & Repairs', icon: 'fa-tools' },
  { key: 'house_bill', label: 'House Bill / Rent', icon: 'fa-home' },
  { key: 'internet', label: 'Internet & Data', icon: 'fa-wifi' },
  { key: 'light', label: 'Light / Electricity / Fuel', icon: 'fa-bolt' },
  { key: 'call_credit', label: 'Call / Airtime / Credit', icon: 'fa-phone-alt' },
  { key: 'software_hosting', label: 'Software, Domain & Hosting', icon: 'fa-server' },
  { key: 'marketing', label: 'Marketing & Advertising', icon: 'fa-bullhorn' },
  { key: 'transport', label: 'Transport & Logistics', icon: 'fa-car' },
  { key: 'equipment', label: 'Equipment & Hardware', icon: 'fa-laptop' },
  { key: 'miscellaneous', label: 'Miscellaneous', icon: 'fa-ellipsis-h' },
  { key: 'other_expense', label: 'Other / Custom Expense', icon: 'fa-receipt' }
];

const DEFAULT_INCOME_CATEGORIES = [
  { key: 'course_sales', label: 'Course Registrations (Manual)' },
  { key: 'consulting', label: 'Consulting & Custom Dashboards' },
  { key: 'grants', label: 'Grants & Partnerships' },
  { key: 'sponsorship', label: 'Sponsorships & Support' },
  { key: 'other_income', label: 'Other Income' }
];

const STEWARDSHIP_LABELS = {
  tithe: 'Tithe (10%)',
  kingdom_investment: 'Kingdom Investment (20%)',
  tax: 'Tax Remittance',
  savings: 'Business Reserve / Savings'
};

const CATEGORY_LABEL_MAP = {};
DEFAULT_EXPENSE_CATEGORIES.forEach(c => { CATEGORY_LABEL_MAP[c.key] = c.label; });
DEFAULT_INCOME_CATEGORIES.forEach(c => { CATEGORY_LABEL_MAP[c.key] = c.label; });
Object.assign(CATEGORY_LABEL_MAP, STEWARDSHIP_LABELS, { course_orders_auto: 'Course Orders (Auto-Synced)' });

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

function sanitizeText(val, maxLen = 200) {
  return String(val == null ? '' : val).replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, maxLen);
}

function escapeHtml(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

function fmtNgn(n) {
  const num = Number(n) || 0;
  return '₦' + Math.round(num).toLocaleString('en-NG');
}

function verifyToken(token, secret) {
  if (!token || !secret) return null;
  const parts = String(token).split('.');
  if (parts.length !== 2) return null;
  const [dataStr, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(dataStr).digest('base64url');
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return null;
  }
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

async function verifySuperAdmin(req) {
  if (!AUTH_SECRET || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !SUPER_ADMIN_EMAIL) return null;
  const token = extractBearerToken(req);
  if (!token) return null;
  const payload = verifyToken(token, AUTH_SECRET);
  const isUuid = payload && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(payload.sub || '');
  if (!isUuid || payload.role !== 'super_admin' || payload.mfaVerified !== true) return null;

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
    if (user.app_metadata?.role === 'super_admin' && liveEmail === SUPER_ADMIN_EMAIL) {
      return { ...payload, email: liveEmail };
    }
  } catch (_) {}
  return null;
}

function verifyCronRequest(req) {
  const headers = req.headers || {};
  const authHeader = headers.authorization || headers.Authorization || '';
  if (CRON_SECRET && authHeader === `Bearer ${CRON_SECRET}`) {
    return true;
  }
  return false;
}

async function sbFetch(path, options = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      'apikey': SUPABASE_SERVICE_ROLE_KEY,
      'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    signal: options.signal || AbortSignal.timeout(7500)
  });
  return res;
}

function normalizeOrderAmountNgn(o) {
  const curr = String(o.currency || 'NGN').toUpperCase();
  const amt = Number(o.amount_paid ?? o.amount ?? 0) || 0;
  if (curr === 'NGN') return amt;
  if (Number(o.original_master_price_ngn) > 0) return Number(o.original_master_price_ngn);
  const rate = Number(o.exchange_rate_used ?? o.exchange_rate ?? 0);
  if (amt > 0 && rate > 0) return Math.round(amt / rate);
  return amt;
}

async function loadFinanceState() {
  const [setRes, txRes, trkRes, ordRes] = await Promise.all([
    sbFetch('finance_settings?id=eq.default&select=*'),
    sbFetch('finance_transactions?select=*&order=tx_date.desc,created_at.desc&limit=1000'),
    sbFetch('finance_fund_trackers?select=*&order=created_at.desc&limit=300'),
    sbFetch('orders?status=eq.confirmed&select=order_reference,customer_name,student_name,course_name,amount_paid,amount,currency,original_master_price_ngn,exchange_rate,exchange_rate_used,created_at&order=created_at.desc&limit=500')
  ]);

  const settingsRows = setRes.ok ? await setRes.json() : [];
  const defaultSettings = {
    id: 'default',
    tithe_pct: 10,
    kingdom_pct: 20,
    tax_pct: 7.5,
    savings_pct: 10,
    report_email: SUPER_ADMIN_EMAIL || 'emmanuel@greachimpact.com',
    weekly_report_enabled: true,
    monthly_report_enabled: true,
    stewardship_reminder_enabled: true,
    monthly_budgets: {
      salaries: 150000,
      maintenance: 30000,
      house_bill: 60000,
      internet: 25000,
      light: 35000,
      call_credit: 15000,
      software_hosting: 25000,
      marketing: 30000,
      transport: 20000,
      equipment: 25000,
      miscellaneous: 20000
    }
  };
  const settings = (Array.isArray(settingsRows) && settingsRows[0])
    ? { ...defaultSettings, ...settingsRows[0] }
    : defaultSettings;

  const transactions = txRes.ok ? (await txRes.json()) : [];
  const fundTrackers = trkRes.ok ? (await trkRes.json()) : [];
  const rawOrders = ordRes.ok ? (await ordRes.json()) : [];

  const confirmedOrders = (Array.isArray(rawOrders) ? rawOrders : []).map(o => ({
    id: 'ORD-' + (o.order_reference || Math.random().toString(36).slice(2, 8)),
    tx_date: (o.created_at || new Date().toISOString()).slice(0, 10),
    type: 'income',
    category: 'course_orders_auto',
    title: `Course Order: ${o.course_name || 'Academy Course'} (${o.customer_name || o.student_name || 'Student'})`,
    amount_ngn: normalizeOrderAmountNgn(o),
    currency: o.currency || 'NGN',
    payment_method: 'Verified Course Order',
    status: 'completed',
    source: 'orders_auto'
  }));

  return {
    settings,
    transactions: Array.isArray(transactions) ? transactions : [],
    fundTrackers: Array.isArray(fundTrackers) ? fundTrackers : [],
    confirmedOrders
  };
}

function getDateRange(periodKey, customFrom, customTo) {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const d = now.getUTCDate();
  const endToday = new Date(Date.UTC(y, m, d, 23, 59, 59, 999));

  if (periodKey === 'custom' && customFrom && customTo) {
    return {
      start: new Date(customFrom + 'T00:00:00Z'),
      end: new Date(customTo + 'T23:59:59Z'),
      label: `${customFrom} to ${customTo}`
    };
  }
  if (periodKey === 'week') {
    const start = new Date(Date.UTC(y, m, d - 6, 0, 0, 0));
    return { start, end: endToday, label: `Last 7 Days (${start.toISOString().slice(0, 10)} – ${endToday.toISOString().slice(0, 10)})` };
  }
  if (periodKey === 'prev_month') {
    const start = new Date(Date.UTC(y, m - 1, 1, 0, 0, 0));
    const end = new Date(Date.UTC(y, m, 0, 23, 59, 59, 999));
    return { start, end, label: start.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }) };
  }
  if (periodKey === 'month') {
    const start = new Date(Date.UTC(y, m, 1, 0, 0, 0));
    return { start, end: endToday, label: start.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }) };
  }
  if (periodKey === 'quarter') {
    const qStartMonth = Math.floor(m / 3) * 3;
    const start = new Date(Date.UTC(y, qStartMonth, 1, 0, 0, 0));
    return { start, end: endToday, label: `Q${Math.floor(m / 3) + 1} ${y}` };
  }
  if (periodKey === 'year') {
    const start = new Date(Date.UTC(y, 0, 1, 0, 0, 0));
    return { start, end: endToday, label: `Year ${y}` };
  }
  return { start: new Date('2020-01-01T00:00:00Z'), end: endToday, label: 'All Time' };
}

function computeSummary(state, periodKey = 'month', customFrom = null, customTo = null) {
  const { settings, transactions, confirmedOrders, fundTrackers } = state;
  const range = getDateRange(periodKey, customFrom, customTo);

  const inRange = (dateStr) => {
    const t = new Date((dateStr || '').slice(0, 10) + 'T12:00:00Z').getTime();
    return Number.isFinite(t) && t >= range.start.getTime() && t <= range.end.getTime();
  };

  const manualTx = transactions.filter(t => inRange(t.tx_date));
  const autoOrders = confirmedOrders.filter(o => inRange(o.tx_date));

  let manualIncome = 0;
  let courseOrdersIncome = 0;
  let totalExpenses = 0;
  let pendingExpenses = 0;
  let tithePaid = 0;
  let kingdomPaid = 0;
  let taxPaid = 0;
  let savingsPaid = 0;

  const expenseByCategory = {};
  DEFAULT_EXPENSE_CATEGORIES.forEach(c => { expenseByCategory[c.key] = 0; });
  const incomeByCategory = { course_orders_auto: 0 };
  DEFAULT_INCOME_CATEGORIES.forEach(c => { incomeByCategory[c.key] = 0; });

  autoOrders.forEach(o => {
    const amt = Number(o.amount_ngn) || 0;
    courseOrdersIncome += amt;
    incomeByCategory.course_orders_auto = (incomeByCategory.course_orders_auto || 0) + amt;
  });

  manualTx.forEach(t => {
    const amt = Number(t.amount_ngn) || 0;
    const cat = String(t.category || 'miscellaneous').toLowerCase();
    if (t.type === 'income') {
      if (t.status === 'completed') {
        manualIncome += amt;
        incomeByCategory[cat] = (incomeByCategory[cat] || 0) + amt;
      }
    } else if (t.type === 'expense') {
      if (t.status === 'completed') {
        totalExpenses += amt;
        expenseByCategory[cat] = (expenseByCategory[cat] || 0) + amt;
      } else {
        pendingExpenses += amt;
      }
    } else if (t.type === 'allocation_payment') {
      if (t.status === 'completed') {
        if (cat === 'tithe') tithePaid += amt;
        else if (cat === 'kingdom_investment') kingdomPaid += amt;
        else if (cat === 'tax') taxPaid += amt;
        else if (cat === 'savings') savingsPaid += amt;
      }
    }
  });

  const totalIncome = manualIncome + courseOrdersIncome;
  const tithePct = Number(settings.tithe_pct ?? 10);
  const kingdomPct = Number(settings.kingdom_pct ?? 20);
  const taxPct = Number(settings.tax_pct ?? 7.5);
  const savingsPct = Number(settings.savings_pct ?? 10);

  const titheTarget = Math.round(totalIncome * (tithePct / 100));
  const kingdomTarget = Math.round(totalIncome * (kingdomPct / 100));
  const taxTarget = Math.round(totalIncome * (taxPct / 100));
  const savingsTarget = Math.round(totalIncome * (savingsPct / 100));

  const titheDue = Math.max(0, titheTarget - tithePaid);
  const kingdomDue = Math.max(0, kingdomTarget - kingdomPaid);
  const taxDue = Math.max(0, taxTarget - taxPaid);
  const savingsDue = Math.max(0, savingsTarget - savingsPaid);

  const totalAllocationsPaid = tithePaid + kingdomPaid + taxPaid + savingsPaid;
  const totalOutflows = totalExpenses + totalAllocationsPaid;
  const netCashFlow = totalIncome - totalOutflows;
  const netAfterObligations = totalIncome - totalExpenses - titheTarget - kingdomTarget - taxTarget;
  const netMarginPct = totalIncome > 0 ? Math.round((netCashFlow / totalIncome) * 1000) / 10 : 0;

  // Build 6-month trend for executive combo chart
  const now = new Date();
  const monthlyTrend = [];
  for (let i = 5; i >= 0; i--) {
    const dt = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    const ym = dt.toISOString().slice(0, 7);
    const lbl = dt.toLocaleDateString('en-US', { month: 'short', year: '2-digit', timeZone: 'UTC' });
    let inc = 0;
    let exp = 0;
    let alloc = 0;
    confirmedOrders.forEach(o => { if ((o.tx_date || '').startsWith(ym)) inc += Number(o.amount_ngn) || 0; });
    transactions.forEach(t => {
      if (!(t.tx_date || '').startsWith(ym) || t.status !== 'completed') return;
      const a = Number(t.amount_ngn) || 0;
      if (t.type === 'income') inc += a;
      else if (t.type === 'expense') exp += a;
      else if (t.type === 'allocation_payment') alloc += a;
    });
    monthlyTrend.push({
      monthKey: ym,
      label: lbl,
      income: Math.round(inc),
      expenses: Math.round(exp),
      allocations: Math.round(alloc),
      net: Math.round(inc - exp - alloc)
    });
  }

  const pendingTrackers = fundTrackers.filter(f => f.status !== 'done');
  const completedTrackers = fundTrackers.filter(f => f.status === 'done');

  return {
    period: periodKey,
    periodLabel: range.label,
    totalIncome: Math.round(totalIncome),
    manualIncome: Math.round(manualIncome),
    courseOrdersIncome: Math.round(courseOrdersIncome),
    totalExpenses: Math.round(totalExpenses),
    pendingExpenses: Math.round(pendingExpenses),
    totalAllocationsPaid: Math.round(totalAllocationsPaid),
    totalOutflows: Math.round(totalOutflows),
    netCashFlow: Math.round(netCashFlow),
    netAfterObligations: Math.round(netAfterObligations),
    netMarginPct,
    stewardship: {
      tithe: { pct: tithePct, target: titheTarget, paid: Math.round(tithePaid), due: Math.round(titheDue), done: titheTarget > 0 && titheDue === 0 },
      kingdom_investment: { pct: kingdomPct, target: kingdomTarget, paid: Math.round(kingdomPaid), due: Math.round(kingdomDue), done: kingdomTarget > 0 && kingdomDue === 0 },
      tax: { pct: taxPct, target: taxTarget, paid: Math.round(taxPaid), due: Math.round(taxDue), done: taxTarget > 0 && taxDue === 0 },
      savings: { pct: savingsPct, target: savingsTarget, paid: Math.round(savingsPaid), due: Math.round(savingsDue), done: savingsTarget > 0 && savingsDue === 0 }
    },
    expenseByCategory,
    incomeByCategory,
    monthlyTrend,
    pendingTrackersCount: pendingTrackers.length,
    completedTrackersCount: completedTrackers.length,
    recentCount: manualTx.length + autoOrders.length
  };
}

function buildExecutiveReportEmailHtml(reportType, summary, state) {
  const isWeekly = reportType === 'weekly';
  const isReminder = reportType === 'stewardship_reminder';
  const s = summary.stewardship;
  const pendingTrackers = (state.fundTrackers || []).filter(f => f.status !== 'done');
  const dashboardUrl = 'https://greachimpact.com/admin.html#finance';

  if (isReminder) {
    const totalPendingGiving = s.tithe.due + s.kingdom_investment.due;
    const trackerRows = pendingTrackers.slice(0, 8).map(f => {
      const rem = Math.max(0, (Number(f.target_amount) || 0) - (Number(f.funded_amount) || 0));
      return `<tr>
        <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0;"><strong>${escapeHtml(f.title)}</strong><div style="font-size:11px; color:#64748b;">${escapeHtml(CATEGORY_LABEL_MAP[f.category] || f.category)}</div></td>
        <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right;">${fmtNgn(f.target_amount)}</td>
        <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right; color:#b45309; font-weight:700;">${fmtNgn(rem)} left</td>
        <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right;">${escapeHtml(f.due_date || 'Flexible')}</td>
      </tr>`;
    }).join('');

    return {
      subject: `Stewardship Reminder: Tithe (${fmtNgn(s.tithe.due)}) & Kingdom Investment (${fmtNgn(s.kingdom_investment.due)}) — ${summary.periodLabel}`,
      html: `
        <!DOCTYPE html>
        <html><body style="font-family:'Segoe UI',Arial,sans-serif; background:#f8fafc; color:#0f172a; margin:0; padding:20px;">
          <div style="max-width:640px; margin:0 auto; background:#ffffff; border-radius:16px; border:1px solid #e2e8f0; overflow:hidden; box-shadow:0 10px 28px rgba(10,10,94,0.08);">
            <div style="background:linear-gradient(135deg,#0A0A5E,#0E9AA7); color:#ffffff; padding:26px 28px;">
              ${GREACH_EMAIL_LOGO_PILL_LEFT}
              <div style="font-size:11px; text-transform:uppercase; letter-spacing:1.2px; color:#7ee8f5; font-weight:800;">Greach Impact Financial Stewardship</div>
              <h2 style="margin:6px 0 4px; font-size:22px;">Tithe &amp; Kingdom Investment Reminder</h2>
              <p style="margin:0; font-size:13px; color:#dbeafe;">Period Covered: ${escapeHtml(summary.periodLabel)} &bull; Total Income: <strong>${fmtNgn(summary.totalIncome)}</strong></p>
            </div>
            <div style="padding:26px 28px;">
              <p style="margin-top:0; font-size:14px; line-height:1.6;">Hello Emmanuel, here is your automated stewardship check-in. Once you complete your transfer, click <strong>Mark Done</strong> inside your Financial Dashboard so your ledger and reminders update automatically.</p>

              <table width="100%" cellpadding="0" cellspacing="0" style="margin:18px 0; border-collapse:separate; border-spacing:0 10px;">
                <tr>
                  <td style="background:#f0fdf4; border:1.5px solid #86efac; border-radius:12px; padding:16px;">
                    <div style="font-size:12px; font-weight:800; color:#15803d; text-transform:uppercase;">Tithe (${s.tithe.pct}% of Income)</div>
                    <div style="font-size:24px; font-weight:800; color:#0f172a; margin:4px 0;">${fmtNgn(s.tithe.due)} <span style="font-size:13px; font-weight:600; color:#475569;">remaining due</span></div>
                    <div style="font-size:12px; color:#334155;">Target: ${fmtNgn(s.tithe.target)} &bull; Paid so far: ${fmtNgn(s.tithe.paid)} &bull; Status: <strong>${s.tithe.due === 0 ? 'DONE ✓' : 'PENDING'}</strong></div>
                  </td>
                </tr>
                <tr>
                  <td style="background:#eff6ff; border:1.5px solid #93c5fd; border-radius:12px; padding:16px;">
                    <div style="font-size:12px; font-weight:800; color:#1d4ed8; text-transform:uppercase;">Kingdom Investment (${s.kingdom_investment.pct}% of Income)</div>
                    <div style="font-size:24px; font-weight:800; color:#0f172a; margin:4px 0;">${fmtNgn(s.kingdom_investment.due)} <span style="font-size:13px; font-weight:600; color:#475569;">remaining due</span></div>
                    <div style="font-size:12px; color:#334155;">Target: ${fmtNgn(s.kingdom_investment.target)} &bull; Paid so far: ${fmtNgn(s.kingdom_investment.paid)} &bull; Status: <strong>${s.kingdom_investment.due === 0 ? 'DONE ✓' : 'PENDING'}</strong></div>
                  </td>
                </tr>
                <tr>
                  <td style="background:#fffbeb; border:1.5px solid #fcd34d; border-radius:12px; padding:14px 16px;">
                    <div style="font-size:12px; font-weight:800; color:#b45309; text-transform:uppercase;">Tax Reserve (${s.tax.pct}%)</div>
                    <div style="font-size:18px; font-weight:800; color:#0f172a; margin:3px 0;">${fmtNgn(s.tax.due)} <span style="font-size:12px; font-weight:600; color:#475569;">reserved to remit</span></div>
                    <div style="font-size:12px; color:#334155;">Target: ${fmtNgn(s.tax.target)} &bull; Remitted: ${fmtNgn(s.tax.paid)}</div>
                  </td>
                </tr>
              </table>

              <div style="background:#0A0A5E; color:#fff; border-radius:10px; padding:14px 18px; text-align:center; margin:16px 0;">
                <div style="font-size:12px; color:#cbd5e1;">Total Combined Tithe + Kingdom Balance Due</div>
                <div style="font-size:24px; font-weight:800; color:#64C7D4; margin-top:2px;">${fmtNgn(totalPendingGiving)}</div>
              </div>

              ${pendingTrackers.length ? `
                <h4 style="margin:20px 0 8px; color:#0A0A5E;">Active Fund &amp; Bill Trackers (${pendingTrackers.length} Pending)</h4>
                <table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px; border-collapse:collapse;">
                  <thead><tr style="background:#f1f5f9; text-align:left;"><th style="padding:8px 10px;">Fund / Bill</th><th style="padding:8px 10px; text-align:right;">Target</th><th style="padding:8px 10px; text-align:right;">Remaining</th><th style="padding:8px 10px; text-align:right;">Due</th></tr></thead>
                  <tbody>${trackerRows}</tbody>
                </table>
              ` : ''}

              <div style="text-align:center; margin:24px 0 8px;">
                <a href="${dashboardUrl}" style="display:inline-block; background:#107C41; color:#ffffff; text-decoration:none; font-weight:800; padding:13px 28px; border-radius:999px; font-size:14px;">Open Finance Dashboard &amp; Mark Done &rarr;</a>
              </div>
            </div>
            <div style="background:#f8fafc; padding:14px; text-align:center; font-size:12px; color:#94a3b8; border-top:1px solid #e2e8f0;">
              Greach Impact Academy &bull; Automated Financial Stewardship System
            </div>
          </div>
        </body></html>
      `
    };
  }

  // Full Detailed Weekly or Monthly Statement
  const expenseRows = DEFAULT_EXPENSE_CATEGORIES.map(c => {
    const val = Number(summary.expenseByCategory[c.key] || 0);
    const pct = summary.totalIncome > 0 ? ((val / summary.totalIncome) * 100).toFixed(1) + '%' : '—';
    return `<tr>
      <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0;">${escapeHtml(c.label)}</td>
      <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:700;">${fmtNgn(val)}</td>
      <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right; color:#64748b;">${pct}</td>
    </tr>`;
  }).join('');

  const periodTitle = isWeekly ? 'Weekly Financial & Stewardship Report' : 'Monthly Executive Financial Statement';
  return {
    subject: `${periodTitle} (${summary.periodLabel}) — Income ${fmtNgn(summary.totalIncome)} | Net ${fmtNgn(summary.netCashFlow)}`,
    html: `
      <!DOCTYPE html>
      <html><body style="font-family:'Segoe UI',Arial,sans-serif; background:#f8fafc; color:#0f172a; margin:0; padding:20px;">
        <div style="max-width:680px; margin:0 auto; background:#ffffff; border-radius:16px; border:1px solid #e2e8f0; overflow:hidden; box-shadow:0 10px 28px rgba(10,10,94,0.08);">
          <div style="background:linear-gradient(135deg,#07073e,#0A0A5E,#103a63); color:#ffffff; padding:28px;">
            ${GREACH_EMAIL_LOGO_PILL_LEFT}
            <div style="font-size:11px; text-transform:uppercase; letter-spacing:1.2px; color:#64C7D4; font-weight:800;">Greach Impact Academy &bull; Executive CFO Report</div>
            <h2 style="margin:6px 0 4px; font-size:23px;">${periodTitle}</h2>
            <p style="margin:0; font-size:13px; color:#cbd5e1;">Period: <strong>${escapeHtml(summary.periodLabel)}</strong> &bull; Generated: ${new Date().toUTCString()}</p>
          </div>

          <div style="padding:26px 28px;">
            <!-- Top KPI Summary -->
            <table width="100%" cellpadding="0" cellspacing="8" style="margin:0 -8px 18px;">
              <tr>
                <td width="33%" style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:12px; padding:14px;">
                  <div style="font-size:11px; font-weight:800; color:#15803d; text-transform:uppercase;">Total Income</div>
                  <div style="font-size:20px; font-weight:800; color:#0f172a; margin-top:4px;">${fmtNgn(summary.totalIncome)}</div>
                  <div style="font-size:11px; color:#475569; margin-top:2px;">Orders: ${fmtNgn(summary.courseOrdersIncome)}</div>
                </td>
                <td width="33%" style="background:#fef2f2; border:1px solid #fecaca; border-radius:12px; padding:14px;">
                  <div style="font-size:11px; font-weight:800; color:#b91c1c; text-transform:uppercase;">Total Expenses</div>
                  <div style="font-size:20px; font-weight:800; color:#0f172a; margin-top:4px;">${fmtNgn(summary.totalExpenses)}</div>
                  <div style="font-size:11px; color:#475569; margin-top:2px;">Pending Bills: ${fmtNgn(summary.pendingExpenses)}</div>
                </td>
                <td width="33%" style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:12px; padding:14px;">
                  <div style="font-size:11px; font-weight:800; color:#1d4ed8; text-transform:uppercase;">Net Cash Flow</div>
                  <div style="font-size:20px; font-weight:800; color:${summary.netCashFlow >= 0 ? '#0f172a' : '#dc2626'}; margin-top:4px;">${fmtNgn(summary.netCashFlow)}</div>
                  <div style="font-size:11px; color:#475569; margin-top:2px;">Margin: ${summary.netMarginPct}%</div>
                </td>
              </tr>
            </table>

            <!-- Stewardship & Tax Breakdown -->
            <h3 style="margin:20px 0 10px; font-size:15px; color:#0A0A5E; border-bottom:2px solid #0A0A5E; padding-bottom:6px;">1. Stewardship &amp; Statutory Allocations</h3>
            <table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px; border-collapse:collapse; margin-bottom:20px;">
              <thead>
                <tr style="background:#f1f5f9; text-align:left;">
                  <th style="padding:8px 10px;">Allocation</th>
                  <th style="padding:8px 10px; text-align:right;">Target</th>
                  <th style="padding:8px 10px; text-align:right;">Paid</th>
                  <th style="padding:8px 10px; text-align:right;">Balance Due</th>
                  <th style="padding:8px 10px; text-align:right;">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0;"><strong>Tithe (${s.tithe.pct}%)</strong></td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right;">${fmtNgn(s.tithe.target)}</td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right; color:#15803d;">${fmtNgn(s.tithe.paid)}</td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:700; color:${s.tithe.due > 0 ? '#dc2626' : '#15803d'};">${fmtNgn(s.tithe.due)}</td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right;">${s.tithe.due === 0 ? '<strong style="color:#15803d;">DONE ✓</strong>' : '<strong style="color:#b45309;">DUE</strong>'}</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0;"><strong>Kingdom Investment (${s.kingdom_investment.pct}%)</strong></td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right;">${fmtNgn(s.kingdom_investment.target)}</td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right; color:#15803d;">${fmtNgn(s.kingdom_investment.paid)}</td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:700; color:${s.kingdom_investment.due > 0 ? '#dc2626' : '#15803d'};">${fmtNgn(s.kingdom_investment.due)}</td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right;">${s.kingdom_investment.due === 0 ? '<strong style="color:#15803d;">DONE ✓</strong>' : '<strong style="color:#b45309;">DUE</strong>'}</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0;"><strong>Tax Reserve (${s.tax.pct}%)</strong></td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right;">${fmtNgn(s.tax.target)}</td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right; color:#15803d;">${fmtNgn(s.tax.paid)}</td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:700;">${fmtNgn(s.tax.due)}</td>
                  <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:right;">${s.tax.due === 0 ? '<strong style="color:#15803d;">DONE ✓</strong>' : '<strong style="color:#475569;">RESERVED</strong>'}</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px;"><strong>Savings Reserve (${s.savings.pct}%)</strong></td>
                  <td style="padding:8px 10px; text-align:right;">${fmtNgn(s.savings.target)}</td>
                  <td style="padding:8px 10px; text-align:right; color:#15803d;">${fmtNgn(s.savings.paid)}</td>
                  <td style="padding:8px 10px; text-align:right; font-weight:700;">${fmtNgn(s.savings.due)}</td>
                  <td style="padding:8px 10px; text-align:right;">${s.savings.due === 0 ? '<strong style="color:#15803d;">DONE ✓</strong>' : 'OPEN'}</td>
                </tr>
              </tbody>
            </table>

            <!-- Detailed Expense Line Items -->
            <h3 style="margin:20px 0 10px; font-size:15px; color:#0A0A5E; border-bottom:2px solid #0A0A5E; padding-bottom:6px;">2. Detailed Operating &amp; Household Expenses</h3>
            <table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px; border-collapse:collapse; margin-bottom:20px;">
              <thead>
                <tr style="background:#f1f5f9; text-align:left;">
                  <th style="padding:8px 10px;">Expense Category</th>
                  <th style="padding:8px 10px; text-align:right;">Amount Spent</th>
                  <th style="padding:8px 10px; text-align:right;">% of Income</th>
                </tr>
              </thead>
              <tbody>
                ${expenseRows}
                <tr style="background:#f8fafc;">
                  <td style="padding:10px; font-weight:800; color:#0A0A5E;">TOTAL OPERATING &amp; HOUSEHOLD EXPENSES</td>
                  <td style="padding:10px; text-align:right; font-weight:800; color:#dc2626;">${fmtNgn(summary.totalExpenses)}</td>
                  <td style="padding:10px; text-align:right; font-weight:800;">${summary.totalIncome > 0 ? ((summary.totalExpenses / summary.totalIncome) * 100).toFixed(1) + '%' : '—'}</td>
                </tr>
              </tbody>
            </table>

            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px 16px; font-size:13px; margin-bottom:20px;">
              <strong>Fund Trackers Summary:</strong> ${summary.completedTrackersCount} completed &bull; ${summary.pendingTrackersCount} currently active/pending.<br>
              <strong>Net Cash After All Obligations (Expenses + Tithe + Kingdom + Tax):</strong> <strong style="color:${summary.netAfterObligations >= 0 ? '#15803d' : '#dc2626'};">${fmtNgn(summary.netAfterObligations)}</strong>
            </div>

            <div style="text-align:center;">
              <a href="${dashboardUrl}" style="display:inline-block; background:#0A0A5E; color:#ffffff; text-decoration:none; font-weight:800; padding:13px 28px; border-radius:999px; font-size:14px;">Open Full Financial Dashboard &rarr;</a>
            </div>
          </div>
          <div style="background:#f8fafc; padding:14px; text-align:center; font-size:12px; color:#94a3b8; border-top:1px solid #e2e8f0;">
            Greach Impact Academy &bull; Automated ${isWeekly ? 'Weekly' : 'Monthly'} Executive Financial Report &bull; https://greachimpact.com
          </div>
        </div>
      </body></html>
    `
  };
}

async function dispatchFinanceEmailViaBrevo(toEmail, subject, htmlContent, notifType) {
  if (!BREVO_API_KEY) {
    return { success: false, error: 'BREVO_API_KEY is not configured on the server.' };
  }
  const senderObj = {
    name: (process.env.BREVO_SENDER_NAME || 'Greach Impact Finance').trim(),
    email: (process.env.BREVO_SENDER_EMAIL || 'greachimpact@gmail.com').trim()
  };

  const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'accept': 'application/json',
      'api-key': BREVO_API_KEY,
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      sender: senderObj,
      replyTo: { email: 'emmanuel@greachimpact.com', name: 'Emmanuel Iheomamere' },
      to: [{ email: toEmail, name: 'Emmanuel Iheomamere' }],
      subject,
      htmlContent
    }),
    signal: AbortSignal.timeout(10000)
  });

  const data = await resp.json().catch(() => ({}));
  try {
    await sbFetch('email_notifications', {
      method: 'POST',
      body: JSON.stringify({
        id: crypto.randomUUID(),
        notification_type: notifType,
        recipient_email: toEmail,
        recipient_name: 'Emmanuel Iheomamere',
        status: resp.ok ? 'sent' : 'failed',
        provider_message_id: data?.messageId || null,
        error_message: resp.ok ? null : (data?.message || `HTTP ${resp.status}`),
        idempotency_key: `${notifType}_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
        sent_at: resp.ok ? new Date().toISOString() : null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
    });
  } catch (_) {}

  if (!resp.ok) {
    return { success: false, error: data?.message || `Brevo HTTP ${resp.status}` };
  }
  return { success: true, messageId: data.messageId || null };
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

  const action = String((req.query && req.query.action) || (req.body && req.body.action) || 'dashboard').trim();

  // =========================================================================
  // AUTOMATED VERCEL CRON HANDLERS (Weekly, Monthly, Tithe/Kingdom Reminder)
  // =========================================================================
  if (action === 'cron_weekly' || action === 'cron_monthly' || action === 'cron_stewardship_reminder') {
    const isCron = verifyCronRequest(req);
    const admin = isCron ? { email: SUPER_ADMIN_EMAIL } : await verifySuperAdmin(req);
    if (!isCron && !admin) {
      return res.status(401).json({ success: false, error: 'Unauthorized cron invocation.' });
    }

    try {
      const state = await loadFinanceState();
      const targetEmail = (state.settings.report_email || SUPER_ADMIN_EMAIL || 'emmanuel@greachimpact.com').trim();

      if (action === 'cron_weekly') {
        if (!state.settings.weekly_report_enabled && isCron) {
          return res.status(200).json({ success: true, skipped: true, reason: 'Weekly report disabled in settings.' });
        }
        const summary = computeSummary(state, 'week');
        const mail = buildExecutiveReportEmailHtml('weekly', summary, state);
        const sent = await dispatchFinanceEmailViaBrevo(targetEmail, mail.subject, mail.html, 'finance_weekly_report');
        return res.status(sent.success ? 200 : 502).json({ ...sent, reportType: 'weekly', recipient: targetEmail, period: summary.periodLabel });
      }

      if (action === 'cron_monthly') {
        if (!state.settings.monthly_report_enabled && isCron) {
          return res.status(200).json({ success: true, skipped: true, reason: 'Monthly report disabled in settings.' });
        }
        const summary = computeSummary(state, 'prev_month');
        const mail = buildExecutiveReportEmailHtml('monthly', summary, state);
        const sent = await dispatchFinanceEmailViaBrevo(targetEmail, mail.subject, mail.html, 'finance_monthly_report');
        return res.status(sent.success ? 200 : 502).json({ ...sent, reportType: 'monthly', recipient: targetEmail, period: summary.periodLabel });
      }

      if (action === 'cron_stewardship_reminder') {
        if (!state.settings.stewardship_reminder_enabled && isCron) {
          return res.status(200).json({ success: true, skipped: true, reason: 'Stewardship reminder disabled in settings.' });
        }
        const summary = computeSummary(state, 'month');
        const hasPendingGiving = summary.stewardship.tithe.due > 0 || summary.stewardship.kingdom_investment.due > 0;
        const hasPendingTrackers = summary.pendingTrackersCount > 0;
        if (isCron && !hasPendingGiving && !hasPendingTrackers) {
          return res.status(200).json({ success: true, skipped: true, reason: 'All Tithe, Kingdom Investment, and Fund Trackers are already marked DONE!' });
        }
        const mail = buildExecutiveReportEmailHtml('stewardship_reminder', summary, state);
        const sent = await dispatchFinanceEmailViaBrevo(targetEmail, mail.subject, mail.html, 'finance_stewardship_reminder');
        return res.status(sent.success ? 200 : 502).json({ ...sent, reportType: 'stewardship_reminder', recipient: targetEmail });
      }
    } catch (err) {
      console.error('[API Finance Cron Error]:', err);
      return res.status(500).json({ success: false, error: err.message || 'Finance cron execution failed.' });
    }
  }

  // =========================================================================
  // ALL INTERACTIVE DASHBOARD ENDPOINTS REQUIRE VERIFIED SUPER ADMIN + MFA
  // =========================================================================
  const admin = await verifySuperAdmin(req);
  if (!admin) {
    return res.status(403).json({ success: false, error: 'Verified Super Administrator session with TOTP MFA is required to access Financial Dashboard.' });
  }

  try {
    // GET Dashboard Snapshot
    if (req.method === 'GET' || action === 'dashboard') {
      const period = String((req.query && req.query.period) || (req.body && req.body.period) || 'month').trim();
      const fromDate = (req.query && req.query.from) || null;
      const toDate = (req.query && req.query.to) || null;
      const state = await loadFinanceState();
      const summary = computeSummary(state, period, fromDate, toDate);
      const weekSummary = computeSummary(state, 'week');
      const monthSummary = computeSummary(state, 'month');

      return res.status(200).json({
        success: true,
        settings: state.settings,
        summary,
        weekSummary,
        monthSummary,
        categories: {
          expense: DEFAULT_EXPENSE_CATEGORIES,
          income: DEFAULT_INCOME_CATEGORIES,
          stewardship: STEWARDSHIP_LABELS
        },
        transactions: state.transactions,
        confirmedOrders: state.confirmedOrders,
        fundTrackers: state.fundTrackers
      });
    }

    if (req.method !== 'POST') {
      return res.status(405).json({ success: false, error: 'Method not allowed.' });
    }

    const body = req.body || {};

    // 1. Add Transaction (Income / Expense / Allocation Payment)
    if (action === 'add_transaction') {
      const type = ['income', 'expense', 'allocation_payment'].includes(body.type) ? body.type : 'expense';
      const category = sanitizeText(body.category || (type === 'income' ? 'other_income' : 'miscellaneous'), 60).toLowerCase().replace(/\s+/g, '_');
      const title = sanitizeText(body.title || CATEGORY_LABEL_MAP[category] || category, 140);
      const amountNgn = Number(body.amount_ngn);
      const txDate = /^\d{4}-\d{2}-\d{2}$/.test(String(body.tx_date || '')) ? String(body.tx_date) : new Date().toISOString().slice(0, 10);
      const status = body.status === 'pending' ? 'pending' : 'completed';
      const paymentMethod = sanitizeText(body.payment_method || 'Bank Transfer', 60);
      const notes = sanitizeText(body.notes || '', 400);

      if (!Number.isFinite(amountNgn) || amountNgn <= 0) {
        return res.status(400).json({ success: false, error: 'Please enter a valid positive amount in NGN.' });
      }

      const insRes = await sbFetch('finance_transactions', {
        method: 'POST',
        headers: { 'Prefer': 'return=representation' },
        body: JSON.stringify({
          tx_date: txDate,
          type,
          category,
          title,
          amount_ngn: amountNgn,
          original_amount: Number(body.original_amount) || amountNgn,
          currency: sanitizeText(body.currency || 'NGN', 10).toUpperCase(),
          payment_method: paymentMethod,
          status,
          fund_bucket: sanitizeText(body.fund_bucket || category, 50),
          notes,
          completed_at: status === 'completed' ? new Date().toISOString() : null,
          created_by: admin.email,
          updated_at: new Date().toISOString()
        })
      });
      if (!insRes.ok) {
        return res.status(500).json({ success: false, error: 'Could not save transaction to database.' });
      }
      const rows = await insRes.json();
      return res.status(200).json({ success: true, transaction: rows[0] || null });
    }

    // 2. Mark Transaction Done / Pending
    if (action === 'mark_transaction_done') {
      const id = sanitizeText(body.id, 64);
      const nextStatus = body.status === 'pending' ? 'pending' : 'completed';
      if (!/^[0-9a-f-]{36}$/i.test(id)) {
        return res.status(400).json({ success: false, error: 'Valid transaction ID required.' });
      }
      const patchRes = await sbFetch(`finance_transactions?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Prefer': 'return=representation' },
        body: JSON.stringify({
          status: nextStatus,
          completed_at: nextStatus === 'completed' ? new Date().toISOString() : null,
          updated_at: new Date().toISOString()
        })
      });
      return res.status(patchRes.ok ? 200 : 500).json({ success: patchRes.ok });
    }

    // 3. Delete Transaction
    if (action === 'delete_transaction') {
      const id = sanitizeText(body.id, 64);
      if (!/^[0-9a-f-]{36}$/i.test(id)) {
        return res.status(400).json({ success: false, error: 'Valid transaction ID required.' });
      }
      const delRes = await sbFetch(`finance_transactions?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
      return res.status(delRes.ok ? 200 : 500).json({ success: delRes.ok });
    }

    // 4. 1-Click "Mark Done" for Tithe (10%), Kingdom Investment (20%), Tax, or Savings
    if (action === 'mark_stewardship_done') {
      const bucket = sanitizeText(body.bucket || '', 40).toLowerCase();
      if (!['tithe', 'kingdom_investment', 'tax', 'savings'].includes(bucket)) {
        return res.status(400).json({ success: false, error: 'Invalid stewardship bucket.' });
      }
      const amountNgn = Number(body.amount_ngn);
      if (!Number.isFinite(amountNgn) || amountNgn <= 0) {
        return res.status(400).json({ success: false, error: 'Amount must be greater than ₦0 to mark as paid.' });
      }
      const periodLabel = sanitizeText(body.periodLabel || 'Current Period', 60);
      const notes = sanitizeText(body.notes || `Marked Done via Financial Dashboard (${periodLabel})`, 300);
      const txDate = /^\d{4}-\d{2}-\d{2}$/.test(String(body.tx_date || '')) ? String(body.tx_date) : new Date().toISOString().slice(0, 10);

      const insRes = await sbFetch('finance_transactions', {
        method: 'POST',
        headers: { 'Prefer': 'return=representation' },
        body: JSON.stringify({
          tx_date: txDate,
          type: 'allocation_payment',
          category: bucket,
          title: `${STEWARDSHIP_LABELS[bucket]} Payment — ${periodLabel}`,
          amount_ngn: amountNgn,
          original_amount: amountNgn,
          currency: 'NGN',
          payment_method: sanitizeText(body.payment_method || 'Bank Transfer', 60),
          status: 'completed',
          fund_bucket: bucket,
          notes,
          completed_at: new Date().toISOString(),
          created_by: admin.email,
          updated_at: new Date().toISOString()
        })
      });
      if (!insRes.ok) {
        return res.status(500).json({ success: false, error: 'Could not record stewardship payment.' });
      }
      const rows = await insRes.json();
      return res.status(200).json({ success: true, transaction: rows[0] || null });
    }

    // 5. Add Fund / Bill Tracker
    if (action === 'add_fund_tracker') {
      const trackerType = ['tithe', 'kingdom_investment', 'tax', 'fund_goal', 'recurring_bill'].includes(body.tracker_type) ? body.tracker_type : 'fund_goal';
      const title = sanitizeText(body.title || '', 140);
      const category = sanitizeText(body.category || 'general', 60).toLowerCase();
      const targetAmount = Number(body.target_amount) || 0;
      const fundedAmount = Number(body.funded_amount) || 0;
      const dueDate = /^\d{4}-\d{2}-\d{2}$/.test(String(body.due_date || '')) ? String(body.due_date) : null;
      const notes = sanitizeText(body.notes || '', 350);

      if (!title || targetAmount <= 0) {
        return res.status(400).json({ success: false, error: 'Please provide a tracker title and a positive target amount.' });
      }
      const status = fundedAmount >= targetAmount ? 'done' : (fundedAmount > 0 ? 'in_progress' : 'pending');
      const insRes = await sbFetch('finance_fund_trackers', {
        method: 'POST',
        headers: { 'Prefer': 'return=representation' },
        body: JSON.stringify({
          tracker_type: trackerType,
          title,
          category,
          target_amount: targetAmount,
          funded_amount: fundedAmount,
          status,
          due_date: dueDate,
          notes,
          completed_at: status === 'done' ? new Date().toISOString() : null,
          created_by: admin.email,
          updated_at: new Date().toISOString()
        })
      });
      if (!insRes.ok) {
        return res.status(500).json({ success: false, error: 'Could not create fund tracker.' });
      }
      const rows = await insRes.json();
      return res.status(200).json({ success: true, tracker: rows[0] || null });
    }

    // 6. Update / 1-Click Mark Done on Fund Tracker
    if (action === 'update_fund_tracker') {
      const id = sanitizeText(body.id, 64);
      if (!/^[0-9a-f-]{36}$/i.test(id)) {
        return res.status(400).json({ success: false, error: 'Valid tracker ID required.' });
      }

      const existingRes = await sbFetch(`finance_fund_trackers?id=eq.${encodeURIComponent(id)}&select=*`);
      const existingRows = existingRes.ok ? await existingRes.json() : [];
      const existing = existingRows[0];
      if (!existing) {
        return res.status(404).json({ success: false, error: 'Fund tracker not found.' });
      }

      let nextStatus = body.status || existing.status;
      let nextFunded = body.funded_amount !== undefined ? Number(body.funded_amount) : Number(existing.funded_amount || 0);
      if (body.add_amount && Number(body.add_amount) > 0) {
        nextFunded += Number(body.add_amount);
      }
      if (nextStatus === 'done') {
        nextFunded = Math.max(nextFunded, Number(existing.target_amount) || 0);
      } else if (nextFunded >= Number(existing.target_amount) && Number(existing.target_amount) > 0) {
        nextStatus = 'done';
      } else if (nextFunded > 0) {
        nextStatus = 'in_progress';
      } else {
        nextStatus = 'pending';
      }

      const patchRes = await sbFetch(`finance_fund_trackers?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Prefer': 'return=representation' },
        body: JSON.stringify({
          funded_amount: nextFunded,
          status: nextStatus,
          completed_at: nextStatus === 'done' ? new Date().toISOString() : null,
          notes: body.notes !== undefined ? sanitizeText(body.notes, 350) : existing.notes,
          updated_at: new Date().toISOString()
        })
      });
      if (!patchRes.ok) {
        return res.status(500).json({ success: false, error: 'Could not update fund tracker.' });
      }

      // Optionally record a completed ledger entry when marking a bill/fund done
      if (nextStatus === 'done' && body.record_in_ledger === true && existing.status !== 'done') {
        const isAlloc = ['tithe', 'kingdom_investment', 'tax'].includes(existing.tracker_type);
        await sbFetch('finance_transactions', {
          method: 'POST',
          body: JSON.stringify({
            tx_date: new Date().toISOString().slice(0, 10),
            type: isAlloc ? 'allocation_payment' : 'expense',
            category: isAlloc ? existing.tracker_type : (existing.category || 'miscellaneous'),
            title: existing.title,
            amount_ngn: Number(existing.target_amount) || nextFunded,
            original_amount: Number(existing.target_amount) || nextFunded,
            currency: 'NGN',
            payment_method: 'Fund Tracker Completed',
            status: 'completed',
            fund_bucket: existing.tracker_type,
            notes: `Completed via Fund Tracker ("Mark Done")`,
            completed_at: new Date().toISOString(),
            created_by: admin.email,
            updated_at: new Date().toISOString()
          })
        }).catch(() => {});
      }

      const updated = await patchRes.json();
      return res.status(200).json({ success: true, tracker: updated[0] || null });
    }

    // 7. Delete Fund Tracker
    if (action === 'delete_fund_tracker') {
      const id = sanitizeText(body.id, 64);
      if (!/^[0-9a-f-]{36}$/i.test(id)) {
        return res.status(400).json({ success: false, error: 'Valid tracker ID required.' });
      }
      const delRes = await sbFetch(`finance_fund_trackers?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
      return res.status(delRes.ok ? 200 : 500).json({ success: delRes.ok });
    }

    // 8. Update Finance Settings & Monthly Budgets
    if (action === 'update_settings') {
      const patch = {
        id: 'default',
        updated_by: admin.email,
        updated_at: new Date().toISOString()
      };
      if (body.tithe_pct !== undefined) patch.tithe_pct = Math.max(0, Math.min(100, Number(body.tithe_pct) || 0));
      if (body.kingdom_pct !== undefined) patch.kingdom_pct = Math.max(0, Math.min(100, Number(body.kingdom_pct) || 0));
      if (body.tax_pct !== undefined) patch.tax_pct = Math.max(0, Math.min(100, Number(body.tax_pct) || 0));
      if (body.savings_pct !== undefined) patch.savings_pct = Math.max(0, Math.min(100, Number(body.savings_pct) || 0));
      if (body.report_email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.report_email).trim())) {
        patch.report_email = String(body.report_email).trim().toLowerCase();
      }
      if (body.weekly_report_enabled !== undefined) patch.weekly_report_enabled = Boolean(body.weekly_report_enabled);
      if (body.monthly_report_enabled !== undefined) patch.monthly_report_enabled = Boolean(body.monthly_report_enabled);
      if (body.stewardship_reminder_enabled !== undefined) patch.stewardship_reminder_enabled = Boolean(body.stewardship_reminder_enabled);
      if (body.monthly_budgets && typeof body.monthly_budgets === 'object' && !Array.isArray(body.monthly_budgets)) {
        const cleanBudgets = {};
        for (const [k, v] of Object.entries(body.monthly_budgets)) {
          const ck = sanitizeText(k, 40).toLowerCase();
          if (ck) cleanBudgets[ck] = Math.max(0, Number(v) || 0);
        }
        patch.monthly_budgets = cleanBudgets;
      }

      const upRes = await sbFetch('finance_settings', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates,return=representation' },
        body: JSON.stringify(patch)
      });
      if (!upRes.ok) {
        return res.status(500).json({ success: false, error: 'Could not save finance settings.' });
      }
      const rows = await upRes.json();
      return res.status(200).json({ success: true, settings: rows[0] || patch });
    }

    // 9. Send Weekly / Monthly / Stewardship Reminder Email Immediately (Manual Test / On-Demand)
    if (action === 'send_report_now') {
      const reportType = ['weekly', 'monthly', 'stewardship_reminder'].includes(body.reportType) ? body.reportType : 'weekly';
      const periodKey = reportType === 'weekly' ? 'week' : 'month';
      const state = await loadFinanceState();
      const targetEmail = (body.recipientEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.recipientEmail.trim()))
        ? body.recipientEmail.trim().toLowerCase()
        : (state.settings.report_email || SUPER_ADMIN_EMAIL || 'emmanuel@greachimpact.com');
      const summary = computeSummary(state, periodKey);
      const mail = buildExecutiveReportEmailHtml(reportType, summary, state);
      const sent = await dispatchFinanceEmailViaBrevo(targetEmail, mail.subject, mail.html, `finance_${reportType}`);
      return res.status(sent.success ? 200 : 502).json({
        ...sent,
        recipient: targetEmail,
        reportType,
        period: summary.periodLabel
      });
    }

    return res.status(400).json({ success: false, error: `Unknown finance action: ${action}` });
  } catch (err) {
    console.error('[API Finance Error]:', err);
    return res.status(500).json({ success: false, error: err.message || 'Finance API error.' });
  }
}
