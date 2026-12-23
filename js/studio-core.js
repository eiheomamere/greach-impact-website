/**
 * Greach Impact Academy — Shared Interactive Classroom Toolkit (studio-core.js)
 * Powers all 6 interactive studios:
 *   1. Real Blob Resource Downloads (no fake toasts)
 *   2. Sidebar Lesson Search & Filter
 *   3. Persistent "Claim Certificate" Toolbar Link + 100% Completion Banner
 *   4. Safe Keyboard Navigation (ArrowLeft / ArrowRight)
 *   5. Per-Lesson Study Notes Drawer + Export Study Guide (.txt)
 *   6. Cross-Device Cloud Progress Sync (/api/auth get_student_progress & save_student_progress)
 */
(function () {
  'use strict';

  const STUDIO_MAP = {
    'excel_master_course_hub.html': {
      courseKey: (new URLSearchParams(window.location.search).get('track') || '').toLowerCase() === 'advanced'
        ? 'excel_advanced'
        : 'excel_beginners',
      courseTitle: 'Microsoft Excel Masterclass',
      completedKey: 'greach_excel_completed_v5',
      sidebarContainerId: 'curriculumAccordion',
      titleSelector: '#tabLessonTitle, #playerLessonIndicator',
      progressSelector: '#progressText',
      workspaceSelector: '.platform-main-col, main'
    },
    'excel_dashboard_hub.html': {
      courseKey: 'excel_dashboard',
      courseTitle: 'Executive Interactive Dashboard Design',
      completedKey: 'greach_dash_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace-area, main'
    },
    'sql_master_course_hub.html': {
      courseKey: 'sql_beginners',
      courseTitle: 'SQL for Beginners & Data Analytics',
      completedKey: 'greach_sql_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace-area, main'
    },
    'powerbi_master_course_hub.html': {
      courseKey: 'power_bi',
      courseTitle: 'Power BI for Business Intelligence',
      completedKey: 'greach_pbi_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace-area, main'
    },
    'statistics_master_course_hub.html': {
      courseKey: 'statistics',
      courseTitle: 'Statistics for Data Analysts',
      completedKey: 'greach_stats_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace, main'
    },
    'python_master_course_hub.html': {
      courseKey: 'python',
      courseTitle: 'Python for Beginners',
      completedKey: 'greach_python_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace, main'
    }
  };

  function detectStudio() {
    const file = (window.location.pathname.split('/').pop() || '').toLowerCase();
    return STUDIO_MAP[file] || {
      courseKey: 'excel_beginners',
      courseTitle: 'Greach Impact Studio',
      completedKey: 'greach_generic_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      titleSelector: '#lessonTitle, h1, h2',
      progressSelector: '#progressPercent',
      workspaceSelector: 'main'
    };
  }

  const STUDIO = detectStudio();
  const NOTES_STORAGE_KEY = 'greach_study_notes_' + STUDIO.courseKey;

  function toast(msg, type) {
    if (typeof window.GreachToast === 'function') {
      window.GreachToast(msg, type || 'info');
    }
  }

  function triggerBlobDownload(filename, content, mimeType) {
    try {
      const blob = new Blob([content], { type: mimeType || 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      toast('Downloaded ' + filename, 'success');
      return true;
    } catch (err) {
      toast('Download failed: ' + err.message, 'error');
      return false;
    }
  }

  // =========================================================================
  // 1. REAL RESOURCE DOWNLOAD LIBRARY (Replaces all stub/fake download toasts)
  // =========================================================================
  const RESOURCES = {
    dashboard_guide: {
      filename: 'Greach_Executive_Dashboard_Design_Guide.md',
      mime: 'text/markdown;charset=utf-8',
      content: [
        '# Greach Impact Academy — Executive Dashboard Design Guide (2027 Edition)',
        '',
        '## 1. The 5-Second Executive Glance Rule',
        'An executive should understand performance, variance vs. target, and priority action within 5 seconds of opening your workbook.',
        '- **Top Strip (Row 1-3):** 4 to 5 KPI Cards (Total Revenue, Net Profit, Profit Margin %, YoY Growth %, Active Orders).',
        '- **Middle Zone (Z-Pattern Left → Right):** Primary Trend Chart (Monthly Revenue Line/Area) on the left; Category/Region Breakdown Bar Chart on the right.',
        '- **Bottom Zone:** Granular Top-N Table or Margin vs. Volume scatter analysis.',
        '- **Left or Top Control Rail:** Clean Slicers (Year, Region, Channel) and a Date Timeline linked to ALL PivotTables via Report Connections.',
        '',
        '## 2. Color Theory & Visual Hierarchy',
        '- Limit your palette to **1 primary brand color** (#0A0A5E Navy), **1 highlight accent** (#0E9AA7 Teal), and **neutral grays** (#F8FAFC / #64748B) for backgrounds and labels.',
        '- Reserve **Green (#107C41)** and **Red (#DC2626)** strictly for positive/negative KPI variance indicators.',
        '- Turn OFF Gridlines (`View → Gridlines`) and remove chart borders, redundant legends, and heavy Y-axis tick marks.',
        '',
        '## 3. Dynamic KPI Card Formula Pattern',
        '1. Create a helper `Calculations` sheet with clean PivotTables.',
        '2. Link a rounded rectangle shape directly to a KPI cell via the Formula Bar (`=Calculations!B4`).',
        '3. Format YoY delta cells with custom number format: `+0.0% ▲;-0.0% ▼;0.0%`.',
        '',
        '## 4. Pre-Delivery Quality Checklist',
        '- [ ] Every slicer is connected to every PivotTable (`Slicer → Report Connections`).',
        '- [ ] Source data is formatted as an Excel Table (`Ctrl + T`) so `Refresh All` picks up new rows automatically.',
        '- [ ] Zero `#DIV/0!`, `#N/A`, or `#REF!` errors (wrapped cleanly with `IFERROR`).',
        '- [ ] Workbook fits cleanly on a single 16:9 screen without horizontal scrolling.',
        '',
        '— Greach Impact Academy | greachimpact+help@gmail.com'
      ].join('\n')
    },
    kpi_template: {
      filename: 'Greach_Executive_KPI_Starter_Dataset.csv',
      mime: 'text/csv;charset=utf-8',
      content: [
        'Order_ID,Order_Date,Quarter,Region,Channel,Category,Units_Sold,Unit_Price_NGN,Revenue_NGN,Cost_NGN,Profit_NGN,Target_Revenue_NGN',
        'ORD-1001,2026-01-12,Q1,Lagos,Online,Analytics Software,14,45000,630000,252000,378000,600000',
        'ORD-1002,2026-01-24,Q1,Abuja,Enterprise,Corporate Training,8,120000,960000,336000,624000,900000',
        'ORD-1003,2026-02-05,Q1,Port Harcourt,Retail,Workbooks & Kits,32,15000,480000,216000,264000,450000',
        'ORD-1004,2026-02-19,Q1,Enugu,Online,Corporate Training,10,85000,850000,297500,552500,800000',
        'ORD-1005,2026-03-08,Q1,Lagos,Enterprise,Consulting,5,250000,1250000,437500,812500,1200000',
        'ORD-1006,2026-03-22,Q1,Kano,Retail,Workbooks & Kits,25,15000,375000,168750,206250,400000',
        'ORD-1007,2026-04-04,Q2,Lagos,Online,Corporate Training,18,85000,1530000,535500,994500,1400000',
        'ORD-1008,2026-04-17,Q2,Abuja,Online,Analytics Software,12,45000,540000,216000,324000,550000',
        'ORD-1009,2026-05-03,Q2,Port Harcourt,Enterprise,Consulting,4,250000,1000000,350000,650000,950000',
        'ORD-1010,2026-05-21,Q2,Ibadan,Retail,Workbooks & Kits,40,15000,600000,270000,330000,550000',
        'ORD-1011,2026-06-09,Q2,Lagos,Enterprise,Corporate Training,12,120000,1440000,504000,936000,1350000',
        'ORD-1012,2026-06-27,Q2,Enugu,Online,Analytics Software,16,45000,720000,288000,432000,700000',
        'ORD-1013,2026-07-11,Q3,Abuja,Enterprise,Consulting,6,250000,1500000,525000,975000,1450000',
        'ORD-1014,2026-07-26,Q3,Lagos,Online,Corporate Training,22,85000,1870000,654500,1215500,1750000',
        'ORD-1015,2026-08-14,Q3,Port Harcourt,Online,Analytics Software,15,45000,675000,270000,405000,650000',
        'ORD-1016,2026-08-29,Q3,Kano,Retail,Workbooks & Kits,35,15000,525000,236250,288750,500000',
        'ORD-1017,2026-09-10,Q3,Ibadan,Online,Corporate Training,14,85000,1190000,416500,773500,1100000',
        'ORD-1018,2026-09-25,Q3,Lagos,Enterprise,Consulting,7,250000,1750000,612500,1137500,1600000',
        'ORD-1019,2026-10-08,Q4,Abuja,Online,Corporate Training,20,85000,1700000,595000,1105000,1650000',
        'ORD-1020,2026-10-22,Q4,Lagos,Online,Analytics Software,24,45000,1080000,432000,648000,1000000',
        'ORD-1021,2026-11-06,Q4,Port Harcourt,Enterprise,Corporate Training,15,120000,1800000,630000,1170000,1700000',
        'ORD-1022,2026-11-19,Q4,Enugu,Retail,Workbooks & Kits,48,15000,720000,324000,396000,680000',
        'ORD-1023,2026-12-04,Q4,Lagos,Enterprise,Consulting,9,250000,2250000,787500,1462500,2100000',
        'ORD-1024,2026-12-18,Q4,Abuja,Online,Corporate Training,26,85000,2210000,773500,1436500,2050000'
      ].join('\n')
    },
    sql_cheatsheet: {
      filename: 'Greach_SQL_Analytics_Cheat_Sheet_2027.sql',
      mime: 'text/plain;charset=utf-8',
      content: [
        '-- ============================================================================',
        '-- GREACH IMPACT ACADEMY — SQL ANALYTICS CHEAT SHEET (2027 EDITION)',
        '-- PostgreSQL / SQLite / Standard ANSI SQL Reference',
        '-- ============================================================================',
        '',
        '-- 1. FILTERING & SORTING',
        'SELECT order_id, customer_name, region, revenue',
        'FROM sales_orders',
        'WHERE order_date >= \'2026-01-01\'',
        '  AND region IN (\'Lagos\', \'Abuja\', \'Port Harcourt\')',
        '  AND revenue BETWEEN 50000 AND 500000',
        'ORDER BY revenue DESC',
        'LIMIT 10;',
        '',
        '-- 2. AGGREGATIONS & HAVING (Filter AFTER Grouping)',
        'SELECT',
        '  region,',
        '  COUNT(*) AS total_orders,',
        '  SUM(revenue) AS total_revenue,',
        '  ROUND(AVG(revenue), 2) AS avg_order_value,',
        '  MAX(revenue) AS largest_order',
        'FROM sales_orders',
        'GROUP BY region',
        'HAVING SUM(revenue) > 1000000',
        'ORDER BY total_revenue DESC;',
        '',
        '-- 3. JOINS (INNER vs LEFT JOIN)',
        'SELECT c.customer_name, c.segment, COALESCE(SUM(o.revenue), 0) AS lifetime_value',
        'FROM customers c',
        'LEFT JOIN sales_orders o ON c.customer_id = o.customer_id',
        'GROUP BY c.customer_name, c.segment;',
        '',
        '-- 4. CONDITIONAL LOGIC (CASE WHEN)',
        'SELECT',
        '  order_id,',
        '  revenue,',
        '  CASE',
        '    WHEN revenue >= 1000000 THEN \'Enterprise Tier\'',
        '    WHEN revenue >= 250000  THEN \'Growth Tier\'',
        '    ELSE \'Starter Tier\'',
        '  END AS deal_tier',
        'FROM sales_orders;',
        '',
        '-- 5. COMMON TABLE EXPRESSIONS (CTE) + WINDOW FUNCTIONS',
        'WITH regional_sales AS (',
        '  SELECT',
        '    region,',
        '    DATE_TRUNC(\'month\', order_date) AS sales_month,',
        '    SUM(revenue) AS monthly_rev',
        '  FROM sales_orders',
        '  GROUP BY 1, 2',
        ')',
        'SELECT',
        '  region,',
        '  sales_month,',
        '  monthly_rev,',
        '  LAG(monthly_rev) OVER (PARTITION BY region ORDER BY sales_month) AS prev_month_rev,',
        '  SUM(monthly_rev) OVER (PARTITION BY region ORDER BY sales_month) AS running_total,',
        '  RANK() OVER (PARTITION BY sales_month ORDER BY monthly_rev DESC) AS region_rank',
        'FROM regional_sales;',
        '',
        '-- SQL EXECUTION ORDER: FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT'
      ].join('\n')
    },
    dax_cheatsheet: {
      filename: 'Greach_PowerBI_DAX_Cheat_Sheet_2027.md',
      mime: 'text/markdown;charset=utf-8',
      content: [
        '# Greach Impact Academy — Master Power BI DAX Cheat Sheet (2027 Edition)',
        '',
        '## 1. Core Aggregations & Iterators',
        '```dax',
        'Total Revenue = SUM(Sales[Revenue])',
        'Total Orders = DISTINCTCOUNT(Sales[Order_ID])',
        'Gross Margin = SUMX(Sales, Sales[Units] * (Sales[UnitPrice] - Sales[UnitCost]))',
        'Profit Margin % = DIVIDE([Total Profit], [Total Revenue], 0)',
        '```',
        '',
        '## 2. Filter Context Mastery (`CALCULATE`, `ALL`, `KEEPFILTERS`)',
        '```dax',
        'Lagos Revenue = CALCULATE([Total Revenue], DimRegion[Region] = "Lagos")',
        'All Region Revenue = CALCULATE([Total Revenue], ALL(DimRegion[Region]))',
        '% of Total Revenue = DIVIDE([Total Revenue], [All Region Revenue], 0)',
        'High Value Orders = CALCULATE([Total Orders], FILTER(Sales, Sales[Revenue] >= 500000))',
        '```',
        '',
        '## 3. Time Intelligence (Requires Marked Date Table)',
        '```dax',
        'Revenue YTD = TOTALYTD([Total Revenue], DimDate[Date])',
        'Revenue PY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date]))',
        'YoY Growth % = DIVIDE([Total Revenue] - [Revenue PY], [Revenue PY], 0)',
        'Rolling 3M Revenue = CALCULATE([Total Revenue], DATESINPERIOD(DimDate[Date], MAX(DimDate[Date]), -3, MONTH))',
        '```',
        '',
        '## 4. Ranking & Executive KPI Labels',
        '```dax',
        'Product Rank = RANKX(ALL(DimProduct[ProductName]), [Total Revenue], , DESC, DENSE)',
        'KPI Status = IF([YoY Growth %] >= 0.10, "On Track ▲", IF([YoY Growth %] >= 0, "Watch ►", "Action Needed ▼"))',
        '```',
        '',
        '## 5. Star Schema Golden Rules',
        '- Keep **Fact Tables** (Sales, Transactions) long & narrow; keep **Dimension Tables** (Date, Customer, Product, Region) wide & unique.',
        '- Always prefer **Single-Direction (1-to-Many)** relationships from Dimensions to Facts.',
        '- Never use calculated columns when a **Measure** can evaluate dynamically at query time.',
        '',
        '— Greach Impact Academy | greachimpact+help@gmail.com'
      ].join('\n')
    },
    pbix_starter: {
      filename: 'Greach_PowerBI_Executive_Starter_Data.csv',
      mime: 'text/csv;charset=utf-8',
      content: [
        'Date,Year,Month,Region,Segment,Product,Units,Revenue_NGN,Cost_NGN,Target_NGN',
        '2025-01-15,2025,Jan,Lagos,Corporate,Excel Suite,45,675000,236250,650000',
        '2025-02-15,2025,Feb,Abuja,Retail,Power BI Track,38,570000,199500,550000',
        '2025-03-15,2025,Mar,Port Harcourt,Corporate,SQL Bootcamp,42,630000,220500,600000',
        '2025-04-15,2025,Apr,Lagos,Enterprise,Complete Suite,30,1200000,420000,1150000',
        '2025-05-15,2025,May,Enugu,Retail,Excel Suite,52,780000,273000,720000',
        '2025-06-15,2025,Jun,Abuja,Enterprise,Complete Suite,28,1120000,392000,1100000',
        '2026-01-15,2026,Jan,Lagos,Corporate,Excel Suite,60,900000,306000,820000',
        '2026-02-15,2026,Feb,Abuja,Retail,Power BI Track,54,810000,275400,750000',
        '2026-03-15,2026,Mar,Port Harcourt,Corporate,SQL Bootcamp,58,870000,295800,800000',
        '2026-04-15,2026,Apr,Lagos,Enterprise,Complete Suite,46,1840000,625600,1650000',
        '2026-05-15,2026,May,Enugu,Retail,Statistics Track,65,975000,331500,900000',
        '2026-06-15,2026,Jun,Abuja,Enterprise,Python + Complete Suite,44,1760000,598400,1600000'
      ].join('\n')
    }
  };

  function downloadResource(resourceId) {
    const res = RESOURCES[resourceId];
    if (!res) {
      toast('Resource not found: ' + resourceId, 'error');
      return false;
    }
    return triggerBlobDownload(res.filename, res.content, res.mime);
  }

  // =========================================================================
  // 2. INJECT SHARED STUDIO TOOLKIT STYLES
  // =========================================================================
  function injectStyles() {
    if (document.getElementById('gi-studio-core-styles')) return;
    const style = document.createElement('style');
    style.id = 'gi-studio-core-styles';
    style.textContent = [
      '.gi-sidebar-search-wrap { padding: 10px 12px; border-bottom: 1px solid rgba(148,163,184,0.25); background: rgba(15,23,42,0.03); position: sticky; top: 0; z-index: 5; }',
      '.gi-sidebar-search-box { display: flex; align-items: center; gap: 6px; background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 8px; padding: 5px 9px; }',
      '.gi-sidebar-search-box:focus-within { border-color: #0E9AA7; box-shadow: 0 0 0 2px rgba(14,154,167,0.18); }',
      '.gi-sidebar-search-box input { border: none; outline: none; width: 100%; font-size: 0.8rem; color: #0f172a; background: transparent; font-family: inherit; }',
      '.gi-sidebar-search-clear { border: none; background: transparent; color: #64748b; cursor: pointer; font-size: 0.8rem; padding: 0 2px; display: none; }',
      '.gi-sidebar-search-meta { font-size: 0.7rem; color: #64748b; margin-top: 5px; display: flex; justify-content: space-between; align-items: center; }',
      '.gi-cert-pill { display: inline-flex; align-items: center; gap: 6px; padding: 0.42rem 0.85rem; border-radius: 8px; background: linear-gradient(135deg, #F59E0B, #D97706); color: #0b1a2d !important; font-weight: 800; font-size: 0.78rem; text-decoration: none !important; white-space: nowrap; box-shadow: 0 3px 10px rgba(245,158,11,0.3); transition: transform 0.15s ease, filter 0.15s ease; }',
      '.gi-cert-pill:hover { transform: translateY(-1px); filter: brightness(1.06); }',
      '.gi-completion-banner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; margin: 0 0 16px; border-radius: 14px; background: linear-gradient(135deg, #0A0A5E 0%, #0E9AA7 100%); color: #ffffff; box-shadow: 0 10px 26px rgba(10,10,94,0.22); }',
      '.gi-completion-banner h4 { margin: 0 0 3px; font-size: 1rem; color: #fde68a; }',
      '.gi-completion-banner p { margin: 0; font-size: 0.82rem; color: #e2e8f0; }',
      '.gi-completion-actions { display: flex; align-items: center; gap: 8px; }',
      '.gi-completion-cta { background: #F59E0B; color: #0b1a2d !important; font-weight: 800; font-size: 0.82rem; padding: 8px 14px; border-radius: 999px; text-decoration: none !important; display: inline-flex; align-items: center; gap: 6px; }',
      '.gi-notes-fab { position: fixed; right: 20px; bottom: 20px; z-index: 9500; display: inline-flex; align-items: center; gap: 8px; background: #0A0A5E; color: #ffffff; border: 1.5px solid #64C7D4; padding: 10px 16px; border-radius: 999px; font-weight: 800; font-size: 0.82rem; cursor: pointer; box-shadow: 0 10px 26px rgba(10,10,94,0.35); transition: transform 0.18s ease; }',
      '.gi-notes-fab:hover { transform: translateY(-2px); background: #0E9AA7; }',
      '.gi-notes-drawer { position: fixed; right: 20px; bottom: 72px; width: min(380px, calc(100vw - 32px)); max-height: 70vh; background: #ffffff; color: #0f172a; border: 1.5px solid #cbd5e1; border-radius: 16px; box-shadow: 0 22px 54px rgba(15,23,42,0.32); z-index: 9501; display: none; flex-direction: column; overflow: hidden; }',
      '.gi-notes-drawer.open { display: flex; }',
      '.gi-notes-head { background: linear-gradient(135deg, #0A0A5E, #162454); color: #ffffff; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; gap: 8px; }',
      '.gi-notes-head strong { font-size: 0.9rem; display: flex; align-items: center; gap: 6px; }',
      '.gi-notes-lesson-bar { background: #f8fafc; border-bottom: 1px solid #e2e8f0; padding: 8px 14px; font-size: 0.76rem; color: #334155; display: flex; justify-content: space-between; align-items: center; gap: 8px; }',
      '.gi-notes-textarea { width: 100%; min-height: 190px; border: none; outline: none; padding: 12px 14px; font-size: 0.86rem; line-height: 1.55; resize: vertical; font-family: inherit; color: #0f172a; background: #ffffff; }',
      '.gi-notes-foot { padding: 10px 14px; border-top: 1px solid #e2e8f0; background: #f8fafc; display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }',
      '.gi-notes-btn { border: none; border-radius: 8px; padding: 6px 11px; font-size: 0.76rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }',
      '.gi-notes-btn.export { background: #0E9AA7; color: #ffffff; }',
      '.gi-notes-btn.clear { background: #fee2e2; color: #b91c1c; }',
      '.gi-sync-badge { font-size: 0.7rem; font-weight: 700; color: #0f766e; display: inline-flex; align-items: center; gap: 4px; }',
      '.gi-kbd-hint { font-size: 0.68rem; color: #64748b; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  // =========================================================================
  // 3. SIDEBAR LESSON SEARCH / FILTER
  // =========================================================================
  function mountSidebarSearch() {
    const listEl = document.getElementById(STUDIO.sidebarContainerId);
    if (!listEl || document.getElementById('giSidebarSearchInput')) return;

    const wrap = document.createElement('div');
    wrap.className = 'gi-sidebar-search-wrap';
    wrap.innerHTML =
      '<div class="gi-sidebar-search-box">' +
        '<i class="fas fa-search" style="color:#64748b; font-size:0.78rem;"></i>' +
        '<input type="search" id="giSidebarSearchInput" placeholder="Search lessons..." aria-label="Search course lessons" />' +
        '<button type="button" class="gi-sidebar-search-clear" id="giSidebarSearchClear" aria-label="Clear search">&times;</button>' +
      '</div>' +
      '<div class="gi-sidebar-search-meta">' +
        '<span id="giSidebarSearchStatus">Filter curriculum</span>' +
        '<span class="gi-kbd-hint" title="Use Left and Right Arrow keys to switch lessons">Keys: ← / →</span>' +
      '</div>';

    listEl.parentNode.insertBefore(wrap, listEl);

    const input = document.getElementById('giSidebarSearchInput');
    const clearBtn = document.getElementById('giSidebarSearchClear');
    const statusEl = document.getElementById('giSidebarSearchStatus');

    function applyFilter() {
      const q = (input.value || '').trim().toLowerCase();
      clearBtn.style.display = q ? 'inline' : 'none';

      // Support both standard hubs (.module-group / .lesson-item / .lesson-row) & Excel Master Hub (.accordion-section / .curriculum-lesson-item)
      const items = listEl.querySelectorAll('.lesson-item, .curriculum-lesson-item, .lesson-row, li[onclick], div[onclick*="loadLesson"]');
      if (!items.length) return;

      let visibleCount = 0;
      items.forEach(function (item) {
        const text = (item.textContent || '').toLowerCase();
        const match = !q || text.indexOf(q) !== -1;
        item.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });

      const groups = listEl.querySelectorAll('.module-group, .accordion-section, .module-card');
      groups.forEach(function (group) {
        const groupItems = group.querySelectorAll('.lesson-item, .curriculum-lesson-item, .lesson-row, div[onclick*="loadLesson"]');
        if (!groupItems.length) return;
        let hasVisible = false;
        groupItems.forEach(function (it) {
          if (it.style.display !== 'none') hasVisible = true;
        });
        group.style.display = hasVisible ? '' : 'none';
        if (q && hasVisible) {
          const body = group.querySelector('.accordion-body, .module-lessons');
          if (body) body.style.display = 'block';
        }
      });

      statusEl.textContent = q
        ? (visibleCount + ' matching lesson' + (visibleCount === 1 ? '' : 's'))
        : 'Filter curriculum';
    }

    input.addEventListener('input', applyFilter);
    clearBtn.addEventListener('click', function () {
      input.value = '';
      applyFilter();
      input.focus();
    });
  }

  // =========================================================================
  // 4. CLAIM CERTIFICATE TOOLBAR LINK + 100% COMPLETION CELEBRATION BANNER
  // =========================================================================
  function mountCertificateLink() {
    const certUrl = 'claim-certificate.html?course=' + encodeURIComponent(STUDIO.courseKey);

    // Update any existing claim-certificate links to include ?course=...
    document.querySelectorAll('a[href="claim-certificate.html"]').forEach(function (a) {
      a.setAttribute('href', certUrl);
    });

    // If navbar already has a certificate link (e.g. Excel_Master_Course_Hub.html), do not duplicate
    const header = document.querySelector('header, .top-nav, #platformNavbar');
    if (header && header.querySelector('a[href*="claim-certificate"]')) return;

    const actions = document.querySelector('.nav-actions, .top-actions');
    if (!actions || document.getElementById('giStudioCertLink')) return;

    const link = document.createElement('a');
    link.id = 'giStudioCertLink';
    link.href = certUrl;
    link.className = 'gi-cert-pill';
    link.title = 'Submit capstone project and claim your verified QR Certificate';
    link.innerHTML = '<i class="fas fa-award"></i> Claim Certificate';

    // Insert before the logout button if possible
    const logoutBtn = actions.querySelector('button[onclick*="logout"]');
    if (logoutBtn) {
      actions.insertBefore(link, logoutBtn);
    } else {
      actions.appendChild(link);
    }
  }

  function checkCompletionBanner() {
    const progEl = document.querySelector(STUDIO.progressSelector);
    if (!progEl) return;
    const pctMatch = (progEl.textContent || '').match(/(\d+)\s*%/);
    const pct = pctMatch ? parseInt(pctMatch[1], 10) : 0;
    const existing = document.getElementById('giCompletionBanner');

    if (pct >= 100 && !existing && sessionStorage.getItem('gi_banner_dismissed_' + STUDIO.courseKey) !== '1') {
      const workspace = document.querySelector(STUDIO.workspaceSelector);
      if (!workspace) return;
      const banner = document.createElement('div');
      banner.id = 'giCompletionBanner';
      banner.className = 'gi-completion-banner';
      banner.innerHTML =
        '<div>' +
          '<h4><i class="fas fa-trophy"></i> 100% Curriculum Completed!</h4>' +
          '<p>Congratulations on completing ' + STUDIO.courseTitle + '. Submit your capstone project to unlock your QR-verified Certificate.</p>' +
        '</div>' +
        '<div class="gi-completion-actions">' +
          '<a class="gi-completion-cta" href="claim-certificate.html?course=' + encodeURIComponent(STUDIO.courseKey) + '">' +
            '<i class="fas fa-certificate"></i> Claim Verified Certificate &rarr;' +
          '</a>' +
          '<button type="button" id="giDismissBanner" aria-label="Dismiss" style="background:rgba(255,255,255,0.16); color:#fff; border:none; border-radius:50%; width:28px; height:28px; cursor:pointer;">&times;</button>' +
        '</div>';
      workspace.insertBefore(banner, workspace.firstChild);
      document.getElementById('giDismissBanner').addEventListener('click', function () {
        sessionStorage.setItem('gi_banner_dismissed_' + STUDIO.courseKey, '1');
        banner.remove();
      });
    } else if (pct < 100 && existing) {
      existing.remove();
    }
  }

  function observeProgress() {
    const progEl = document.querySelector(STUDIO.progressSelector);
    if (!progEl) return;
    checkCompletionBanner();
    const obs = new MutationObserver(checkCompletionBanner);
    obs.observe(progEl, { childList: true, characterData: true, subtree: true });
  }

  // =========================================================================
  // 5. SAFE KEYBOARD NAVIGATION (ArrowLeft / ArrowRight)
  // =========================================================================
  function mountKeyboardNav() {
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) {
        return;
      }
      // Do not navigate while an authentication/resource modal is open
      const openModal = document.querySelector('.modal-overlay.active, #securityGateOverlay:not(.unlocked)');
      if (openModal && window.getComputedStyle(openModal).display !== 'none') return;

      if (e.key === 'ArrowRight') {
        if (typeof window.nextLesson === 'function') {
          e.preventDefault();
          window.nextLesson();
        } else {
          const btn = document.getElementById('playerNextBtn') || document.getElementById('btnNextLesson');
          if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
        }
      } else if (e.key === 'ArrowLeft') {
        if (typeof window.prevLesson === 'function') {
          e.preventDefault();
          window.prevLesson();
        } else {
          const btn = document.getElementById('playerPrevBtn') || document.getElementById('btnPrevLesson');
          if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
        }
      }
    });
  }

  // =========================================================================
  // 6. PER-LESSON STUDY NOTES DRAWER + EXPORT STUDY GUIDE (.txt)
  // =========================================================================
  function getActiveLessonLabel() {
    const el = document.querySelector(STUDIO.titleSelector);
    const raw = el ? (el.textContent || '').trim() : '';
    return raw ? raw.slice(0, 120) : 'General Course Notes';
  }

  function loadAllNotes() {
    try {
      const parsed = JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY) || '{}');
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveAllNotes(map) {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(map || {}));
    } catch (_) {}
  }

  let cloudSyncTimer = null;
  function scheduleCloudSync() {
    if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(function () {
      syncProgressToCloud();
    }, 1600);
  }

  function mountStudyNotes() {
    if (document.getElementById('giNotesFab')) return;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'giNotesFab';
    fab.className = 'gi-notes-fab';
    fab.innerHTML = '<i class="fas fa-sticky-note" style="color:#F59E0B;"></i> Study Notes';
    document.body.appendChild(fab);

    const drawer = document.createElement('aside');
    drawer.id = 'giNotesDrawer';
    drawer.className = 'gi-notes-drawer';
    drawer.setAttribute('aria-label', 'Lesson Study Notes');
    drawer.innerHTML =
      '<div class="gi-notes-head">' +
        '<strong><i class="fas fa-book-open" style="color:#64C7D4;"></i> Study Notes</strong>' +
        '<button type="button" id="giNotesClose" aria-label="Close notes" style="background:none; border:none; color:#fff; font-size:1.15rem; cursor:pointer;">&times;</button>' +
      '</div>' +
      '<div class="gi-notes-lesson-bar">' +
        '<span id="giNotesLessonLabel" style="font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">Lesson Notes</span>' +
        '<span class="gi-sync-badge" id="giCloudSyncStatus"><i class="fas fa-save"></i> Saved</span>' +
      '</div>' +
      '<textarea id="giNotesTextarea" class="gi-notes-textarea" placeholder="Write key formulas, shortcuts, or insights for this lesson... Auto-saves locally and syncs to your student account."></textarea>' +
      '<div class="gi-notes-foot">' +
        '<span id="giNotesCountLabel" style="font-size:0.72rem; color:#64748b;">0 lessons noted</span>' +
        '<div style="display:flex; gap:6px;">' +
          '<button type="button" id="giNotesExport" class="gi-notes-btn export"><i class="fas fa-download"></i> Export (.txt)</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(drawer);

    const textarea = document.getElementById('giNotesTextarea');
    const lessonLabelEl = document.getElementById('giNotesLessonLabel');
    const countLabelEl = document.getElementById('giNotesCountLabel');
    const syncBadgeEl = document.getElementById('giCloudSyncStatus');

    function refreshDrawerForActiveLesson() {
      const key = getActiveLessonLabel();
      const notes = loadAllNotes();
      lessonLabelEl.textContent = key;
      lessonLabelEl.title = key;
      textarea.value = notes[key] || '';
      const notedCount = Object.keys(notes).filter(function (k) { return (notes[k] || '').trim().length > 0; }).length;
      countLabelEl.textContent = notedCount + ' lesson' + (notedCount === 1 ? '' : 's') + ' noted';
    }

    fab.addEventListener('click', function () {
      const open = drawer.classList.toggle('open');
      if (open) {
        refreshDrawerForActiveLesson();
        textarea.focus();
      }
    });

    document.getElementById('giNotesClose').addEventListener('click', function () {
      drawer.classList.remove('open');
    });

    textarea.addEventListener('input', function () {
      const key = getActiveLessonLabel();
      const notes = loadAllNotes();
      const val = textarea.value;
      if (val.trim()) {
        notes[key] = val;
      } else {
        delete notes[key];
      }
      saveAllNotes(notes);
      const notedCount = Object.keys(notes).filter(function (k) { return (notes[k] || '').trim().length > 0; }).length;
      countLabelEl.textContent = notedCount + ' lesson' + (notedCount === 1 ? '' : 's') + ' noted';
      if (syncBadgeEl) syncBadgeEl.innerHTML = '<i class="fas fa-check"></i> Saved';
      scheduleCloudSync();
    });

    document.getElementById('giNotesExport').addEventListener('click', function () {
      const notes = loadAllNotes();
      const keys = Object.keys(notes).filter(function (k) { return (notes[k] || '').trim().length > 0; });
      if (!keys.length) {
        toast('Write at least one note before exporting your study guide.', 'warning');
        return;
      }
      const lines = [
        'GREACH IMPACT ACADEMY — PERSONAL STUDY GUIDE',
        'Course: ' + STUDIO.courseTitle,
        'Exported: ' + new Date().toLocaleString(),
        '============================================================',
        ''
      ];
      keys.forEach(function (lessonName, i) {
        lines.push((i + 1) + '. ' + lessonName);
        lines.push('------------------------------------------------------------');
        lines.push(notes[lessonName].trim());
        lines.push('');
      });
      const safeName = STUDIO.courseKey.replace(/[^a-z0-9_]/gi, '_');
      triggerBlobDownload('Greach_Study_Guide_' + safeName + '.txt', lines.join('\n'), 'text/plain;charset=utf-8');
    });

    // Keep active lesson synced when user switches lessons
    const titleTarget = document.querySelector(STUDIO.titleSelector);
    if (titleTarget) {
      const obs = new MutationObserver(function () {
        if (drawer.classList.contains('open')) refreshDrawerForActiveLesson();
      });
      obs.observe(titleTarget, { childList: true, characterData: true, subtree: true });
    }
  }

  // =========================================================================
  // 7. CROSS-DEVICE CLOUD PROGRESS SYNC (/api/auth)
  // =========================================================================
  function getStudentToken() {
    try { return sessionStorage.getItem('greach_student_token') || ''; } catch (_) { return ''; }
  }

  function getLocalCompletedArray() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STUDIO.completedKey) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  let lastSyncedSnapshot = '';

  async function pullProgressFromCloud() {
    const token = getStudentToken();
    if (!token) return;
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({
          action: 'get_student_progress',
          courseKey: STUDIO.courseKey
        })
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.success || !data.progress) return;

      const cloudCompleted = Array.isArray(data.progress.completed_lessons) ? data.progress.completed_lessons : [];
      const localCompleted = getLocalCompletedArray();
      const mergedSet = new Set(localCompleted.concat(cloudCompleted));
      const mergedCompleted = Array.from(mergedSet);

      let changed = mergedCompleted.length !== localCompleted.length;
      if (changed) {
        try { localStorage.setItem(STUDIO.completedKey, JSON.stringify(mergedCompleted)); } catch (_) {}
      }

      if (data.progress.notes && typeof data.progress.notes === 'object' && !Array.isArray(data.progress.notes)) {
        const localNotes = loadAllNotes();
        const mergedNotes = Object.assign({}, data.progress.notes, localNotes);
        saveAllNotes(mergedNotes);
      }

      lastSyncedSnapshot = JSON.stringify({ c: mergedCompleted, n: loadAllNotes() });

      // Refresh host studio UI if cloud restored newer progress
      if (changed) {
        if (typeof window.completedLessons !== 'undefined' && Array.isArray(window.completedLessons)) {
          window.completedLessons.length = 0;
          mergedCompleted.forEach(function (id) { window.completedLessons.push(id); });
        }
        if (typeof window.renderCurriculumSidebar === 'function') {
          try { window.renderCurriculumSidebar(); } catch (_) {}
        }
        if (typeof window.updateProgressStats === 'function') {
          try { window.updateProgressStats(); } catch (_) {}
        } else if (typeof window.updateProgress === 'function') {
          try { window.updateProgress(); } catch (_) {}
        }
        checkCompletionBanner();
      }

      const badge = document.getElementById('giCloudSyncStatus');
      if (badge) badge.innerHTML = '<i class="fas fa-cloud"></i> Synced';
    } catch (_) {
      // Offline or not yet migrated — fail silently and keep localStorage intact
    }
  }

  async function syncProgressToCloud() {
    const token = getStudentToken();
    if (!token) return;
    const completed = getLocalCompletedArray();
    const notes = loadAllNotes();
    const snapshot = JSON.stringify({ c: completed, n: notes });
    if (snapshot === lastSyncedSnapshot) return;

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({
          action: 'save_student_progress',
          courseKey: STUDIO.courseKey,
          completedLessons: completed,
          notes: notes,
          lastLesson: getActiveLessonLabel()
        })
      });
      if (res.ok) {
        const data = await res.json().catch(function () { return {}; });
        if (data && data.success) {
          lastSyncedSnapshot = snapshot;
          const badge = document.getElementById('giCloudSyncStatus');
          if (badge) badge.innerHTML = '<i class="fas fa-cloud"></i> Cloud Synced';
        }
      }
    } catch (_) {
      // Keep localStorage silently
    }
  }

  function watchLocalProgressMutations() {
    // Poll every 2.5s for completed lesson changes made by the host studio's inline scripts
    let prevCompletedRaw = localStorage.getItem(STUDIO.completedKey) || '[]';
    setInterval(function () {
      const curRaw = localStorage.getItem(STUDIO.completedKey) || '[]';
      if (curRaw !== prevCompletedRaw) {
        prevCompletedRaw = curRaw;
        scheduleCloudSync();
      }
    }, 2500);
  }

  // Expose public API
  window.GreachStudioCore = {
    courseKey: STUDIO.courseKey,
    downloadResource: downloadResource,
    syncNow: syncProgressToCloud
  };

  function init() {
    injectStyles();
    mountSidebarSearch();
    mountCertificateLink();
    observeProgress();
    mountKeyboardNav();
    mountStudyNotes();
    // Wait briefly for host studio auth/sidebar bootstrap before pulling cloud progress
    setTimeout(function () {
      pullProgressFromCloud();
      watchLocalProgressMutations();
    }, 900);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
