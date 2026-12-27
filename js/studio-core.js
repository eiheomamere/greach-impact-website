/**
 * Greach Impact Academy — Shared Interactive Classroom Toolkit (studio-core.js)
 * Round-6 Hardened Edition — Powers all 6 interactive studios (cleanUrls-safe):
 *   1. Real Blob Resource Downloads (no fake toasts)
 *   2. Sidebar Lesson Search & Filter (Excel Masterclass + 5 Studio Hubs + auto-reapply on re-render)
 *   3. Universal Mobile Curriculum Drawer + "Lessons" Toggle (< 960px)
 *   4. Night Study Dark Mode Toggle across all 6 classrooms
 *   5. Persistent "Claim Certificate" Toolbar Link + 100% Completion Banner
 *   6. Safe Keyboard Navigation (ArrowLeft / ArrowRight)
 *   7. Per-Lesson Study Notes Drawer + Export Study Guide (.txt) (auto-hidden over auth gates)
 *   8. Data-Loss-Proof Cross-Device Cloud Progress Sync (/api/auth)
 */
(function () {
  'use strict';

  const EXCEL_MASTER_CFG = {
    courseKey: (new URLSearchParams(window.location.search).get('track') || '').toLowerCase() === 'advanced'
      ? 'excel_advanced'
      : 'excel_beginners',
    courseTitle: 'Microsoft Excel Masterclass',
    completedKey: 'greach_excel_completed_v5',
    sidebarContainerId: 'curriculumModuleList',
    sidebarElSelector: '.sidebar, aside',
    hasNativeMobileToggle: false,
    titleSelector: '#lessonTitle',
    progressSelector: '#progressPercent',
    workspaceSelector: '.workspace, main'
  };

  // Keys intentionally omit .html so both Vercel cleanUrls (/classroom/Excel_Dashboard_Hub)
  // and local file URLs (/classroom/Excel_Dashboard_Hub.html) match identically.
  const STUDIO_MAP = {
    'excel_master_course_hub': EXCEL_MASTER_CFG,
    'hub': EXCEL_MASTER_CFG,
    'excel_dashboard_hub': {
      courseKey: 'excel_dashboard',
      courseTitle: 'Executive Interactive Dashboard Design',
      completedKey: 'greach_dash_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      sidebarElSelector: '.curriculum-sidebar, aside',
      hasNativeMobileToggle: false,
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace-area, main'
    },
    'sql_master_course_hub': {
      courseKey: 'sql_beginners',
      courseTitle: 'SQL for Beginners & Data Analytics',
      completedKey: 'greach_sql_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      sidebarElSelector: '.curriculum-sidebar, aside',
      hasNativeMobileToggle: false,
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace-area, main'
    },
    'powerbi_master_course_hub': {
      courseKey: 'power_bi',
      courseTitle: 'Power BI for Business Intelligence',
      completedKey: 'greach_pbi_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      sidebarElSelector: '.curriculum-sidebar, aside',
      hasNativeMobileToggle: false,
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace-area, main'
    },
    'statistics_master_course_hub': {
      courseKey: 'statistics',
      courseTitle: 'Statistics for Data Analysts',
      completedKey: 'greach_stats_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      sidebarElSelector: '.sidebar, aside',
      hasNativeMobileToggle: false,
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace, main'
    },
    'python_master_course_hub': {
      courseKey: 'python',
      courseTitle: 'Python for Beginners',
      completedKey: 'greach_python_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      sidebarElSelector: '.sidebar, aside',
      hasNativeMobileToggle: false,
      titleSelector: '#lessonTitle',
      progressSelector: '#progressPercent',
      workspaceSelector: '.workspace, main'
    }
  };

  function detectStudio() {
    const slug = (window.location.pathname.replace(/\/+$/, '').split('/').pop() || '')
      .toLowerCase()
      .replace(/\.html$/i, '');
    return STUDIO_MAP[slug] || {
      courseKey: 'excel_beginners',
      courseTitle: 'Greach Impact Studio',
      completedKey: 'greach_generic_completed_lessons',
      sidebarContainerId: 'curriculumModuleList',
      sidebarElSelector: '.curriculum-sidebar, .sidebar, aside',
      hasNativeMobileToggle: false,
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
  // 2. INJECT SHARED STUDIO TOOLKIT STYLES (Search, Mobile Drawer, Night Mode)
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
      '.gi-studio-theme-btn { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 8px; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.28); color: #fde68a; cursor: pointer; font-size: 0.88rem; transition: background 0.18s ease; flex-shrink: 0; }',
      '.gi-studio-theme-btn:hover { background: rgba(255,255,255,0.26); }',
      '.gi-mobile-lessons-btn { display: none; align-items: center; gap: 6px; padding: 0.42rem 0.8rem; border-radius: 8px; background: #0E9AA7; color: #ffffff; border: none; font-weight: 800; font-size: 0.78rem; cursor: pointer; white-space: nowrap; }',
      '.gi-drawer-backdrop { position: fixed; inset: 0; background: rgba(5,8,33,0.62); backdrop-filter: blur(2px); z-index: 9590; display: none; }',
      '.gi-drawer-backdrop.open { display: block; }',
      '.gi-drawer-close-bar { display: none; align-items: center; justify-content: space-between; padding: 11px 14px; background: #0A0A5E; color: #ffffff; font-weight: 800; font-size: 0.84rem; }',
      '.gi-drawer-close-bar button { background: rgba(255,255,255,0.18); border: none; color: #ffffff; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; font-size: 1rem; }',
      '.gi-completion-banner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; margin: 0 0 16px; border-radius: 14px; background: linear-gradient(135deg, #0A0A5E 0%, #0E9AA7 100%); color: #ffffff; box-shadow: 0 10px 26px rgba(10,10,94,0.22); }',
      '.gi-completion-banner h4 { margin: 0 0 3px; font-size: 1rem; color: #fde68a; }',
      '.gi-completion-banner p { margin: 0; font-size: 0.82rem; color: #e2e8f0; }',
      '.gi-completion-actions { display: flex; align-items: center; gap: 8px; }',
      '.gi-completion-cta { background: #F59E0B; color: #0b1a2d !important; font-weight: 800; font-size: 0.82rem; padding: 8px 14px; border-radius: 999px; text-decoration: none !important; display: inline-flex; align-items: center; gap: 6px; }',
      '.gi-notes-fab { position: fixed; right: 16px; bottom: 14px; z-index: 9500; display: inline-flex; align-items: center; gap: 7px; background: rgba(10,10,94,0.92); color: #ffffff; border: 1.5px solid #64C7D4; padding: 8px 14px; border-radius: 999px; font-weight: 800; font-size: 0.78rem; cursor: pointer; box-shadow: 0 8px 22px rgba(10,10,94,0.3); backdrop-filter: blur(6px); transition: transform 0.18s ease, opacity 0.18s ease; }',
      '.gi-notes-fab:hover { transform: translateY(-2px); background: #0E9AA7; }',
      '.gi-notes-fab.gi-hidden-by-gate, .gi-notes-drawer.gi-hidden-by-gate { display: none !important; }',
      '.gi-notes-drawer { position: fixed; right: 20px; bottom: 72px; width: min(380px, calc(100vw - 32px)); max-height: 70vh; background: #ffffff; color: #0f172a; border: 1.5px solid #cbd5e1; border-radius: 16px; box-shadow: 0 22px 54px rgba(15,23,42,0.32); z-index: 9501; display: none; flex-direction: column; overflow: hidden; }',
      '.gi-notes-drawer.open { display: flex; }',
      '.gi-notes-head { background: linear-gradient(135deg, #0A0A5E, #162454); color: #ffffff; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; gap: 8px; }',
      '.gi-notes-head strong { font-size: 0.9rem; display: flex; align-items: center; gap: 6px; }',
      '.gi-notes-lesson-bar { background: #f8fafc; border-bottom: 1px solid #e2e8f0; padding: 8px 14px; font-size: 0.76rem; color: #334155; display: flex; justify-content: space-between; align-items: center; gap: 8px; }',
      '.gi-notes-textarea { width: 100%; min-height: 190px; border: none; outline: none; padding: 12px 14px; font-size: 0.86rem; line-height: 1.55; resize: vertical; font-family: inherit; color: #0f172a; background: #ffffff; }',
      '.gi-notes-foot { padding: 10px 14px; border-top: 1px solid #e2e8f0; background: #f8fafc; display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }',
      '.gi-notes-btn { border: none; border-radius: 8px; padding: 6px 11px; font-size: 0.76rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }',
      '.gi-notes-btn.export { background: #0E9AA7; color: #ffffff; }',
      '.gi-sync-badge { font-size: 0.7rem; font-weight: 700; color: #0f766e; display: inline-flex; align-items: center; gap: 4px; }',
      '.gi-kbd-hint { font-size: 0.68rem; color: #64748b; }',
      /* Unified Cloud Live Class Room Styles */
      '.gi-live-now-pill { display: inline-flex; align-items: center; gap: 6px; padding: 0.42rem 0.9rem; border-radius: 999px; background: linear-gradient(135deg, #dc2626, #991b1b); color: #ffffff !important; border: 1.5px solid #fca5a5; font-weight: 800; font-size: 0.78rem; cursor: pointer; white-space: nowrap; box-shadow: 0 4px 14px rgba(220,38,38,0.38); animation: giLivePulse 2s infinite; }',
      '@keyframes giLivePulse { 0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,0.45); } 50% { box-shadow: 0 0 0 8px rgba(239,68,68,0); } }',
      '.gi-live-overlay { position: fixed; inset: 0; background: rgba(5,8,33,0.82); backdrop-filter: blur(6px); z-index: 9750; display: none; align-items: center; justify-content: center; padding: 16px; }',
      '.gi-live-overlay.open { display: flex; }',
      '.gi-live-modal { width: min(860px, 100%); max-height: 92vh; overflow-y: auto; background: #ffffff; color: #0f172a; border-radius: 20px; border: 1.5px solid #cbd5e1; box-shadow: 0 28px 70px rgba(0,0,0,0.45); }',
      'html[data-theme="dark"] .gi-live-modal { background: #131c2e; color: #f1f5f9; border-color: #334155; }',
      '.gi-live-head { background: linear-gradient(135deg, #0A0A5E, #162454); color: #ffffff; padding: 18px 22px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }',
      '.gi-live-body { padding: 20px 22px 24px; }',
      '.gi-live-iframe-box { position: relative; width: 100%; padding-top: 56.25%; border-radius: 14px; overflow: hidden; background: #050821; border: 1.5px solid #334155; margin-bottom: 16px; }',
      '.gi-live-iframe-box iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }',
      '.gi-live-meeting-card { background: linear-gradient(135deg, #0b1a2d, #1e3a5f); color: #ffffff; border-radius: 14px; padding: 22px; margin-bottom: 16px; border: 1.5px solid #38bdf8; }',
      '.gi-live-tools-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid rgba(148,163,184,0.28); }',

      /* Responsive Mobile Curriculum Drawer (< 960px) for all 5 standard studios */
      '@media (max-width: 960px) {',
      '  .gi-mobile-lessons-btn { display: inline-flex !important; }',
      '  .top-nav, header.top-bar { flex-wrap: wrap !important; gap: 8px !important; height: auto !important; padding: 10px 12px !important; }',
      '  .brand-group, .nav-actions, .top-actions { flex-wrap: wrap !important; gap: 6px !important; max-width: 100% !important; }',
      '  .lesson-header { flex-direction: column !important; align-items: flex-start !important; gap: 10px !important; padding: 1rem !important; }',
      '  .lesson-actions { display: flex !important; flex-wrap: wrap !important; gap: 6px !important; width: 100% !important; }',
      '  .btn-nav-step { padding: 0.45rem 0.72rem !important; font-size: 0.78rem !important; }',
      '  .filter-bar, .slicer-bar, .controls-bar, .lab-toolbar { flex-wrap: wrap !important; gap: 6px !important; max-width: 100% !important; }',
      '  .classroom-body, .layout { display: block !important; grid-template-columns: 1fr !important; height: auto !important; }',
      '  aside.curriculum-sidebar.gi-mobile-drawer-enabled, aside.sidebar.gi-mobile-drawer-enabled {',
      '    display: flex !important; flex-direction: column !important; position: fixed !important;',
      '    left: 0 !important; top: 0 !important; bottom: 0 !important; width: min(320px, 86vw) !important;',
      '    max-height: 100vh !important; z-index: 9600 !important; background: #ffffff;',
      '    box-shadow: 12px 0 36px rgba(5,8,33,0.35); overflow-y: auto !important;',
      '    transform: translateX(-108%) !important; transition: transform 0.24s ease !important;',
      '  }',
      '  aside.curriculum-sidebar.gi-mobile-drawer-enabled.gi-drawer-open, aside.sidebar.gi-mobile-drawer-enabled.gi-drawer-open {',
      '    transform: translateX(0) !important;',
      '  }',
      '  aside.gi-mobile-drawer-enabled .gi-drawer-close-bar { display: flex !important; }',
      '  .workspace-area, .workspace { width: 100% !important; max-width: 100% !important; padding: 0.9rem !important; padding-bottom: 72px !important; overflow-x: hidden !important; }',
      '  .gi-notes-fab { right: 12px !important; bottom: 12px !important; padding: 8px 13px !important; font-size: 0.76rem !important; }',
      '}',

      /* Universal sticky sidebar clearance + Study Notes FAB bottom breathing room */
      '@media (min-width: 961px) {',
      '  .sidebar, aside.sidebar { top: var(--gi-hdr-h, 76px) !important; max-height: calc(100vh - var(--gi-hdr-h, 76px)) !important; }',
      '}',
      '.workspace, .workspace-area, .content-container { padding-bottom: 6.5rem !important; }',
      /* Night Study Dark Mode across all 6 classrooms (covers headers, simulators, filters, modals & quizzes) */
      'html[data-theme="dark"] body { background: #0b1120 !important; color: #e2e8f0 !important; }',
      'html[data-theme="dark"] .curriculum-sidebar, html[data-theme="dark"] .sidebar, html[data-theme="dark"] #curriculumSidebar { background: #111827 !important; border-color: #1f2937 !important; color: #e2e8f0 !important; }',
      'html[data-theme="dark"] .sidebar-header, html[data-theme="dark"] .progress-box, html[data-theme="dark"] .gi-sidebar-search-wrap { background: #131c2e !important; border-color: #1f2937 !important; color: #f1f5f9 !important; }',
      'html[data-theme="dark"] .sidebar-header span, html[data-theme="dark"] .module-title, html[data-theme="dark"] .section-title-btn { color: #f1f5f9 !important; background: #162033 !important; border-color: #1f2937 !important; }',
      'html[data-theme="dark"] .lesson-item { color: #cbd5e1 !important; border-color: #1f2937 !important; }',
      'html[data-theme="dark"] .lesson-item:hover { background: #1e293b !important; color: #ffffff !important; }',
      'html[data-theme="dark"] .lesson-item.active { background: rgba(14,154,167,0.22) !important; color: #64C7D4 !important; }',
      'html[data-theme="dark"] .workspace-area, html[data-theme="dark"] .workspace, html[data-theme="dark"] .platform-main-col { background: #0b1120 !important; color: #e2e8f0 !important; }',
      'html[data-theme="dark"] .lesson-header, html[data-theme="dark"] .workspace-area > .lesson-header, html[data-theme="dark"] .workspace > .lesson-header { background: #111827 !important; border-color: #1f2937 !important; color: #f8fafc !important; }',
      'html[data-theme="dark"] .lesson-headline, html[data-theme="dark"] #lessonTitle, html[data-theme="dark"] .lesson-header h1, html[data-theme="dark"] .lesson-header h2 { color: #f8fafc !important; }',
      'html[data-theme="dark"] .btn-nav-step { background: #1e293b !important; border-color: #334155 !important; color: #f1f5f9 !important; }',
      'html[data-theme="dark"] .lesson-card, html[data-theme="dark"] .concept-card, html[data-theme="dark"] .quiz-box, html[data-theme="dark"] .platform-tab-content-panel, html[data-theme="dark"] .modal-content, html[data-theme="dark"] .modal-card, html[data-theme="dark"] .gate-modal-card, html[data-theme="dark"] .simulator-container, html[data-theme="dark"] .dashboard-sim-card, html[data-theme="dark"] .dashboard-simulator-card, html[data-theme="dark"] .kpi-card, html[data-theme="dark"] .chart-panel, html[data-theme="dark"] .schema-card, html[data-theme="dark"] .schema-explorer, html[data-theme="dark"] .schema-diagram-card, html[data-theme="dark"] .dim-table-box, html[data-theme="dark"] .results-container, html[data-theme="dark"] .pbi-canvas, html[data-theme="dark"] .pbi-report-canvas, html[data-theme="dark"] .pbi-visual-card, html[data-theme="dark"] .filter-bar, html[data-theme="dark"] .slicer-bar, html[data-theme="dark"] .dash-action-strip, html[data-theme="dark"] .dash-tour-box, html[data-theme="dark"] .tour-detail-grid, html[data-theme="dark"] .lesson-dataset-bar, html[data-theme="dark"] .dash-worked-example, html[data-theme="dark"] .dash-worked-box, html[data-theme="dark"] .dash-tools-strip, html[data-theme="dark"] .dash-why-box { background: #131c2e !important; border-color: #26334d !important; color: #e2e8f0 !important; }',
      'html[data-theme="dark"] .schema-explorer *, html[data-theme="dark"] .schema-card *, html[data-theme="dark"] .modal-card *, html[data-theme="dark"] .dash-worked-example *, html[data-theme="dark"] .dash-tools-strip * { border-color: #334155; }',
      'html[data-theme="dark"] .schema-explorer h3, html[data-theme="dark"] .schema-explorer h4, html[data-theme="dark"] .schema-explorer strong, html[data-theme="dark"] .schema-card strong, html[data-theme="dark"] .table-box-header, html[data-theme="dark"] .modal-card h2, html[data-theme="dark"] .modal-card h3, html[data-theme="dark"] .modal-card strong, html[data-theme="dark"] .dash-worked-example strong, html[data-theme="dark"] .dash-tools-strip strong, html[data-theme="dark"] .lesson-dataset-bar div, html[data-theme="dark"] .lesson-card h2, html[data-theme="dark"] .lesson-card h3, html[data-theme="dark"] .lesson-card h4, html[data-theme="dark"] .quiz-title, html[data-theme="dark"] .kpi-card strong, html[data-theme="dark"] .kpi-value { color: #f8fafc !important; }',
      'html[data-theme="dark"] .schema-explorer p, html[data-theme="dark"] .schema-explorer td, html[data-theme="dark"] .schema-explorer th, html[data-theme="dark"] .schema-explorer li, html[data-theme="dark"] .table-box-cols, html[data-theme="dark"] .modal-card p, html[data-theme="dark"] .modal-card div, html[data-theme="dark"] .dash-worked-example div, html[data-theme="dark"] .dash-tools-strip span, html[data-theme="dark"] .lesson-card p, html[data-theme="dark"] .lesson-card li, html[data-theme="dark"] .quiz-box p, html[data-theme="dark"] .kpi-label { color: #cbd5e1 !important; }',
      'html[data-theme="dark"] .quiz-option { background: #0f172a !important; border-color: #334155 !important; color: #f1f5f9 !important; }',
      'html[data-theme="dark"] .quiz-option:hover { border-color: #64C7D4 !important; }',
      'html[data-theme="dark"] .gi-sidebar-search-box { background: #0b1120 !important; border-color: #334155 !important; }',
      'html[data-theme="dark"] .gi-sidebar-search-box input { color: #f8fafc !important; }',
      'html[data-theme="dark"] .gi-notes-drawer, html[data-theme="dark"] .gi-notes-textarea { background: #131c2e !important; color: #f1f5f9 !important; border-color: #334155 !important; }',
      'html[data-theme="dark"] .gi-notes-lesson-bar, html[data-theme="dark"] .gi-notes-foot { background: #0f172a !important; color: #cbd5e1 !important; border-color: #1f2937 !important; }',
      '.gi-rubric-pill { display: inline-flex; align-items: center; gap: 6px; padding: 0.42rem 0.8rem; border-radius: 8px; background: rgba(100,199,212,0.18); border: 1px solid #64C7D4; color: #e0f2fe; font-weight: 800; font-size: 0.76rem; cursor: pointer; white-space: nowrap; }',
      '.gi-rubric-pill:hover { background: rgba(100,199,212,0.32); }',
      /* ===== IN-STUDIO LECTURER TEACHING MODE, PRESENTER MODE, ANSWER KEY & Q&A ===== */
      '.gi-lect-ribbon { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 14px; margin: 0 0 14px; border-radius: 12px; background: linear-gradient(135deg, #050821 0%, #0A0A5E 65%, #0D4B5A 100%); color: #ffffff; border: 1.5px solid rgba(100,199,212,0.45); box-shadow: 0 8px 22px rgba(5,8,33,0.18); }',
      '.gi-lect-ribbon-left { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 0.8rem; font-weight: 800; }',
      '.gi-lect-tag { background: #F59E0B; color: #050821; padding: 2px 9px; border-radius: 999px; font-size: 0.7rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em; }',
      '.gi-lect-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }',
      '.gi-lect-btn { display: inline-flex; align-items: center; gap: 5px; padding: 5px 11px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.26); background: rgba(255,255,255,0.12); color: #ffffff; font-size: 0.75rem; font-weight: 800; cursor: pointer; text-decoration: none; transition: all 0.15s; }',
      '.gi-lect-btn:hover { background: rgba(100,199,212,0.28); border-color: #64C7D4; }',
      '.gi-lect-btn.active { background: #10b981 !important; border-color: #6ee7b7 !important; color: #052e16 !important; }',
      '.gi-lect-btn.gold { background: #F59E0B; border-color: #F59E0B; color: #050821; }',
      '.gi-exit-preview-fab { position: fixed; left: 18px; bottom: 16px; z-index: 9650; background: #F59E0B; color: #050821; border: none; padding: 9px 15px; border-radius: 999px; font-weight: 900; font-size: 0.78rem; cursor: pointer; box-shadow: 0 10px 24px rgba(0,0,0,0.3); display: none; }',
      '.gi-exit-preview-fab.show { display: inline-flex; align-items: center; gap: 6px; }',
      /* Presenter / Projection Mode */
      'body.gi-presenter-mode aside.sidebar, body.gi-presenter-mode aside.curriculum-sidebar, body.gi-presenter-mode #curriculumSidebar { display: none !important; }',
      'body.gi-presenter-mode .layout, body.gi-presenter-mode .classroom-body { grid-template-columns: 1fr !important; display: block !important; }',
      'body.gi-presenter-mode .workspace, body.gi-presenter-mode .workspace-area { max-width: 1180px !important; margin: 0 auto !important; padding: 1.5rem 2.2rem 5rem !important; }',
      'body.gi-presenter-mode .lesson-card p, body.gi-presenter-mode .lesson-card li { font-size: 1.07rem !important; line-height: 1.8 !important; }',
      'body.gi-presenter-mode .gi-notes-fab, body.gi-presenter-mode .gi-qa-fab { display: none !important; }',
      /* Concealed Instructor Answer Key Slide-Over Drawer */
      '.gi-ak-drawer { position: fixed; top: 0; right: 0; bottom: 0; width: min(460px, 94vw); background: #ffffff; color: #0f172a; z-index: 9800; box-shadow: -16px 0 44px rgba(5,8,33,0.38); border-left: 2px solid #0E9AA7; transform: translateX(106%); transition: transform 0.24s ease; display: flex; flex-direction: column; }',
      '.gi-ak-drawer.open { transform: translateX(0); }',
      'html[data-theme="dark"] .gi-ak-drawer { background: #131c2e; color: #f1f5f9; border-left-color: #64C7D4; }',
      '.gi-ak-head { background: linear-gradient(135deg, #050821, #0A0A5E); color: #ffffff; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; gap: 8px; }',
      '.gi-ak-body { flex: 1; overflow-y: auto; padding: 14px 16px 24px; font-size: 0.84rem; line-height: 1.58; }',
      '.gi-ak-card { background: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #10b981; border-radius: 10px; padding: 10px 12px; margin-bottom: 10px; }',
      'html[data-theme="dark"] .gi-ak-card { background: #0f172a; border-color: #334155; color: #e2e8f0; }',
      /* Live Class Announcement Banner for Students */
      '.gi-class-ann-banner { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 12px 15px; margin: 0 0 14px; border-radius: 12px; background: #ecfeff; border: 1.5px solid #67e8f9; border-left: 5px solid #0E9AA7; color: #0f172a; font-size: 0.84rem; line-height: 1.5; }',
      '.gi-class-ann-banner.urgent { background: #fffbeb; border-color: #fcd34d; border-left-color: #d97706; }',
      '.gi-class-ann-banner.live { background: #ecfdf5; border-color: #6ee7b7; border-left-color: #10b981; }',
      'html[data-theme="dark"] .gi-class-ann-banner { background: #132232; border-color: #1e4b5f; color: #e2e8f0; }',
      /* Ask Lecturer Floating Pill & Drawer */
      '.gi-qa-fab { position: fixed; right: 150px; bottom: 14px; z-index: 9500; display: inline-flex; align-items: center; gap: 7px; background: #0E9AA7; color: #ffffff; border: 1.5px solid #a5f3fc; padding: 8px 14px; border-radius: 999px; font-weight: 800; font-size: 0.78rem; cursor: pointer; box-shadow: 0 8px 22px rgba(14,154,167,0.34); transition: transform 0.18s ease; }',
      '.gi-qa-fab:hover { transform: translateY(-2px); background: #0b7f8a; }',
      '.gi-qa-fab.gi-hidden-by-gate { display: none !important; }',
      '@media (max-width: 640px) { .gi-qa-fab { right: 12px; bottom: 54px; padding: 7px 12px; font-size: 0.74rem; } }',
      '.gi-qa-drawer { position: fixed; right: 18px; bottom: 68px; width: min(410px, calc(100vw - 28px)); max-height: 74vh; background: #ffffff; color: #0f172a; border: 1.5px solid #cbd5e1; border-radius: 16px; box-shadow: 0 24px 56px rgba(15,23,42,0.35); z-index: 9505; display: none; flex-direction: column; overflow: hidden; }',
      '.gi-qa-drawer.open { display: flex; }',
      'html[data-theme="dark"] .gi-qa-drawer { background: #131c2e; color: #f1f5f9; border-color: #334155; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  // =========================================================================
  // 3. NIGHT STUDY DARK MODE TOGGLE
  // =========================================================================
  function applySavedTheme() {
    try {
      const saved = localStorage.getItem('greach_theme');
      if (saved === 'dark' || saved === 'light') {
        document.documentElement.setAttribute('data-theme', saved);
      }
    } catch (_) {}
  }

  function mountThemeToggle() {
    applySavedTheme();
    const actions = document.querySelector('.nav-actions, .top-actions, .navbar-right, #platformNavbar .u-nav-right');
    if (!actions || document.getElementById('giStudioThemeBtn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'giStudioThemeBtn';
    btn.className = 'gi-studio-theme-btn';
    btn.title = 'Toggle Night Study Dark Mode';
    btn.setAttribute('aria-label', 'Toggle Night Study Dark Mode');

    function syncIcon() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      btn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
    syncIcon();

    btn.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('greach_theme', next); } catch (_) {}
      syncIcon();
    });

    actions.insertBefore(btn, actions.firstChild);
  }

  // =========================================================================
  // 4. UNIVERSAL MOBILE CURRICULUM DRAWER (< 960px)
  // =========================================================================
  function mountMobileDrawer() {
    if (STUDIO.hasNativeMobileToggle) return;
    const sidebar = document.querySelector(STUDIO.sidebarElSelector);
    const actions = document.querySelector('.nav-actions, .top-actions');
    if (!sidebar || !actions || document.getElementById('giMobileLessonsBtn')) return;

    sidebar.classList.add('gi-mobile-drawer-enabled');

    // Add close header inside drawer (only visible <= 960px)
    const closeBar = document.createElement('div');
    closeBar.className = 'gi-drawer-close-bar';
    closeBar.innerHTML = '<span><i class="fas fa-list-ul"></i> Course Curriculum</span><button type="button" id="giCloseMobileDrawer" aria-label="Close curriculum">&times;</button>';
    sidebar.insertBefore(closeBar, sidebar.firstChild);

    // Add backdrop
    const backdrop = document.createElement('div');
    backdrop.id = 'giDrawerBackdrop';
    backdrop.className = 'gi-drawer-backdrop';
    document.body.appendChild(backdrop);

    // Add mobile "Lessons" toggle button in header
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = 'giMobileLessonsBtn';
    toggleBtn.className = 'gi-mobile-lessons-btn';
    toggleBtn.innerHTML = '<i class="fas fa-bars"></i> Lessons';
    actions.insertBefore(toggleBtn, actions.firstChild);

    function closeDrawer() {
      sidebar.classList.remove('gi-drawer-open');
      backdrop.classList.remove('open');
    }
    function openDrawer() {
      sidebar.classList.add('gi-drawer-open');
      backdrop.classList.add('open');
    }

    toggleBtn.addEventListener('click', function () {
      if (sidebar.classList.contains('gi-drawer-open')) closeDrawer();
      else openDrawer();
    });
    backdrop.addEventListener('click', closeDrawer);
    document.getElementById('giCloseMobileDrawer').addEventListener('click', closeDrawer);

    // Auto-close drawer when a student taps any lesson item on mobile
    sidebar.addEventListener('click', function (e) {
      if (window.innerWidth <= 960 && e.target.closest('.lesson-item, li[onclick]')) {
        setTimeout(closeDrawer, 140);
      }
    });
  }

  // =========================================================================
  // 5. SIDEBAR LESSON SEARCH / FILTER (Auto-reapplies after renderCurriculumSidebar)
  // =========================================================================
  function mountSidebarSearch() {
    const listEl = document.getElementById(STUDIO.sidebarContainerId);
    if (!listEl || document.getElementById('giSidebarSearchInput')) return;

    const wrap = document.createElement('div');
    wrap.className = 'gi-sidebar-search-wrap';
    wrap.innerHTML =
      '<div class="gi-sidebar-search-box">' +
        '<i class="fas fa-search" style="color:#64748b; font-size:0.78rem;"></i>' +
        '<input type="text" id="giSidebarSearchInput" placeholder="Search lessons..." aria-label="Search course lessons" />' +
        '<button type="button" class="gi-sidebar-search-clear" id="giSidebarSearchClear" aria-label="Clear search">&times;</button>' +
      '</div>' +
      '<div class="gi-sidebar-search-meta">' +
        '<span id="giSidebarSearchStatus">Filter curriculum</span>' +
        '<span id="giQuizMasteryPill" class="gi-kbd-hint" style="font-weight:700; color:#0E9AA7;">Quizzes: 0 passed</span>' +
      '</div>';

    listEl.parentNode.insertBefore(wrap, listEl);

    const input = document.getElementById('giSidebarSearchInput');
    const clearBtn = document.getElementById('giSidebarSearchClear');
    const statusEl = document.getElementById('giSidebarSearchStatus');

    function applyFilter() {
      const q = (input.value || '').trim().toLowerCase();
      clearBtn.style.display = q ? 'inline' : 'none';

      const items = listEl.querySelectorAll('.lesson-item, .curriculum-lesson-item, .lesson-row, li[onclick], div[onclick*="loadLesson"]');
      if (!items.length) return;

      let visibleCount = 0;
      items.forEach(function (item) {
        const text = (item.textContent || '').toLowerCase();
        const match = !q || text.indexOf(q) !== -1;
        item.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });

      const groups = listEl.querySelectorAll('.module-group, .sidebar-section-item, .accordion-section, .module-card');
      groups.forEach(function (group) {
        const groupItems = group.querySelectorAll('.lesson-item, .curriculum-lesson-item, .lesson-row, div[onclick*="loadLesson"]');
        if (!groupItems.length) return;
        let hasVisible = false;
        groupItems.forEach(function (it) {
          if (it.style.display !== 'none') hasVisible = true;
        });
        group.style.display = hasVisible ? '' : 'none';
        if (q && hasVisible) {
          const body = group.querySelector('.section-lessons-list, .accordion-body, .module-lessons');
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

    // Re-apply active search filter whenever the host studio re-renders the sidebar DOM
    const obs = new MutationObserver(function () {
      if ((input.value || '').trim().length > 0) {
        applyFilter();
      }
    });
    obs.observe(listEl, { childList: true });
  }

  // =========================================================================
  // 6. CLAIM CERTIFICATE TOOLBAR LINK + 100% COMPLETION CELEBRATION BANNER
  // =========================================================================
  function mountCertificateLink() {
    const certUrl = 'claim-certificate.html?course=' + encodeURIComponent(STUDIO.courseKey);

    document.querySelectorAll('a[href="claim-certificate.html"], a[href^="claim-certificate.html?course="]').forEach(function (a) {
      a.setAttribute('href', certUrl);
    });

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
  // 7. SAFE KEYBOARD NAVIGATION (ArrowLeft / ArrowRight)
  // =========================================================================
  function isSecurityGateVisible() {
    const gateModal = document.getElementById('securityGateModal');
    if (gateModal && gateModal.classList.contains('active')) return true;
    const gateOverlay = document.getElementById('securityGateOverlay');
    if (gateOverlay && !gateOverlay.classList.contains('unlocked') && window.getComputedStyle(gateOverlay).display !== 'none') {
      return true;
    }
    return false;
  }

  function mountKeyboardNav() {
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) {
        return;
      }
      if (isSecurityGateVisible()) return;
      const openModal = document.querySelector('.modal-overlay.active');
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
  // 8. HIDE CONFUSING ADMIN BYPASS BUTTON FOR ORDINARY STUDENTS
  // =========================================================================
  function tidyStudentGateAdminButton() {
    const params = new URLSearchParams(window.location.search);
    const hasAdminHint = params.get('admin') === '1'
      || !!sessionStorage.getItem('greach_admin_token')
      || !!localStorage.getItem('greach_admin_session_hint');
    if (hasAdminHint) return;
    document.querySelectorAll('button[onclick*="AsAdmin"]').forEach(function (btn) {
      btn.style.display = 'none';
    });
  }

  // =========================================================================
  // 9. PER-LESSON STUDY NOTES DRAWER + EXPORT STUDY GUIDE (.txt)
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

  function syncNotesVisibilityWithGate() {
    const fab = document.getElementById('giNotesFab');
    const drawer = document.getElementById('giNotesDrawer');
    const gated = isSecurityGateVisible();
    if (fab) fab.classList.toggle('gi-hidden-by-gate', gated);
    if (drawer) {
      drawer.classList.toggle('gi-hidden-by-gate', gated);
      if (gated) drawer.classList.remove('open');
    }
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

    const titleTarget = document.querySelector(STUDIO.titleSelector);
    if (titleTarget) {
      const obs = new MutationObserver(function () {
        if (drawer.classList.contains('open')) refreshDrawerForActiveLesson();
      });
      obs.observe(titleTarget, { childList: true, characterData: true, subtree: true });
    }

    // Hide Notes FAB whenever auth security gate is open
    syncNotesVisibilityWithGate();
    const gateEl = document.getElementById('securityGateModal') || document.getElementById('securityGateOverlay');
    if (gateEl) {
      const gateObs = new MutationObserver(syncNotesVisibilityWithGate);
      gateObs.observe(gateEl, { attributes: true, attributeFilter: ['class', 'style'] });
    }
  }

  // =========================================================================
  // 10. DATA-LOSS-PROOF CROSS-DEVICE CLOUD PROGRESS SYNC (/api/auth)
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
  let initialPullDone = false;

  async function pullProgressFromCloud() {
    const token = getStudentToken();
    if (!token) {
      initialPullDone = true;
      return;
    }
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
      if (!res.ok) { initialPullDone = true; return; }
      const data = await res.json();
      if (!data || !data.success || !data.progress) { initialPullDone = true; return; }

      const cloudCompleted = Array.isArray(data.progress.completed_lessons) ? data.progress.completed_lessons : [];
      const localCompleted = getLocalCompletedArray();
      // Preserve numeric type for Excel Masterclass indices while deduplicating strings cleanly
      const mergedMap = new Map();
      localCompleted.concat(cloudCompleted).forEach(function (item) {
        const key = String(item);
        if (!mergedMap.has(key)) mergedMap.set(key, item);
      });
      const mergedCompleted = Array.from(mergedMap.values());

      const changed = mergedCompleted.length !== localCompleted.length;
      if (changed) {
        try { localStorage.setItem(STUDIO.completedKey, JSON.stringify(mergedCompleted)); } catch (_) {}
      }

      if (data.progress.notes && typeof data.progress.notes === 'object' && !Array.isArray(data.progress.notes)) {
        const localNotes = loadAllNotes();
        const mergedNotes = Object.assign({}, data.progress.notes, localNotes);
        saveAllNotes(mergedNotes);
      }

      lastSyncedSnapshot = JSON.stringify({ c: mergedCompleted, n: loadAllNotes() });

      // Apply into host studio's live in-memory state so marking a new lesson NEVER overwrites cloud history
      if (typeof window.__greachApplyCloudProgress === 'function') {
        try { window.__greachApplyCloudProgress(mergedCompleted); } catch (_) {}
      } else if (changed) {
        if (typeof window.renderCurriculumSidebar === 'function') {
          try { window.renderCurriculumSidebar(); } catch (_) {}
        }
        if (typeof window.updateProgressStats === 'function') {
          try { window.updateProgressStats(); } catch (_) {}
        } else if (typeof window.updateProgress === 'function') {
          try { window.updateProgress(); } catch (_) {}
        }
      }
      checkCompletionBanner();

      const badge = document.getElementById('giCloudSyncStatus');
      if (badge) badge.innerHTML = '<i class="fas fa-cloud"></i> Synced';
    } catch (_) {
      // Offline or not yet migrated — fail silently and keep localStorage intact
    } finally {
      initialPullDone = true;
    }
  }

  async function syncProgressToCloud() {
    if (!initialPullDone) return;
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
    } catch (_) {}
  }

  function watchLocalProgressMutations() {
    let prevCompletedRaw = localStorage.getItem(STUDIO.completedKey) || '[]';
    setInterval(function () {
      const curRaw = localStorage.getItem(STUDIO.completedKey) || '[]';
      if (curRaw !== prevCompletedRaw) {
        prevCompletedRaw = curRaw;
        scheduleCloudSync();
      }
    }, 2500);
  }

  // =========================================================================
  // 11. UNIFIED CLOUD-SYNCED LIVE CLASS ROOM ENGINE (ALL 6 STUDIOS)
  // Supports YouTube Live / Google Drive / Vimeo / Loom embeds AND Google Meet / Zoom / Teams / Jitsi 2-way rooms
  // + Multi-Session Course Replay Library
  // =========================================================================
  let currentLiveBroadcast = null;
  let currentCourseReplays = [];
  let activeLiveModalTab = 'live'; // 'live' | 'replays'
  let selectedReplayId = '';

  function parseLiveEmbedInfo(rawUrl) {
    const url = String(rawUrl || '').trim();
    if (!url || !/^https?:\/\//i.test(url)) return { mode: 'none', url: '' };
    const lower = url.toLowerCase();
    // YouTube watch / live / youtu.be / embed
    let ytId = '';
    const mWatch = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    const mShort = url.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    const mLive = url.match(/youtube\.com\/live\/([a-zA-Z0-9_-]{6,})/);
    const mEmbed = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{6,})/);
    if (mWatch) ytId = mWatch[1];
    else if (mShort) ytId = mShort[1];
    else if (mLive) ytId = mLive[1];
    else if (mEmbed) ytId = mEmbed[1];
    if (ytId) {
      return { mode: 'embed', platform: 'YouTube', isDrive: false, embedUrl: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?rel=0&modestbranding=1&iv_load_policy=3', url: url };
    }
    // Google Drive video preview embed (Google Meet Cloud Recordings — watch-only sandbox!)
    if (lower.includes('drive.google.com/')) {
      const mDriveFile = url.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
      const mDriveOpen = url.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
      const gdId = (mDriveFile && mDriveFile[1]) || (mDriveOpen && mDriveOpen[1]) || '';
      if (gdId) {
        return { mode: 'embed', platform: 'Google Drive Video', isDrive: true, embedUrl: 'https://drive.google.com/file/d/' + encodeURIComponent(gdId) + '/preview', url: url };
      }
    }
    if (lower.includes('vimeo.com/')) {
      const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      if (vm) return { mode: 'embed', platform: 'Vimeo', isDrive: false, embedUrl: 'https://player.vimeo.com/video/' + vm[1] + '?dnt=1', url: url };
    }
    if (lower.includes('loom.com/share/')) {
      return { mode: 'embed', platform: 'Loom', isDrive: false, embedUrl: url.replace('/share/', '/embed/'), url: url };
    }
    if (lower.includes('meet.google.com')) return { mode: 'external', platform: 'Google Meet (2-Way)', url: url };
    if (lower.includes('zoom.us')) return { mode: 'external', platform: 'Zoom (2-Way)', url: url };
    if (lower.includes('teams.microsoft.com') || lower.includes('teams.live.com')) return { mode: 'external', platform: 'Microsoft Teams (2-Way)', url: url };
    if (lower.includes('meet.jit.si')) return { mode: 'external', platform: 'Jitsi Live Room (2-Way)', url: url };
    return { mode: 'external', platform: 'Live Class Room', url: url };
  }

  function renderLiveRoomModalContent() {
    const body = document.getElementById('giLiveRoomBody');
    const statusPill = document.getElementById('giLiveModalStatus');
    if (!body) return;

    const b = currentLiveBroadcast || {};
    const rawMeet = b.meetingUrl || (b.url && parseLiveEmbedInfo(b.url).mode === 'external' ? b.url : '');
    const rawStream = b.streamUrl || (b.url && parseLiveEmbedInfo(b.url).mode === 'embed' ? b.url : '');
    const isLive = Boolean(b.isLive && (rawMeet || rawStream || b.url));
    const parsedMeet = parseLiveEmbedInfo(isLive ? rawMeet : '');
    const parsedStream = parseLiveEmbedInfo(isLive ? rawStream : (b.replayUrl || ''));
    const lessonName = getActiveLessonLabel();
    const waQuestion = encodeURIComponent('Hello Instructor! I have a question during ' + STUDIO.courseTitle + ' (' + lessonName + '): ');
    const isLecturerHost = Boolean(_verifiedLecturerSession && !_isStudentPreviewMode);
    const replayCount = Array.isArray(currentCourseReplays) ? currentCourseReplays.length : 0;

    if (statusPill) {
      statusPill.textContent = isLive
        ? '● BROADCASTING LIVE'
        : (replayCount > 0 || parsedStream.mode === 'embed'
            ? (replayCount > 0 ? replayCount + ' REPLAY' + (replayCount === 1 ? '' : 'S') + ' READY' : 'REPLAY AVAILABLE')
            : (isLecturerHost ? 'READY TO HOST' : 'OFFLINE'));
      statusPill.style.background = isLive ? '#dc2626' : ((replayCount > 0 || parsedStream.mode === 'embed') ? '#0E9AA7' : (isLecturerHost ? '#1d4ed8' : '#475569'));
    }

    const escL = function (s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };

    // Modal Top Tab Switcher (Live Class Room vs Past Class Replays)
    const tabsHtml =
      '<div style="display:flex; gap:8px; margin-bottom:14px; border-bottom:1.5px solid rgba(148,163,184,0.28); padding-bottom:10px; flex-wrap:wrap;">' +
        '<button type="button" id="giLiveTabLive" style="border:none; padding:7px 14px; border-radius:999px; font-weight:800; font-size:0.8rem; cursor:pointer; display:inline-flex; align-items:center; gap:6px; ' +
          (activeLiveModalTab === 'live' ? 'background:#0A0A5E; color:#ffffff;' : 'background:rgba(148,163,184,0.16); color:inherit;') + '">' +
          '<i class="fas fa-satellite-dish" style="color:' + (isLive ? '#f87171' : '#64C7D4') + ';"></i> ' + (isLecturerHost ? 'Live Host Panel' : 'Live Class Room') +
        '</button>' +
        '<button type="button" id="giLiveTabReplays" style="border:none; padding:7px 14px; border-radius:999px; font-weight:800; font-size:0.8rem; cursor:pointer; display:inline-flex; align-items:center; gap:6px; ' +
          (activeLiveModalTab === 'replays' ? 'background:#0E9AA7; color:#ffffff;' : 'background:rgba(148,163,184,0.16); color:inherit;') + '">' +
          '<i class="fas fa-film"></i> Past Class Replays (' + replayCount + ')' +
        '</button>' +
      '</div>';

    // =========================================================================
    // TAB 2: MULTI-SESSION COURSE REPLAY LIBRARY (STUDENTS & LECTURERS)
    // =========================================================================
    if (activeLiveModalTab === 'replays') {
      let replayBodyHtml = '';
      if (!replayCount) {
        replayBodyHtml =
          '<div style="background:rgba(14,154,167,0.08); border:1.5px dashed rgba(14,154,167,0.4); border-radius:14px; padding:24px; text-align:center; margin-bottom:14px;">' +
            '<i class="fas fa-film" style="font-size:2rem; color:#0E9AA7; margin-bottom:8px;"></i>' +
            '<h3 style="margin:0 0 6px; font-size:1.1rem;">No Recorded Class Replays Yet</h3>' +
            '<p style="margin:0 auto; max-width:500px; font-size:0.84rem; opacity:0.82; line-height:1.55;">Past recorded live sessions (YouTube &amp; Google Drive recordings) for <strong>' + escL(STUDIO.courseTitle) + '</strong> will appear here after each live class so you can rewatch anytime.</p>' +
            (isLecturerHost ? '<div style="margin-top:12px;"><a href="lecturer.html" style="display:inline-flex; align-items:center; gap:6px; background:#0E9AA7; color:#fff; padding:8px 16px; border-radius:999px; font-weight:800; font-size:0.8rem; text-decoration:none;"><i class="fas fa-plus-circle"></i> Add First Class Replay in Workbench &rarr;</a></div>' : '') +
          '</div>';
      } else {
        const activeRep = currentCourseReplays.find(function (r) { return r.id === selectedReplayId; }) || currentCourseReplays[0];
        selectedReplayId = activeRep ? activeRep.id : '';
        const parsedRep = parseLiveEmbedInfo(activeRep ? activeRep.videoUrl : '');

        const buildProtectedEmbed = function (parsedInfo, frameTitle) {
          const sandboxAttr = (!isLecturerHost && parsedInfo.isDrive)
            ? ' sandbox="allow-scripts allow-same-origin allow-presentation"'
            : '';
          // Pop-out shield blocks Google Drive's top-right pop-out/download button for students
          const driveShield = (!isLecturerHost && parsedInfo.isDrive)
            ? '<div title="Watch-Only Stream" style="position:absolute; top:0; right:0; width:68px; height:56px; z-index:8; background:transparent; cursor:default;"></div>'
            : '';
          return '<div class="gi-live-iframe-box" oncontextmenu="return false;" style="position:relative; margin-bottom:12px;">' +
            driveShield +
            '<iframe src="' + escL(parsedInfo.embedUrl) + '"' + sandboxAttr + ' allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen title="' + escL(frameTitle) + '"></iframe>' +
          '</div>';
        };

        const playerHtml = parsedRep.mode === 'embed'
          ? buildProtectedEmbed(parsedRep, 'Recorded Class Replay')
          : '<div class="gi-live-meeting-card" style="margin-bottom:12px; padding:18px;">' +
              '<h4 style="margin:0 0 8px;">' + escL(activeRep.title) + '</h4>' +
              '<p style="font-size:0.8rem; color:#cbd5e1; margin:0 0 10px;">Ask your lecturer to use a YouTube Unlisted or Google Drive video link for in-studio watch-only playback.</p>' +
              (isLecturerHost ? '<a href="' + escL(activeRep.videoUrl) + '" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:7px; background:#0E9AA7; color:#fff; padding:9px 18px; border-radius:999px; font-weight:800; font-size:0.85rem; text-decoration:none;"><i class="fas fa-play-circle"></i> Open Recording (Lecturer) &nearr;</a>' : '') +
            '</div>';

        const listHtml = currentCourseReplays.map(function (r, idx) {
          const isActive = activeRep && r.id === activeRep.id;
          const pInfo = parseLiveEmbedInfo(r.videoUrl);
          const batchTag = r.sharedWithAll ? 'Shared' : (r.batch || 'Your Batch');
          return '<button type="button" data-gi-replay-id="' + escL(r.id) + '" style="width:100%; text-align:left; padding:10px 12px; border-radius:10px; cursor:pointer; display:flex; justify-content:space-between; align-items:center; gap:10px; border:1.5px solid ' + (isActive ? '#0E9AA7' : 'rgba(148,163,184,0.3)') + '; background:' + (isActive ? 'rgba(14,154,167,0.12)' : 'transparent') + '; color:inherit;">' +
            '<div style="min-width:0;">' +
              '<div style="font-size:0.7rem; font-weight:800; color:#0E9AA7; margin-bottom:2px;">' + escL(r.weekLabel || ('Session ' + (replayCount - idx))) + ' &bull; ' + escL(pInfo.platform) + ' &bull; <i class="fas fa-lock"></i> ' + escL(batchTag) + '</div>' +
              '<div style="font-weight:800; font-size:0.86rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + escL(r.title) + '</div>' +
              (r.notes ? '<div style="font-size:0.74rem; opacity:0.76; margin-top:2px;">' + escL(r.notes) + '</div>' : '') +
            '</div>' +
            '<span style="font-size:0.72rem; font-weight:800; white-space:nowrap; padding:4px 10px; border-radius:999px; background:' + (isActive ? '#0E9AA7' : 'rgba(148,163,184,0.2)') + '; color:' + (isActive ? '#fff' : 'inherit') + ';">' + (isActive ? 'Playing' : 'Watch ▶') + '</span>' +
          '</button>';
        }).join('');

        replayBodyHtml =
          '<div style="margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
            '<div><span style="font-size:0.7rem; font-weight:800; text-transform:uppercase; color:#0E9AA7;">' + escL(activeRep.weekLabel || 'Recorded Class') + ' &bull; ' + (activeRep.sharedWithAll ? 'Shared Replay' : ('Batch: ' + escL(activeRep.batch || 'Your Batch'))) + '</span><div style="font-weight:800; font-size:1rem;">' + escL(activeRep.title) + '</div></div>' +
            (isLecturerHost
              ? '<a href="' + escL(activeRep.videoUrl) + '" target="_blank" rel="noopener noreferrer" style="font-size:0.76rem; font-weight:700; color:#0E9AA7; text-decoration:none;">Open Video (Lecturer) &nearr;</a>'
              : '<span style="font-size:0.72rem; font-weight:800; color:#0E9AA7; background:rgba(14,154,167,0.12); padding:4px 10px; border-radius:999px;"><i class="fas fa-shield-alt"></i> Watch-Only · Batch Private</span>') +
          '</div>' +
          playerHtml +
          '<div style="font-size:0.74rem; font-weight:800; text-transform:uppercase; opacity:0.75; margin-bottom:6px;">Your Batch Saved Sessions (' + replayCount + ')</div>' +
          '<div style="display:flex; flex-direction:column; gap:7px; max-height:220px; overflow-y:auto; margin-bottom:12px;">' + listHtml + '</div>';
      }

      body.innerHTML =
        tabsHtml +
        replayBodyHtml +
        '<div class="gi-live-tools-row">' +
          '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
            (isLecturerHost
              ? '<a href="lecturer.html" style="background:#F59E0B; color:#050821; padding:8px 14px; border-radius:999px; font-size:0.8rem; font-weight:800; text-decoration:none; display:inline-flex; align-items:center; gap:6px;"><i class="fas fa-plus-circle"></i> Manage Replays in Workbench</a>' +
                '<button type="button" id="giOpenLocalRecorder" style="background:#0A0A5E; color:#fff; border:none; padding:8px 14px; border-radius:999px; font-size:0.8rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px;"><i class="fas fa-record-vinyl" style="color:#f87171;"></i> Record Class Screen (HD)</button>'
              : '<a href="https://wa.me/2349072250869?text=' + waQuestion + '" target="_blank" rel="noopener noreferrer" style="background:#16a34a; color:#fff; padding:8px 14px; border-radius:999px; font-size:0.8rem; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:6px;"><i class="fab fa-whatsapp"></i> Ask Instructor Question</a>') +
          '</div>' +
          '<button type="button" id="giRefreshLiveNow" style="background:transparent; border:1.5px solid #cbd5e1; color:inherit; padding:7px 12px; border-radius:999px; font-size:0.76rem; font-weight:700; cursor:pointer;"><i class="fas fa-sync-alt"></i> Refresh</button>' +
        '</div>';

      body.querySelectorAll('button[data-gi-replay-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedReplayId = btn.getAttribute('data-gi-replay-id') || '';
          renderLiveRoomModalContent();
        });
      });
    } else if (isLecturerHost) {
      // =========================================================================
      // TAB 1 (LECTURER): DUAL-LINK HOST CONTROL PANEL
      // =========================================================================
      const hostPreviewHtml = isLive
        ? '<div style="background:rgba(220,38,38,0.12); border:1.5px solid #f87171; border-radius:12px; padding:12px 14px; margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
            '<div><strong style="color:#ef4444;">● Currently Broadcasting Live to Students</strong><div style="font-size:0.78rem; opacity:0.85;">' + escL(b.title || STUDIO.courseTitle) + (rawMeet ? ' &bull; 2-Way Room Active' : '') + (rawStream ? ' &bull; Embedded Stream Active' : '') + '</div></div>' +
            '<div style="display:flex; gap:6px; flex-wrap:wrap;">' +
              (rawMeet ? '<a href="' + escL(rawMeet) + '" target="_blank" rel="noopener noreferrer" style="background:#16a34a; color:#fff; padding:6px 12px; border-radius:999px; font-size:0.76rem; font-weight:800; text-decoration:none;">Open Meet/Call &nearr;</a>' : '') +
              (rawStream ? '<a href="' + escL(rawStream) + '" target="_blank" rel="noopener noreferrer" style="background:#dc2626; color:#fff; padding:6px 12px; border-radius:999px; font-size:0.76rem; font-weight:800; text-decoration:none;">Open Stream &nearr;</a>' : '') +
            '</div>' +
          '</div>'
        : '';

      body.innerHTML =
        tabsHtml +
        hostPreviewHtml +
        '<div style="background:rgba(14,154,167,0.08); border:1.5px solid rgba(14,154,167,0.35); border-radius:14px; padding:15px 17px; margin-bottom:14px;">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">' +
            '<span style="font-size:0.73rem; font-weight:800; text-transform:uppercase; color:#0E9AA7;">Lecturer Dual-Link Host Control Panel</span>' +
            '<a href="https://meet.google.com/new" target="_blank" rel="noopener noreferrer" style="background:#15803d; color:#fff; padding:4px 11px; border-radius:999px; font-size:0.72rem; font-weight:800; text-decoration:none;"><i class="fas fa-video"></i> + Open New Google Meet &nearr;</a>' +
          '</div>' +
          '<p style="margin:0 0 10px; font-size:0.8rem; opacity:0.84;">Publish a <strong>2-Way Room</strong> (Google Meet / Zoom / Teams / Jitsi) and/or an <strong>Embedded Stream</strong> (YouTube Live Unlisted / Google Drive). Clicking <strong>End &amp; Save to Replays</strong> archives your YouTube/Drive link for all students automatically.</p>' +
          '<label style="display:block; font-size:0.73rem; font-weight:800; margin-bottom:3px;">1. 2-Way Interactive Room Link (Google Meet / Zoom / Teams / Jitsi)</label>' +
          '<input id="giHostBcastMeet" type="url" value="' + escL(rawMeet) + '" placeholder="https://meet.google.com/xxx-xxxx-xxx or https://zoom.us/j/..." style="width:100%; padding:8px 11px; border:1.5px solid #cbd5e1; border-radius:9px; font-size:0.83rem; margin-bottom:8px; color:#0f172a; background:#ffffff;" />' +
          '<label style="display:block; font-size:0.73rem; font-weight:800; margin-bottom:3px;">2. Embedded Live Stream / Replay Video (YouTube Live / Google Drive / Vimeo)</label>' +
          '<input id="giHostBcastStream" type="url" value="' + escL(rawStream) + '" placeholder="https://youtube.com/live/... or https://drive.google.com/file/d/.../view" style="width:100%; padding:8px 11px; border:1.5px solid #cbd5e1; border-radius:9px; font-size:0.83rem; margin-bottom:8px; color:#0f172a; background:#ffffff;" />' +
          '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">' +
            '<input id="giHostBcastTitle" type="text" value="' + escL(b.title || '') + '" placeholder="Session Topic (e.g. Week 2 Live Clinic)" style="padding:8px 10px; border:1.5px solid #cbd5e1; border-radius:9px; font-size:0.81rem; color:#0f172a; background:#ffffff;" />' +
            '<input id="giHostBcastBatch" type="text" value="' + escL(b.batch || 'Batch 2: 2026 Masterclass') + '" placeholder="Target Batch (locks saved replay)" style="padding:8px 10px; border:1.5px solid #cbd5e1; border-radius:9px; font-size:0.81rem; color:#0f172a; background:#ffffff;" />' +
          '</div>' +
          '<input id="giHostBcastPass" type="text" value="' + escL(b.passcode || '') + '" placeholder="Passcode / Meeting ID (optional)" style="width:100%; padding:8px 10px; border:1.5px solid #cbd5e1; border-radius:9px; font-size:0.81rem; margin-bottom:12px; color:#0f172a; background:#ffffff;" />' +
          '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
            '<button type="button" id="giHostGoLiveBtn" style="background:#dc2626; color:#fff; border:none; padding:9px 18px; border-radius:999px; font-weight:800; font-size:0.82rem; cursor:pointer; display:inline-flex; align-items:center; gap:6px;"><i class="fas fa-broadcast-tower"></i> Go Live &amp; Broadcast to Students</button>' +
            '<button type="button" id="giHostEndLiveBtn" style="background:transparent; border:1.5px solid #94a3b8; color:inherit; padding:8px 14px; border-radius:999px; font-weight:700; font-size:0.8rem; cursor:pointer;"><i class="fas fa-archive"></i> End &amp; Save to Replays</button>' +
          '</div>' +
        '</div>' +
        '<div class="gi-live-tools-row">' +
          '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
            '<button type="button" id="giOpenLocalRecorder" style="background:#0A0A5E; color:#fff; border:none; padding:8px 14px; border-radius:999px; font-size:0.8rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px;"><i class="fas fa-record-vinyl" style="color:#f87171;"></i> Record Class Screen (HD)</button>' +
            '<a href="lecturer.html" style="background:#F59E0B; color:#050821; padding:8px 14px; border-radius:999px; font-size:0.8rem; font-weight:800; text-decoration:none; display:inline-flex; align-items:center; gap:6px;"><i class="fas fa-chalkboard-teacher"></i> Open Full Switchboard</a>' +
          '</div>' +
          '<button type="button" id="giRefreshLiveNow" style="background:transparent; border:1.5px solid #cbd5e1; color:inherit; padding:7px 12px; border-radius:999px; font-size:0.76rem; font-weight:700; cursor:pointer;"><i class="fas fa-sync-alt"></i> Sync Status</button>' +
        '</div>';

      const goBtn = document.getElementById('giHostGoLiveBtn');
      const endBtn = document.getElementById('giHostEndLiveBtn');
      const saveHost = async function (goLive) {
        const mUrl = (document.getElementById('giHostBcastMeet')?.value || '').trim();
        const sUrl = (document.getElementById('giHostBcastStream')?.value || '').trim();
        const t = (document.getElementById('giHostBcastTitle')?.value || '').trim();
        const batchVal = (document.getElementById('giHostBcastBatch')?.value || '').trim() || 'Batch 2: 2026 Masterclass';
        const p = (document.getElementById('giHostBcastPass')?.value || '').trim();
        const validM = /^https?:\/\//i.test(mUrl);
        const validS = /^https?:\/\//i.test(sUrl);
        if (goLive && !validM && !validS) {
          toast('Paste a Google Meet / Zoom link or a YouTube Live / Google Drive link first.', 'error');
          return;
        }
        if (window.GreachDB && window.GreachDB.saveLiveBroadcast) {
          const replayCand = validS ? sUrl : '';
          const res = await window.GreachDB.saveLiveBroadcast(STUDIO.courseKey, {
            isLive: goLive,
            url: sUrl || mUrl,
            meetingUrl: validM ? mUrl : '',
            streamUrl: validS ? sUrl : '',
            title: t,
            batch: batchVal,
            passcode: p,
            replayUrl: !goLive && replayCand ? replayCand : ''
          });
          if (res && res.success) {
            let archivedNote = '';
            if (!goLive && replayCand && window.GreachDB.addClassReplay) {
              const rAdd = await window.GreachDB.addClassReplay({
                courseKey: STUDIO.courseKey,
                batch: batchVal,
                sharedWithAll: false,
                title: t || (STUDIO.courseTitle + ' — Live Session Replay'),
                weekLabel: 'Live Replay · ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
                videoUrl: replayCand,
                notes: 'Automatically archived from live class session (locked to ' + batchVal + ').'
              });
              if (rAdd && rAdd.success) archivedNote = ' Video archived privately for ' + batchVal + '!';
            }
            toast(goLive ? 'Live broadcast published to all enrolled students!' : ('Live broadcast ended.' + archivedNote), 'success');
            await pollLiveBroadcast();
            renderLiveRoomModalContent();
          } else {
            toast((res && res.error) ? res.error : 'Could not update broadcast.', 'error');
          }
        }
      };
      if (goBtn) goBtn.addEventListener('click', function () { saveHost(true); });
      if (endBtn) endBtn.addEventListener('click', function () { saveHost(false); });
    } else {
      // =========================================================================
      // TAB 1 (STUDENT): DUAL-LINK EMBEDDED STREAM + 2-WAY MEET/ZOOM ROOM
      // =========================================================================
      const buildStudentStreamBox = function (parsedInfo) {
        const sandboxAttr = parsedInfo.isDrive ? ' sandbox="allow-scripts allow-same-origin allow-presentation"' : '';
        const driveShield = parsedInfo.isDrive
          ? '<div title="Watch-Only Stream" style="position:absolute; top:0; right:0; width:68px; height:56px; z-index:8; background:transparent; cursor:default;"></div>'
          : '';
        return '<div class="gi-live-iframe-box" oncontextmenu="return false;" style="position:relative;">' +
          driveShield +
          '<iframe src="' + escL(parsedInfo.embedUrl) + '"' + sandboxAttr + ' allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen title="Greach Impact Watch-Only Class Stream"></iframe>' +
        '</div>';
      };

      let mainHtml = '';
      if (isLive && parsedStream.mode === 'embed' && parsedMeet.mode === 'external') {
        mainHtml =
          '<div style="background:linear-gradient(135deg,#052e16,#065f46); color:#fff; border-radius:12px; padding:12px 15px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
            '<div><div style="font-size:0.7rem; font-weight:800; color:#86efac; text-transform:uppercase;">● 2-Way Voice &amp; Screen Share Open</div><div style="font-size:0.86rem; font-weight:700;">Want to speak or share your screen? Join via ' + escL(parsedMeet.platform) + '</div>' +
            (b.passcode ? '<div style="font-size:0.76rem; margin-top:3px;">Passcode: <code style="color:#fde68a; font-weight:800;">' + escL(b.passcode) + '</code> <button type="button" id="giCopyLivePass" style="background:#0E9AA7; color:#fff; border:none; border-radius:4px; padding:2px 7px; font-size:0.7rem; font-weight:700; cursor:pointer; margin-left:4px;">Copy</button></div>' : '') +
            '</div>' +
            '<a href="' + escL(parsedMeet.url) + '" target="_blank" rel="noopener noreferrer" style="background:#22c55e; color:#052e16; padding:9px 18px; border-radius:999px; font-weight:800; font-size:0.84rem; text-decoration:none; display:inline-flex; align-items:center; gap:6px;"><i class="fas fa-video"></i> Join 2-Way Room &nearr;</a>' +
          '</div>' +
          '<div style="margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
            '<div><strong style="font-size:1.02rem;">' + escL(b.title || STUDIO.courseTitle + ' — Live Stream') + '</strong>' +
            '<div style="font-size:0.76rem; opacity:0.76;">' + escL(parsedStream.platform) + ' · Watch live right inside your classroom (low-data friendly)</div></div>' +
            '<span style="font-size:0.72rem; font-weight:800; color:#0E9AA7; background:rgba(14,154,167,0.12); padding:4px 10px; border-radius:999px;"><i class="fas fa-shield-alt"></i> Watch-Only Stream</span>' +
          '</div>' +
          buildStudentStreamBox(parsedStream);
      } else if (parsedStream.mode === 'embed') {
        mainHtml =
          '<div style="margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
            '<div><strong style="font-size:1.05rem;">' + escL(b.title || STUDIO.courseTitle + ' — Live Session') + '</strong>' +
            '<div style="font-size:0.78rem; opacity:0.75;">' + escL(parsedStream.platform) + (isLive ? ' · Instructor Broadcasting Live' : ' · Watch-Only Recorded Replay') + '</div></div>' +
            '<span style="font-size:0.72rem; font-weight:800; color:#0E9AA7; background:rgba(14,154,167,0.12); padding:4px 10px; border-radius:999px;"><i class="fas fa-shield-alt"></i> Watch-Only · In-Studio</span>' +
          '</div>' +
          buildStudentStreamBox(parsedStream);
      } else if (parsedMeet.mode === 'external') {
        mainHtml =
          '<div class="gi-live-meeting-card">' +
            '<div style="display:inline-block; background:' + (isLive ? '#dc2626' : '#0E9AA7') + '; color:#fff; padding:4px 12px; border-radius:999px; font-size:0.72rem; font-weight:800; margin-bottom:10px;">' +
              (isLive ? '● INSTRUCTOR IS LIVE NOW' : 'LATEST CLASS LINK') + ' · ' + escL(parsedMeet.platform) +
            '</div>' +
            '<h3 style="margin:0 0 8px; font-size:1.3rem;">' + escL(b.title || STUDIO.courseTitle + ' — Interactive Live Session') + '</h3>' +
            '<p style="margin:0 0 16px; font-size:0.88rem; color:#cbd5e1; line-height:1.55;">' + escL(parsedMeet.platform) + ' opens directly in its native app or secure browser tab for crystal-clear audio, screen sharing, and Q&amp;A. Keep this studio open beside it (<strong>Win + &larr; / &rarr;</strong>) to follow along in the lab.</p>' +
            (b.passcode ? '<div style="background:rgba(255,255,255,0.1); border-radius:10px; padding:10px 14px; margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; font-size:0.84rem;"><span><strong>Passcode / Meeting ID:</strong> <code style="color:#fde68a; font-weight:800;">' + escL(b.passcode) + '</code></span><button type="button" id="giCopyLivePass" style="background:#0E9AA7; color:#fff; border:none; border-radius:6px; padding:5px 11px; font-size:0.76rem; font-weight:700; cursor:pointer;"><i class="fas fa-copy"></i> Copy</button></div>' : '') +
            '<a href="' + escL(parsedMeet.url) + '" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:8px; background:#22c55e; color:#052e16; padding:12px 24px; border-radius:999px; font-weight:800; font-size:0.96rem; text-decoration:none; box-shadow:0 6px 18px rgba(34,197,94,0.35);"><i class="fas fa-video"></i> Join ' + escL(parsedMeet.platform) + ' &rarr;</a>' +
          '</div>';
      } else {
        mainHtml =
          '<div style="background:rgba(14,154,167,0.08); border:1.5px dashed rgba(14,154,167,0.4); border-radius:14px; padding:24px; text-align:center; margin-bottom:16px;">' +
            '<i class="fas fa-satellite-dish" style="font-size:2rem; color:#0E9AA7; margin-bottom:8px;"></i>' +
            '<h3 style="margin:0 0 6px; font-size:1.15rem;">No Live Broadcast Active Right Now</h3>' +
            '<p style="margin:0 auto; max-width:520px; font-size:0.86rem; opacity:0.82; line-height:1.6;">When your instructor starts the scheduled live class for <strong>' + escL(STUDIO.courseTitle) + '</strong>, the embedded YouTube Live player or Google Meet/Zoom join button will appear here automatically.</p>' +
            (replayCount > 0 ? '<div style="margin-top:12px;"><button type="button" id="giJumpToReplaysBtn" style="background:#0E9AA7; color:#fff; border:none; padding:8px 18px; border-radius:999px; font-weight:800; font-size:0.82rem; cursor:pointer;"><i class="fas fa-film"></i> Watch ' + replayCount + ' Past Recorded Class' + (replayCount === 1 ? '' : 'es') + ' &rarr;</button></div>' : '') +
          '</div>';
      }

      body.innerHTML =
        tabsHtml +
        mainHtml +
        '<div class="gi-live-tools-row">' +
          '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
            '<a href="https://wa.me/2349072250869?text=' + waQuestion + '" target="_blank" rel="noopener noreferrer" style="background:#16a34a; color:#fff; padding:8px 14px; border-radius:999px; font-size:0.8rem; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:6px;"><i class="fab fa-whatsapp"></i> Ask Instructor Live Question</a>' +
          '</div>' +
          '<button type="button" id="giRefreshLiveNow" style="background:transparent; border:1.5px solid #cbd5e1; color:inherit; padding:7px 12px; border-radius:999px; font-size:0.76rem; font-weight:700; cursor:pointer;"><i class="fas fa-sync-alt"></i> Check Live Status</button>' +
        '</div>';
    }

    const tabLiveBtn = document.getElementById('giLiveTabLive');
    const tabRepBtn = document.getElementById('giLiveTabReplays');
    const jumpRepBtn = document.getElementById('giJumpToReplaysBtn');
    if (tabLiveBtn) tabLiveBtn.addEventListener('click', function () { activeLiveModalTab = 'live'; renderLiveRoomModalContent(); });
    if (tabRepBtn) tabRepBtn.addEventListener('click', function () { activeLiveModalTab = 'replays'; renderLiveRoomModalContent(); });
    if (jumpRepBtn) jumpRepBtn.addEventListener('click', function () { activeLiveModalTab = 'replays'; renderLiveRoomModalContent(); });

    const copyBtn = document.getElementById('giCopyLivePass');
    if (copyBtn && b.passcode) {
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(b.passcode).then(function () {
          toast('Copied meeting passcode/ID!', 'success');
        }).catch(function () {});
      });
    }
    const recBtn = document.getElementById('giOpenLocalRecorder');
    if (recBtn) {
      recBtn.addEventListener('click', function () {
        closeLiveRoomModal();
        const legacyModal = document.getElementById('liveStudioModal');
        if (legacyModal) legacyModal.classList.add('active');
        else if (typeof window.triggerStudioRecord === 'function') window.triggerStudioRecord();
      });
    }
    const refBtn = document.getElementById('giRefreshLiveNow');
    if (refBtn) {
      refBtn.addEventListener('click', function () {
        pollLiveBroadcast().then(function () { toast('Live class status & replays refreshed.', 'info'); });
      });
    }
  }

  function ensureLiveRoomModal() {
    if (document.getElementById('giLiveRoomOverlay')) return;
    const overlay = document.createElement('div');
    overlay.id = 'giLiveRoomOverlay';
    overlay.className = 'gi-live-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML =
      '<div class="gi-live-modal">' +
        '<div class="gi-live-head">' +
          '<div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">' +
            '<i class="fas fa-satellite-dish" style="color:#64C7D4; font-size:1.2rem;"></i>' +
            '<strong style="font-size:1.05rem;">' + STUDIO.courseTitle + ' · Live Class &amp; Replays</strong>' +
            '<span id="giLiveModalStatus" style="font-size:0.7rem; font-weight:800; padding:3px 10px; border-radius:999px; background:#475569; color:#fff;">CHECKING...</span>' +
          '</div>' +
          '<button type="button" id="giCloseLiveRoom" aria-label="Close live room" style="background:rgba(255,255,255,0.18); border:none; color:#fff; width:32px; height:32px; border-radius:50%; font-size:1.15rem; cursor:pointer;">&times;</button>' +
        '</div>' +
        '<div class="gi-live-body" id="giLiveRoomBody"></div>' +
      '</div>';
    document.body.appendChild(overlay);
    document.getElementById('giCloseLiveRoom').addEventListener('click', closeLiveRoomModal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeLiveRoomModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay.classList.contains('open')) closeLiveRoomModal(); });
  }

  function openLiveRoomModal() {
    ensureLiveRoomModal();
    renderLiveRoomModalContent();
    document.getElementById('giLiveRoomOverlay').classList.add('open');
    pollLiveBroadcast();
  }

  function closeLiveRoomModal() {
    const ov = document.getElementById('giLiveRoomOverlay');
    if (ov) ov.classList.remove('open');
  }

  function updateNavbarLivePill() {
    const actions = document.querySelector('.nav-actions, .top-actions, #platformNavbar .u-nav-right');
    if (!actions) return;
    let pill = document.getElementById('giStudioLiveNowPill');
    const isLive = Boolean(currentLiveBroadcast && currentLiveBroadcast.isLive && (currentLiveBroadcast.url || currentLiveBroadcast.meetingUrl || currentLiveBroadcast.streamUrl));
    if (isLive) {
      if (!pill) {
        pill = document.createElement('button');
        pill.type = 'button';
        pill.id = 'giStudioLiveNowPill';
        pill.className = 'gi-live-now-pill';
        pill.innerHTML = '<i class="fas fa-satellite-dish"></i> LIVE NOW · Join Class';
        pill.addEventListener('click', function () { activeLiveModalTab = 'live'; openLiveRoomModal(); });
        actions.insertBefore(pill, actions.firstChild);
      }
    } else if (pill) {
      pill.remove();
    }
  }

  async function pollLiveBroadcast() {
    try {
      const res = await fetch('/api/site-data', { cache: 'no-store' });
      if (!res.ok) return;
      const json = await res.json();
      const map = (json && json.data && json.data.liveBroadcasts) ? json.data.liveBroadcasts : {};
      const keyAlt = STUDIO.courseKey === 'sql_beginners' ? 'sql' : STUDIO.courseKey;
      const trackParam = (new URLSearchParams(window.location.search).get('track') || '').toLowerCase();
      if (STUDIO.courseKey === 'excel_beginners' && trackParam === 'all') {
        const bBeg = map.excel_beginners;
        const bAdv = map.excel_advanced;
        currentLiveBroadcast = (bBeg && bBeg.isLive) ? bBeg : ((bAdv && bAdv.isLive) ? bAdv : (bBeg || bAdv || map.complete_course || null));
      } else {
        currentLiveBroadcast = map[STUDIO.courseKey] || map[keyAlt] || map.complete_course || null;
      }

      // Authenticated, batch-isolated replay fetch (server filters strictly by signed student JWT course + batch)
      const repCourseParam = (STUDIO.courseKey === 'excel_beginners' && trackParam === 'all') ? 'excel_all' : STUDIO.courseKey;
      const repHeaders = {};
      let admTokRep = '';
      try { admTokRep = JSON.parse(sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2') || '{}').token || ''; } catch (_) {}
      const stuTokRep = getStudentToken();
      if (admTokRep || stuTokRep) repHeaders['Authorization'] = 'Bearer ' + (admTokRep || stuTokRep);
      try {
        const repRes = await fetch('/api/site-data?action=class_replays&courseKey=' + encodeURIComponent(repCourseParam), {
          cache: 'no-store',
          credentials: 'include',
          headers: repHeaders
        });
        if (repRes.ok) {
          const repJson = await repRes.json();
          currentCourseReplays = Array.isArray(repJson.replays) ? repJson.replays : [];
        } else {
          currentCourseReplays = [];
        }
      } catch (_) {
        currentCourseReplays = [];
      }

      updateNavbarLivePill();
      const ov = document.getElementById('giLiveRoomOverlay');
      const activeId = document.activeElement ? document.activeElement.id : '';
      if (ov && ov.classList.contains('open') && !/^giHostBcast/.test(activeId)) {
        renderLiveRoomModalContent();
      }
    } catch (_) {}
  }

  function hijackLegacyLiveStudioButtons() {
    document.querySelectorAll('.btn-live-studio, button.top-btn.live').forEach(function (btn) {
      btn.removeAttribute('onclick');
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openLiveRoomModal();
      });
    });
    const _liveParams = new URLSearchParams(window.location.search);
    if (_liveParams.get('live') === '1' || _liveParams.get('mode') === 'live') {
      setTimeout(function () {
        if (!isSecurityGateVisible()) openLiveRoomModal();
      }, 900);
    }
  }

  // =========================================================================
  // 12. SAFE FORMULA COPY, SHUFFLED QUIZZES, QUIZ MASTERY & CAPSTONE RUBRICS
  // =========================================================================
  const QUIZ_MASTERY_KEY = 'greach_quiz_mastery_' + STUDIO.courseKey;

  function copyFromAttr(btn) {
    if (!btn) return;
    const text = btn.getAttribute('data-copy-formula') || '';
    if (!text) return;
    navigator.clipboard.writeText(text).then(function () {
      toast('Copied formula/code to clipboard!', 'success');
    }).catch(function () {
      toast('Could not access clipboard.', 'warning');
    });
  }

  function shuffleQuizOptions(lessonId, quiz) {
    if (!quiz || !Array.isArray(quiz.options)) return { options: [], correctIndex: 0 };
    const tagged = quiz.options.map(function (text, idx) {
      return { text: text, isCorrect: idx === Number(quiz.correctIndex || 0) };
    });
    // Deterministic seeded Fisher-Yates shuffle (FNV-1a + Mulberry32 high-entropy PRNG)
    let seed = 2166136261;
    const s = String(lessonId || 'lesson');
    for (let i = 0; i < s.length; i++) {
      seed ^= s.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }
    seed = (seed >>> 0) || 1;
    function nextRand() {
      seed = (seed + 0x6D2B79F5) >>> 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    for (let i = tagged.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      const tmp = tagged[i];
      tagged[i] = tagged[j];
      tagged[j] = tmp;
    }
    return {
      options: tagged.map(function (t) { return t.text; }),
      correctIndex: tagged.findIndex(function (t) { return t.isCorrect; })
    };
  }

  function updateQuizMasteryDisplay() {
    const el = document.getElementById('giQuizMasteryPill');
    if (!el) return;
    let passed = [];
    try { passed = JSON.parse(localStorage.getItem(QUIZ_MASTERY_KEY) || '[]'); } catch (_) {}
    if (!Array.isArray(passed)) passed = [];
    el.textContent = 'Quizzes: ' + passed.length + ' passed';
  }

  function recordQuizPass(lessonId) {
    if (!lessonId) return;
    let passed = [];
    try { passed = JSON.parse(localStorage.getItem(QUIZ_MASTERY_KEY) || '[]'); } catch (_) {}
    if (!Array.isArray(passed)) passed = [];
    if (passed.indexOf(String(lessonId)) === -1) {
      passed.push(String(lessonId));
      try { localStorage.setItem(QUIZ_MASTERY_KEY, JSON.stringify(passed)); } catch (_) {}
    }
    updateQuizMasteryDisplay();
  }

  const CAPSTONE_RUBRICS = {
    excel_beginners: {
      project: 'Regional Retail Sales & Expense Reporting Workbook',
      summary: 'Clean a raw sales table with Ctrl+T, calculate multi-criteria totals (SUMIFS/COUNTIFS), build 2 PivotTables, and summarize KPIs on a clean dashboard tab.',
      criteria: [
        'Data Hygiene & Table Structure (25 pts): Zero blank rows, proper number/date types, structured Excel Table (Ctrl+T).',
        'Formula Accuracy (30 pts): Working SUMIFS, COUNTIFS, IF/IFERROR with dynamic cell references (no hard-coded totals).',
        'PivotTables & Charts (25 pts): At least 2 clean PivotTables + 1 linked Slicer filtering regional performance.',
        'Executive Clarity (20 pts): Readable formatting, clear titles, and 3 written business takeaways.'
      ]
    },
    excel_advanced: {
      project: 'Automated Financial Model & Power Query Reporting Suite',
      summary: 'Connect raw monthly CSV drops via Power Query, replace lookups with XLOOKUP/INDEX-MATCH, add dynamic scenario toggles, and document your automation workflow.',
      criteria: [
        'Power Query Pipeline (30 pts): Repeatable Get & Transform cleanup steps that refresh cleanly in 1 click.',
        'Advanced Formulas (30 pts): Error-proof XLOOKUP/INDEX-MATCH and dynamic array aggregations.',
        'Model Resilience & Automation (20 pts): Zero #REF!/#N/A errors, protected input/output structure, or recorded Macro.',
        'Decision Summary (20 pts): Clear variance analysis & executive recommendations.'
      ]
    },
    excel_dashboard: {
      project: '1-Page Executive KPI Scorecard & Interactive Slicer Dashboard',
      summary: 'Using the starter KPI dataset (or your own dataset), build a 1-screen executive Excel dashboard passing the 5-Second Glance Rule.',
      criteria: [
        'Visual Hierarchy & Z-Pattern (25 pts): Gridlines OFF, 4–5 top KPI cards linked via formula bar, clean 2-color brand palette.',
        'Dynamic Slicer Connections (30 pts): Region/Channel/Date Slicers linked via Report Connections to every PivotChart.',
        'KPI Variance Formatting (25 pts): Custom +0.0% ▲ / -0.0% ▼ deltas and accurate Target vs. Actual calculations.',
        'Actionable Insights (20 pts): 3 concise bullet insights highlighting top region, bottleneck, and next action.'
      ]
    },
    sql_beginners: {
      project: 'End-to-End Business Database Audit (SQL Script + Insights Report)',
      summary: 'Write a documented .sql analysis file querying students/orders/courses (or a public retail DB) answering 5 executive questions using JOINs, GROUP BY/HAVING, CASE WHEN, and CTEs.',
      criteria: [
        'Query Correctness & Cleanliness (30 pts): Runnable ANSI SQL with proper aliases, indentation, and comments.',
        'JOINs & Aggregations (30 pts): Accurate INNER/LEFT JOINs, GROUP BY, and HAVING filters without row duplication.',
        'Analytical Depth (20 pts): Includes at least 1 CASE WHEN customer/deal tier and 1 CTE or Window Function.',
        'Executive Summary (20 pts): Clear, actionable business recommendations backed by query output tables.'
      ]
    },
    power_bi: {
      project: 'Interactive Star-Schema Power BI Executive Report',
      summary: 'Import the starter Sales dataset into Power BI Desktop, model a clean Star Schema with a marked Date Table, write core & YoY DAX measures, and publish/share screenshots or PBIX link.',
      criteria: [
        'Star Schema Data Model (25 pts): Separate Fact & Dimension tables with clean 1-to-Many single-direction relationships.',
        'DAX Measure Mastery (30 pts): Working SUM, DIVIDE Margin %, CALCULATE filter, and YoY Growth % measures.',
        'Interactive Canvas UX (25 pts): Cross-filtering slicers, clear KPI cards, consistent layout, zero clutter.',
        'Business Storytelling (20 pts): Clear narrative explaining what changed YoY and where leadership should act.'
      ]
    },
    statistics: {
      project: 'Statistical Business Audit & A/B Experiment Decision Memo',
      summary: 'Analyze a business dataset using Mean vs. Median, Standard Deviation, exact linear-interpolated IQR outlier fences, and a two-proportion A/B hypothesis test with p-value & confidence interval.',
      criteria: [
        'Descriptive & Outlier Rigor (30 pts): Correct Mean, Median, Sample SD (n-1), Q1/Q3/IQR, and 1.5×IQR outlier audit.',
        'Hypothesis Testing Accuracy (30 pts): Correctly stated H0/H1, Z/t-test statistic, p-value, and α = 0.05 decision.',
        'Visual Diagnostics (20 pts): Distribution histogram or boxplot clearly illustrating skewness/outliers.',
        'Decision Recommendation (20 pts): Distinguishes statistical significance from real Naira business impact.'
      ]
    },
    python: {
      project: 'Automated Python Data Cleaning & Regional KPI Reporting Script',
      summary: 'Write a clean, reusable Python script (hosted on GitHub or Google Drive) that ingests raw CSV sales data, cleans missing rows, computes regional/channel KPIs, and exports a formatted summary.',
      criteria: [
        'Code Clarity & Functions (30 pts): Well-structured functions, descriptive variable names, clean loops/comprehensions.',
        'Data Cleaning & Accuracy (30 pts): Handles missing/invalid values gracefully and calculates accurate revenue/margin totals.',
        'Automation & Formatting (20 pts): Formatted f-string console report or clean CSV/Excel summary export.',
        'Documentation (20 pts): Clear README or comments explaining how to run the script and sample output.'
      ]
    }
  };

  const LOCAL_PRACTICE_TOOLS = {
    excel_beginners: {
      subtitle: 'Microsoft Excel for Beginners — Practice on Your Own Computer',
      summary: 'Prefer practicing directly on your laptop instead of only in the browser? Install one of the tools below and open any downloaded .xlsx or .csv workbook.',
      tools: [
        { name: 'Microsoft Excel (Microsoft 365 / Excel 2021 / 2019)', cost: 'Recommended Desktop', url: 'https://www.microsoft.com/en-us/microsoft-365/excel', desc: 'Industry-standard spreadsheet software for Windows & Mac. Supports every formula, formatting rule, Table (Ctrl+T), and PivotTable taught in class.' },
        { name: 'Excel for the Web (Office.com)', cost: '100% Free Online', url: 'https://www.office.com/launch/excel', desc: 'Free official Microsoft Excel in your browser with any free Microsoft/Outlook account. Upload our .xlsx workbooks to OneDrive and practice anywhere.' },
        { name: 'LibreOffice Calc', cost: '100% Free Offline', url: 'https://www.libreoffice.org/download/download-libreoffice/', desc: 'Free, open-source desktop spreadsheet app for Windows, Mac, and Linux. Opens .xlsx and .csv files offline with almost identical formulas.' },
        { name: 'Google Sheets', cost: '100% Free Online', url: 'https://sheets.google.com', desc: 'Free browser spreadsheet with a Google account. Use File -> Import -> Upload to open our .xlsx and .csv datasets.' }
      ],
      setupSteps: [
        'Download the module .xlsx or .csv file from the Downloads / Resources button in this studio.',
        'Open Microsoft Excel (or LibreOffice Calc / Google Sheets) and click File -> Open to load the workbook.',
        'Click "Enable Editing" in the top yellow bar if Excel opens in Protected View, then save your own practice copy (Ctrl+S).'
      ]
    },
    excel_advanced: {
      subtitle: 'Excel Advanced & Analytics — Practice on Your Own Computer',
      summary: 'For XLOOKUP, Dynamic Arrays, Power Query, PivotTables, and Macro/Data Modeling exercises, Desktop Excel gives you the fullest experience.',
      tools: [
        { name: 'Microsoft Excel Desktop (Microsoft 365 / Excel 2021+)', cost: 'Recommended Desktop', url: 'https://www.microsoft.com/en-us/microsoft-365/excel', desc: 'Full support for XLOOKUP, FILTER, UNIQUE, Power Query (Data -> Get & Transform), Power Pivot, and PivotTables.' },
        { name: 'Excel for the Web (Office.com)', cost: '100% Free Online', url: 'https://www.office.com/launch/excel', desc: 'Supports modern functions including XLOOKUP, SUMIFS, INDEX/MATCH, and Dynamic Arrays directly in your browser for free.' },
        { name: 'LibreOffice Calc (Latest Version)', cost: '100% Free Offline', url: 'https://www.libreoffice.org/download/download-libreoffice/', desc: 'Free offline desktop alternative that supports XLOOKUP, PivotTables, and standard analytical formulas.' }
      ],
      setupSteps: [
        'Download the exercise workbook (.xlsx) from the classroom Downloads button.',
        'Open it in Microsoft Excel Desktop (Windows recommended for Power Query & Power Pivot).',
        'If practicing Power Query, go to the Data tab -> Get Data -> From File -> From Excel Workbook to connect and transform tables cleanly.'
      ]
    },
    excel_dashboard: {
      subtitle: 'Executive Excel Dashboard Design — Practice on Your Own Computer',
      summary: 'All 4 module workbooks (.xlsx) contain real native Excel charts, Tables (tbl_Sales), and formulas ready to edit directly on your system.',
      tools: [
        { name: 'Microsoft Excel Desktop (Microsoft 365 / Excel 2021 / 2019)', cost: 'Best for Dashboards', url: 'https://www.microsoft.com/en-us/microsoft-365/excel', desc: 'Full support for hiding Gridlines, PivotTables, Slicers, Timelines, Report Connections, Sparklines, Form Controls (Option Buttons), and Sheet Protection.' },
        { name: 'Excel for the Web (Office.com)', cost: '100% Free Online', url: 'https://www.office.com/launch/excel', desc: 'Free official web version — opens our 4 module .xlsx dashboards and recalculates formulas & charts (note: Timelines and Form Controls require Desktop Excel).' },
        { name: 'LibreOffice Calc', cost: '100% Free Offline', url: 'https://www.libreoffice.org/download/download-libreoffice/', desc: 'Free offline desktop alternative to inspect sheets, edit raw data, and build KPI tables & charts without a Microsoft 365 license.' }
      ],
      setupSteps: [
        'Download the specific Module 1, 2, 3, or 4 Excel (.xlsx) workbook from this studio.',
        'Open the file in Microsoft Excel Desktop and click "Enable Editing" if prompted — all formulas and charts calculate automatically.',
        'Keep this studio open side-by-side with Excel and tick off each numbered step in the lesson guide as you build.'
      ]
    },
    power_bi: {
      subtitle: 'Power BI Business Intelligence — Practice on Your Own Computer',
      summary: 'Power BI Desktop is completely free to download and use on Windows for data modeling, Power Query, DAX measures, and interactive dashboards.',
      tools: [
        { name: 'Microsoft Power BI Desktop', cost: '100% Free (Windows)', url: 'https://powerbi.microsoft.com/en-us/downloads/', desc: 'Official free desktop application from Microsoft (install via Microsoft Store or direct .exe download). Supports Power Query, Star Schema modeling, and full DAX.' },
        { name: 'Power BI Service (app.powerbi.com)', cost: 'Free Account (Web)', url: 'https://app.powerbi.com/', desc: 'Cloud workspace for publishing, viewing, and editing reports in any browser (works on Mac and Windows with a work or school Microsoft account).' },
        { name: 'Microsoft Excel (Power Query & Power Pivot)', cost: 'Alternative on Windows', url: 'https://www.microsoft.com/en-us/microsoft-365/excel', desc: 'Uses the exact same Power Query (M) and DAX engine inside Excel if you cannot install Power BI Desktop yet.' }
      ],
      setupSteps: [
        'On Windows, open the Microsoft Store, search for "Power BI Desktop", and click Install (free, auto-updates monthly).',
        'Download the starter Sales dataset (.csv / .xlsx) from this studio.',
        'In Power BI Desktop, click Home -> Get Data -> Excel Workbook or Text/CSV, load your tables, and begin building measures.'
      ]
    },
    statistics: {
      subtitle: 'Statistics for Data Analysts — Practice on Your Own Computer',
      summary: 'You can practice every statistical calculation (Mean, Median, IQR, 95% CI, A/B p-Value, Linear Regression) using Excel, free dedicated stats apps, or Python.',
      tools: [
        { name: 'Microsoft Excel + Analysis ToolPak Add-in', cost: 'Recommended', url: 'https://www.microsoft.com/en-us/microsoft-365/excel', desc: 'Opens all 6 module Statistics .xlsx workbooks with live AVERAGE, STDEV.S, QUARTILE.INC, CONFIDENCE.NORM, SLOPE, and RSQ formulas plus native charts.' },
        { name: 'Jamovi (or JASP)', cost: '100% Free Desktop', url: 'https://www.jamovi.org/download.html', desc: 'Beginner-friendly, point-and-click statistical software (Windows, Mac, Linux) built on R — ideal for descriptives, t-tests, chi-square, ANOVA, and regression.' },
        { name: 'Google Sheets', cost: '100% Free Online', url: 'https://sheets.google.com', desc: 'Supports AVERAGE, MEDIAN, STDEV.S, QUARTILE.INC, CORREL, SLOPE, and INTERCEPT right in your browser.' },
        { name: 'Google Colab (Python statistics / scipy / statsmodels)', cost: '100% Free Online', url: 'https://colab.research.google.com/', desc: 'Run statistical analyses and hypothesis tests in Python directly in Chrome without installing anything.' }
      ],
      setupSteps: [
        'Download the active Module 1–6 Statistics Excel (.xlsx) workbook from this studio.',
        'To enable Excel\'s built-in Analysis ToolPak: click File -> Options -> Add-ins -> Manage: Excel Add-ins -> Go -> tick "Analysis ToolPak" -> OK (it appears under Data -> Data Analysis).',
        'Or install free Jamovi from jamovi.org and import any CSV/Excel dataset to run point-and-click hypothesis tests and regression.'
      ]
    },
    sql_beginners: {
      subtitle: 'SQL for Beginners & Data Analytics — Practice on Your Own Computer',
      summary: 'Download our 6 module .sql scripts and relational database workbook, then run queries locally using any of these free SQL tools.',
      tools: [
        { name: 'DB Browser for SQLite', cost: '100% Free & Easiest', url: 'https://sqlitebrowser.org/dl/', desc: 'Lightweight, zero-server SQL database tool for Windows & Mac. Open or create a local .db file, import CSVs as tables, and run .sql scripts in 2 minutes.' },
        { name: 'PostgreSQL + pgAdmin 4', cost: '100% Free Industry Standard', url: 'https://www.postgresql.org/download/', desc: 'The world\'s most popular open-source enterprise relational database. Ideal once you are ready for full production SQL, CTEs, and Window Functions.' },
        { name: 'DBeaver Community Edition', cost: '100% Free Universal Client', url: 'https://dbeaver.io/download/', desc: 'Clean, professional SQL editor that connects to SQLite, PostgreSQL, MySQL, and SQL Server from one interface.' },
        { name: 'MySQL Community Server + MySQL Workbench', cost: '100% Free Desktop', url: 'https://dev.mysql.com/downloads/workbench/', desc: 'Widely used in Nigerian & global tech companies for web and analytics databases.' }
      ],
      setupSteps: [
        'For the fastest start, install "DB Browser for SQLite" (Windows/Mac) from sqlitebrowser.org — no server setup or passwords required.',
        'Download SQL_Greach_Database_Tables.xlsx and your Module 1–6 .sql script from this studio\'s Resources / Downloads button.',
        'In DB Browser, click "New Database", import the sheets (saved as CSV) via File -> Import -> Table from CSV, open the "Execute SQL" tab, paste your .sql script, and press F5 to run!'
      ]
    },
    python: {
      subtitle: 'Python for Beginners — Practice on Your Own Computer',
      summary: 'Every module .py script and Python_Greach_Sales_Dataset.csv works seamlessly in Google Colab (zero install) or locally in VS Code / Anaconda.',
      tools: [
        { name: 'Google Colab (Browser Notebook)', cost: '100% Free • Zero Install', url: 'https://colab.research.google.com/', desc: 'Free cloud Jupyter Notebook by Google — Python 3, NumPy, Pandas, Matplotlib, and Seaborn come pre-installed! Upload our CSV and run code immediately.' },
        { name: 'Python 3.12+ & Visual Studio Code (VS Code)', cost: '100% Free Industry Standard', url: 'https://code.visualstudio.com/', desc: 'Install Python from python.org (tick "Add python.exe to PATH"), install VS Code, and add Microsoft\'s official "Python" extension to run .py scripts locally.' },
        { name: 'Anaconda Distribution (Jupyter Notebook + Spyder)', cost: '100% Free Data Bundle', url: 'https://www.anaconda.com/download', desc: 'One-click installer for Windows & Mac bundling Python, Jupyter Notebook, NumPy, Pandas, Matplotlib, and Seaborn together.' }
      ],
      setupSteps: [
        'Fastest start (no install): go to colab.research.google.com, click "New Notebook", paste any downloaded Module 1–6 .py script, and press Shift+Enter.',
        'For local Windows/Mac setup: download Python 3 from python.org (IMPORTANT: check the box "Add Python to PATH" on the first screen!), then install VS Code.',
        'Open VS Code -> File -> Open Folder (where you saved our .py scripts & Python_Greach_Sales_Dataset.csv), install the Python extension, and click the Run button (or run "python filename.py" in Terminal).'
      ]
    }
  };

  function getLocalToolsForCurrentStudio() {
    return LOCAL_PRACTICE_TOOLS[STUDIO.courseKey] || LOCAL_PRACTICE_TOOLS.excel_beginners;
  }

  function openPracticeToolsModal() {
    let overlay = document.getElementById('giPracticeToolsOverlay');
    if (!overlay) {
      const cfg = getLocalToolsForCurrentStudio();
      overlay = document.createElement('div');
      overlay.id = 'giPracticeToolsOverlay';
      overlay.className = 'gi-live-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      const toolsHtml = cfg.tools.map(function (t) {
        return '<div style="border:1px solid rgba(148,163,184,0.35); border-radius:10px; padding:12px 14px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">' +
          '<div style="flex:1; min-width:220px;">' +
            '<div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">' +
              '<strong style="font-size:0.92rem;">' + t.name + '</strong>' +
              '<span style="font-size:0.7rem; font-weight:800; padding:2px 8px; border-radius:999px; background:rgba(14,154,167,0.14); color:#0E9AA7;">' + t.cost + '</span>' +
            '</div>' +
            '<div style="font-size:0.83rem; line-height:1.55; opacity:0.86;">' + t.desc + '</div>' +
          '</div>' +
          '<a href="' + t.url + '" target="_blank" rel="noopener noreferrer" style="background:#0A0A5E; color:#ffffff; text-decoration:none; padding:7px 13px; border-radius:8px; font-size:0.78rem; font-weight:700; white-space:nowrap;">Get Tool &rarr;</a>' +
        '</div>';
      }).join('');
      const stepsHtml = cfg.setupSteps.map(function (s) {
        return '<li style="margin-bottom:6px; line-height:1.55;">' + s + '</li>';
      }).join('');
      overlay.innerHTML =
        '<div class="gi-live-modal" style="max-width:720px; max-height:90vh; overflow-y:auto;">' +
          '<div class="gi-live-head">' +
            '<strong style="font-size:1.05rem;">Software &amp; Tools to Practice on Your Computer</strong>' +
            '<button type="button" id="giCloseToolsModal" aria-label="Close practice tools" style="background:rgba(255,255,255,0.18); border:none; color:#fff; width:32px; height:32px; border-radius:50%; font-size:1.15rem; cursor:pointer;">&times;</button>' +
          '</div>' +
          '<div class="gi-live-body">' +
            '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:#0E9AA7; margin-bottom:4px;">' + cfg.subtitle + '</div>' +
            '<p style="font-size:0.88rem; line-height:1.6; opacity:0.88; margin:0 0 14px;">' + cfg.summary + '</p>' +
            '<div style="margin-bottom:14px;">' + toolsHtml + '</div>' +
            '<div style="background:rgba(14,154,167,0.08); border:1px solid rgba(14,154,167,0.28); border-radius:10px; padding:13px 16px;">' +
              '<strong style="display:block; font-size:0.82rem; color:#0E9AA7; margin-bottom:6px; text-transform:uppercase;">Quick 3-Step Local Setup</strong>' +
              '<ol style="margin:0 0 0 18px; font-size:0.84rem;">' + stepsHtml + '</ol>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(overlay);
      document.getElementById('giCloseToolsModal').addEventListener('click', function () { overlay.classList.remove('open'); });
      overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.classList.remove('open'); });
    }
    overlay.classList.add('open');
  }

  function mountPracticeToolsButton() {
    const actions = document.querySelector('.nav-actions, .top-actions, #platformNavbar .u-nav-right');
    if (!actions || document.getElementById('giStudioToolsBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'giStudioToolsBtn';
    btn.className = 'gi-rubric-pill';
    btn.style.borderColor = '#38bdf8';
    btn.style.color = '#e0f2fe';
    btn.textContent = 'Practice Tools (My PC)';
    btn.addEventListener('click', openPracticeToolsModal);
    const rubricEl = document.getElementById('giStudioRubricBtn') || document.getElementById('giStudioCertLink');
    if (rubricEl) actions.insertBefore(btn, rubricEl);
    else actions.appendChild(btn);
  }

  function openCapstoneRubricModal() {
    let overlay = document.getElementById('giRubricOverlay');
    if (!overlay) {
      const r = CAPSTONE_RUBRICS[STUDIO.courseKey] || CAPSTONE_RUBRICS.excel_beginners;
      overlay = document.createElement('div');
      overlay.id = 'giRubricOverlay';
      overlay.className = 'gi-live-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      const itemsHtml = r.criteria.map(function (c) {
        return '<li style="margin-bottom:8px; line-height:1.55;">' + c + '</li>';
      }).join('');
      overlay.innerHTML =
        '<div class="gi-live-modal" style="max-width:680px;">' +
          '<div class="gi-live-head">' +
            '<strong style="font-size:1.05rem;">Official Capstone Brief &amp; Grading Rubric</strong>' +
            '<button type="button" id="giCloseRubric" aria-label="Close rubric" style="background:rgba(255,255,255,0.18); border:none; color:#fff; width:32px; height:32px; border-radius:50%; font-size:1.15rem; cursor:pointer;">&times;</button>' +
          '</div>' +
          '<div class="gi-live-body">' +
            '<div style="font-size:0.75rem; font-weight:800; text-transform:uppercase; color:#0E9AA7; margin-bottom:4px;">' + STUDIO.courseTitle + ' · Passing Score: 70 / 100</div>' +
            '<h3 style="margin:0 0 8px; font-size:1.22rem;">' + r.project + '</h3>' +
            '<p style="font-size:0.9rem; line-height:1.6; opacity:0.88; margin:0 0 16px;">' + r.summary + '</p>' +
            '<div style="background:rgba(14,154,167,0.08); border:1px solid rgba(14,154,167,0.28); border-radius:12px; padding:14px 16px; margin-bottom:18px;">' +
              '<strong style="display:block; font-size:0.84rem; color:#0E9AA7; margin-bottom:8px;">INSTRUCTOR GRADING RUBRIC (100 POINTS)</strong>' +
              '<ol style="margin:0 0 0 18px; font-size:0.86rem;">' + itemsHtml + '</ol>' +
            '</div>' +
            '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
              '<span style="font-size:0.8rem; opacity:0.8;">Host your deliverable on GitHub, Google Drive, OneDrive, or Power BI.</span>' +
              '<a href="claim-certificate.html?course=' + encodeURIComponent(STUDIO.courseKey) + '" style="background:#F59E0B; color:#0b1a2d; text-decoration:none; padding:10px 18px; border-radius:999px; font-weight:800; font-size:0.85rem; display:inline-flex; align-items:center; gap:6px;">Submit Capstone &amp; Claim Certificate &rarr;</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(overlay);
      document.getElementById('giCloseRubric').addEventListener('click', function () { overlay.classList.remove('open'); });
      overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.classList.remove('open'); });
    }
    overlay.classList.add('open');
  }

  function mountRubricButton() {
    const actions = document.querySelector('.nav-actions, .top-actions, #platformNavbar .u-nav-right');
    if (!actions || document.getElementById('giStudioRubricBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'giStudioRubricBtn';
    btn.className = 'gi-rubric-pill';
    btn.textContent = 'Capstone Rubric';
    btn.addEventListener('click', openCapstoneRubricModal);
    const certEl = document.getElementById('giStudioCertLink');
    if (certEl) actions.insertBefore(btn, certEl);
    else actions.appendChild(btn);
  }

  // Track Graded Hands-On Lab Mastery alongside Quiz Mastery
  const LAB_MASTERY_KEY = 'greach_lab_mastery_' + STUDIO.courseKey;
  function getPassedLabIds() {
    try {
      const raw = JSON.parse(localStorage.getItem(LAB_MASTERY_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (_) { return []; }
  }
  function recordLabPass(challengeId) {
    if (!challengeId) return;
    const passed = getPassedLabIds();
    const id = String(challengeId);
    if (passed.indexOf(id) === -1) {
      passed.push(id);
      try { localStorage.setItem(LAB_MASTERY_KEY, JSON.stringify(passed)); } catch (_) {}
      updateQuizMasteryDisplay();
    }
  }

  // Dynamic sticky header offset so wrapped 2-row topbars NEVER clip sidebar Course Progress
  function syncHeaderOffset() {
    const hdr = document.querySelector('header.topbar, header.top-nav, header.studio-header, #platformNavbar');
    if (!hdr) return;
    const apply = function () {
      const h = Math.ceil(hdr.getBoundingClientRect().height || 68);
      document.documentElement.style.setProperty('--gi-hdr-h', h + 'px');
    };
    apply();
    window.addEventListener('resize', apply);
    if (typeof ResizeObserver === 'function') {
      try { new ResizeObserver(apply).observe(hdr); } catch (_) {}
    }
  }

  // Hide exposed Admin Console links inside student headers unless verified Super Admin
  function hideAdminLinksForStudents() {
    const adminLinks = document.querySelectorAll('header a[href*="admin.html"]');
    if (!adminLinks.length) return;
    const check = async function () {
      let isAdmin = false;
      try {
        if (window.GreachDB && window.GreachDB.getVerifiedAdminClassroomSession) {
          isAdmin = Boolean(await window.GreachDB.getVerifiedAdminClassroomSession());
        }
      } catch (_) {}
      adminLinks.forEach(function (a) {
        if (!isAdmin) a.style.display = 'none';
      });
    };
    check();
  }

  // Global Escape key closes any open modal overlay cleanly
  function mountEscapeModalClose() {
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.modal-overlay.active, .modal.active').forEach(function (m) {
        if (m.id === 'securityGateModal' || m.id === 'securityGateOverlay') return;
        m.classList.remove('active');
      });
      document.querySelectorAll('.gi-live-overlay.open').forEach(function (m) {
        m.classList.remove('open');
      });
    });
  }

  // =========================================================================
  // 14. LECTURER TEACHING MODE (PRESENTER, CONCEALED ANSWER KEY, STUDENT PREVIEW)
  //     + LIVE STUDENT ANNOUNCEMENTS BANNER & ASK LECTURER Q&A DRAWER
  // =========================================================================
  let _verifiedLecturerSession = null;
  let _isStudentPreviewMode = false;

  function syncQaUiForRole() {
    const fab = document.getElementById('giQaFab');
    const titleEl = document.getElementById('giQaDrawerTitle');
    const composer = document.getElementById('giQaStudentComposer');
    const isLect = Boolean(_verifiedLecturerSession && !_isStudentPreviewMode);
    if (fab) {
      fab.innerHTML = isLect
        ? '<i class="fas fa-inbox"></i> Student Q&amp;A Inbox'
        : '<i class="fas fa-comments"></i> Ask Lecturer';
    }
    if (titleEl) {
      titleEl.innerHTML = isLect
        ? '<i class="fas fa-inbox"></i> Student Q&amp;A Inbox (Lecturer View)'
        : '<i class="fas fa-comments"></i> Ask Lecturer &amp; Lesson Q&amp;A';
    }
    if (composer) {
      composer.style.display = isLect ? 'none' : 'block';
    }
    const openLiveOv = document.getElementById('giLiveRoomOverlay');
    if (openLiveOv && openLiveOv.classList.contains('open')) {
      renderLiveRoomModalContent();
    }
  }

  function renderAnswerKeyBody() {
    const body = document.getElementById('giAnswerKeyBody');
    if (!body) return;
    const ctx = window.__giLastLessonContext || null;
    if (!ctx || !ctx.lesson) {
      body.innerHTML = '<p style="opacity:0.78;">Select any lesson to inspect its private Instructor Answer Key, verified code/formula solution, and teaching notes.</p>';
      return;
    }
    const les = ctx.lesson;
    const qs = Array.isArray(les.quizzes) && les.quizzes.length
      ? les.quizzes
      : (les.quiz ? [les.quiz] : []);
    const exam = Array.isArray(ctx.moduleExam) ? ctx.moduleExam : [];
    const solutionCode = les.formula || les.syntax || les.code || '';

    const escAk = function (s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    };

    let html = '<div style="margin-bottom:12px; padding-bottom:10px; border-bottom:1px solid rgba(148,163,184,0.3);">' +
      '<div style="font-size:0.7rem; font-weight:800; text-transform:uppercase; color:#0E9AA7;">Private Instructor Guide (Hidden From Students)</div>' +
      '<strong style="font-size:0.98rem;">' + escAk(les.title || getActiveLessonLabel()) + '</strong>' +
    '</div>';

    if (solutionCode) {
      html += '<div style="margin-bottom:12px;">' +
        '<div style="font-size:0.74rem; font-weight:800; text-transform:uppercase; color:#0E9AA7; margin-bottom:4px;">Verified Formula / Code Solution</div>' +
        '<pre style="background:#050821; color:#86efac; padding:10px 12px; border-radius:9px; font-family:monospace; font-size:0.78rem; overflow-x:auto; white-space:pre-wrap;">' + escAk(solutionCode) + '</pre>' +
      '</div>';
    }

    if (les.commonMistake || les.proTip) {
      html += '<div class="gi-ak-card" style="border-left-color:#F59E0B;">' +
        (les.commonMistake ? '<div style="margin-bottom:6px;"><strong>Common Student Trap to Call Out Live:</strong> ' + escAk(les.commonMistake) + '</div>' : '') +
        (les.proTip ? '<div><strong>Lecturer Pro Talking Point:</strong> ' + escAk(les.proTip) + '</div>' : '') +
      '</div>';
    }

    if (qs.length) {
      html += '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:#10b981; margin:12px 0 6px;">Lesson Knowledge Check Answer Key (' + qs.length + ' Qs)</div>';
      qs.forEach(function (q, i) {
        const opts = Array.isArray(q.options) ? q.options : [];
        const ans = opts[q.correctIndex] != null ? opts[q.correctIndex] : 'Option ' + ((q.correctIndex || 0) + 1);
        html += '<div class="gi-ak-card">' +
          '<div style="font-weight:800; margin-bottom:3px;">Q' + (i + 1) + '. ' + escAk(q.q || q.question || '') + '</div>' +
          '<div style="color:#059669; font-weight:800;">Correct Answer: ' + escAk(ans) + '</div>' +
          (q.explanation ? '<div style="font-size:0.78rem; opacity:0.86; margin-top:3px;">Why: ' + escAk(q.explanation) + '</div>' : '') +
        '</div>';
      });
    }

    if (exam.length) {
      html += '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:#6366f1; margin:12px 0 6px;">Module Mastery Exam Answer Key (' + exam.length + ' Qs)</div>';
      exam.forEach(function (q, i) {
        const opts = Array.isArray(q.options) ? q.options : [];
        const ans = opts[q.correctIndex] != null ? opts[q.correctIndex] : 'Option ' + ((q.correctIndex || 0) + 1);
        html += '<div class="gi-ak-card" style="border-left-color:#6366f1;">' +
          '<div style="font-weight:700; margin-bottom:2px;">Exam Q' + (i + 1) + '. ' + escAk(q.q || q.question || '') + '</div>' +
          '<div style="color:#059669; font-weight:800;">Answer: ' + escAk(ans) + '</div>' +
        '</div>';
      });
    }

    body.innerHTML = html;
  }

  function mountLecturerTeachingMode() {
    if (!window.GreachDB || typeof window.GreachDB.getVerifiedAdminClassroomSession !== 'function') return;
    window.GreachDB.getVerifiedAdminClassroomSession().then(function (verified) {
      if (!verified) return;
      _verifiedLecturerSession = verified;
      syncQaUiForRole();
      const workspace = document.querySelector(STUDIO.workspaceSelector);
      if (!workspace || document.getElementById('giLecturerTeachingRibbon')) return;

      const ribbon = document.createElement('div');
      ribbon.id = 'giLecturerTeachingRibbon';
      ribbon.className = 'gi-lect-ribbon';
      ribbon.innerHTML =
        '<div class="gi-lect-ribbon-left">' +
          '<span class="gi-lect-tag">Teaching Mode</span>' +
          '<span>' + (verified.name || 'Lecturer') + '</span>' +
          '<span id="giLectOnlinePill" style="font-size:0.72rem; background:rgba(16,185,129,0.2); border:1px solid #34d399; color:#a7f3d0; padding:2px 8px; border-radius:999px;">● Checking live students...</span>' +
        '</div>' +
        '<div class="gi-lect-actions">' +
          '<button type="button" id="giBtnPresenter" class="gi-lect-btn" title="Shortcut: Alt+P"><i class="fas fa-tv"></i> Presenter Mode</button>' +
          '<button type="button" id="giBtnAnswerKey" class="gi-lect-btn" title="Shortcut: Alt+K (Private)"><i class="fas fa-key"></i> Answer Key &amp; Notes</button>' +
          '<button type="button" id="giBtnQuickAnn" class="gi-lect-btn"><i class="fas fa-bullhorn"></i> Quick Announce</button>' +
          '<button type="button" id="giBtnStudentPreview" class="gi-lect-btn"><i class="fas fa-eye"></i> Student Preview</button>' +
          '<a href="lecturer.html" class="gi-lect-btn gold"><i class="fas fa-chalkboard-teacher"></i> Workbench &rarr;</a>' +
        '</div>';
      workspace.insertBefore(ribbon, workspace.firstChild);

      // Private Answer Key Slide-Over Drawer
      const drawer = document.createElement('aside');
      drawer.id = 'giAnswerKeyDrawer';
      drawer.className = 'gi-ak-drawer';
      drawer.innerHTML =
        '<div class="gi-ak-head">' +
          '<strong><i class="fas fa-key" style="color:#F59E0B;"></i> Lecturer Answer Key &amp; Teaching Notes</strong>' +
          '<button type="button" id="giCloseAkBtn" aria-label="Close answer key" style="background:rgba(255,255,255,0.18); border:none; color:#fff; width:28px; height:28px; border-radius:50%; cursor:pointer; font-size:1rem;">&times;</button>' +
        '</div>' +
        '<div class="gi-ak-body" id="giAnswerKeyBody"></div>';
      document.body.appendChild(drawer);

      // Exit Student Preview Floating Button
      const exitPrev = document.createElement('button');
      exitPrev.type = 'button';
      exitPrev.id = 'giExitStudentPreview';
      exitPrev.className = 'gi-exit-preview-fab';
      exitPrev.innerHTML = '<i class="fas fa-chalkboard-teacher"></i> Return to Lecturer Mode';
      document.body.appendChild(exitPrev);

      const togglePresenter = function () {
        const on = document.body.classList.toggle('gi-presenter-mode');
        const btn = document.getElementById('giBtnPresenter');
        if (btn) btn.classList.toggle('active', on);
        toast(on ? 'Presenter Mode ON (Sidebar hidden for clean Zoom sharing)' : 'Presenter Mode OFF', 'info');
      };

      const toggleAnswerKey = function () {
        renderAnswerKeyBody();
        const isOpen = drawer.classList.toggle('open');
        const btn = document.getElementById('giBtnAnswerKey');
        if (btn) btn.classList.toggle('active', isOpen);
      };

      document.getElementById('giBtnPresenter').addEventListener('click', togglePresenter);
      document.getElementById('giBtnAnswerKey').addEventListener('click', toggleAnswerKey);
      document.getElementById('giCloseAkBtn').addEventListener('click', function () {
        drawer.classList.remove('open');
        document.getElementById('giBtnAnswerKey').classList.remove('active');
      });
      document.getElementById('giBtnStudentPreview').addEventListener('click', function () {
        _isStudentPreviewMode = true;
        ribbon.style.display = 'none';
        drawer.classList.remove('open');
        document.body.classList.remove('gi-presenter-mode');
        exitPrev.classList.add('show');
        syncQaUiForRole();
        toast('Previewing pure Student View. Click "Return to Lecturer Mode" bottom-left anytime.', 'info');
      });
      exitPrev.addEventListener('click', function () {
        _isStudentPreviewMode = false;
        ribbon.style.display = 'flex';
        exitPrev.classList.remove('show');
        syncQaUiForRole();
      });
      document.getElementById('giBtnQuickAnn').addEventListener('click', async function () {
        const msg = prompt('Quick Class Announcement for ' + STUDIO.courseTitle + ':\n(Visible immediately to all students in this studio)');
        if (!msg || msg.trim().length < 4) return;
        const headers = { 'Content-Type': 'application/json' };
        if (verified.token) headers['Authorization'] = 'Bearer ' + verified.token;
        try {
          const r = await fetch('/api/site-data', {
            method: 'POST',
            credentials: 'include',
            headers: headers,
            body: JSON.stringify({
              action: 'publish_announcement',
              courseKey: STUDIO.courseKey,
              priority: 'live',
              title: 'Live Instructor Update — ' + STUDIO.courseTitle,
              message: msg.trim()
            })
          });
          if (r.ok) {
            toast('Announcement published live to students!', 'success');
            loadStudioAnnouncements();
          } else {
            toast('Could not publish announcement.', 'error');
          }
        } catch (_) { toast('Network error publishing announcement.', 'error'); }
      });

      window.addEventListener('gi:lessonRendered', function () {
        if (drawer.classList.contains('open')) renderAnswerKeyBody();
      });
      document.addEventListener('keydown', function (e) {
        if (!e.altKey) return;
        if (e.key.toLowerCase() === 'p') { e.preventDefault(); togglePresenter(); }
        if (e.key.toLowerCase() === 'k') { e.preventDefault(); toggleAnswerKey(); }
      });

      // Live student online counter inside teaching ribbon
      const pollOnline = async function () {
        try {
          const headers = {};
          if (verified.token) headers['Authorization'] = 'Bearer ' + verified.token;
          const r = await fetch('/api/site-data?action=classroom_presence', { credentials: 'include', headers: headers });
          if (!r.ok) return;
          const j = await r.json();
          const count = Array.isArray(j.onlineSessions) ? j.onlineSessions.length : 0;
          const p = document.getElementById('giLectOnlinePill');
          if (p) p.textContent = '● ' + count + ' Student' + (count === 1 ? '' : 's') + ' Online Now';
        } catch (_) {}
      };
      pollOnline();
      setInterval(pollOnline, 25000);

      // Auto-enter Presenter Mode if ?present=1
      if (new URLSearchParams(window.location.search).get('present') === '1') {
        togglePresenter();
      }
    }).catch(function () {});
  }

  async function loadStudioAnnouncements() {
    const workspace = document.querySelector(STUDIO.workspaceSelector);
    if (!workspace) return;
    try {
      const r = await fetch('/api/site-data?action=announcements&courseKey=' + encodeURIComponent(STUDIO.courseKey));
      if (!r.ok) return;
      const d = await r.json();
      const list = Array.isArray(d.announcements) ? d.announcements : [];
      const existing = document.getElementById('giClassAnnBanner');
      if (existing) existing.remove();
      const latest = list.find(function (a) {
        return a && sessionStorage.getItem('gi_ann_dismiss_' + a.id) !== '1';
      });
      if (!latest) return;
      const banner = document.createElement('div');
      banner.id = 'giClassAnnBanner';
      banner.className = 'gi-class-ann-banner ' + (latest.priority || 'normal');
      const left = document.createElement('div');
      const strong = document.createElement('strong');
      strong.style.display = 'block';
      strong.textContent = latest.title || 'Class Announcement';
      const p = document.createElement('div');
      p.textContent = latest.message || '';
      const meta = document.createElement('div');
      meta.style.cssText = 'font-size:0.72rem; opacity:0.75; margin-top:3px;';
      meta.textContent = 'Posted by ' + (latest.authorName || 'Lecturer') + (latest.createdAt ? ' · ' + new Date(latest.createdAt).toLocaleString() : '');
      left.append(strong, p, meta);
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.textContent = '×';
      closeBtn.setAttribute('aria-label', 'Dismiss announcement');
      closeBtn.style.cssText = 'background:transparent; border:none; font-size:1.2rem; cursor:pointer; color:inherit; padding:0 4px;';
      closeBtn.addEventListener('click', function () {
        sessionStorage.setItem('gi_ann_dismiss_' + latest.id, '1');
        banner.remove();
      });
      banner.append(left, closeBtn);
      const ribbon = document.getElementById('giLecturerTeachingRibbon');
      if (ribbon && ribbon.nextSibling) workspace.insertBefore(banner, ribbon.nextSibling);
      else workspace.insertBefore(banner, workspace.firstChild);
    } catch (_) {}
  }

  function mountStudentQaDrawer() {
    if (document.getElementById('giQaFab')) return;
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'giQaFab';
    fab.className = 'gi-qa-fab';
    fab.innerHTML = '<i class="fas fa-comments"></i> Ask Lecturer';

    const drawer = document.createElement('div');
    drawer.id = 'giQaDrawer';
    drawer.className = 'gi-qa-drawer';
    drawer.innerHTML =
      '<div class="gi-notes-head" style="background:linear-gradient(135deg,#0E9AA7,#0A0A5E);">' +
        '<strong id="giQaDrawerTitle"><i class="fas fa-comments"></i> Ask Lecturer &amp; Lesson Q&amp;A</strong>' +
        '<button type="button" id="giQaClose" aria-label="Close Q&A" style="background:rgba(255,255,255,0.18); border:none; color:#fff; width:26px; height:26px; border-radius:50%; cursor:pointer;">&times;</button>' +
      '</div>' +
      '<div id="giQaStudentComposer" style="padding:10px 12px; border-bottom:1px solid rgba(148,163,184,0.28);">' +
        '<div id="giQaLessonLabel" style="font-size:0.74rem; font-weight:700; opacity:0.8; margin-bottom:6px;">Current Lesson</div>' +
        '<textarea id="giQaInput" rows="2" placeholder="Stuck on a formula, query, or concept? Ask your lecturer..." style="width:100%; padding:8px 10px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit; font-size:0.83rem; resize:vertical;"></textarea>' +
        '<button type="button" id="giQaSubmit" style="margin-top:6px; width:100%; background:#0E9AA7; color:#fff; border:none; padding:7px 12px; border-radius:8px; font-weight:800; font-size:0.8rem; cursor:pointer;">Send Question to Lecturer</button>' +
      '</div>' +
      '<div id="giQaThreadList" style="flex:1; overflow-y:auto; padding:10px 12px; font-size:0.82rem; display:flex; flex-direction:column; gap:8px;">Loading Q&amp;A...</div>';

    document.body.append(fab, drawer);
    syncQaUiForRole();

    const loadThreads = async function () {
      const box = document.getElementById('giQaThreadList');
      if (!box) return;
      const isLect = Boolean(_verifiedLecturerSession && !_isStudentPreviewMode);
      try {
        const r = await fetch('/api/site-data?action=lesson_qa&courseKey=' + encodeURIComponent(STUDIO.courseKey));
        if (!r.ok) return;
        const d = await r.json();
        const items = Array.isArray(d.questions) ? d.questions : [];
        if (!items.length) {
          box.innerHTML = isLect
            ? '<div style="text-align:center; opacity:0.78; padding:1.2rem;">No student questions in this track yet.<br><br><a href="lecturer.html" style="color:#0E9AA7; font-weight:800; text-decoration:none;">Open Full Lecturer Q&amp;A Inbox &rarr;</a></div>'
            : '<div style="text-align:center; opacity:0.72; padding:1rem;">No questions posted in this track yet. Ask the first one above!</div>';
          return;
        }
        const escQ = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
        box.innerHTML = items.slice(0, 20).map(function (q) {
          const reps = (Array.isArray(q.replies) ? q.replies : []).map(function (rep) {
            return '<div style="margin-top:6px; padding:6px 8px; border-radius:7px; background:rgba(16,185,129,0.12); border-left:3px solid #10b981;">' +
              '<strong style="font-size:0.75rem;">' + escQ(rep.authorName) + ' (' + escQ(rep.authorRole || 'Lecturer') + '):</strong> ' +
              '<div>' + escQ(rep.text) + '</div>' +
            '</div>';
          }).join('');
          const lectReplyBox = isLect
            ? '<div style="display:flex; gap:5px; margin-top:7px;">' +
                '<input type="text" data-qa-reply-id="' + escQ(q.id) + '" placeholder="Type lecturer reply..." style="flex:1; padding:5px 8px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.78rem; color:#0f172a; background:#ffffff;" />' +
                '<button type="button" data-qa-send-id="' + escQ(q.id) + '" style="background:#0E9AA7; color:#fff; border:none; padding:5px 10px; border-radius:6px; font-weight:800; font-size:0.75rem; cursor:pointer;">Reply</button>' +
              '</div>'
            : '';
          return '<div style="padding:8px 10px; border:1px solid rgba(148,163,184,0.3); border-radius:10px;">' +
            '<div style="font-size:0.7rem; font-weight:800; color:#0E9AA7;">' + escQ(q.lessonTitle || '') + '</div>' +
            '<div style="font-weight:700; margin:3px 0;">' + escQ(q.question) + '</div>' +
            '<div style="font-size:0.7rem; opacity:0.7;">Asked by ' + escQ(q.studentName || 'Student') + (q.status === 'answered' ? ' · Answered' : ' · Waiting for Lecturer') + '</div>' +
            reps +
            lectReplyBox +
          '</div>';
        }).join('');

        if (isLect) {
          box.querySelectorAll('button[data-qa-send-id]').forEach(function (btn) {
            btn.addEventListener('click', async function () {
              const qid = btn.getAttribute('data-qa-send-id');
              const inp = box.querySelector('input[data-qa-reply-id="' + qid + '"]');
              const txt = (inp && inp.value || '').trim();
              if (txt.length < 2) { toast('Write a reply first.', 'warning'); return; }
              const h = { 'Content-Type': 'application/json' };
              if (_verifiedLecturerSession && _verifiedLecturerSession.token) h['Authorization'] = 'Bearer ' + _verifiedLecturerSession.token;
              const rr = await fetch('/api/site-data', {
                method: 'POST', credentials: 'include', headers: h,
                body: JSON.stringify({ action: 'reply_lesson_question', id: qid, reply: txt })
              });
              if (rr.ok) { toast('Reply sent to student!', 'success'); loadThreads(); }
              else toast('Could not send reply.', 'error');
            });
          });
        }
      } catch (_) {}
    };

    fab.addEventListener('click', function () {
      const lbl = document.getElementById('giQaLessonLabel');
      if (lbl) lbl.textContent = 'Lesson: ' + getActiveLessonLabel();
      const open = drawer.classList.toggle('open');
      if (open) loadThreads();
    });
    document.getElementById('giQaClose').addEventListener('click', function () { drawer.classList.remove('open'); });
    document.getElementById('giQaSubmit').addEventListener('click', async function () {
      const inp = document.getElementById('giQaInput');
      const q = (inp && inp.value || '').trim();
      if (q.length < 6) { toast('Please type at least 6 characters for your question.', 'warning'); return; }
      const stuTok = sessionStorage.getItem('greach_student_token') || '';
      let admTok = '';
      try { admTok = JSON.parse(sessionStorage.getItem('greach_admin_auth_v2') || '{}').token || ''; } catch (_) {}
      const token = stuTok || admTok;
      if (!token) { toast('Sign in with your student access code to ask a lecturer question.', 'warning'); return; }
      const r = await fetch('/api/site-data', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify({ action: 'ask_lesson_question', courseKey: STUDIO.courseKey, lessonTitle: getActiveLessonLabel(), question: q })
      });
      const data = await r.json().catch(function () { return {}; });
      if (r.ok && data.success) {
        inp.value = '';
        toast('Question sent to your Lecturer!', 'success');
        loadThreads();
      } else {
        toast(data.error || 'Could not send question.', 'error');
      }
    });

    // Keep Q&A pill hidden behind security gate just like Study Notes
    setInterval(function () {
      const gated = isSecurityGateVisible();
      fab.classList.toggle('gi-hidden-by-gate', gated);
      if (gated) drawer.classList.remove('open');
    }, 1000);
  }

  // Expose public API
  window.GreachStudioCore = {
    courseKey: STUDIO.courseKey,
    completedKey: STUDIO.completedKey,
    downloadResource: downloadResource,
    copyFromAttr: copyFromAttr,
    shuffleQuizOptions: shuffleQuizOptions,
    recordQuizPass: recordQuizPass,
    recordLabPass: recordLabPass,
    getPassedLabIds: getPassedLabIds,
    openPracticeTools: openPracticeToolsModal,
    getLocalTools: getLocalToolsForCurrentStudio,
    openCapstoneRubric: openCapstoneRubricModal,
    openLiveRoom: openLiveRoomModal,
    syncNow: syncProgressToCloud,
    pullNow: pullProgressFromCloud
  };

  function init() {
    injectStyles();
    syncHeaderOffset();
    hideAdminLinksForStudents();
    mountEscapeModalClose();
    mountThemeToggle();
    mountMobileDrawer();
    mountSidebarSearch();
    updateQuizMasteryDisplay();
    mountCertificateLink();
    mountRubricButton();
    mountPracticeToolsButton();
    observeProgress();
    mountKeyboardNav();
    tidyStudentGateAdminButton();
    mountStudyNotes();
    mountStudentQaDrawer();
    loadStudioAnnouncements();
    mountLecturerTeachingMode();
    hijackLegacyLiveStudioButtons();
    pollLiveBroadcast();
    setInterval(pollLiveBroadcast, 25000);
    setTimeout(function () {
      pullProgressFromCloud().then(function () {
        watchLocalProgressMutations();
      });
    }, 900);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
