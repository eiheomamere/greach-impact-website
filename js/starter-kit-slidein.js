/**
 * Greach Impact Academy — Subtle 30%-Scroll Lead Magnet Slide-In
 * "Free Data Analysis Starter Kit" (7-Track Syllabus + Excel Formula Cheat Sheet)
 * - Appears ONLY after scrolling >= 30% down the page
 * - Dismissible forever (persisted in localStorage)
 * - Bottom-left placement so it never overlaps WhatsApp / Support widgets
 * - Native Greach Impact UI wired directly to /api/brevo (zero clunky iframe)
 */
(function () {
  'use strict';

  const DISMISS_KEY = 'gi_starter_kit_dismissed_v1';
  const SUBSCRIBED_KEY = 'gi_starter_kit_subscribed_v1';
  const SCROLL_THRESHOLD = 0.30;

  try {
    if (localStorage.getItem(DISMISS_KEY) === '1' || localStorage.getItem(SUBSCRIBED_KEY) === '1') {
      return;
    }
  } catch (_) {}

  let mounted = false;
  let shown = false;

  function injectStyles() {
    if (document.getElementById('giStarterKitStyles')) return;
    const style = document.createElement('style');
    style.id = 'giStarterKitStyles';
    style.textContent = `
      .gi-sk-wrap {
        position: fixed;
        left: 20px;
        bottom: 20px;
        z-index: 9400;
        width: min(370px, calc(100vw - 32px));
        background: #ffffff;
        color: #0f172a;
        border: 1.5px solid #cbd5e1;
        border-radius: 18px;
        box-shadow: 0 22px 52px rgba(10, 10, 94, 0.22);
        overflow: hidden;
        transform: translateY(135%);
        opacity: 0;
        pointer-events: none;
        transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease;
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      }
      .gi-sk-wrap.open {
        transform: translateY(0);
        opacity: 1;
        pointer-events: auto;
      }
      [data-theme="dark"] .gi-sk-wrap {
        background: #131c2e;
        color: #f1f5f9;
        border-color: #2b3a55;
        box-shadow: 0 22px 56px rgba(0, 0, 0, 0.55);
      }
      .gi-sk-accent {
        height: 4px;
        background: linear-gradient(90deg, #0A0A5E 0%, #0E9AA7 55%, #F59E0B 100%);
      }
      .gi-sk-inner {
        padding: 16px 18px 15px;
        position: relative;
      }
      .gi-sk-close {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: none;
        background: rgba(148, 163, 184, 0.18);
        color: #475569;
        font-size: 1rem;
        line-height: 1;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background 0.18s ease, color 0.18s ease;
      }
      .gi-sk-close:hover {
        background: rgba(239, 68, 68, 0.14);
        color: #dc2626;
      }
      [data-theme="dark"] .gi-sk-close {
        color: #cbd5e1;
      }
      .gi-sk-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: rgba(14, 154, 167, 0.12);
        color: #0E9AA7;
        border: 1px solid rgba(14, 154, 167, 0.28);
        border-radius: 999px;
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        padding: 3px 10px;
        margin-bottom: 8px;
      }
      [data-theme="dark"] .gi-sk-badge {
        background: rgba(100, 199, 212, 0.16);
        color: #64C7D4;
      }
      .gi-sk-title {
        font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
        font-size: 1.02rem;
        font-weight: 800;
        line-height: 1.32;
        color: #0A0A5E;
        margin: 0 24px 6px 0;
      }
      [data-theme="dark"] .gi-sk-title {
        color: #ffffff;
      }
      .gi-sk-desc {
        font-size: 0.8rem;
        line-height: 1.5;
        color: #475569;
        margin: 0 0 11px;
      }
      [data-theme="dark"] .gi-sk-desc {
        color: #cbd5e1;
      }
      .gi-sk-form {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .gi-sk-input {
        width: 100%;
        padding: 9px 12px;
        border-radius: 10px;
        border: 1.5px solid #cbd5e1;
        background: #f8fafc;
        color: #0f172a;
        font-size: 0.84rem;
        font-family: inherit;
        outline: none;
        box-sizing: border-box;
      }
      .gi-sk-input:focus {
        border-color: #0E9AA7;
        background: #ffffff;
      }
      [data-theme="dark"] .gi-sk-input {
        background: #0b1120;
        border-color: #334155;
        color: #f8fafc;
      }
      .gi-sk-btn {
        width: 100%;
        border: none;
        border-radius: 10px;
        padding: 10px 14px;
        background: linear-gradient(135deg, #0A0A5E 0%, #0E9AA7 100%);
        color: #ffffff;
        font-weight: 800;
        font-size: 0.83rem;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        transition: opacity 0.18s ease, transform 0.15s ease;
      }
      .gi-sk-btn:hover { opacity: 0.94; transform: translateY(-1px); }
      .gi-sk-btn:disabled { opacity: 0.65; cursor: wait; transform: none; }
      .gi-sk-foot {
        margin-top: 8px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.72rem;
        color: #64748b;
      }
      [data-theme="dark"] .gi-sk-foot { color: #94a3b8; }
      .gi-sk-dismiss-link {
        background: none;
        border: none;
        color: inherit;
        text-decoration: underline;
        font-size: 0.72rem;
        cursor: pointer;
        padding: 0;
      }
      .gi-sk-err {
        display: none;
        font-size: 0.76rem;
        font-weight: 700;
        color: #dc2626;
        margin-top: 2px;
      }
      .gi-sk-dl-list {
        display: flex;
        flex-direction: column;
        gap: 7px;
        margin-top: 8px;
      }
      .gi-sk-dl-btn {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 9px 12px;
        border-radius: 10px;
        background: #0A0A5E;
        color: #ffffff !important;
        text-decoration: none;
        font-size: 0.8rem;
        font-weight: 700;
      }
      .gi-sk-dl-btn.teal { background: #0E9AA7; }
      .gi-sk-dl-btn:hover { opacity: 0.92; }
      @media (max-width: 560px) {
        .gi-sk-wrap {
          left: 12px;
          right: 12px;
          bottom: 12px;
          width: auto;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function dismissForever(wrap) {
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch (_) {}
    if (wrap) {
      wrap.classList.remove('open');
      setTimeout(function () { if (wrap.parentNode) wrap.remove(); }, 420);
    }
  }

  function mountWidget() {
    if (mounted) return;
    mounted = true;
    injectStyles();

    const wrap = document.createElement('aside');
    wrap.id = 'giStarterKitSlideIn';
    wrap.className = 'gi-sk-wrap';
    wrap.setAttribute('aria-label', 'Free Data Analysis Starter Kit');
    wrap.innerHTML =
      '<div class="gi-sk-accent"></div>' +
      '<div class="gi-sk-inner" id="giSkBody">' +
        '<button type="button" class="gi-sk-close" id="giSkCloseBtn" aria-label="Dismiss forever" title="Dismiss forever">&times;</button>' +
        '<div class="gi-sk-badge"><i class="fas fa-gift"></i> Free Data Analysis Starter Kit</div>' +
        '<h3 class="gi-sk-title">Get Our Free 7-Track Data Analyst Syllabus + Excel Formula Cheat Sheet</h3>' +
        '<p class="gi-sk-desc">Instant PDF downloads sent to your inbox plus early alerts when new cohorts open. No spam, ever.</p>' +
        '<form class="gi-sk-form" id="giSkForm" novalidate>' +
          '<input type="text" name="website_hp" id="giSkHp" tabindex="-1" autocomplete="off" style="position:absolute; left:-9999px; width:1px; height:1px; opacity:0;" aria-hidden="true" />' +
          '<input type="email" id="giSkEmail" class="gi-sk-input" placeholder="Enter your email address..." required autocomplete="email" />' +
          '<button type="submit" id="giSkSubmit" class="gi-sk-btn"><i class="fas fa-download"></i> Send Me the Free Kit &rarr;</button>' +
          '<div class="gi-sk-err" id="giSkErr"></div>' +
        '</form>' +
        '<div class="gi-sk-foot">' +
          '<span><i class="fas fa-lock" style="color:#0E9AA7;"></i> 100% Free &bull; Unsubscribe anytime</span>' +
          '<button type="button" class="gi-sk-dismiss-link" id="giSkNoThanks">No thanks</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);

    document.getElementById('giSkCloseBtn').addEventListener('click', function () { dismissForever(wrap); });
    document.getElementById('giSkNoThanks').addEventListener('click', function () { dismissForever(wrap); });

    document.getElementById('giSkForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      const emailEl = document.getElementById('giSkEmail');
      const hpEl = document.getElementById('giSkHp');
      const errEl = document.getElementById('giSkErr');
      const btn = document.getElementById('giSkSubmit');
      const email = (emailEl && emailEl.value || '').trim();

      if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        if (errEl) { errEl.textContent = 'Please enter a valid email address.'; errEl.style.display = 'block'; }
        if (emailEl) emailEl.focus();
        return;
      }

      if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Unlocking Your Kit...'; }

      let syllabusHref = 'downloads/Greach-Impact-Academy-Syllabus-Brochure.pdf';
      let cheatHref = 'downloads/Greach-Impact-Excel-Formula-Cheat-Sheet.pdf';

      const deviceType = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || '') ? 'Mobile' : 'Desktop';
      const pageUrl = (window.location && window.location.pathname) ? window.location.pathname : '/';
      const referrer = document.referrer || 'Direct';

      function trackStarterKitClick(assetName) {
        const clickPayload = JSON.stringify({
          type: 'starter_kit_click',
          email: email,
          asset: assetName,
          pageUrl: pageUrl,
          deviceType: deviceType
        });
        try {
          if (navigator.sendBeacon) {
            navigator.sendBeacon('/api/brevo', new Blob([clickPayload], { type: 'application/json' }));
            return;
          }
        } catch (_) {}
        try {
          fetch('/api/brevo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: clickPayload,
            keepalive: true
          }).catch(function () {});
        } catch (_) {}
      }

      try {
        const res = await fetch('/api/brevo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'starter_kit_signup',
            email: email,
            pageUrl: pageUrl,
            referrer: referrer,
            deviceType: deviceType,
            website_hp: hpEl ? hpEl.value : ''
          })
        });
        const data = await res.json().catch(function () { return {}; });
        if (res.ok && data && data.success) {
          if (data.kit && data.kit.syllabusUrl) syllabusHref = data.kit.syllabusUrl;
          if (data.kit && data.kit.cheatSheetUrl) cheatHref = data.kit.cheatSheetUrl;
        }
      } catch (_) {
        // Offline / local preview fallback still unlocks the PDFs cleanly
      }

      try { localStorage.setItem(SUBSCRIBED_KEY, '1'); } catch (_) {}

      const body = document.getElementById('giSkBody');
      if (body) {
        body.innerHTML =
          '<button type="button" class="gi-sk-close" id="giSkDoneClose" aria-label="Close">&times;</button>' +
          '<div class="gi-sk-badge" style="background:rgba(16,124,65,0.14); color:#107c41; border-color:rgba(16,124,65,0.3);"><i class="fas fa-check-circle"></i> Starter Kit Unlocked</div>' +
          '<h3 class="gi-sk-title">Your Starter Kit Is Ready!</h3>' +
          '<p class="gi-sk-desc">We also sent a copy to <strong>' + email.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</strong>. Download both PDFs right now:</p>' +
          '<div class="gi-sk-dl-list">' +
            '<a class="gi-sk-dl-btn" id="giSkDlSyllabus" href="' + syllabusHref + '" download target="_blank" rel="noopener noreferrer"><span><i class="fas fa-file-pdf"></i> 7-Track Data Analyst Syllabus (PDF)</span><i class="fas fa-download"></i></a>' +
            '<a class="gi-sk-dl-btn teal" id="giSkDlCheat" href="' + cheatHref + '" download target="_blank" rel="noopener noreferrer"><span><i class="fas fa-table"></i> Excel Formula Cheat Sheet (PDF)</span><i class="fas fa-download"></i></a>' +
          '</div>';
        const dlSyl = document.getElementById('giSkDlSyllabus');
        const dlCht = document.getElementById('giSkDlCheat');
        if (dlSyl) dlSyl.addEventListener('click', function () { trackStarterKitClick('syllabus'); });
        if (dlCht) dlCht.addEventListener('click', function () { trackStarterKitClick('cheatsheet'); });
        const closeDone = document.getElementById('giSkDoneClose');
        if (closeDone) closeDone.addEventListener('click', function () { dismissForever(wrap); });
      }
    });

    requestAnimationFrame(function () {
      wrap.classList.add('open');
    });
  }

  function onScrollCheck() {
    if (shown) return;
    const doc = document.documentElement;
    const scrollable = Math.max(1, (doc.scrollHeight || document.body.scrollHeight) - window.innerHeight);
    const pct = (window.scrollY || doc.scrollTop || 0) / scrollable;
    if (pct >= SCROLL_THRESHOLD) {
      shown = true;
      window.removeEventListener('scroll', onScrollCheck);
      mountWidget();
    }
  }

  window.addEventListener('scroll', onScrollCheck, { passive: true });
})();
