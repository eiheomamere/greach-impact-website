/**
 * GREACH IMPACT ACADEMY - UNIVERSAL ENTERPRISE BRAND & DATA SYNC ENGINE
 * Synchronizes real-time prices, schedules, and delivery formats (Live vs Self-Paced Recorded)
 * across all cards on index.html, training.html, registration.html, and course detail pages.
 */

(function() {
  const COURSE_DEFS = [
    {
      key: 'excel_beginners',
      aliases: ['excel for beginners', 'excel beginners', 'excel beginner', 'microsoft excel for beginners', 'excel_beginners'],
      pageUrl: 'excel-beginners.html',
      cardId: 'excel-beginners'
    },
    {
      key: 'excel_advanced',
      aliases: ['excel advanced', 'advanced excel', 'microsoft excel advanced', 'excel_advanced'],
      pageUrl: 'excel-advanced.html',
      cardId: 'excel-advanced'
    },
    {
      key: 'excel_dashboard',
      aliases: ['excel dashboard for beginners', 'excel dashboard', 'executive dashboard', 'dashboard beginners', 'dashboard', 'excel_dashboard'],
      pageUrl: 'excel-dashboard-beginners.html',
      cardId: 'excel-dashboard'
    },
    {
      key: 'sql',
      aliases: ['sql for beginners', 'sql', 'sql beginners', 'sql_beginners', 'sql data analytics'],
      pageUrl: 'sql-beginners.html',
      cardId: 'sql-beginners'
    },
    {
      key: 'power_bi',
      aliases: ['power bi for beginners', 'power bi', 'power-bi', 'power_bi'],
      pageUrl: 'power-bi-beginners.html',
      cardId: 'power-bi'
    },
    {
      key: 'statistics',
      aliases: ['statistics for data analysts', 'statistics for data analyst', 'statistics', 'statistics_data_analyst'],
      pageUrl: 'statistics-data-analysts.html',
      cardId: 'statistics-data-analysts'
    },
    {
      key: 'python',
      aliases: ['python for beginners', 'python for data analytics', 'python', 'python_beginners'],
      pageUrl: 'python-beginners.html',
      cardId: 'python-beginners'
    },
    {
      key: 'complete_course',
      aliases: ['excel complete package', 'complete course', 'complete analytics suite', 'complete_course', 'complete_package'],
      pageUrl: '',
      cardId: 'complete-package'
    }
  ];

  function injectTypographyAndBrandColors() {
    const hasFonts = document.querySelector('link[href*="Plus+Jakarta+Sans"]') || document.getElementById('greach-typography-link');
    if (!hasFonts) {
      const link = document.createElement('link');
      link.id = 'greach-typography-link';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&family=Outfit:wght@500;600;700;800;900&display=swap';
      document.head.appendChild(link);
    }

    if (!document.getElementById('greach-brand-styles')) {
      const style = document.createElement('style');
      style.id = 'greach-brand-styles';
      style.textContent = `
        :root {
          --navy-primary: #0A0A5E !important;
          --navy: #0A0A5E !important;
          --navy-deep: #071224 !important;
          --navy-900: #0a192f !important;
          --navy-800: #112641 !important;
          --teal: #64C7D4 !important;
          --teal-accent: #64C7D4 !important;
          --teal-dark: #0d9488 !important;
          --gold: #D97706 !important;
          --gold-500: #D97706 !important;
          --gold-400: #F59E0B !important;
          --excel-green: #107C41 !important;
          --excel-dark: #0b5e31 !important;
        }
        body, input, button, select, textarea, p, span, li, a, label {
          font-family: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
          letter-spacing: -0.01em;
        }
        h1, h2, h3, h4, h5, h6, .brand-title, .hero-title, .platform-brand-text h1, .cert-main-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif !important;
          letter-spacing: -0.025em;
        }

        /* Complex Layout Containment for Snappy INP Responsiveness */
        .admin-card, .dl-card, .course-card, .program-card, .table-responsive,
        .journey-step, .impact-card, .testimonial-card, .faq-item, footer {
          content-visibility: auto;
          contain-intrinsic-size: auto 240px;
        }
        @supports not (content-visibility: auto) {
          .admin-card, .dl-card, .course-card, .program-card, .table-responsive {
            contain: layout style paint;
          }
        }

        /* =========================================================
           GREACH IMPACT SIGNATURE ANIMATED LOADING EXPERIENCE
           ========================================================= */
        .greach-loader-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2147483640;
          background: radial-gradient(circle at center, rgba(10, 10, 94, 0.88) 0%, rgba(7, 18, 36, 0.96) 100%);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: none;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          opacity: 0;
          transition: opacity 0.25s ease, display 0.25s ease allow-discrete;
        }
        .greach-loader-backdrop.active {
          display: flex;
          opacity: 1;
        }
        @starting-style {
          .greach-loader-backdrop.active {
            opacity: 0;
          }
        }
        .greach-loader-card {
          background: linear-gradient(145deg, rgba(17, 38, 65, 0.95), rgba(10, 10, 94, 0.92));
          border: 1.5px solid rgba(100, 199, 212, 0.35);
          border-radius: 24px;
          padding: 2.4rem 2.8rem;
          max-width: 480px;
          width: 100%;
          text-align: center;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.55), 0 0 40px rgba(16, 124, 65, 0.25);
          position: relative;
          overflow: hidden;
          transform: translateY(0) scale(1);
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .greach-loader-orb-wrap {
          position: relative;
          width: 86px;
          height: 86px;
          margin: 0 auto 1.35rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .greach-loader-ring-outer {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 3px solid transparent;
          border-top-color: #64C7D4;
          border-right-color: #107C41;
          animation: greachOrbitSpin 1.15s cubic-bezier(0.5, 0.1, 0.5, 0.9) infinite;
          @media (prefers-reduced-motion: reduce) {
            animation: none;
            border-color: #64C7D4;
            opacity: 0.7;
          }
        }
        .greach-loader-ring-inner {
          position: absolute;
          inset: 10px;
          border-radius: 50%;
          border: 3px solid transparent;
          border-bottom-color: #F59E0B;
          border-left-color: #38bdf8;
          animation: greachOrbitSpinReverse 1.5s linear infinite;
          @media (prefers-reduced-motion: reduce) {
            animation: none;
            border-color: #F59E0B;
            opacity: 0.5;
          }
        }
        .greach-loader-core {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: linear-gradient(135deg, #107C41, #0A0A5E);
          border: 1.5px solid rgba(245, 158, 11, 0.7);
          color: #ffffff;
          font-family: 'Outfit', sans-serif !important;
          font-weight: 900;
          font-size: 1.15rem;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px rgba(100, 199, 212, 0.4);
          animation: greachCorePulse 1.6s ease-in-out infinite;
          @media (prefers-reduced-motion: reduce) {
            animation: none;
          }
        }
        .greach-loader-wordmark {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 2px;
          flex-wrap: nowrap;
          margin-bottom: 0.55rem;
          font-family: 'Outfit', sans-serif !important;
          font-size: 1.55rem;
          font-weight: 900;
          letter-spacing: 0.12em;
        }
        .greach-loader-char {
          display: inline-block;
          background: linear-gradient(135deg, #ffffff 0%, #64C7D4 50%, #F59E0B 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: greachWaveChar 1.4s ease-in-out infinite;
          animation-delay: calc(var(--char-idx, 0) * 0.06s);
          @media (prefers-reduced-motion: reduce) {
            animation: none;
          }
        }
        .greach-loader-char.space {
          width: 0.45rem;
        }
        .greach-loader-sub {
          color: #cbd5e1;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 1.1rem;
          min-height: 1.35em;
        }
        .greach-loader-bar-track {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 999px;
          overflow: hidden;
          position: relative;
        }
        .greach-loader-bar-fill {
          width: 45%;
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #107C41, #64C7D4, #F59E0B);
          animation: greachProgressSlide 1.25s ease-in-out infinite;
          @media (prefers-reduced-motion: reduce) {
            animation-duration: 8s;
          }
        }
        .greach-btn-inline-wave {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-weight: 800;
          letter-spacing: 0.04em;
        }
        .greach-btn-inline-wave .gi-badge-spin {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #ffffff;
          border-right-color: #64C7D4;
          animation: greachOrbitSpin 0.8s linear infinite;
        }
        @keyframes greachOrbitSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes greachOrbitSpinReverse {
          to { transform: rotate(-360deg); }
        }
        @keyframes greachCorePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        @keyframes greachWaveChar {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.92; }
          40% { transform: translateY(-5px) scale(1.08); opacity: 1; }
        }
        @keyframes greachProgressSlide {
          0% { transform: translateX(-110%); }
          100% { transform: translateX(240%); }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // Global Animated GREACH IMPACT Loader Controller
  const GreachLoader = {
    _el: null,
    _hideTimer: null,
    _ensureDOM: function() {
      if (typeof document === 'undefined' || !document.body) return null;
      let el = document.getElementById('greachGlobalLoaderOverlay');
      if (!el) {
        injectTypographyAndBrandColors();
        el = document.createElement('div');
        el.id = 'greachGlobalLoaderOverlay';
        el.className = 'greach-loader-backdrop';
        el.setAttribute('role', 'status');
        el.setAttribute('aria-live', 'polite');
        const text = 'GREACH IMPACT';
        const charsHtml = text.split('').map((ch, idx) =>
          ch === ' '
            ? `<span class="greach-loader-char space" style="--char-idx:${idx}">&nbsp;</span>`
            : `<span class="greach-loader-char" style="--char-idx:${idx}">${ch}</span>`
        ).join('');
        el.innerHTML = `
          <div class="greach-loader-card">
            <div class="greach-loader-orb-wrap">
              <div class="greach-loader-ring-outer"></div>
              <div class="greach-loader-ring-inner"></div>
              <div class="greach-loader-core">GI</div>
            </div>
            <div class="greach-loader-wordmark" aria-label="Greach Impact">${charsHtml}</div>
            <div class="greach-loader-sub" id="greachGlobalLoaderSub">Processing your request...</div>
            <div class="greach-loader-bar-track">
              <div class="greach-loader-bar-fill"></div>
            </div>
          </div>
        `;
        document.body.appendChild(el);
      }
      this._el = el;
      return el;
    },
    show: function(message = 'Processing your request...', autoHideMs = 8000) {
      const el = this._ensureDOM();
      if (!el) return;
      if (this._hideTimer) clearTimeout(this._hideTimer);
      const sub = document.getElementById('greachGlobalLoaderSub');
      if (sub) sub.textContent = message;
      el.classList.add('active');
      if (autoHideMs > 0) {
        this._hideTimer = setTimeout(() => this.hide(), autoHideMs);
      }
    },
    hide: function() {
      if (this._hideTimer) {
        clearTimeout(this._hideTimer);
        this._hideTimer = null;
      }
      const el = document.getElementById('greachGlobalLoaderOverlay');
      if (el) el.classList.remove('active');
    },
    wrap: async function(promiseOrFn, message = 'Processing your request...', minDisplayMs = 320) {
      const start = Date.now();
      this.show(message, 10000);
      try {
        const res = typeof promiseOrFn === 'function' ? await promiseOrFn() : await promiseOrFn;
        const elapsed = Date.now() - start;
        if (elapsed < minDisplayMs) {
          await new Promise(r => setTimeout(r, minDisplayMs - elapsed));
        }
        return res;
      } finally {
        this.hide();
      }
    },
    setButton: function(btn, isLoading, text = 'GREACH IMPACT...') {
      if (!btn) return;
      if (isLoading) {
        if (!btn.dataset.prevHtml) btn.dataset.prevHtml = btn.innerHTML;
        btn.disabled = true;
        btn.style.opacity = '0.9';
        btn.style.cursor = 'wait';
        btn.innerHTML = `<span class="greach-btn-inline-wave"><span class="gi-badge-spin"></span> <span>GREACH IMPACT • ${text}</span></span>`;
      } else {
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
        if (btn.dataset.prevHtml) {
          btn.innerHTML = btn.dataset.prevHtml;
          delete btn.dataset.prevHtml;
        }
      }
    }
  };
  if (typeof window !== 'undefined') {
    window.GreachLoader = GreachLoader;
  }

  function parseLocalDate(dateStr) {
    if (!dateStr) return null;
    const isoMatch = String(dateStr).trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (isoMatch) {
      return new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
    }
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? null : d;
  }

  function formatShortDate(dateStr, includeYear = false) {
    const d = parseLocalDate(dateStr);
    if (!d) return dateStr || '';
    const opts = includeYear
      ? { month: 'short', day: 'numeric', year: 'numeric' }
      : { month: 'short', day: 'numeric' };
    return d.toLocaleDateString('en-US', opts);
  }

  function parseStartDateTimeMs(startDate, startTime) {
    const d = parseLocalDate(startDate);
    if (!d) return null;
    let hours = 19, minutes = 30;
    if (startTime) {
      const m = String(startTime).match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/i);
      if (m) {
        hours = parseInt(m[1], 10);
        minutes = m[2] ? parseInt(m[2], 10) : 0;
        const mer = (m[3] || '').toUpperCase();
        if (mer === 'PM' && hours < 12) hours += 12;
        if (mer === 'AM' && hours === 12) hours = 0;
      }
    }
    d.setHours(hours, minutes, 0, 0);
    return d.getTime();
  }

  function formatRange(startStr, endStr) {
    if (!startStr) return '';
    const s = parseLocalDate(startStr);
    const e = endStr ? parseLocalDate(endStr) : null;
    if (!s) return startStr;

    const sMonth = s.toLocaleDateString('en-US', { month: 'short' });
    const sDay = s.getDate();
    const sYear = s.getFullYear();

    if (!e) return `${sMonth} ${sDay}, ${sYear}`;

    const eMonth = e.toLocaleDateString('en-US', { month: 'short' });
    const eDay = e.getDate();
    const eYear = e.getFullYear();

    if (sMonth === eMonth && sYear === eYear) {
      return `${sMonth} ${sDay} – ${eDay}, ${sYear}`;
    } else if (sYear === eYear) {
      return `${sMonth} ${sDay} – ${eMonth} ${eDay}, ${sYear}`;
    } else {
      return `${sMonth} ${sDay}, ${sYear} – ${eMonth} ${eDay}, ${eYear}`;
    }
  }

  function fetchWithTimeout(url, options = {}, timeoutMs = 2200) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    return fetch(url, { ...options, signal: controller.signal })
      .finally(() => clearTimeout(timer));
  }

  let syncRetryCount = 0;
  async function hydrateFromCloud() {
    if (typeof window !== "undefined" && window.location.pathname.toLowerCase().includes("admin.html")) return;
    try {
      const SUPABASE_URL = 'https://fkltvxhqizqrbvogodxv.supabase.co';
      const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZrbHR2eGhxaXpxcmJ2b2dvZHh2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI3MjgwNzIsImV4cCI6MjEwODMwNDA3Mn0.qwinwaYPmLyGAGLm4bXq87wfbS1EtdTUiVv_dEe6xRM';

      let cloudPricesSynced = false;
      let cloudSchedulesSynced = false;
      const sbHeaders = { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` };

      // 0. Proactively hydrate live prices & course schedules in parallel from Supabase Cloud
      try {
        const [prSettled, schSettled] = await Promise.allSettled([
          fetchWithTimeout(`${SUPABASE_URL}/rest/v1/course_prices?select=*`, { headers: sbHeaders }, 5000),
          fetchWithTimeout(`${SUPABASE_URL}/rest/v1/course_schedules?select=*`, { headers: sbHeaders }, 5000)
        ]);

        if (prSettled.status === 'fulfilled' && prSettled.value && prSettled.value.ok) {
          const rows = await prSettled.value.json();
          if (Array.isArray(rows) && rows.length > 0) {
            const currentPrices = (window.GreachDB && window.GreachDB.getPrices) ? window.GreachDB.getPrices() : {};
            rows.forEach(r => {
              const cKey = r.course_id || r.course_key;
              if (cKey) {
                const normKey = cKey === 'dashboard' ? 'excel_dashboard' : (cKey === 'sql_beginners' ? 'sql' : (cKey === 'complete_package' ? 'complete_course' : cKey));
                const regPrice = Number(r.original_price) || 10000;
                const curPrice = Number(r.promo_price) || 4000;
                const computedPct = regPrice > curPrice ? Math.round((1 - (curPrice / regPrice)) * 100) : (Number(r.discount_pct) || 0);
                const item = {
                  label: r.course_name || r.course_label || (currentPrices[normKey] ? currentPrices[normKey].label : normKey),
                  regular: regPrice,
                  current: curPrice,
                  discount: computedPct > 0 ? `${computedPct}% OFF` : 'Special Offer'
                };
                currentPrices[normKey] = item;
                if (normKey === 'excel_dashboard') currentPrices.dashboard = item;
                if (normKey === 'sql') currentPrices.sql_beginners = item;
                if (normKey === 'complete_course') currentPrices.complete_package = item;
              }
            });
            localStorage.setItem('greach_course_prices_v2', JSON.stringify(currentPrices));
            cloudPricesSynced = true;
          }
        }

        if (schSettled.status === 'fulfilled' && schSettled.value && schSettled.value.ok) {
          const schRows = await schSettled.value.json();
          if (Array.isArray(schRows) && schRows.length > 0) {
            const currentSchedules = (window.GreachDB && window.GreachDB.getSchedules) ? window.GreachDB.getSchedules() : {};
            schRows.forEach(r => {
              const cKey = r.course_id || r.course_key;
              if (!cKey) return;
              const normKey = cKey === 'dashboard' ? 'excel_dashboard' : (cKey === 'sql_beginners' ? 'sql' : (cKey === 'complete_package' ? 'complete_course' : cKey));
              const existing = currentSchedules[normKey] || { courseKey: normKey, label: normKey };
              let days = existing.days || 'Saturdays & Sundays';
              let startTime = existing.startTime || '10:00 AM WAT';
              let endTime = existing.endTime || '12:30 PM WAT';

              if (r.time_slot) {
                const parts = String(r.time_slot).split('•').map(s => s.trim());
                if (parts.length >= 2) {
                  days = parts[0] || days;
                  const tParts = parts[1].split(/[–-]/).map(s => s.trim());
                  if (tParts[0]) startTime = tParts[0];
                  if (tParts[1]) endTime = tParts[1];
                } else {
                  startTime = parts[0] || startTime;
                }
              }

              const resolvedStart = r.start_date || existing.startDate;
              let resolvedEnd = existing.endDate;
              if (resolvedStart) {
                const sDate = parseLocalDate(resolvedStart);
                const eDate = resolvedEnd ? parseLocalDate(resolvedEnd) : null;
                const isCompleteSuite = normKey === 'complete_course';
                const minDurationDays = isCompleteSuite ? 80 : 21;
                const targetDays = isCompleteSuite ? 92 : 28;
                const diffDays = (sDate && eDate) ? Math.round((eDate.getTime() - sDate.getTime()) / 86400000) : -1;
                if (sDate && (!eDate || diffDays < minDurationDays)) {
                  const calc = new Date(sDate.getTime() + targetDays * 86400000);
                  const yy = calc.getFullYear();
                  const mm = String(calc.getMonth() + 1).padStart(2, '0');
                  const dd = String(calc.getDate()).padStart(2, '0');
                  resolvedEnd = `${yy}-${mm}-${dd}`;
                }
              }

              const updatedItem = Object.assign({}, existing, {
                courseKey: normKey,
                startDate: resolvedStart,
                endDate: resolvedEnd,
                deliveryMode: r.is_self_paced ? 'self_paced' : (r.delivery_mode || existing.deliveryMode || 'live'),
                days: days,
                startTime: startTime,
                endTime: endTime
              });
              currentSchedules[normKey] = updatedItem;
              if (normKey === 'excel_dashboard') currentSchedules.dashboard = Object.assign({}, updatedItem, { courseKey: 'dashboard' });
              if (normKey === 'sql') currentSchedules.sql_beginners = Object.assign({}, updatedItem, { courseKey: 'sql_beginners' });
              if (normKey === 'complete_course') currentSchedules.complete_package = Object.assign({}, updatedItem, { courseKey: 'complete_package' });
            });
            localStorage.setItem('greach_course_schedules_v2', JSON.stringify(currentSchedules));
            cloudSchedulesSynced = true;
          }
        }

        if (cloudPricesSynced || cloudSchedulesSynced) {
          syncAll();
        }
      } catch(e) {}

      // Hydrate universal site config (Impact Stats, Classroom ON/OFF states, Schedules) from /api/site-data
      try {
        if (typeof window !== 'undefined' && window.location && /^https?:$/i.test(window.location.protocol)) {
          const siteRes = await fetchWithTimeout('/api/site-data', {}, 3000);
          if (siteRes && siteRes.ok) {
            const siteJson = await siteRes.json();
            const d = siteJson && (siteJson.data || siteJson);
            let updatedAny = false;
            if (!cloudPricesSynced && d && Array.isArray(d.prices) && d.prices.length > 0) {
              const currentPrices = (window.GreachDB && window.GreachDB.getPrices) ? window.GreachDB.getPrices() : {};
              d.prices.forEach(p => {
                const cKey = p.id || p.course_id;
                if (!cKey) return;
                const normKey = cKey === 'dashboard' ? 'excel_dashboard' : (cKey === 'sql_beginners' ? 'sql' : (cKey === 'complete_package' ? 'complete_course' : cKey));
                const regPrice = Number(p.originalPrice || p.original_price) || 10000;
                const curPrice = Number(p.promoPrice || p.promo_price) || 4000;
                const computedPct = regPrice > curPrice ? Math.round((1 - (curPrice / regPrice)) * 100) : (Number(p.discountPct || p.discount_pct) || 0);
                const item = {
                  label: p.name || p.course_name || (currentPrices[normKey] ? currentPrices[normKey].label : normKey),
                  regular: regPrice,
                  current: curPrice,
                  discount: computedPct > 0 ? `${computedPct}% OFF` : 'Special Offer'
                };
                currentPrices[normKey] = item;
                if (normKey === 'excel_dashboard') currentPrices.dashboard = item;
                if (normKey === 'sql') currentPrices.sql_beginners = item;
                if (normKey === 'complete_course') currentPrices.complete_package = item;
              });
              localStorage.setItem('greach_course_prices_v2', JSON.stringify(currentPrices));
              cloudPricesSynced = true;
              updatedAny = true;
            }
            if (d && d.impactStats && typeof d.impactStats === 'object') {
              localStorage.setItem('greach_site_impact_stats_v1', JSON.stringify(d.impactStats));
              updatedAny = true;
            }
            if (d && d.classroomStates && typeof d.classroomStates === 'object') {
              const prevStates = JSON.parse(localStorage.getItem('greach_classroom_states_v2') || '{}');
              localStorage.setItem('greach_classroom_states_v2', JSON.stringify(Object.assign({}, prevStates, d.classroomStates)));
              updatedAny = true;
            }
            if (d && d.schedules && typeof d.schedules === 'object' && !Array.isArray(d.schedules)) {
              const prevSch = JSON.parse(localStorage.getItem('greach_course_schedules_v2') || '{}');
              localStorage.setItem('greach_course_schedules_v2', JSON.stringify(Object.assign({}, prevSch, d.schedules)));
              updatedAny = true;
            }
            if (updatedAny) syncAll();
          }
        }
      } catch (e) {}

      // ONLY fetch static site-data.json as a fallback if Supabase is offline AND localStorage is empty
      const hasLocalPrices = !!localStorage.getItem('greach_course_prices_v2');
      if (!cloudPricesSynced && !hasLocalPrices) {
        let res = null;
        try {
          res = await fetchWithTimeout('site-data.json', {}, 1000);
        } catch (e) {
          try {
            res = await fetchWithTimeout('../site-data.json', {}, 1000);
          } catch (e2) {}
        }

        if (res && res.ok) {
          const json = await res.json();
          const data = json.data || json;
          if (data.prices && !localStorage.getItem('greach_course_prices_v2')) {
            localStorage.setItem('greach_course_prices_v2', JSON.stringify(data.prices));
          }
          if (data.schedules && !localStorage.getItem('greach_course_schedules_v2')) {
            localStorage.setItem('greach_course_schedules_v2', JSON.stringify(data.schedules));
          }
          if (data.blogPosts && Array.isArray(data.blogPosts) && !localStorage.getItem('greach_blog_posts_v2')) {
            localStorage.setItem('greach_blog_posts_v2', JSON.stringify(data.blogPosts));
          }
          syncAll();
        }
      }
    } catch (err) {
      console.warn('[GreachSync] Cloud hydration fallback to local defaults:', err);
    }
  }

function syncAll() {
    if (typeof window !== "undefined" && window.location.pathname.toLowerCase().includes("admin.html")) return;
    let prices = null;
    let schedules = null;

    if (window.GreachDB && typeof window.GreachDB.getPrices === 'function') {
      prices = window.GreachDB.getPrices();
      schedules = window.GreachDB.getSchedules();
    } else {
      // Fallback: direct localStorage read if GreachDB has not finished loading yet
      try {
        const rawP = localStorage.getItem('greach_course_prices_v2');
        if (rawP) prices = JSON.parse(rawP);
        const rawS = localStorage.getItem('greach_course_schedules_v2');
        if (rawS) schedules = JSON.parse(rawS);
      } catch (e) {}

      // Schedule retry so when GreachDB initializes it re-syncs
      if (syncRetryCount < 30) {
        syncRetryCount++;
        setTimeout(syncAll, 50);
      }
    }

    if (!prices) return;
    if (!schedules) schedules = {};

    // 1. Synchronize Course Cards (on index.html & training.html)
    const cards = document.querySelectorAll('.course-card, .program-card');
    cards.forEach(card => {
      // Determine which course this card represents
      const cardText = (card.innerText || card.textContent || '').toLowerCase();
      const cardLinks = Array.from(card.querySelectorAll('a')).map(a => a.getAttribute('href') || '').join(' ').toLowerCase();

      let matchedDef = null;
      for (const def of COURSE_DEFS) {
        if (card.id && (card.id === def.cardId || card.id.includes(def.key))) {
          matchedDef = def;
          break;
        }
        if (def.pageUrl) {
          const pageLower = def.pageUrl.toLowerCase();
          const pageSlug = pageLower.replace(/\.html$/, '');
          if (cardLinks.includes(pageLower) || cardLinks.includes(pageSlug)) {
            matchedDef = def;
            break;
          }
        }
        for (const alias of def.aliases) {
          const h = card.querySelector('h3, h4');
          if (h && h.textContent.toLowerCase().includes(alias)) {
            matchedDef = def;
            break;
          }
        }
        if (matchedDef) break;
      }

      if (!matchedDef) return;

      const pr = prices[matchedDef.key];
      const sch = schedules[matchedDef.key] || {};

      // A. Update Pricing in Card
      if (pr) {
        // Price container (both .course-price and .price-section)
        const priceBox = card.querySelector('.course-price, .price-section');
        if (priceBox) {
          const formattedCur = Number(pr.current).toLocaleString();
          const formattedReg = Number(pr.regular).toLocaleString();

          // Full price display
          const priceFullEl = priceBox.querySelector('.price-full');
          if (priceFullEl) {
            priceFullEl.innerHTML = `<del style="color:var(--gi-subtle, #94a3b8); font-size:1rem; text-decoration:line-through;">₦${formattedReg}</del> <span class="gi-price-figure" style="color:var(--gi-ink, #0A0A5E); font-weight:800; font-size:1.4rem;">₦${formattedCur}</span> <span class="gi-discount-pill" style="background:rgba(14,154,167,0.12); color:var(--gi-teal, #0E9AA7); border:1px solid rgba(14,154,167,0.32); font-size:0.72rem; font-weight:700; padding:2px 9px; border-radius:20px;">${pr.discount}</span>`;
          } else {
            // In index.html format
            priceBox.innerHTML = `
              <del style="color:var(--gi-subtle, #94a3b8); font-size:1rem; text-decoration:line-through;">₦${formattedReg}</del>
              <span class="gi-price-figure" style="color:var(--gi-ink, #0A0A5E); font-weight:800; font-size:1.5rem;">₦${formattedCur}</span>
              <span class="gi-discount-pill" style="background:rgba(14,154,167,0.12); color:var(--gi-teal, #0E9AA7); border:1px solid rgba(14,154,167,0.32); font-size:0.7rem; font-weight:700; padding:2px 9px; border-radius:20px; vertical-align:middle;">${pr.discount}</span>
              <span class="early-price" style="color:var(--gi-teal, #0E9AA7); font-weight:700; display:block; margin-top:4px;">Special Offer: ₦${formattedCur}</span>
            `;
          }

          // Early price sublabel if present separately
          const earlyEl = priceBox.querySelector('.early-price, .price-early');
          if (earlyEl) {
            earlyEl.innerHTML = `Special Offer: ₦${formattedCur}`;
          }

          // Keep any price figure inside the card's Enroll button synced too
          const enrollBtn = card.querySelector('.btn-enroll, a[href*="registration"]');
          if (enrollBtn && /₦[\d,]+/.test(enrollBtn.innerHTML)) {
            enrollBtn.innerHTML = enrollBtn.innerHTML.replace(/₦[\d,]+/g, `₦${formattedCur}`);
          }
        }
      }

      // B. Update Schedule & Delivery Mode in Card
      const metaBox = card.querySelector('.course-meta, .program-meta');
      if (metaBox && sch) {
        if (sch.deliveryMode === 'self_paced') {
          metaBox.innerHTML = `
            <span><i class="fas fa-play-circle" style="color:#0E9AA7;"></i> Self-Paced (Recorded)</span>
            <span><i class="fas fa-clock" style="color:#0A0A5E;"></i> 24/7 On-Demand Access</span>
          `;
        } else {
          metaBox.innerHTML = `
            <span><i class="fas fa-calendar-alt"></i> ${sch.startDate ? formatRange(sch.startDate, sch.endDate) : '4 Weeks'}</span>
            <span><i class="fas fa-video"></i> ${sch.days || 'Saturdays & Sundays'}</span>
            <span style="font-size:0.78rem; color:#64748b;"><i class="fas fa-clock"></i> ${sch.startTime || '10:00 AM WAT'}</span>
          `;
        }
      }
    });

    // 1b. Universal inline data-sync-* price/regular/discount bindings (e.g., Learning Pathway bundle banner)
    document.querySelectorAll('[data-sync-price], [data-sync-regular], [data-sync-discount]').forEach(el => {
      const key = el.getAttribute('data-sync-price') || el.getAttribute('data-sync-regular') || el.getAttribute('data-sync-discount');
      if (!key) return;
      const normKey = key === 'complete_package' ? 'complete_course' : (key === 'sql_beginners' ? 'sql' : (key === 'dashboard' ? 'excel_dashboard' : key));
      const pr = prices[normKey] || prices[key];
      if (!pr) return;
      if (el.hasAttribute('data-sync-price')) el.textContent = `₦${Number(pr.current).toLocaleString()}`;
      if (el.hasAttribute('data-sync-regular')) el.textContent = `₦${Number(pr.regular).toLocaleString()}`;
      if (el.hasAttribute('data-sync-discount')) el.textContent = pr.discount || '';
    });

    // 2. Synchronize Individual Course Detail Pages (supports both Vercel clean URLs like /excel-beginners and .html URLs)
    const currentPath = window.location.pathname.toLowerCase().replace(/\/+$/, '').replace(/\.html$/, '');
    let currentCourseDef = null;

    for (const def of COURSE_DEFS) {
      if (def.pageUrl) {
        const slug = def.pageUrl.toLowerCase().replace(/\.html$/, '');
        if (currentPath === '/' + slug || currentPath === slug || currentPath.endsWith('/' + slug)) {
          currentCourseDef = def;
          break;
        }
      }
    }

    if (currentCourseDef) {
      const pr = prices[currentCourseDef.key];
      const sch = schedules[currentCourseDef.key];

      if (pr) {
        const formattedCur = Number(pr.current).toLocaleString();
        const formattedReg = Number(pr.regular).toLocaleString();

        // Update hero price tag
        const priceTag = document.querySelector('.course-hero .price-tag, .price-tag');
        if (priceTag) {
          priceTag.innerHTML = `
            <del style="color:var(--gi-subtle, #94a3b8); font-size:1.15rem; text-decoration:line-through;">₦${formattedReg}</del>
            <span class="gi-price-figure" style="color:var(--gi-ink, #0A0A5E); font-weight:900; font-size:2.2rem;">₦${formattedCur}</span>
            <span class="early gi-discount-pill" style="background:rgba(14,154,167,0.12); color:var(--gi-teal, #0E9AA7); border:1px solid rgba(14,154,167,0.32); font-size:0.85rem; padding:5px 14px; border-radius:50px;">${pr.discount} · Special Offer</span>
          `;
        }

        // Update enrollment CTA buttons mentioning fee or Register Now
        document.querySelectorAll('a.btn-enroll, a.btn-primary').forEach(btn => {
          const txt = btn.textContent || '';
          if (txt.includes('₦') || (btn.classList.contains('btn-enroll') && txt.includes('Register Now'))) {
            btn.innerHTML = `<i class="fas fa-user-plus"></i> Register Now – ₦${formattedCur} Special Offer`;
          }
        });
      }

      if (sch) {
        // Update Start Date section
        const startDateTitle = Array.from(document.querySelectorAll('h4')).find(h => h.textContent.trim().toLowerCase() === 'start date');
        if (startDateTitle && startDateTitle.nextElementSibling) {
          if (sch.deliveryMode === 'self_paced') {
            startDateTitle.nextElementSibling.innerHTML = `<strong>Immediate Access (Recorded Modules)</strong>`;
          } else if (sch.startDate) {
            startDateTitle.nextElementSibling.innerHTML = `<strong>${formatRange(sch.startDate, sch.endDate)}</strong>`;
          }
        }

        // Update Schedule section
        const scheduleTitle = Array.from(document.querySelectorAll('h4')).find(h => h.textContent.trim().toLowerCase() === 'schedule');
        if (scheduleTitle && scheduleTitle.nextElementSibling) {
          if (sch.deliveryMode === 'self_paced') {
            scheduleTitle.nextElementSibling.innerHTML = `<strong>Learn At Your Own Pace</strong><br>24/7 Lifetime Access to all recorded videos & exercises`;
          } else {
            scheduleTitle.nextElementSibling.innerHTML = `<strong>${sch.days || 'Saturdays & Sundays'}</strong><br>${sch.startTime || '10:00 AM WAT'} – ${sch.endTime || '12:30 PM WAT'}`;
          }
        }
      }
    }

    // 3. Synchronize Registration Page Course Selector (registration.html)
    const regCards = document.querySelectorAll('.course-card-option');
    let selectedRegUpdate = null;
    regCards.forEach(rc => {
      const radio = rc.querySelector('input[type="radio"]');
      if (!radio) return;
      const val = radio.value;
      const pricingKey = (window.GreachDB && window.GreachDB.getCanonicalPricingKey)
        ? window.GreachDB.getCanonicalPricingKey(val)
        : (val === 'sql_beginners' ? 'sql' : (val === 'complete_package' ? 'complete_course' : (val === 'dashboard' ? 'excel_dashboard' : val)));
      const pr = prices[pricingKey] || prices[val];
      if (pr) {
        const actualEl = rc.querySelector('.price-actual');
        const slashedEl = rc.querySelector('.price-slashed');
        const tagEl = rc.querySelector('.course-card-tag');
        if (actualEl) actualEl.textContent = '₦' + Number(pr.current).toLocaleString();
        if (slashedEl) slashedEl.textContent = '₦' + Number(pr.regular).toLocaleString();
        if (tagEl) {
          tagEl.textContent = (val === 'complete_package' || pricingKey === 'complete_course')
            ? `🔥 BEST VALUE · 3 MONTHS (${pr.discount})`
            : `${pr.discount} SPECIAL`;
        }

        // Keep original radio value for selection state, with live cloud pricing
        const safeLabel = String(pr.label || '').replace(/'/g, "\\'");
        rc.setAttribute('onclick', `selectCourseCard('${val}', ${pr.current}, ${pr.regular}, '${safeLabel}')`);
        if (rc.classList.contains('selected') || radio.checked) {
          selectedRegUpdate = { val, current: pr.current, regular: pr.regular, label: pr.label };
        }
      }
    });
    if (selectedRegUpdate && typeof window.selectCourseCard === 'function') {
      window.selectCourseCard(selectedRegUpdate.val, selectedRegUpdate.current, selectedRegUpdate.regular, selectedRegUpdate.label);
    }

    // 4. Synchronize Top Sticky Announcement Banner & Live Countdown from Course Schedule Tab
    syncStickyBanners(schedules, currentCourseDef, currentPath);

    // 5. Synchronize HTML Advert Slides (training.html hero advert showcase) from Schedule & Pricing Tabs
    syncAdvertSlides(prices, schedules);

    // 6. Synchronize Public Impact Statistics (index.html & training.html)
    syncImpactStats();

    console.log('[GreachSync] Universal cards, prices, schedules, banners, adverts, and stats synchronized successfully.');
  }

  let __bannerCountdownTimer = null;

  function escapeSyncHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pickBannerSchedule(schedules, currentCourseDef, currentPath) {
    if (!schedules || typeof schedules !== 'object') return null;
    if (currentCourseDef && schedules[currentCourseDef.key]) {
      return { key: currentCourseDef.key, sch: schedules[currentCourseDef.key], isMulti: false };
    }
    const isTrainingPage = currentPath === '/training' || currentPath === 'training' || currentPath.endsWith('/training');
    if (isTrainingPage) {
      return { key: 'training_multi', sch: schedules.excel_beginners || Object.values(schedules)[0], isMulti: true };
    }
    // General pages (index.html, blog.html, etc.): pull primary Excel Beginners schedule, or nearest live schedule
    if (schedules.excel_beginners) {
      return { key: 'excel_beginners', sch: schedules.excel_beginners, isMulti: false };
    }
    const firstKey = Object.keys(schedules)[0];
    return firstKey ? { key: firstKey, sch: schedules[firstKey], isMulti: false } : null;
  }

  function syncStickyBanners(schedules, currentCourseDef, currentPath) {
    if (typeof document === 'undefined' || !schedules) return;
    const banners = document.querySelectorAll('.sticky-course-banner, .sticky-banner');
    if (!banners.length) return;

    const picked = pickBannerSchedule(schedules, currentCourseDef, currentPath);
    if (!picked || !picked.sch) return;

    let countdownTargetMs = null;
    let isSelfPacedBanner = false;

    banners.forEach(banner => {
      const flexRow = banner.querySelector('.banner-flex') || banner.firstElementChild;
      if (!flexRow) return;
      const infoSpan = flexRow.querySelector(':scope > span');

      if (picked.isMulti) {
        const order = [
          { key: 'excel_beginners', short: 'Excel Beginners' },
          { key: 'excel_dashboard', short: 'Dashboard' },
          { key: 'power_bi', short: 'Power BI' },
          { key: 'sql', short: 'SQL' },
          { key: 'statistics', short: 'Statistics' },
          { key: 'python', short: 'Python' }
        ];
        const parts = [];
        const nowMs = Date.now();
        let nearestFutureMs = null;
        let fallbackMs = null;

        order.forEach(item => {
          const s = schedules[item.key];
          if (!s) return;
          if (s.deliveryMode === 'self_paced') {
            parts.push(`${item.short}: Self-Paced`);
          } else if (s.startDate) {
            parts.push(`${item.short}: ${formatShortDate(s.startDate)}`);
            const ms = parseStartDateTimeMs(s.startDate, s.startTime);
            if (ms) {
              if (!fallbackMs || ms > fallbackMs) fallbackMs = ms;
              if (ms > nowMs && (!nearestFutureMs || ms < nearestFutureMs)) {
                nearestFutureMs = ms;
              }
            }
          }
        });

        countdownTargetMs = nearestFutureMs || fallbackMs;
        if (infoSpan && parts.length > 0) {
          infoSpan.innerHTML = `
            <i class="fas fa-fire" style="margin-right: 8px; color: #64C7D4;"></i>
            <strong>Upcoming Course Schedule</strong>
            <span style="opacity: 0.9; margin: 0 8px;">|</span>
            <span style="opacity: 0.95;">${escapeSyncHtml(parts.join(' | '))}</span>
          `;
        }
      } else {
        const sch = picked.sch;
        const label = sch.label || 'Excel Beginners';
        const cohort = sch.cohort ? ` – ${sch.cohort}` : '';
        let detailText = 'Enrollment Open';

        if (sch.deliveryMode === 'self_paced') {
          isSelfPacedBanner = true;
          detailText = 'Self-Paced · Start Anytime';
        } else if (sch.startDate) {
          detailText = `Starts ${formatShortDate(sch.startDate, true)}`;
          if (sch.days) detailText += ` (${sch.days})`;
          countdownTargetMs = parseStartDateTimeMs(sch.startDate, sch.startTime);
        }

        if (infoSpan) {
          infoSpan.innerHTML = `
            <i class="fas fa-fire" style="margin-right: 8px; color: #64C7D4;"></i>
            <strong>${escapeSyncHtml(label + cohort)}</strong>
            <span style="opacity: 0.9; margin: 0 8px;">|</span>
            <span style="opacity: 0.95;">${escapeSyncHtml(detailText)}</span>
          `;
        }
      }

      // Take ownership of the countdown span so legacy hardcoded inline scripts cannot overwrite it
      const legacyEl = banner.querySelector('#bannerCountdown');
      if (legacyEl) {
        legacyEl.removeAttribute('id');
        legacyEl.classList.add('gi-live-countdown');
      }
    });

    const liveCountdownEls = document.querySelectorAll('.gi-live-countdown');
    if (__bannerCountdownTimer) {
      clearInterval(__bannerCountdownTimer);
      __bannerCountdownTimer = null;
    }

    if (liveCountdownEls.length > 0) {
      const renderCountdown = () => {
        if (isSelfPacedBanner) {
          liveCountdownEls.forEach(el => { el.textContent = '24/7 On-Demand'; });
          return;
        }
        if (!countdownTargetMs) {
          liveCountdownEls.forEach(el => { el.textContent = 'Enrolling Now'; });
          return;
        }
        const distance = countdownTargetMs - Date.now();
        if (distance <= 0) {
          liveCountdownEls.forEach(el => { el.textContent = 'Enrolling Now!'; });
          return;
        }
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        const text = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        liveCountdownEls.forEach(el => { el.textContent = text; });
      };
      renderCountdown();
      __bannerCountdownTimer = setInterval(renderCountdown, 1000);
    }
  }

  function syncAdvertSlides(prices, schedules) {
    if (typeof document === 'undefined') return;
    const advertSlides = document.querySelectorAll('[data-advert-course]');
    if (!advertSlides.length) return;

    advertSlides.forEach(slide => {
      const courseKey = slide.getAttribute('data-advert-course');
      if (!courseKey) return;
      const pr = prices ? (prices[courseKey] || null) : null;
      const sch = schedules ? (schedules[courseKey] || null) : null;

      if (sch) {
        const cohortEl = slide.querySelector('[data-advert-cohort]');
        if (cohortEl && sch.cohort) cohortEl.textContent = sch.cohort;

        const dateEl = slide.querySelector('[data-advert-date]');
        if (dateEl) {
          dateEl.textContent = sch.deliveryMode === 'self_paced'
            ? 'Self-Paced · Start Anytime'
            : (sch.startDate ? `Starts ${formatShortDate(sch.startDate, true)}` : '4 Weeks Live');
        }

        const rangeEl = slide.querySelector('[data-advert-range]');
        if (rangeEl) {
          rangeEl.textContent = sch.deliveryMode === 'self_paced'
            ? '24/7 On-Demand Access'
            : (sch.startDate ? formatRange(sch.startDate, sch.endDate) : '4 Weeks Intensive');
        }

        const daysEl = slide.querySelector('[data-advert-days]');
        if (daysEl) {
          daysEl.textContent = sch.deliveryMode === 'self_paced'
            ? 'Recorded HD Modules + Support'
            : `${sch.days || 'Saturdays & Sundays'} · ${sch.startTime || '10:00 AM WAT'}`;
        }
      }

      if (pr) {
        const priceEl = slide.querySelector('[data-advert-price]');
        if (priceEl) priceEl.textContent = '₦' + Number(pr.current).toLocaleString();

        const regEl = slide.querySelector('[data-advert-regular]');
        if (regEl) regEl.textContent = '₦' + Number(pr.regular).toLocaleString();

        const discEl = slide.querySelector('[data-advert-discount]');
        if (discEl) discEl.textContent = pr.discount || 'Special Offer';
      }
    });
  }

  function syncImpactStats() {
    if (typeof document === 'undefined') return;
    let stats = null;
    if (window.GreachDB && typeof window.GreachDB.getImpactStats === 'function') {
      stats = window.GreachDB.getImpactStats();
    } else {
      try {
        const raw = localStorage.getItem('greach_site_impact_stats_v1');
        if (raw) stats = JSON.parse(raw);
      } catch (e) {}
    }
    if (!stats) return;

    const formatStat = (key, val) => {
      if (key === 'studentsTrained' || key === 'trainingHours' || key === 'certificatesAwarded') {
        return Number(val || 0).toLocaleString() + '+';
      }
      if (key === 'completionRate') {
        return Math.min(100, Math.max(0, Number(val || 96))) + '%';
      }
      if (key === 'avgRating') {
        return String(val || '4.9') + '/5';
      }
      return Number(val || 0).toLocaleString();
    };

    document.querySelectorAll('[data-impact-stat]').forEach(el => {
      const key = el.getAttribute('data-impact-stat');
      if (!key || stats[key] === undefined) return;
      const numeric = parseFloat(stats[key]);
      if (!isNaN(numeric) && el.hasAttribute('data-target')) {
        el.setAttribute('data-target', String(Math.round(numeric)));
      }
      el.textContent = formatStat(key, stats[key]);
    });

    document.querySelectorAll('[data-impact-bar]').forEach(bar => {
      const key = bar.getAttribute('data-impact-bar');
      if (key === 'completionRate') {
        const pct = Math.min(100, Math.max(0, Number(stats.completionRate || 96)));
        bar.style.width = pct + '%';
      }
    });
  }

  function initVisitorAnalyticsTracking() {
    if (typeof document === 'undefined' || typeof window === 'undefined' || window.__greachAnalyticsInit) return;
    const p = (window.location && window.location.pathname || '').toLowerCase();
    if (p.includes('admin')) return;
    window.__greachAnalyticsInit = true;

    if (window.GreachDB && typeof window.GreachDB.trackPageView === 'function') {
      window.GreachDB.trackPageView({ page: p });
    }

    document.addEventListener('click', (e) => {
      if (!window.GreachDB || typeof window.GreachDB.trackConversionEvent !== 'function') return;
      const target = e.target && e.target.closest ? e.target.closest('a, button') : null;
      if (!target) return;
      const href = (target.getAttribute('href') || '').toLowerCase();
      const txt = (target.textContent || '').toLowerCase();

      if (href.includes('wa.me') || href.includes('whatsapp.com')) {
        window.GreachDB.trackConversionEvent('whatsapp', { label: (target.textContent || 'WhatsApp').trim().slice(0, 40) });
      } else if (href.includes('classroom/')) {
        window.GreachDB.trackConversionEvent('classroom', { label: (target.textContent || 'Classroom').trim().slice(0, 40) });
      } else if (href.includes('registration.html') || txt.includes('register') || txt.includes('enroll') || txt.includes('claim your spot') || txt.includes('reserve seat')) {
        window.GreachDB.trackConversionEvent('enroll', { label: (target.textContent || 'Enroll CTA').trim().slice(0, 40) });
      }
    }, { passive: true });
  }

  function bindGlobalNavigationLoader() {
    if (typeof document === 'undefined' || window.__greachNavLoaderBound) return;
    window.__greachNavLoaderBound = true;

    // Ensure loader automatically hides if browser navigates back/forward
    window.addEventListener('pageshow', () => {
      if (window.GreachLoader) window.GreachLoader.hide();
    });
    // Note: Global artificial link interception removed so plain link navigation is instantaneous (<200ms)
    // GreachLoader remains fully available for explicit asynchronous operations (code verification, DB calls)
  }

  function initGreachMotion() {
    if (typeof document === 'undefined' || typeof window === 'undefined' || window.__greachMotionInit) return;
    const p = (window.location && window.location.pathname || '').toLowerCase();
    // Scope public motion system away from Admin Console and interactive Classroom workspaces
    if (p.includes('admin') || p.includes('/classroom')) return;
    window.__greachMotionInit = true;

    const prefersReduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // 1. Ultra-thin scroll progress bar + scroll-aware header elevation
    let progressBar = document.querySelector && document.querySelector('.gi-scroll-progress');
    if (!progressBar && document.body && typeof document.createElement === 'function') {
      progressBar = document.createElement('div');
      progressBar.className = 'gi-scroll-progress';
      if (typeof progressBar.setAttribute === 'function') {
        progressBar.setAttribute('aria-hidden', 'true');
      }
      if (typeof document.body.prepend === 'function') {
        document.body.prepend(progressBar);
      } else if (typeof document.body.insertBefore === 'function') {
        document.body.insertBefore(progressBar, document.body.firstChild || null);
      } else if (typeof document.body.appendChild === 'function') {
        document.body.appendChild(progressBar);
      }
    }

    const headerEl = document.querySelector ? document.querySelector('header:not(.header)') : null;
    let scrollTicking = false;
    const updateScrollUI = () => {
      scrollTicking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      if (headerEl && headerEl.classList && typeof headerEl.classList.toggle === 'function') {
        headerEl.classList.toggle('gi-header-scrolled', scrollY > 18);
      }
      if (progressBar && progressBar.style && document.documentElement) {
        const docHeight = Math.max(1, (document.documentElement.scrollHeight || 1) - (window.innerHeight || 0));
        const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        progressBar.style.width = pct.toFixed(2) + '%';
      }
    };
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('scroll', () => {
        if (!scrollTicking) {
          scrollTicking = true;
          if (typeof window.requestAnimationFrame === 'function') {
            window.requestAnimationFrame(updateScrollUI);
          } else {
            updateScrollUI();
          }
        }
      }, { passive: true });
    }
    updateScrollUI();

    if (prefersReduced) return;

    // 2. Smooth staggered scroll-reveal for cards, headings, and steps
    const revealSelector = [
      '.section-title',
      '.section-sub',
      '.course-card',
      '.program-card',
      '.journey-step',
      '.why-item',
      '.stat-item',
      '.impact-item',
      '.testimonial-card',
      '.focus-card',
      '.team-card',
      '.blog-card',
      '.detail-card',
      '.feature-card',
      '.week-card',
      '.discount-item',
      '.pathway-step',
      '.faq-item',
      '.about-text',
      '.about-image',
      '.cta-banner .container',
      '.newsletter .container'
    ].join(', ');

    const targets = Array.from(document.querySelectorAll(revealSelector));
    if (targets.length && typeof IntersectionObserver === 'function') {
      const parentIndexMap = new WeakMap();
      const viewportH = window.innerHeight || 800;

      targets.forEach(el => {
        const rect = el.getBoundingClientRect();
        // Immediately show anything already within the initial viewport
        if (rect.top < viewportH * 0.92) return;

        const parent = el.parentElement || document.body;
        const idx = parentIndexMap.get(parent) || 0;
        parentIndexMap.set(parent, idx + 1);
        const delayMs = Math.min(idx * 65, 320);

        el.style.setProperty('--gi-delay', delayMs + 'ms');
        el.classList.add('gi-reveal');
      });

      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('gi-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

      targets.forEach(el => {
        if (el.classList.contains('gi-reveal')) observer.observe(el);
      });

      // Failsafe: never leave any element hidden if observer misses due to fast scroll/resize
      setTimeout(() => {
        document.querySelectorAll('.gi-reveal:not(.gi-visible)').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.top < (window.innerHeight || 800) + 120) {
            el.classList.add('gi-visible');
          }
        });
      }, 1200);
    }

    // 3. Smooth ease-out counter animation for stat numbers
    const counterEls = Array.from(document.querySelectorAll('.stat-item .number, .impact-item .number'));
    if (counterEls.length && typeof IntersectionObserver === 'function') {
      const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          obs.unobserve(el);
          if (el.dataset.giCounted) return;
          el.dataset.giCounted = '1';

          const raw = (el.textContent || '').trim();
          const match = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
          if (!match) return;
          const prefix = match[1] || '';
          const endVal = parseInt(match[2].replace(/,/g, ''), 10);
          const suffix = match[3] || '';
          if (!Number.isFinite(endVal) || endVal <= 0) return;

          const useCommas = match[2].includes(',');
          const duration = 900;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const val = Math.round(endVal * eased);
            el.textContent = prefix + (useCommas ? val.toLocaleString() : String(val)) + suffix;
            if (t < 1) {
              window.requestAnimationFrame(tick);
            } else {
              el.textContent = raw;
            }
          };
          window.requestAnimationFrame(tick);
        });
      }, { threshold: 0.35 });

      counterEls.forEach(el => counterObserver.observe(el));
    }
  }

  function initUniversalThemeToggle() {
    if (typeof document === 'undefined' || typeof window === 'undefined' || window.__greachThemeInit) return;
    const p = (window.location && window.location.pathname || '').toLowerCase();
    if (p.includes('admin') || p.includes('/classroom')) return;
    window.__greachThemeInit = true;

    const applyTheme = (theme) => {
      const next = theme === 'dark' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      document.querySelectorAll('.theme-toggle i, #themeToggleBtn i').forEach(ic => {
        ic.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
      });
    };

    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') applyTheme(saved);
    } catch (e) {}

    window.toggleTheme = function() {
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    };

    document.querySelectorAll('.theme-toggle, #themeToggleBtn').forEach(btn => {
      if (!btn.getAttribute('onclick') && !btn.dataset.giThemeBound) {
        btn.dataset.giThemeBound = '1';
        btn.addEventListener('click', () => window.toggleTheme());
      }
    });
  }

  // Execute on load if in browser
  if (typeof document !== 'undefined') {
    const bootGreachSync = () => {
      injectTypographyAndBrandColors();
      initUniversalThemeToggle();
      bindGlobalNavigationLoader();
      initGreachMotion();
      initVisitorAnalyticsTracking();
      syncAll();
      if (typeof hydrateFromCloud === "function") hydrateFromCloud();
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootGreachSync);
    } else {
      bootGreachSync();
    }
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('storage', (ev) => {
        if (ev && (ev.key === 'greach_course_schedules_v2' || ev.key === 'greach_course_prices_v2' || ev.key === 'greach_site_impact_stats_v1')) {
          syncAll();
        }
      });
    }
  }

  window.GreachToast = function(message, type = 'info') {
    if (typeof document === 'undefined' || !document.body) return;
    let stack = document.getElementById('giToastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'giToastStack';
      stack.className = 'gi-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      stack.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:99999;display:flex;flex-direction:column;gap:10px;max-width:380px;pointer-events:none;';
      document.body.appendChild(stack);
    }
    const toast = document.createElement('div');
    toast.className = `gi-toast ${type}`;
    const bg = type === 'error' ? '#7f1d1d' : (type === 'warning' ? '#78350f' : '#0A0A5E');
    const border = type === 'success' ? '#22c55e' : (type === 'error' ? '#f87171' : (type === 'warning' ? '#fbbf24' : '#64C7D4'));
    toast.style.cssText = `pointer-events:auto;background:${bg};color:#ffffff;border:1px solid rgba(255,255,255,0.22);border-left:4px solid ${border};border-radius:12px;padding:13px 16px;font-size:0.88rem;font-weight:600;box-shadow:0 14px 36px rgba(5,8,33,0.32);font-family:Plus Jakarta Sans,system-ui,sans-serif;transition:opacity 0.25s ease;`;
    toast.textContent = String(message || '');
    stack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 260);
    }, 4200);
  };

  window.GreachSync = {
    refresh: syncAll,
    hydrate: hydrateFromCloud,
    inject: injectTypographyAndBrandColors,
    loader: GreachLoader,
    toast: window.GreachToast
  };
})();
