/**
 * Greach Impact Academy — Course Landing Page Conversion Engine (course-conversion.js)
 * Auto-enhances all 7 Course Landing Pages with:
 *   1. Interactive "Free Sample Lesson" Preview Button + Modal (with Try-It Mini Check)
 *   2. Instructor Bio & Verified Alumni Social Proof Section (Emmanuel Iheomamere · 4.9★)
 *   3. Sticky Bottom Enroll Bar (appears after scrolling past hero, live-synced price)
 */
(function () {
  'use strict';

  const COURSES = {
    'excel-beginners': {
      courseKey: 'excel_beginners',
      regKey: 'excel_beginners',
      title: 'Excel for Beginners',
      fallbackCur: 4000,
      fallbackReg: 5000,
      badge: 'Beginner · 4 Weeks · Live Studio',
      sampleLesson: {
        tag: 'FREE SAMPLE LESSON • MODULE 2',
        title: 'Multi-Criteria Revenue Reporting with SUMIFS',
        summary: 'In real Nigerian business reporting, managers rarely ask for a plain total. They ask: "How much did Lagos generate from Online orders in Q1?" Here is the exact formula pattern you master in Week 2.',
        snippetLabel: 'Formula Pattern (Copy & Test in Excel)',
        snippet: '=SUMIFS(Sales[Revenue_NGN], Sales[Region], "Lagos", Sales[Channel], "Online")',
        steps: [
          'Convert your raw dataset into an Excel Table first using Ctrl + T so formulas expand automatically.',
          'Place the numeric column you want to sum FIRST (Sales[Revenue_NGN]), followed by criteria range/value pairs.',
          'Lock header references with structured table names instead of fragile cell ranges like C2:C500.'
        ],
        quiz: {
          q: 'In =SUMIFS(sum_range, criteria_range1, criteria1), which argument always comes FIRST?',
          options: ['The text filter condition', 'The column of numbers to add (sum_range)', 'The worksheet name'],
          correct: 1,
          hint: 'Look at the first parameter inside =SUMIFS(Sales[Revenue_NGN], ...) — unlike SUMIF, SUMIFS puts the numeric range up front.',
          explain: 'Correct! Unlike SUMIF, SUMIFS always puts sum_range first so you can add unlimited criteria pairs after it.'
        }
      },
      outcomes: [
        { title: 'Clean & Structure Raw Business Data', detail: 'Turn messy CSV exports into structured Excel Tables (Ctrl + T) with zero broken references.' },
        { title: 'Write Multi-Criteria Business Formulas', detail: 'Build dynamic regional and channel summaries using SUMIFS, COUNTIFS, IF/IFS, and IFERROR.' },
        { title: 'Capstone Deliverable & QR Certificate', detail: 'Complete the guided 16-sheet workbook, submit your final report for instructor review, and earn a publicly verifiable certificate.' }
      ]
    },
    'excel-dashboard-beginners': {
      courseKey: 'excel_dashboard',
      regKey: 'excel_dashboard',
      title: 'Excel Dashboard for Beginners',
      fallbackCur: 4000,
      fallbackReg: 10000,
      badge: 'Beginner · 4 Weeks · Dashboard Studio',
      sampleLesson: {
        tag: 'FREE SAMPLE LESSON • MODULE 2',
        title: 'The 5-Second Executive Glance & Linked Slicers',
        summary: 'Great dashboards eliminate clutter. Learn how executives read KPI cards in a Z-pattern and how a single Slicer dynamically filters 5 charts at once.',
        snippetLabel: 'Dynamic KPI Card Link + Custom Delta Format',
        snippet: 'KPI Card Formula: =Calculations!B4\nCustom Variance Format: +0.0% ▲;-0.0% ▼;0.0%',
        steps: [
          'Hide raw PivotTables on a dedicated Calculations sheet and design your Dashboard canvas with Gridlines OFF.',
          'Select any KPI shape, click the Formula Bar, type =Calculations!B4, and press Enter for live-updating numbers.',
          'Right-click each Slicer → Report Connections → check all PivotTables so every chart reacts to one click.'
        ],
        quiz: {
          q: 'Which Excel setting lets one Region Slicer control multiple PivotCharts simultaneously?',
          options: ['Conditional Formatting', 'Freeze Panes', 'Slicer → Report Connections'],
          correct: 2,
          hint: 'Re-read Step 3 above: right-click the Slicer to connect it to all PivotTables in your workbook.',
          explain: 'Spot on! Report Connections links a single Slicer to every PivotTable sharing the same data cache.'
        }
      },
      outcomes: [
        { title: 'Build a 1-Page Executive KPI Dashboard', detail: 'Design clean KPI summary cards with custom variance arrows (+0.0% ▲ / -0.0% ▼) linked dynamically to PivotTables.' },
        { title: 'Wire Multi-Chart Interactive Slicers', detail: 'Connect Region, Channel, and Date timelines across every chart so executives filter an entire report in one click.' },
        { title: 'Portfolio-Ready Workbook & Certificate', detail: 'Finish with a real multi-region retail dashboard you can showcase in interviews and submit for instructor-reviewed certification.' }
      ]
    },
    'excel-advanced': {
      courseKey: 'excel_advanced',
      regKey: 'excel_advanced',
      title: 'Excel Advanced & Analytics',
      fallbackCur: 5000,
      fallbackReg: 10000,
      badge: 'Intermediate–Pro · 4 Weeks · Live Studio',
      sampleLesson: {
        tag: 'FREE SAMPLE LESSON • MODULE 1',
        title: 'Bulletproof Lookups with XLOOKUP & Dynamic Arrays',
        summary: 'Leave fragile VLOOKUP column-index bugs behind. Combine XLOOKUP with IF-not-found fallbacks and Power Query automation to cut 4 hours of weekly reporting down to 1 click.',
        snippetLabel: 'Production XLOOKUP Formula Pattern',
        snippet: '=XLOOKUP(A2, Products[SKU], Products[Unit_Price], "SKU Not Found", 0)',
        steps: [
          'XLOOKUP searches left or right — no more rearranging columns just to make VLOOKUP work.',
          'The 4th argument ("SKU Not Found") replaces wrapping every formula inside IFERROR.',
          'Pair with Power Query (Get & Transform) to automatically clean new monthly CSV drops with Refresh All.'
        ],
        quiz: {
          q: 'Why is XLOOKUP safer than VLOOKUP in automated financial models?',
          options: ['It returns direct column references and never breaks when columns are inserted', 'It only works on numbers', 'It requires sorting the table alphabetically'],
          correct: 0,
          hint: 'Think about what breaks VLOOKUP when a teammate inserts a new column in the middle of a lookup table.',
          explain: 'Exactly! VLOOKUP hard-codes a column number that silently breaks when someone inserts a column; XLOOKUP does not.'
        }
      },
      outcomes: [
        { title: 'Modern Lookups & Automated Cleaning', detail: 'Replace fragile VLOOKUPs with XLOOKUP, INDEX/MATCH, Dynamic Arrays, and repeatable Power Query pipelines.' },
        { title: 'Financial Models & Macro Automation', detail: 'Build scenario-tested reporting models, PivotTable analytics, and recorded macros that cut weekly manual work.' },
        { title: 'Capstone Tracker & QR Certificate', detail: 'Submit your completed automated workbook for Lead Instructor review and earn a publicly verifiable credential.' }
      ]
    },
    'power-bi-beginners': {
      courseKey: 'power_bi',
      regKey: 'power_bi',
      title: 'Power BI for Business Intelligence',
      fallbackCur: 5000,
      fallbackReg: 10000,
      badge: 'Beginner–Intermediate · 4 Weeks · BI Studio',
      sampleLesson: {
        tag: 'FREE SAMPLE LESSON • MODULE 3',
        title: 'Your First Executive YoY Growth % DAX Measure',
        summary: 'In Power BI, real analytical power comes from Measures — not calculated columns. See how CALCULATE + SAMEPERIODLASTYEAR computes Year-over-Year growth across any filter.',
        snippetLabel: 'Executive DAX Time-Intelligence Measures',
        snippet: 'Revenue PY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date]))\nYoY Growth % = DIVIDE([Total Revenue] - [Revenue PY], [Revenue PY], 0)',
        steps: [
          'Always connect a dedicated continuous DimDate table (marked as Date Table) to your Fact Sales table.',
          'Use DIVIDE(numerator, denominator, 0) instead of "/" so zero-sales periods never throw Infinity errors.',
          'Drop [YoY Growth %] onto any KPI card or regional matrix — DAX recalculates instantly for every slicer selection.'
        ],
        quiz: {
          q: 'Why do Power BI pros prefer DIVIDE(A, B, 0) over A / B in DAX measures?',
          options: ['It makes charts render in 3D', 'It safely handles division by zero without returning Infinity or blank errors', 'It replaces the need for a Date table'],
          correct: 1,
          hint: 'Check Step 2 above: what happens when [Revenue PY] is zero if you use the plain "/" operator?',
          explain: 'Correct! DIVIDE safely returns your fallback (0 or BLANK) whenever the denominator is zero.'
        }
      },
      outcomes: [
        { title: 'Design Proper Star Schema Models', detail: 'Structure Fact and Dimension tables with clean 1-to-Many relationships and dedicated Date tables.' },
        { title: 'Write Core & Time-Intelligence DAX', detail: 'Build CALCULATE, DIVIDE, TOTALYTD, and YoY Growth % measures inside the interactive DAX Studio and Power BI Desktop.' },
        { title: 'Publish an Interactive BI Report', detail: 'Deliver a multi-page executive Power BI report with cross-filtering slicers for your portfolio and certificate review.' }
      ]
    },
    'sql-beginners': {
      courseKey: 'sql',
      regKey: 'sql_beginners',
      title: 'SQL for Beginners & Data Analytics',
      fallbackCur: 5000,
      fallbackReg: 25000,
      badge: 'Beginner–Intermediate · 4 Weeks · SQL Sandbox',
      sampleLesson: {
        tag: 'FREE SAMPLE LESSON • MODULE 3',
        title: 'Finding Top-Performing Regions with GROUP BY & HAVING',
        summary: 'Every data analyst interview tests whether you know the difference between WHERE and HAVING. Practice the exact query structure used on production PostgreSQL & SQLite databases.',
        snippetLabel: 'Production Aggregation Query',
        snippet: 'SELECT region, COUNT(*) AS orders, SUM(revenue) AS total_rev\nFROM sales_orders\nWHERE order_date >= \'2026-01-01\'\nGROUP BY region\nHAVING SUM(revenue) > 1000000\nORDER BY total_rev DESC;',
        steps: [
          'WHERE filters individual rows BEFORE grouping (e.g., excluding old 2025 orders).',
          'GROUP BY collapses rows into one summary row per region.',
          'HAVING filters the aggregated groups AFTER SUM(revenue) has been calculated.'
        ],
        quiz: {
          q: 'Which SQL clause filters aggregated groups (such as SUM(revenue) > 1000000) AFTER GROUP BY?',
          options: ['WHERE', 'ORDER BY', 'HAVING'],
          correct: 2,
          hint: 'Look at Step 3 above: WHERE runs on raw rows before grouping; another clause runs on aggregate totals after GROUP BY.',
          explain: 'Nailed it! WHERE runs before GROUP BY on raw rows; HAVING runs after GROUP BY on aggregate totals.'
        }
      },
      outcomes: [
        { title: 'Query Multi-Table Databases Live', detail: 'Practice SELECT, WHERE, GROUP BY, HAVING, and INNER/LEFT JOIN directly inside the built-in browser SQL Sandbox.' },
        { title: 'Write Interview-Ready CTEs & Windows', detail: 'Use Common Table Expressions, CASE WHEN tiering, RANK(), and running totals to answer complex business questions.' },
        { title: 'SQL Analytics Capstone & Certificate', detail: 'Analyze the 4-table starter database, document your findings, and submit for instructor-approved certification.' }
      ]
    },
    'statistics-data-analysts': {
      courseKey: 'statistics',
      regKey: 'statistics',
      title: 'Statistics for Data Analysts',
      fallbackCur: 5000,
      fallbackReg: 25000,
      badge: 'Beginner–Intermediate · 4 Weeks · Stats Lab',
      sampleLesson: {
        tag: 'FREE SAMPLE LESSON • MODULE 4',
        title: 'Reading A/B Test p-Values Without Guessing',
        summary: 'A new checkout page lifts conversion from 4.2% to 5.1%. Is that a real improvement or random noise? Learn how to frame null hypotheses, p-values, and 95% confidence intervals in plain business English.',
        snippetLabel: 'Hypothesis Decision Framework (α = 0.05)',
        snippet: 'H0 (Null): Conversion_B - Conversion_A = 0  (No real lift)\nH1 (Alt):  Conversion_B > Conversion_A      (Real lift)\nRule: If p-value < 0.05 -> Reject H0 (Statistically Significant)',
        steps: [
          'Always check whether your metric is skewed (use Median + IQR for revenue; Mean + SD for symmetric metrics).',
          'Compute the p-value: the probability of seeing a difference this large purely by random chance if H0 were true.',
          'Always report BOTH statistical significance (p < 0.05) AND practical business impact (Naira uplift).'
        ],
        quiz: {
          q: 'In an A/B test using significance level α = 0.05, a p-value of 0.012 means:',
          options: ['The experiment failed and had zero lift', 'Reject the null hypothesis — the observed difference is statistically significant', 'You must delete 1.2% of the dataset'],
          correct: 1,
          hint: 'Compare 0.012 against α = 0.05 using the Decision Rule in the snippet above.',
          explain: 'Correct! Because 0.012 < 0.05, random chance alone is very unlikely to explain the observed lift.'
        }
      },
      outcomes: [
        { title: 'Summarize & Audit Real Distributions', detail: 'Use Mean, Median, Standard Deviation, IQR outlier fences, and skewness diagnostics inside the live Stats Calculator Lab.' },
        { title: 'Run Defensible A/B Tests & Forecasts', detail: 'Apply 95% confidence intervals, hypothesis tests, p-values, and linear regression without memorizing dry proofs.' },
        { title: 'Statistical Audit Capstone & Certificate', detail: 'Produce a business decision report backed by statistical evidence and earn a verified certificate.' }
      ]
    },
    'python-beginners': {
      courseKey: 'python',
      regKey: 'python',
      title: 'Python for Beginners',
      fallbackCur: 5000,
      fallbackReg: 25000,
      badge: 'Absolute Beginner · 4 Weeks · Python Lab',
      sampleLesson: {
        tag: 'FREE SAMPLE LESSON • MODULE 4',
        title: 'Automating Regional Sales Summaries in 6 Lines of Python',
        summary: 'Zero coding background required. See how a simple Python list of dictionaries replaces repetitive copy-paste spreadsheet work in seconds.',
        snippetLabel: 'Runnable Python Analytics Snippet',
        snippet: 'orders = [\n    {"region": "Lagos", "rev": 145000},\n    {"region": "Abuja", "rev": 120000},\n    {"region": "Lagos", "rev": 210000},\n]\nlagos_total = sum(o["rev"] for o in orders if o["region"] == "Lagos")\nprint(f"Lagos Revenue: NGN {lagos_total:,}")  # NGN 355,000',
        steps: [
          'Each record is stored as a dictionary (key-value pairs just like column headers in Excel).',
          'A generator expression filters only Lagos orders and sums their "rev" values in one readable line.',
          'f-strings (f"NGN {lagos_total:,}") format numbers with commas automatically for clean executive reports.'
        ],
        quiz: {
          q: 'What will print(f"NGN {355000:,}") output in Python?',
          options: ['NGN 355,000', 'NGN 355000:,', 'A syntax error'],
          correct: 0,
          hint: 'Check Step 3 above: what does the :, format specifier inside an f-string do to large numbers?',
          explain: 'Exactly! The :, format specifier inside a Python f-string adds thousand separators cleanly.'
        }
      },
      outcomes: [
        { title: 'Write Clean Python From Scratch', detail: 'Practice variables, lists, dictionaries, loops, and reusable functions directly inside the browser-based Python Playground.' },
        { title: 'Clean Data & Automate Weekly Reports', detail: 'Use Pandas and Python scripts to filter messy CSV exports, compute KPIs, and eliminate repetitive spreadsheet chores.' },
        { title: 'Automation Script Capstone & Certificate', detail: 'Submit your working Python analytics script on GitHub or Drive for instructor review and QR certification.' }
      ]
    }
  };

  // Supports both Vercel cleanUrls (/excel-beginners) and local .html (/excel-beginners.html)
  const slug = (window.location.pathname.replace(/\/+$/, '').split('/').pop() || '')
    .toLowerCase()
    .replace(/\.html$/i, '');
  const COURSE = COURSES[slug];
  if (!COURSE) return;

  function getLivePricePair() {
    let cur = COURSE.fallbackCur;
    let reg = COURSE.fallbackReg;
    try {
      if (window.GreachDB && typeof window.GreachDB.getPrices === 'function') {
        const prices = window.GreachDB.getPrices() || {};
        const p = prices[COURSE.courseKey] || prices[COURSE.regKey];
        if (p && Number(p.current) > 0) cur = Number(p.current);
        if (p && Number(p.regular) > 0) reg = Number(p.regular);
      }
    } catch (_) {}
    return { cur: cur, reg: reg };
  }

  function formatNaira(n) {
    return '₦' + Number(n || 0).toLocaleString();
  }

  function injectStyles() {
    if (document.getElementById('gi-course-conversion-styles')) return;
    const style = document.createElement('style');
    style.id = 'gi-course-conversion-styles';
    style.textContent = [
      /* Preview Hero Button */
      '.gi-preview-btn { display: inline-flex; align-items: center; gap: 8px; padding: 13px 22px; border-radius: 50px; border: 2px solid rgba(255,255,255,0.55); background: rgba(255,255,255,0.12); color: #ffffff; font-weight: 700; font-size: 0.95rem; cursor: pointer; backdrop-filter: blur(6px); transition: all 0.2s ease; }',
      '.gi-preview-btn:hover { background: rgba(255,255,255,0.24); border-color: #64C7D4; transform: translateY(-2px); }',

      /* Instructor & Social Proof Section */
      '.gi-proof-section { padding: 64px 0; background: var(--bg, #f8fafc); border-top: 1px solid var(--border, #e2e8f0); }',
      '.gi-proof-grid { display: grid; grid-template-columns: 1.05fr 1.25fr; gap: 28px; align-items: stretch; margin-top: 28px; }',
      '.gi-instructor-card, .gi-review-card { background: var(--card-bg, #ffffff); border: 1px solid var(--border, #e2e8f0); border-radius: 18px; padding: 26px; box-shadow: 0 10px 30px rgba(10,10,94,0.06); }',
      '.gi-instructor-head { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; }',
      '.gi-instructor-avatar { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; border: 3px solid #0E9AA7; flex-shrink: 0; background: #0A0A5E; }',
      '.gi-instructor-name { font-size: 1.2rem; font-weight: 800; color: var(--text, #0A0A5E); margin: 0 0 3px; }',
      '.gi-instructor-role { font-size: 0.84rem; color: #0E9AA7; font-weight: 700; }',
      '.gi-instructor-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 16px 0; padding: 12px; border-radius: 12px; background: rgba(14,154,167,0.08); text-align: center; }',
      '.gi-instructor-stats strong { display: block; font-size: 1.15rem; color: var(--text, #0A0A5E); }',
      '.gi-instructor-stats span { font-size: 0.72rem; opacity: 0.8; color: var(--text, #475569); font-weight: 600; }',
      '.gi-instructor-bio { font-size: 0.9rem; line-height: 1.65; color: var(--text, #334155); opacity: 0.9; margin: 0 0 16px; }',
      '.gi-reviews-col { display: flex; flex-direction: column; gap: 18px; justify-content: space-between; }',
      '.gi-review-stars { color: #F59E0B; font-size: 0.88rem; margin-bottom: 8px; letter-spacing: 2px; }',
      '.gi-review-text { font-size: 0.93rem; line-height: 1.65; color: var(--text, #1e293b); margin: 0 0 12px; font-style: italic; }',
      '.gi-review-author { font-size: 0.82rem; font-weight: 800; color: var(--text, #0A0A5E); }',
      '.gi-review-author span { font-weight: 600; opacity: 0.72; margin-left: 6px; }',
      '.gi-trust-note { margin-top: 12px; padding: 12px 16px; border-radius: 12px; background: rgba(16,124,65,0.08); border: 1px solid rgba(16,124,65,0.22); font-size: 0.82rem; color: var(--text, #1e293b); display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }',

      /* Preview Modal */
      '.gi-sample-overlay { position: fixed; inset: 0; background: rgba(5, 8, 33, 0.78); backdrop-filter: blur(5px); z-index: 9800; display: none; align-items: center; justify-content: center; padding: 16px; }',
      '.gi-sample-overlay.open { display: flex; }',
      '.gi-sample-modal { width: min(680px, 100%); max-height: 90vh; overflow-y: auto; background: #ffffff; color: #0f172a; border-radius: 20px; box-shadow: 0 28px 70px rgba(0,0,0,0.45); border: 1px solid rgba(100,199,212,0.45); overflow-x: hidden; }',
      '[data-theme="dark"] .gi-sample-modal { background: #13192b; color: #f1f5f9; border-color: #334155; }',
      '.gi-sample-head { background: linear-gradient(135deg, #0A0A5E 0%, #0E9AA7 100%); color: #ffffff; padding: 20px 24px; display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; }',
      '.gi-sample-tag { display: inline-block; font-size: 0.7rem; font-weight: 800; letter-spacing: 0.06em; padding: 4px 10px; border-radius: 999px; background: rgba(255,255,255,0.18); color: #fde68a; margin-bottom: 6px; }',
      '.gi-sample-body { padding: 22px 24px 26px; }',
      '.gi-sample-code-wrap { background: #0f172a; color: #e2e8f0; border-radius: 12px; padding: 14px 86px 14px 16px; margin: 14px 0 16px; position: relative; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.84rem; line-height: 1.55; overflow-x: auto; white-space: pre-wrap; }',
      '.gi-sample-copy { position: absolute; top: 10px; right: 10px; background: #0E9AA7; color: #ffffff; border: none; border-radius: 6px; padding: 4px 10px; font-size: 0.72rem; font-weight: 700; cursor: pointer; }',
      '.gi-sample-steps { margin: 0 0 18px 18px; font-size: 0.89rem; line-height: 1.65; }',
      '.gi-sample-steps li { margin-bottom: 6px; }',
      '.gi-sample-quiz { background: rgba(14,154,167,0.08); border: 1px solid rgba(14,154,167,0.28); border-radius: 14px; padding: 16px; margin-bottom: 18px; }',
      '.gi-sample-opt { display: block; width: 100%; text-align: left; padding: 10px 13px; margin-top: 8px; border-radius: 9px; border: 1.5px solid #cbd5e1; background: #ffffff; color: #0f172a; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.15s ease; }',
      '[data-theme="dark"] .gi-sample-opt { background: #0b1120; color: #f1f5f9; border-color: #334155; }',
      '.gi-sample-opt:hover { border-color: #0E9AA7; }',
      '.gi-sample-opt.correct { border-color: #107C41; background: #dcfce7; color: #14532d; }',
      '.gi-sample-opt.wrong { border-color: #dc2626; background: #fee2e2; color: #7f1d1d; }',
      '.gi-sample-foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding-top: 14px; border-top: 1px solid rgba(148,163,184,0.28); }',

      /* Sticky Bottom Enroll Bar */
      '.gi-sticky-enroll { position: fixed; left: 0; right: 0; bottom: 0; z-index: 9000; background: rgba(10, 10, 94, 0.97); color: #ffffff; border-top: 2px solid #64C7D4; padding: 11px 18px; box-shadow: 0 -10px 30px rgba(5,8,33,0.32); transform: translateY(115%); transition: transform 0.25s ease; backdrop-filter: blur(8px); }',
      '.gi-sticky-enroll.visible { transform: translateY(0); }',
      '.gi-sticky-inner { max-width: 1140px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 12px; }',
      '.gi-sticky-info { min-width: 0; }',
      '.gi-sticky-title { font-weight: 800; font-size: 0.95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
      '.gi-sticky-meta { font-size: 0.76rem; color: #cbd5e1; display: flex; align-items: center; gap: 8px; }',
      '.gi-sticky-actions { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }',
      '.gi-sticky-price { text-align: right; line-height: 1.1; }',
      '.gi-sticky-price strong { display: block; font-size: 1.15rem; color: #64C7D4; font-weight: 800; }',
      '.gi-sticky-price del { font-size: 0.74rem; color: #94a3b8; }',
      '.gi-sticky-preview { background: rgba(255,255,255,0.14); color: #ffffff; border: 1px solid rgba(255,255,255,0.35); padding: 9px 14px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; cursor: pointer; white-space: nowrap; }',
      '.gi-sticky-cta { background: #107C41; color: #ffffff !important; text-decoration: none !important; padding: 10px 18px; border-radius: 999px; font-size: 0.86rem; font-weight: 800; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 4px 14px rgba(16,124,65,0.4); }',
      '.gi-sticky-cta:hover { background: #15803d; }',

      '@media (max-width: 820px) { .gi-proof-grid { grid-template-columns: 1fr; } .gi-sticky-preview { display: none; } .gi-sticky-meta { display: none; } .gi-sticky-title { font-size: 0.86rem; } .gi-sticky-cta { padding: 9px 14px; font-size: 0.8rem; } body { padding-bottom: 68px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  // 1. Sample Lesson Modal
  function buildSampleModal() {
    if (document.getElementById('giSampleLessonOverlay')) return;
    const sl = COURSE.sampleLesson;
    const prices = getLivePricePair();
    const regUrl = 'registration.html?course=' + encodeURIComponent(COURSE.regKey);

    const overlay = document.createElement('div');
    overlay.id = 'giSampleLessonOverlay';
    overlay.className = 'gi-sample-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'giSampleTitle');

    const stepsHtml = sl.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('');
    const optsHtml = sl.quiz.options.map(function (opt, idx) {
      return '<button type="button" class="gi-sample-opt" data-idx="' + idx + '">' + String.fromCharCode(65 + idx) + '. ' + opt + '</button>';
    }).join('');

    overlay.innerHTML =
      '<div class="gi-sample-modal">' +
        '<div class="gi-sample-head">' +
          '<div>' +
            '<span class="gi-sample-tag">' + sl.tag + '</span>' +
            '<h3 id="giSampleTitle" style="margin:0; font-size:1.25rem; line-height:1.3;">' + sl.title + '</h3>' +
          '</div>' +
          '<button type="button" id="giCloseSampleModal" aria-label="Close preview" style="background:rgba(255,255,255,0.18); border:none; color:#fff; width:34px; height:34px; border-radius:50%; font-size:1.2rem; cursor:pointer; flex-shrink:0;">&times;</button>' +
        '</div>' +
        '<div class="gi-sample-body">' +
          '<p style="font-size:0.93rem; line-height:1.65; margin:0 0 10px;">' + sl.summary + '</p>' +
          '<div style="font-size:0.75rem; font-weight:800; text-transform:uppercase; color:#0E9AA7; letter-spacing:0.04em;">' + sl.snippetLabel + '</div>' +
          '<div class="gi-sample-code-wrap"><button type="button" class="gi-sample-copy" id="giCopySampleCode"><i class="fas fa-copy"></i> Copy</button><code id="giSampleCodeText"></code></div>' +
          '<ol class="gi-sample-steps">' + stepsHtml + '</ol>' +
          '<div class="gi-sample-quiz">' +
            '<div style="font-size:0.82rem; font-weight:800; color:#0E9AA7; margin-bottom:4px;"><i class="fas fa-bolt"></i> Quick Try-It Check</div>' +
            '<div style="font-weight:700; font-size:0.9rem;">' + sl.quiz.q + '</div>' +
            '<div id="giSampleQuizOpts">' + optsHtml + '</div>' +
            '<div id="giSampleQuizFeedback" style="display:none; margin-top:10px; font-size:0.83rem; font-weight:700;"></div>' +
          '</div>' +
          '<div class="gi-sample-foot">' +
            '<div style="font-size:0.82rem; opacity:0.82;">Like how clearly we teach? Unlock the full interactive studio for <strong id="giSamplePriceVal">' + formatNaira(prices.cur) + '</strong>.</div>' +
            '<a href="' + regUrl + '" style="background:#107C41; color:#fff; text-decoration:none; padding:11px 20px; border-radius:999px; font-weight:800; font-size:0.88rem; display:inline-flex; align-items:center; gap:6px;">Enroll Now &rarr;</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
    document.getElementById('giSampleCodeText').textContent = sl.snippet;

    document.getElementById('giCloseSampleModal').addEventListener('click', closeSampleModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeSampleModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeSampleModal();
    });

    document.getElementById('giCopySampleCode').addEventListener('click', function () {
      const btn = this;
      navigator.clipboard.writeText(sl.snippet).then(function () {
        btn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(function () { btn.innerHTML = '<i class="fas fa-copy"></i> Copy'; }, 1800);
      }).catch(function () {});
    });

    document.querySelectorAll('#giSampleQuizOpts .gi-sample-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const chosen = parseInt(btn.getAttribute('data-idx'), 10);
        const fb = document.getElementById('giSampleQuizFeedback');
        document.querySelectorAll('#giSampleQuizOpts .gi-sample-opt').forEach(function (b) {
          b.classList.remove('correct', 'wrong');
        });
        if (chosen === sl.quiz.correct) {
          btn.classList.add('correct');
          fb.style.color = '#107C41';
          fb.textContent = sl.quiz.explain;
        } else {
          btn.classList.add('wrong');
          fb.style.color = '#dc2626';
          fb.textContent = 'Not quite — ' + (sl.quiz.hint || 're-read the lesson steps above and try another option.');
        }
        fb.style.display = 'block';
      });
    });
  }

  function openSampleModal() {
    buildSampleModal();
    const prices = getLivePricePair();
    const pEl = document.getElementById('giSamplePriceVal');
    if (pEl) pEl.textContent = formatNaira(prices.cur);
    const overlay = document.getElementById('giSampleLessonOverlay');
    if (overlay) overlay.classList.add('open');
  }

  function closeSampleModal() {
    const overlay = document.getElementById('giSampleLessonOverlay');
    if (overlay) overlay.classList.remove('open');
  }

  // 2. Inject Preview Button into .hero-buttons
  function mountHeroPreviewButton() {
    const heroBtns = document.querySelector('.hero-buttons');
    if (!heroBtns || document.getElementById('giHeroPreviewBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'giHeroPreviewBtn';
    btn.className = 'gi-preview-btn';
    btn.innerHTML = '<i class="fas fa-play-circle" style="color:#64C7D4;"></i> Preview Free Lesson';
    btn.addEventListener('click', openSampleModal);
    heroBtns.appendChild(btn);
  }

  // 3. Inject Instructor Bio & Real Hands-On Course Outcomes (Zero Fabricated Reviews)
  function mountInstructorAndReviews() {
    if (document.getElementById('giInstructorProofSection')) return;
    const anchor = document.querySelector('.cta-banner') || document.querySelector('footer');
    if (!anchor || !anchor.parentNode) return;

    const outcomesHtml = (COURSE.outcomes || []).map(function (o, idx) {
      return (
        '<article class="gi-review-card">' +
          '<div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">' +
            '<span style="width:24px; height:24px; border-radius:50%; background:rgba(14,154,167,0.14); color:#0E9AA7; font-size:0.75rem; font-weight:800; display:inline-flex; align-items:center; justify-content:center;">' + (idx + 1) + '</span>' +
            '<strong style="font-size:0.95rem; color:var(--text,#0A0A5E);">' + o.title + '</strong>' +
          '</div>' +
          '<p style="font-size:0.88rem; line-height:1.6; color:var(--text,#334155); opacity:0.88; margin:0;">' + o.detail + '</p>' +
        '</article>'
      );
    }).join('');

    const section = document.createElement('section');
    section.id = 'giInstructorProofSection';
    section.className = 'gi-proof-section';
    section.innerHTML =
      '<div class="container">' +
        '<h2 class="section-title">Meet Your <span>Instructor</span> &amp; What You Will Build</h2>' +
        '<p class="section-sub">Practical, hands-on analytics training led directly by Emmanuel Iheomamere — try the free sample lesson before you enroll.</p>' +
        '<div class="gi-proof-grid">' +
          '<div class="gi-instructor-card">' +
            '<div class="gi-instructor-head">' +
              '<img src="images/emmanuel.jpg" alt="Emmanuel Iheomamere — Lead Instructor" class="gi-instructor-avatar" loading="lazy" decoding="async" />' +
              '<div>' +
                '<h3 class="gi-instructor-name">Emmanuel Iheomamere</h3>' +
                '<div class="gi-instructor-role">Founder &amp; Lead Data Analytics Instructor · Greach Impact Academy</div>' +
              '</div>' +
            '</div>' +
            '<div class="gi-instructor-stats">' +
              '<div><strong>7 Tracks</strong><span>Data Stack</span></div>' +
              '<div><strong>Live Labs</strong><span>In-Browser</span></div>' +
              '<div><strong>QR Verified</strong><span>Certificates</span></div>' +
            '</div>' +
            '<p class="gi-instructor-bio">Emmanuel teaches practical Excel, SQL, Power BI, Statistics, and Python using real business datasets — guiding students step by step from raw files to executive-ready reports and portfolios.</p>' +
            '<div class="gi-trust-note">' +
              '<span><i class="fas fa-play-circle" style="color:#107C41; margin-right:6px;"></i>Want to test the teaching style first?</span>' +
              '<button type="button" id="giProofPreviewBtn" style="background:#0A0A5E; color:#fff; border:none; border-radius:999px; padding:7px 14px; font-size:0.78rem; font-weight:700; cursor:pointer;">Try Free Sample Lesson &rarr;</button>' +
            '</div>' +
          '</div>' +
          '<div class="gi-reviews-col">' + outcomesHtml + '</div>' +
        '</div>' +
      '</div>';

    anchor.parentNode.insertBefore(section, anchor);
    const proofPreviewBtn = document.getElementById('giProofPreviewBtn');
    if (proofPreviewBtn) proofPreviewBtn.addEventListener('click', openSampleModal);
  }

  // 4. Sticky Bottom Enroll Bar
  function mountStickyEnrollBar() {
    if (document.getElementById('giStickyEnrollBar')) return;
    const prices = getLivePricePair();
    const regUrl = 'registration.html?course=' + encodeURIComponent(COURSE.regKey);

    const bar = document.createElement('div');
    bar.id = 'giStickyEnrollBar';
    bar.className = 'gi-sticky-enroll';
    bar.innerHTML =
      '<div class="gi-sticky-inner">' +
        '<div class="gi-sticky-info">' +
          '<div class="gi-sticky-title">' + COURSE.title + '</div>' +
          '<div class="gi-sticky-meta"><span>Live Studio + Recordings</span> &bull; <span>' + COURSE.badge + '</span></div>' +
        '</div>' +
        '<div class="gi-sticky-actions">' +
          '<div class="gi-sticky-price">' +
            '<del id="giStickyRegPrice">' + formatNaira(prices.reg) + '</del>' +
            '<strong id="giStickyCurPrice">' + formatNaira(prices.cur) + '</strong>' +
          '</div>' +
          '<button type="button" class="gi-sticky-preview" id="giStickyPreviewBtn"><i class="fas fa-play"></i> Free Sample</button>' +
          '<a href="' + regUrl + '" class="gi-sticky-cta">Register Now &rarr;</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(bar);
    document.getElementById('giStickyPreviewBtn').addEventListener('click', openSampleModal);

    function toggleVisibility() {
      const show = window.scrollY > 360;
      bar.classList.toggle('visible', show);
    }

    function refreshLiveStickyPrice() {
      const live = getLivePricePair();
      const curEl = document.getElementById('giStickyCurPrice');
      const regEl = document.getElementById('giStickyRegPrice');
      if (curEl) curEl.textContent = formatNaira(live.cur);
      if (regEl) regEl.textContent = formatNaira(live.reg);
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();
    // Re-read price after greach-sync.js finishes fetching live cloud pricing
    setTimeout(refreshLiveStickyPrice, 1400);
    setTimeout(refreshLiveStickyPrice, 3200);
  }

  window.GreachCourseConversion = {
    openSampleModal: openSampleModal,
    closeSampleModal: closeSampleModal
  };

  function init() {
    injectStyles();
    mountHeroPreviewButton();
    mountInstructorAndReviews();
    mountStickyEnrollBar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
