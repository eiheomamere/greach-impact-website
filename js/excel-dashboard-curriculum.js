/**
 * Greach Impact Academy — Executive Excel Dashboard Self-Paced Curriculum & Workbook Engine
 * Built for true self-paced learners:
 * - Explains every concept, acronym, and dashboard part in plain, beginner-friendly English
 * - Includes Key Terms Glossary, Detailed Explanations, Piece-by-Piece Formula Breakdowns,
 *   and Hand-Holding Step-by-Step Microsoft Excel Instructions (What to Click + What You Will See)
 * - Serves the real visual multi-sheet Excel Dashboard Template (.xlsx) with 3 native Excel Charts,
 *   4 styled KPI cards, Data Bars, Dropdown Filters, Calc_Pivots, and tbl_Sales Raw_Data!
 */
(function () {
  'use strict';

  // 1. Complete 36-Row Multi-Quarter Business Dataset (All 4 Quarters x 3 Divisions x 3 Channels)
  const INITIAL_DASH_DATA = [
    // Q1
    { id: 'TXN-101', date: '2026-01-14', quarter: 'Q1', month: 'Jan', division: 'Enterprise', channel: 'Direct Sales',       revenue: 4200000, cost: 2394000, clients: 24, csat: 4.8, target: 4000000 },
    { id: 'TXN-102', date: '2026-02-09', quarter: 'Q1', month: 'Feb', division: 'Enterprise', channel: 'Corporate Partners', revenue: 3100000, cost: 1829000, clients: 19, csat: 4.7, target: 3000000 },
    { id: 'TXN-103', date: '2026-03-18', quarter: 'Q1', month: 'Mar', division: 'Enterprise', channel: 'Online Portal',      revenue: 1650000, cost:  973500, clients: 15, csat: 4.6, target: 1600000 },
    { id: 'TXN-104', date: '2026-01-22', quarter: 'Q1', month: 'Jan', division: 'Retail',     channel: 'Online Portal',      revenue: 2400000, cost: 1512000, clients: 68, csat: 4.5, target: 2300000 },
    { id: 'TXN-105', date: '2026-02-19', quarter: 'Q1', month: 'Feb', division: 'Retail',     channel: 'Affiliates',         revenue: 1450000, cost:  957000, clients: 46, csat: 4.4, target: 1600000 },
    { id: 'TXN-106', date: '2026-03-25', quarter: 'Q1', month: 'Mar', division: 'Retail',     channel: 'Direct Sales',       revenue: 1350000, cost:  864000, clients: 39, csat: 4.6, target: 1300000 },
    { id: 'TXN-107', date: '2026-01-28', quarter: 'Q1', month: 'Jan', division: 'Digital',    channel: 'Self-Serve SaaS',    revenue: 2650000, cost: 1457500, clients: 84, csat: 4.9, target: 2500000 },
    { id: 'TXN-108', date: '2026-02-24', quarter: 'Q1', month: 'Feb', division: 'Digital',    channel: 'Online Portal',      revenue: 1400000, cost:  798000, clients: 52, csat: 4.7, target: 1500000 },
    { id: 'TXN-109', date: '2026-03-29', quarter: 'Q1', month: 'Mar', division: 'Digital',    channel: 'Affiliates',         revenue:  980000, cost:  588000, clients: 37, csat: 4.6, target: 1000000 },
    // Q2
    { id: 'TXN-201', date: '2026-04-11', quarter: 'Q2', month: 'Apr', division: 'Enterprise', channel: 'Direct Sales',       revenue: 4650000, cost: 2650500, clients: 27, csat: 4.9, target: 4400000 },
    { id: 'TXN-202', date: '2026-05-15', quarter: 'Q2', month: 'May', division: 'Enterprise', channel: 'Corporate Partners', revenue: 3550000, cost: 2059000, clients: 22, csat: 4.8, target: 3400000 },
    { id: 'TXN-203', date: '2026-06-20', quarter: 'Q2', month: 'Jun', division: 'Enterprise', channel: 'Online Portal',      revenue: 1850000, cost: 1073000, clients: 17, csat: 4.7, target: 1800000 },
    { id: 'TXN-204', date: '2026-04-18', quarter: 'Q2', month: 'Apr', division: 'Retail',     channel: 'Online Portal',      revenue: 2750000, cost: 1705000, clients: 76, csat: 4.6, target: 2600000 },
    { id: 'TXN-205', date: '2026-05-22', quarter: 'Q2', month: 'May', division: 'Retail',     channel: 'Affiliates',         revenue: 1680000, cost: 1092000, clients: 51, csat: 4.5, target: 1750000 },
    { id: 'TXN-206', date: '2026-06-26', quarter: 'Q2', month: 'Jun', division: 'Retail',     channel: 'Direct Sales',       revenue: 1520000, cost:  972800, clients: 43, csat: 4.6, target: 1500000 },
    { id: 'TXN-207', date: '2026-04-27', quarter: 'Q2', month: 'Apr', division: 'Digital',    channel: 'Self-Serve SaaS',    revenue: 3200000, cost: 1696000, clients: 98, csat: 4.9, target: 3000000 },
    { id: 'TXN-208', date: '2026-05-29', quarter: 'Q2', month: 'May', division: 'Digital',    channel: 'Online Portal',      revenue: 1650000, cost:  924000, clients: 61, csat: 4.8, target: 1600000 },
    { id: 'TXN-209', date: '2026-06-30', quarter: 'Q2', month: 'Jun', division: 'Digital',    channel: 'Affiliates',         revenue: 1180000, cost:  696200, clients: 44, csat: 4.7, target: 1200000 },
    // Q3
    { id: 'TXN-301', date: '2026-07-12', quarter: 'Q3', month: 'Jul', division: 'Enterprise', channel: 'Direct Sales',       revenue: 3950000, cost: 2370000, clients: 22, csat: 4.7, target: 4500000 },
    { id: 'TXN-302', date: '2026-08-14', quarter: 'Q3', month: 'Aug', division: 'Enterprise', channel: 'Corporate Partners', revenue: 2950000, cost: 1829000, clients: 18, csat: 4.6, target: 3300000 },
    { id: 'TXN-303', date: '2026-09-19', quarter: 'Q3', month: 'Sep', division: 'Enterprise', channel: 'Online Portal',      revenue: 1500000, cost:  930000, clients: 14, csat: 4.5, target: 1750000 },
    { id: 'TXN-304', date: '2026-07-21', quarter: 'Q3', month: 'Jul', division: 'Retail',     channel: 'Online Portal',      revenue: 2250000, cost: 1507500, clients: 64, csat: 4.4, target: 2650000 },
    { id: 'TXN-305', date: '2026-08-23', quarter: 'Q3', month: 'Aug', division: 'Retail',     channel: 'Affiliates',         revenue: 1420000, cost:  979800, clients: 42, csat: 4.3, target: 1700000 },
    { id: 'TXN-306', date: '2026-09-25', quarter: 'Q3', month: 'Sep', division: 'Retail',     channel: 'Direct Sales',       revenue: 1290000, cost:  864300, clients: 36, csat: 4.4, target: 1500000 },
    { id: 'TXN-307', date: '2026-07-28', quarter: 'Q3', month: 'Jul', division: 'Digital',    channel: 'Self-Serve SaaS',    revenue: 3450000, cost: 1828500, clients: 105, csat: 4.8, target: 3200000 },
    { id: 'TXN-308', date: '2026-08-29', quarter: 'Q3', month: 'Aug', division: 'Digital',    channel: 'Online Portal',      revenue: 1720000, cost:  980400, clients: 63, csat: 4.7, target: 1700000 },
    { id: 'TXN-309', date: '2026-09-28', quarter: 'Q3', month: 'Sep', division: 'Digital',    channel: 'Affiliates',         revenue: 1150000, cost:  690000, clients: 41, csat: 4.6, target: 1250000 },
    // Q4
    { id: 'TXN-401', date: '2026-10-10', quarter: 'Q4', month: 'Oct', division: 'Enterprise', channel: 'Direct Sales',       revenue: 5600000, cost: 3080000, clients: 33, csat: 4.9, target: 5000000 },
    { id: 'TXN-402', date: '2026-11-16', quarter: 'Q4', month: 'Nov', division: 'Enterprise', channel: 'Corporate Partners', revenue: 4100000, cost: 2296000, clients: 26, csat: 4.9, target: 3800000 },
    { id: 'TXN-403', date: '2026-12-12', quarter: 'Q4', month: 'Dec', division: 'Enterprise', channel: 'Online Portal',      revenue: 2250000, cost: 1260000, clients: 21, csat: 4.8, target: 2000000 },
    { id: 'TXN-404', date: '2026-10-19', quarter: 'Q4', month: 'Oct', division: 'Retail',     channel: 'Online Portal',      revenue: 3350000, cost: 2043500, clients: 92, csat: 4.7, target: 3000000 },
    { id: 'TXN-405', date: '2026-11-22', quarter: 'Q4', month: 'Nov', division: 'Retail',     channel: 'Affiliates',         revenue: 2100000, cost: 1323000, clients: 64, csat: 4.6, target: 1950000 },
    { id: 'TXN-406', date: '2026-12-18', quarter: 'Q4', month: 'Dec', division: 'Retail',     channel: 'Direct Sales',       revenue: 1850000, cost: 1147000, clients: 54, csat: 4.7, target: 1700000 },
    { id: 'TXN-407', date: '2026-10-25', quarter: 'Q4', month: 'Oct', division: 'Digital',    channel: 'Self-Serve SaaS',    revenue: 4450000, cost: 2225000, clients: 132, csat: 5.0, target: 3800000 },
    { id: 'TXN-408', date: '2026-11-27', quarter: 'Q4', month: 'Nov', division: 'Digital',    channel: 'Online Portal',      revenue: 2200000, cost: 1188000, clients: 78, csat: 4.9, target: 1950000 },
    { id: 'TXN-409', date: '2026-12-21', quarter: 'Q4', month: 'Dec', division: 'Digital',    channel: 'Affiliates',         revenue: 1550000, cost:  883500, clients: 56, csat: 4.8, target: 1400000 }
  ];

  // 2. Module-Specific Workbooks, Datasets & Live Dashboard Modes (Each Module is Distinct!)
  const MODULE_DATASETS = {
    mod1: {
      moduleNum: 1,
      badge: 'MODULE 1 LIVE LAB • UI/UX Layout, Gridlines & 60-30-10 KPI Cards (H1 Starter)',
      name: 'Module 1 Workbook: Layout & KPI Cards Workshop (.xlsx)',
      xlsxFile: 'Module1_Layout_and_KPI_Cards_Workshop.xlsx',
      fileBase: 'Module1_Layout_and_KPI_Cards_Workshop',
      rowLimit: 18, // H1 (Q1 + Q2) clean 18-row beginner starter
      description: '4 tabs: UI_Layout_Canvas (hidden gridlines, 12-col spacer grid, 4 KPI cards, 60-30-10 rules + H1 Division chart), KPI_Helper_Cells (beginner SUM/AVERAGE), Raw_Data_M1 (18 rows) & Module1_Guide.'
    },
    mod2: {
      moduleNum: 2,
      badge: 'MODULE 2 LIVE LAB • 3-Layer Architecture, tbl_Sales & Live Pivot / GETPIVOTDATA Engine',
      name: 'Module 2 Workbook: 3-Layer Pivot Engine Workshop (.xlsx)',
      xlsxFile: 'Module2_ThreeLayer_Pivot_Engine_Workshop.xlsx',
      fileBase: 'Module2_ThreeLayer_Pivot_Engine_Workshop',
      rowLimit: 36,
      description: '4 tabs: Layer3_KPI_Output (2 native charts), Layer2_Calc_Pivots (summary engine + 3 labeled PivotTable practice slots PT_Channel, PT_Quarter, PT_KPI), Layer1_Raw_Data (tbl_Sales 36 rows) & Module2_Guide.'
    },
    mod3: {
      moduleNum: 3,
      badge: 'MODULE 3 LIVE LAB • Interactive Slicers, 12-Month Timeline, Dynamic Title & Sparklines',
      name: 'Module 3 Workbook: Slicers, 12-Month Trend & Sparklines (.xlsx)',
      xlsxFile: 'Module3_Slicers_Timelines_Sparklines_Workshop.xlsx',
      fileBase: 'Module3_Slicers_Timelines_Sparklines_Workshop',
      rowLimit: 36,
      description: '4 tabs: Interactive_Visuals_Dash (Dynamic Title, 12-Month Jan-Dec Line Chart, Channel Bar Chart, Green Data Bars & Division Sparkline Matrix), Calc_Visuals_Engine, Raw_Data_12Months (tbl_MonthlySales) & Module3_Guide.'
    },
    mod4: {
      moduleNum: 4,
      badge: 'MODULE 4 LIVE LAB • Capstone Scorecard, Metric Switcher (CHOOSE), Nav Menu & Protection',
      name: 'Module 4 Workbook: Complete Executive Capstone Dashboard (.xlsx)',
      xlsxFile: 'Module4_Complete_Executive_Capstone_Dashboard.xlsx',
      fileBase: 'Module4_Complete_Executive_Capstone_Dashboard',
      rowLimit: 36,
      description: '4 tabs: Executive_Dashboard (Quarter + Division + Metric Switcher L5, 3 native charts, Green Data Bars & unlocked filter cells), Calc_Pivots (CHOOSE staging), Raw_Data (tbl_Sales) & 100-pt Capstone_Rubric_Checklist.'
    }
  };

  // Module-Specific Guided Walkthrough Steps (Every Module Explains Its Own Live Features!)
  const MODULE_TOUR_STEPS = {
    mod1: [
      { id: 'm1_grid', badge: '1', title: 'Gridlines & Canvas', targetSelector: '#moduleLabFeatureBar', whatItIs: 'Module 1 teaches why hiding Excel gridlines and adding a soft slate background makes KPI cards look like a modern app.', whatToTry: 'Toggle "Gridlines ON vs OFF" in the Module 1 bar right below — watch how ugly raw spreadsheet lines look compared to clean cards!', howInExcel: 'View tab -> uncheck Gridlines -> Ctrl+A -> Fill #F1F5F9 -> add Width 2.5 spacer columns (Lesson 2).' },
      { id: 'm1_color', badge: '2', title: '60-30-10 Color Test', targetSelector: '#moduleLabFeatureBar', whatItIs: 'Compares professional 60-30-10 Executive Branding against the common beginner "rainbow bar chart" mistake.', whatToTry: 'Click "Rainbow Mistake" vs "60-30-10 Brand" to immediately see why unified brand colors read 3x faster!', howInExcel: 'Use ONE Indigo/Navy fill for normal bars; reserve Green/Red strictly for on-target vs missed-target signals (Lesson 3).' },
      { id: 'm1_kpis', badge: '3', title: '4 Linked KPI Cards', targetSelector: '.dash-kpi-row', whatItIs: 'Your 5-Second Health Check: Revenue, Gross Profit Margin %, Active Clients, and CSAT — calculated from Module 1\'s H1 starter data.', whatToTry: 'Toggle "Show Z-Pattern Zones" to see how executive eyes flow from Zone 1 -> Zone 2 -> Zone 3 in under 5 seconds.', howInExcel: 'Put simple =SUM() formulas on KPI_Helper_Cells and link each card via Formula Bar =KPI_Helper_Cells!B4 (Lesson 4).' },
      { id: 'm1_dl', badge: '4', title: 'Module 1 Excel (.xlsx)', targetSelector: '#dashActionStrip', whatItIs: 'Downloads Module1_Layout_and_KPI_Cards_Workshop.xlsx — tailored specifically to Module 1 with 18 H1 rows and beginner SUM formulas.', whatToTry: 'Click "Download Module 1 Excel (.xlsx)" and open UI_Layout_Canvas in Microsoft Excel!', howInExcel: 'Practice turning Gridlines ON/OFF and creating your own rounded KPI Text Box linked to KPI_Helper_Cells!B5.' }
    ],
    mod2: [
      { id: 'm2_layers', badge: '1', title: '3-Layer Data Flow', targetSelector: '#moduleSpecialStage', whatItIs: 'Shows how professional Excel files split Raw Data (Layer 1) -> Pivot Calculations (Layer 2) -> Visual Output (Layer 3).', whatToTry: 'Inspect the live 3-Layer Engine panel below — click any Quarter/Division filter and watch Layer 2 Pivot summaries recalculate instantly!', howInExcel: 'Keep Raw_Data tabular (zero manual totals), build Pivots on Layer2_Calc_Pivots, and place charts ONLY on Layer 3 (Lesson 5).' },
      { id: 'm2_table', badge: '2', title: 'Ctrl+T Table (tbl_Sales)', targetSelector: '#dashActionStrip', whatItIs: 'Official Excel Tables auto-expand whenever you paste new sales rows so PivotTables never miss new transactions.', whatToTry: 'Click "Simulate New Sale" to add Row 37 and watch the live Layer 2 Pivot tables and KPIs expand immediately!', howInExcel: 'Click A1 on Raw_Data -> press Ctrl + T -> Table Design -> rename to tbl_Sales (Lesson 6).' },
      { id: 'm2_pivots', badge: '3', title: 'Live PivotTables (PT_*)', targetSelector: '#moduleSpecialStage', whatItIs: 'Simulates PT_Channel and PT_Quarter summarizing all 36 rows by Channel and Quarter with zero manual copy-pasting.', whatToTry: 'Switch Division between Enterprise, Retail, and Digital and watch both Pivot tables recalculate together!', howInExcel: 'Insert -> PivotTable -> disable "Autofit column widths on update" -> copy Pivot 1 to create Pivot 2 & 3 (Lesson 7).' },
      { id: 'm2_getpivot', badge: '4', title: 'Live GETPIVOTDATA Tester', targetSelector: '#moduleSpecialStage', whatItIs: 'Demonstrates =IFERROR(GETPIVOTDATA(...), 0) pulling exact Quarter totals safely by field name instead of fragile cell rows.', whatToTry: 'Pick a Quarter in the live GETPIVOTDATA tester below, then filter to a DIFFERENT Quarter in the Slicer — watch IFERROR return ₦0 safely instead of #REF!!', howInExcel: 'Type =, click a Pivot cell, replace hardcoded "Q1" with cell $D46, and wrap inside IFERROR(..., 0) (Lesson 8).' }
    ],
    mod3: [
      { id: 'm3_timeline', badge: '1', title: '12-Month Timeline Scrubber', targetSelector: '#moduleSpecialStage', whatItIs: 'Simulates Excel\'s chronological Timeline Slicer letting executives inspect any custom month range from Jan to Dec 2026.', whatToTry: 'Change the "From Month" and "To Month" dropdowns (e.g., Apr -> Sep) and watch every KPI, chart & target bar slice chronologically!', howInExcel: 'Click inside PivotTable -> PivotTable Analyze -> Insert Timeline -> select Date -> wire Report Connections (Lesson 10).' },
      { id: 'm3_title', badge: '2', title: 'Dynamic Formula Bar (fx)', targetSelector: '.formula-bar-display', whatItIs: 'Auto-rewrites the dashboard headline and ₦ total whenever you change any Slicer or Month range.', whatToTry: 'Click "Retail" or click any bar in the Channel chart and watch the purple Formula Bar rewrite itself live!', howInExcel: 'Build a text formula with & and TEXT(B4,"₦#,##0"), then link your Chart Title via the Formula Bar (Lesson 11).' },
      { id: 'm3_spark', badge: '3', title: 'In-Cell Sparklines & Data Bars', targetSelector: '#moduleSpecialStage', whatItIs: 'Micro Q1->Q4 line sparklines tucked right inside table cells (Green dot = High Point, Red dot = Low Point) paired with 0-to-1 Data Bars.', whatToTry: 'Inspect the Division Sparkline Matrix below — spot Enterprise & Retail\'s Q3 dip (red dot) and Q4 surge (green dot) instantly!', howInExcel: 'Insert -> Sparklines -> Line -> check High Point & Low Point; Data Bars -> Manage Rules -> Min=0, Max=1 (Lesson 12).' },
      { id: 'm3_dl', badge: '4', title: 'Module 3 Excel (.xlsx)', targetSelector: '#dashActionStrip', whatItIs: 'Downloads Module3_Slicers_Timelines_Sparklines_Workshop.xlsx featuring a real 12-Month Jan-Dec Line Chart, Dynamic Title, Data Bars & Sparkline Matrix!', whatToTry: 'Click "Download Module 3 Excel (.xlsx)" and open Interactive_Visuals_Dash in Excel!', howInExcel: 'Follow Module3_Guide to add Sparklines in H32:H34 and inspect the 12-Month Line Chart.' }
    ],
    mod4: [
      { id: 'm4_nav', badge: '1', title: 'App-Style Navigation Menu', targetSelector: '#moduleLabFeatureBar', whatItIs: 'Hyperlinked sheet tabs turn a multi-tab Excel workbook into a clean web-like application with zero VBA macros.', whatToTry: 'Click between "Executive Overview", "Calc Engine", and "Raw Data" tabs in the Module 4 menu bar below!', howInExcel: 'Insert Rounded Rectangle buttons -> press Ctrl + K -> Place in This Document -> Target Sheet A1 (Lesson 13).' },
      { id: 'm4_metric', badge: '2', title: 'Form Control Metric Switcher', targetSelector: '#moduleLabFeatureBar', whatItIs: 'Radio buttons (Option Buttons) linked to CHOOSE($B$1, Revenue, Gross Profit, Clients) swap the metric inside ONE chart!', whatToTry: 'Click between "Revenue (₦)", "Gross Profit (₦)", and "Active Clients" radio buttons — watch the Channel Bar Chart morph live!', howInExcel: 'Developer -> Insert -> Form Controls -> Option Button -> Cell Link $B$1 -> drive chart with =CHOOSE($B$1,...) (Lesson 14).' },
      { id: 'm4_protect', badge: '3', title: 'Sheet Protection Simulator', targetSelector: '#moduleLabFeatureBar', whatItIs: 'Shows how protecting Executive_Dashboard blocks accidental formula edits while keeping Slicers & Metric Switchers 100% clickable.', whatToTry: 'Toggle "🔒 Protected Mode" ON — notice Simulate New Sale/editing locks while Quarter, Division & Metric controls keep working!', howInExcel: 'Unlock D5/H5/L5 (Ctrl+1 -> Protection -> Uncheck Locked) -> Review -> Protect Sheet -> allow PivotTables & Objects (Lesson 15).' },
      { id: 'm4_dl', badge: '4', title: 'Module 4 Capstone (.xlsx)', targetSelector: '#dashActionStrip', whatItIs: 'Downloads Module4_Complete_Executive_Capstone_Dashboard.xlsx with 3 Dropdowns (including live Metric Switcher L5), 3 Native Charts & 100-pt Rubric!', whatToTry: 'Download and test changing cell L5 in Excel between Revenue, Gross Profit, and Clients!', howInExcel: 'Complete all 4 sections on Capstone_Rubric_Checklist (>=80/100) to claim your verified certificate (Lesson 16).' }
    ]
  };

  // 3. Download Module-Specific Real Visual Excel (.xlsx) & CSV
  function rowsToCsv(rows) {
    const header = 'Txn_ID,Date,Quarter,Month,Division,Channel,Revenue_NGN,Cost_NGN,Gross_Profit_NGN,Margin_Pct,Clients,CSAT,Target_NGN';
    const body = rows.map(function (r) {
      const gp = r.revenue - r.cost;
      const m = r.revenue > 0 ? ((gp / r.revenue) * 100).toFixed(1) : '0.0';
      return [
        r.id, r.date, r.quarter, r.month, r.division, '"' + String(r.channel).replace(/"/g, '""') + '"',
        r.revenue, r.cost, gp, m, r.clients, r.csat, r.target
      ].join(',');
    });
    return [header].concat(body).join('\n');
  }

  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function downloadDatasetCsv(rows, fileBase, moduleKey) {
    const ds = MODULE_DATASETS[moduleKey || 'mod4'] || MODULE_DATASETS.mod4;
    const subset = (ds.rowLimit && rows.length > ds.rowLimit) ? rows.slice(0, ds.rowLimit) : rows;
    const csv = rowsToCsv(subset);
    const fname = (fileBase || ds.fileBase) + '_Dataset.csv';
    downloadBlob(fname, new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    if (window.GreachToast) window.GreachToast('Downloaded Module ' + ds.moduleNum + ' CSV dataset: ' + fname + ' (' + subset.length + ' rows)', 'success');
  }

  function downloadWorkingExcelWorkbook(rows, options) {
    const opts = options || {};
    const modKey = opts.moduleKey || 'mod4';
    const ds = MODULE_DATASETS[modKey] || MODULE_DATASETS.mod4;
    const xlsxName = ds.xlsxFile;
    const templateUrl = 'downloads/' + xlsxName;
    const a = document.createElement('a');
    a.href = templateUrl;
    a.download = xlsxName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (window.GreachToast) {
      window.GreachToast('Downloading ' + xlsxName + ' (Module ' + ds.moduleNum + ' visual Excel workbook)!', 'success');
    }
  }

  // 4. Deep, Simple, Self-Paced 16-Lesson Curriculum (Modules 1-4)
  const CURRICULUM = [
    {
      module: 'Module 1: Dashboard UI/UX & Executive Layout',
      tag: 'MODULE 1 • UI/UX ARCHITECTURE',
      datasetKey: 'mod1',
      lessons: [
        {
          id: 'DASH_L1',
          title: '1. What Is an Excel Dashboard? (The 5-Second Rule)',
          duration: '15 min self-paced',
          concept: 'Think of a car dashboard. While you are driving, you do NOT open the car engine hood to count sparks or read raw oil pressure logs — you simply glance at the speedometer and fuel gauge for 2 seconds and immediately know if everything is safe.\n\nAn Excel Dashboard works the exact same way for a business! Instead of sending your boss a messy spreadsheet with 5,000 rows of raw sales records, an Excel Dashboard summarizes all those rows into ONE clean, visual page showing the most important numbers (KPIs), charts, and clickable filter buttons (Slicers).\n\nThe Golden Rule of professional dashboard design is called the "5-Second Rule": when a manager opens your Excel file, they should understand the health of the business in 5 seconds or less — without scrolling down 100 rows or squinting at tiny tables.',
          glossary: [
            { term: 'KPI (Key Performance Indicator)', meaning: 'A single big headline number that tells you if the business is winning or losing — like Total Revenue (₦79.8M) or Profit Margin (38.9%).' },
            { term: 'Slicer', meaning: 'A clickable button on your dashboard (like "Q1", "Q2", "Retail", or "Enterprise") that filters every chart and number at the same time.' },
            { term: 'Z-Pattern / Inverted Pyramid', meaning: 'Putting the big summary numbers at the TOP, the charts in the MIDDLE, and any detailed breakdown at the BOTTOM — matching how human eyes naturally scan a screen.' },
            { term: 'Target / Benchmark', meaning: 'The goal the company wanted to hit (for example, ₦20M in Q3). A number like ₦19.7M means nothing until you compare it against its Target!' }
          ],
          whyItMatters: 'Click the "View How It Looks" button at the top of this page to inspect our finished Executive Scorecard. Notice how your eyes go straight to the 4 KPI boxes at the top (Revenue, Profit Margin, Active Clients, Customer Satisfaction), then drop down to see which Channel earned the most money and which Quarter missed its Target (Q3). That clean story is what makes companies pay analysts top salaries to build Excel dashboards!',
          excelSteps: [
            { title: 'Download and open the real Excel Dashboard Template (.xlsx)', detail: 'Click the green "Download Excel Dashboard (.xlsx)" button below and open the file in Microsoft Excel. If Excel shows a yellow security bar at the top saying "Enable Editing", click it so all live formulas activate.', result: 'You will see a real, styled visual dashboard tab called Executive_Dashboard with 4 colored KPI cards and 3 charts — NOT plain text!' },
            { title: 'Test the interactive filters inside Excel', detail: 'On the Executive_Dashboard sheet, click cell D5 (next to SELECT QUARTER) and click the little dropdown arrow to pick "Q3". Next, click cell H5 (next to SELECT DIVISION) and pick "Retail".', result: 'Watch all 4 KPI cards, the Channel Bar Chart, and the Quarterly Scorecard recalculate automatically in less than 1 second.' },
            { title: 'Inspect the 3 Zones of the 5-Second Layout', detail: 'Look at how the sheet is divided from top to bottom: Zone 1 (Rows 2–5) holds the Title & Filters; Zone 2 (Rows 7–10) holds the 4 KPI Cards; Zone 3 (Rows 12–42) holds the 3 visual Charts and Target Scorecard.', result: 'Notice the entire dashboard fits cleanly without clutter and answers "How much did we sell?", "Which channel won?", and "Did we hit target?" in 5 seconds.' },
            { title: 'Plan your own dashboard on paper before touching charts', detail: 'Open a blank Excel sheet (or notebook) and write down 3 business questions your manager actually asks every Monday (e.g. Total Sales vs Goal, Top Sales Channel, Best/Worst Quarter). Never add a chart unless it answers a real question!', result: 'You now have a clear 3-zone blueprint before writing a single formula.' },
            { title: 'Flip to "View How It Looks" right here in the studio', detail: 'Scroll to the top of this lesson and click the "View How It Looks (Live Dashboard)" button. Click through the 6 numbered Guided Walkthrough buttons to see what every element stands for.', result: 'You can now clearly explain every single part of an Executive Excel Dashboard.' }
          ],
          formula: '// 5-Second Dashboard Layout Blueprint (Top to Bottom):\n// Zone 1 (Rows  2–5)  : Title Banner + Clickable Filters / Slicers\n// Zone 2 (Rows  7–10) : 4 Big KPI Cards (Revenue | Margin % | Clients | CSAT)\n// Zone 3 (Rows 12–28) : Main Visuals (Channel Bar Chart | Quarterly Actual vs Target)\n// Zone 4 (Rows 30–42) : Supporting Visual + Target Scorecard with Data Bars',
          formulaBreakdown: [
            'Zone 1 gives context immediately so viewers know WHICH quarter and division they are looking at.',
            'Zone 2 puts the 4 headline KPIs front and center in large bold text (20pt+).',
            'Zone 3 explains WHY the KPIs look that way using clean 2D bar and column charts.'
          ],
          proTip: 'Use the "5-Second Friend Test": show your finished Excel dashboard to someone for 5 seconds, close the screen, and ask "What stood out most?" If they say "I don\'t know, there were too many boxes", remove extra charts and enlarge your KPI numbers.',
          commonMistake: 'Dumping raw data tables, 10 different charts, and spinning 3D pie charts onto one tab. Executives never read crowded spreadsheets — simplicity is what looks senior and expensive.',
          practiceTask: 'Download the .xlsx template below, open it in Microsoft Excel, change cell D5 to "Q3" and H5 to "Retail", and write down the exact Total Revenue and Gross Profit Margin shown on your screen.',
          quiz: {
            q: 'What is the primary objective of an Executive Dashboard?',
            options: ['To display high-level strategic metrics at a glance within 5 seconds', 'To show thousands of raw rows of numbers', 'To animate spinning 3D charts', 'To print long PDF booklets'],
            correctIndex: 0,
            explanation: 'Executive dashboards summarize thousands of raw rows into clean KPIs and focused charts so leaders grasp business health in 5 seconds.'
          }
        },
        {
          id: 'DASH_L2',
          title: '2. How to Make Excel Look Like a Real App (Gridlines, Canvas & Cards)',
          duration: '18 min self-paced',
          concept: 'Have you ever wondered why some Excel dashboards look like sleek modern web software while others look like boring accounting homework? The secret is NOT magic coding — it is 4 simple visual formatting tricks inside Excel!\n\nFirst, you turn OFF Excel\'s default gray gridlines so the background stops looking like graph paper. Second, you paint the whole sheet a soft light-gray canvas color (#F1F5F9). Third, you create crisp white rectangular "cards" on top of that gray canvas so each metric has its own clean home. Fourth, you align every card and chart using uniform column widths and narrow spacer columns — just like a magazine layout!',
          glossary: [
            { term: 'Gridlines', meaning: 'The faint gray cell outlines Excel shows by default. Great while editing raw numbers, ugly on a finished executive dashboard.' },
            { term: 'Canvas Background', meaning: 'A very soft light-gray fill (#F1F5F9) applied to the whole dashboard sheet so crisp white KPI cards and white charts pop off the screen.' },
            { term: 'Spacer Column', meaning: 'A skinny empty column (Width = 2.5) placed between two cards so they have neat breathing room instead of touching each other.' },
            { term: 'Alt-Snapping', meaning: 'Holding down the ALT key on your keyboard while dragging or resizing a chart or shape in Excel — it snaps cleanly to exact cell borders!' }
          ],
          whyItMatters: 'Even if two analysts calculate the exact same revenue number, the analyst who hides gridlines, uses soft gray canvas spacing, and aligns every card cleanly with Hold-Alt snapping gets promoted and trusted with boardroom presentations.',
          excelSteps: [
            { title: 'Create a fresh dashboard sheet & hide Gridlines', detail: 'In Microsoft Excel, click the "+" icon at the bottom to add a new sheet and double-click its tab to rename it "My_Dashboard". Now click the "View" tab on the top Ribbon and UNCHECK the box labeled "Gridlines".', result: 'All faint gray cell lines disappear, leaving a pure blank white sheet.' },
            { title: 'Paint the soft slate-gray canvas background', detail: 'Press Ctrl + A (selects the entire sheet). Go to Home tab -> Fill Color (paint bucket icon) -> More Colors -> Custom -> type Hex #F1F5F9 (or Red 241, Green 245, Blue 249) and click OK.', result: 'Your worksheet now has a calm, modern light-gray software background.' },
            { title: 'Set up your 12-column spacing grid with skinny spacers', detail: 'Click Column A -> set Width to 3 (left margin). Select Columns B, C, D -> right-click -> Column Width -> 13 (this will hold KPI Card 1). Click Column E -> set Width to 2.5 (spacer!). Repeat: F–H = 13, I = 2.5, J–L = 13, M = 2.5, N–P = 13.', result: 'You now have 4 identical card zones separated by neat, even gaps — the exact grid used in our downloadable template!' },
            { title: 'Draw the Top Navy Executive Banner', detail: 'Select cells B2:P3 -> Home tab -> Fill Color -> Custom Hex #0A0A5E (Deep Navy). Select B2:P2 -> Merge & Center -> Left Align -> Font Size 16, Bold, White -> type "EXECUTIVE PERFORMANCE SCORECARD".', result: 'A crisp dark-navy header bar anchors the top of your dashboard.' },
            { title: 'Create crisp white KPI card containers', detail: 'Option A (Cell Cards): Select B8:D10 -> Fill White (#FFFFFF) -> apply thin light-gray Outside Borders, and paint row B7:D7 Indigo (#4F46E5) as a sleek top accent bar! Option B (Shape Cards): Insert -> Shapes -> Rectangle: Rounded Corners -> Fill White -> Outline Light Gray -> hold ALT while dragging to snap perfectly over B7:D10.', result: 'Your white cards pop cleanly off the light-gray canvas with zero messy overlap.' },
            { title: 'Align multiple shapes/charts in 2 clicks', detail: 'If using shapes or charts, hold Ctrl and click all 4 cards -> Shape Format tab -> Align -> "Align Top" -> then Align -> "Distribute Horizontally".', result: 'Every card sits at the exact same pixel height with mathematically equal spacing.' }
          ],
          formula: '// Exact Hex Color Codes for a Modern Executive Excel Canvas:\n// Sheet Background Canvas : #F1F5F9 (Soft Cool Slate Gray)\n// Executive Top Banner    : #0A0A5E (Deep Greach Navy)\n// KPI Card Background     : #FFFFFF (Pure White) + Thin Border #CBD5E1\n// Primary Accent Strip    : #4F46E5 (Indigo) or #107C41 (Excel Green)',
          formulaBreakdown: [
            'View -> Uncheck Gridlines removes spreadsheet clutter instantly.',
            'Holding ALT while moving/resizing any chart or shape locks it cleanly onto your column grid.',
            'Using Column Width = 2.5 spacer columns stops cards from colliding without needing awkward manual margins.'
          ],
          proTip: 'Open our downloaded Greach_Executive_Dashboard_Template.xlsx and turn Gridlines ON temporarily (View -> Gridlines) just to peek behind the curtain — you will immediately see how Columns E, I, and M act as skinny 2.5-width spacers between the 4 cards!',
          commonMistake: 'Leaving default gray gridlines ON and putting raw white charts directly on a white sheet with zero margins — everything blurs together with no visual structure.',
          practiceTask: 'Create a blank tab in Excel, turn off Gridlines, fill the canvas #F1F5F9, set up Columns B–P with 2.5-width spacers on E, I, and M, and draw your Navy banner + 4 white card boxes.',
          quiz: {
            q: 'Why should default Excel gridlines be unchecked on an executive dashboard sheet?',
            options: ['To give the dashboard a polished, professional software application look', 'To reduce Excel file size', 'To disable cell editing', 'To speed up formula calculation'],
            correctIndex: 0,
            explanation: 'Hiding Excel gridlines removes visual noise so your white KPI cards and charts stand out like a modern business application.'
          }
        },
        {
          id: 'DASH_L3',
          title: '3. Choosing Professional Colors That Tell a Story (The 60-30-10 Rule)',
          duration: '14 min self-paced',
          concept: 'Beginners often make every single bar on a chart a different color — red, yellow, purple, orange, pink — thinking it looks "colorful." In business analytics, rainbow charts actually HURT readability because the reader\'s brain has to ask: "Wait, why is Online Portal green and Affiliates purple? Does purple mean bad?"\n\nSenior analysts follow the 60-30-10 Color Rule:\n• 60% Neutral Canvas (Soft Gray background + White cards + Dark Slate text so eyes stay relaxed).\n• 30% Brand Structure Color (One main color like Deep Navy or Indigo for headers and regular chart bars).\n• 10% Signal / Alert Color (Emerald Green ONLY when a target is met or exceeded; Amber for caution; Crimson Red ONLY when a metric missed target or needs urgent action).',
          glossary: [
            { term: '60-30-10 Color Rule', meaning: '60% calm neutral background, 30% main company brand color, 10% bright status colors (Green = Good, Red = Alert).' },
            { term: 'Semantic Color', meaning: 'Using colors that carry universal meaning — Green for positive growth/on-target, Red for negative variance/missed target.' },
            { term: 'Custom Number Format', meaning: 'An Excel formatting code (under Ctrl + 1 -> Custom) that automatically colors positive percentages Green with ▲ and negative percentages Red with ▼!' }
          ],
          whyItMatters: 'Look at our live dashboard under "View How It Looks": every normal channel bar uses ONE consistent Indigo color, while the Quarterly Target bars turn Green (>=100%) or Amber/Red (<100%). Your eye spots the Q3 problem in under 1 second!',
          excelSteps: [
            { title: 'Pick ONE primary brand color for all normal charts', detail: 'In Excel, click your "Revenue by Channel" bar chart -> click once on any bar to select all bars -> right-click -> Format Data Series -> Fill & Line (paint bucket) -> Solid Fill -> choose Indigo (#4F46E5) or Navy (#0A0A5E).', result: 'All 5 channel bars share one crisp, unified brand color — zero rainbow distraction.' },
            { title: 'Use a muted neutral gray for benchmark/target comparison bars', detail: 'On your "Actual vs Target" clustered column chart, color the Actual Revenue series bright Emerald (#10B981) or Indigo (#4F46E5), and color the Target series soft Slate Gray (#94A3B8).', result: 'Actual performance immediately pops forward while the Target bar stays politely in the background for comparison.' },
            { title: 'Make positive & negative variances auto-color with Custom Formatting', detail: 'Select any Variance % cell (for example, +5.8% or -8.7%). Press Ctrl + 1 to open Format Cells -> Number tab -> click "Custom" at the bottom -> paste this exact code into the Type box: [Color10]+0.0% "▲";[Red]-0.0% "▼";0.0% "—"', result: 'Positive numbers automatically turn Green with an up triangle (▲ +5.8%), and negative numbers automatically turn Red with a down triangle (▼ -8.7%)!' },
            { title: 'Add Conditional Formatting to Status or % Achieved cells', detail: 'Select your % Achieved cells (e.g., N32:N35 in our template) -> Home tab -> Conditional Formatting -> Highlight Cells Rules -> Less Than -> type 1 (which means 100%) -> select Light Red Fill with Dark Red Text -> OK.', result: 'Any quarter that misses 100% of target automatically highlights itself in soft red — zero manual recoloring next month!' },
            { title: 'Save your brand palette as a reusable Excel Theme', detail: 'Go to Page Layout tab -> Colors -> Customize Colors -> set Accent 1 to #4F46E5 and Accent 2 to #10B981 -> name it "Greach Brand" -> Save.', result: 'Every new chart or PivotTable you insert in the future automatically matches your executive palette.' }
          ],
          formula: '// Auto-Colored Up/Down Variance Format (Ctrl + 1 -> Custom -> Type):\n[Color10]+0.0% "▲";[Red]-0.0% "▼";0.0% "—"',
          formulaBreakdown: [
            'Excel Custom Formats have 3 sections separated by semicolons (;): [Positive];[Negative];[Zero].',
            '[Color10]+0.0% "▲" makes positive percentages Dark Green with a plus sign and up arrow.',
            '[Red]-0.0% "▼" makes negative percentages Red with a minus sign and down arrow.',
            '0.0% "—" displays exact zero cleanly with a neutral dash.'
          ],
          proTip: 'Never use bright yellow text on a white card or dark blue text on a black card — always check that your numbers are crystal-clear from 6 feet away (as if projected in a meeting room).',
          commonMistake: 'Checking "Vary colors by point" on a standard bar chart or coloring every KPI card a completely different neon background color (bright green card, bright red card, bright orange card). Keep cards WHITE and put color ONLY in the thin top accent bar and status text!',
          practiceTask: 'Open our downloaded .xlsx template, select the Variance column (O32:O35) on Executive_Dashboard, press Ctrl + 1 -> Custom, and apply green/red currency formatting: [Color10]+"₦"#,##0;[Red]-"₦"#,##0;"₦"0.',
          quiz: {
            q: 'In dashboard design, what should vibrant accent colors (like Red or Emerald) be reserved for?',
            options: ['Alerts, target thresholds, and focal KPI callouts', 'Every column in a table', 'Header backgrounds only', 'Random chart bars'],
            correctIndex: 0,
            explanation: 'Reserving green and red strictly for goal status and alerts lets executives spot problems in one glance.'
          }
        },
        {
          id: 'DASH_L4',
          title: '4. Building Dynamic KPI Cards That Update Automatically',
          duration: '20 min self-paced',
          concept: 'Look closely at the 4 big KPI boxes at the top of our Executive Scorecard (click "View How It Looks" if you want to peek!). Every great KPI card has 4 parts stacked cleanly from top to bottom:\n1. Metric Title (small gray uppercase text: "TOTAL REVENUE GENERATED")\n2. Hero Number (huge bold 20pt–24pt number: "₦79,780,000")\n3. Context / Comparison Line ("▲ +4.6% vs ₦76.3M Target")\n4. Thin colored top strip to visually anchor the card.\n\nHere is the #1 rule: NEVER type a static number inside a KPI card! Instead, calculate the number with a formula on your Calc_Pivots sheet, and LINK your KPI card directly to that cell so it updates automatically whenever filters or raw sales change.',
          glossary: [
            { term: 'Gross Profit Margin %', meaning: '(Revenue − Cost) ÷ Revenue. If you earn ₦100 and spend ₦60 to deliver it, your Gross Profit is ₦40 and your Margin is 40%.' },
            { term: 'CSAT (Customer Satisfaction)', meaning: 'Average customer rating out of 5.0 stars — proves you are not sacrificing service quality just to chase sales.' },
            { term: 'Linked Text Box', meaning: 'An Excel Text Box connected to a formula cell via the top Formula Bar (=Calc_Pivots!B4) so the text inside changes live.' }
          ],
          whyItMatters: 'If you manually type "₦79,780,000" into a box, next week when Q1 sales grow you will forget to update it and present WRONG numbers to your boss. Linking KPI cards to formulas makes your dashboard 100% live and mistake-proof.',
          excelSteps: [
            { title: 'Inspect the KPI formula cells on Calc_Pivots first', detail: 'Open our downloaded .xlsx template and click the "Calc_Pivots" tab. Click cell B4 (Total Revenue), B6 (Gross Profit Margin), B7 (Active Clients), and B8 (Average CSAT). Look in the top Formula Bar to see the live SUMIFS / AVERAGEIFS formulas.', result: 'You see exactly where every KPI card gets its live number from.' },
            { title: 'Method 1 (Cell-Based KPI Cards — easiest & cleanest!)', detail: 'Just like our downloaded template: merge B9:D9 on Executive_Dashboard, type =Calc_Pivots!B4 and press Enter. Set Font Size = 20, Bold, Number Format = "₦"#,##0. In B10:D10 directly beneath it, type =Calc_Pivots!C4 to show the live ▲/▼ variance message!', result: 'Your cell-based KPI card updates immediately whenever you change D5 (Quarter) or H5 (Division).' },
            { title: 'Method 2 (Floating Shape KPI Cards — when you want rounded corners!)', detail: 'Go to Insert tab -> Shapes -> Rectangle: Rounded Corners and draw your white card container. Next, go to Insert -> Text Box and draw a Text Box inside the middle of the card.', result: 'You now have a sleek rounded card ready to hold a live number.' },
            { title: 'Link the Text Box using the Formula Bar (CRITICAL TRICK!)', detail: 'Click ONCE on the outer border line of your Text Box (make sure the typing cursor is NOT blinking inside!). Now click inside the Excel Formula Bar at the top of the screen, type =Calc_Pivots!B4 and press Enter!', result: 'The live ₦79,780,000 value pops straight into your rounded Text Box!' },
            { title: 'Remove the Text Box border & Group your KPI Card', detail: 'Select the Text Box -> Shape Format -> Shape Fill: No Fill, Shape Outline: No Outline -> set Font 22pt Bold. Repeat for the Title and Variance Text Boxes. Finally, hold Ctrl, click the card + all 3 text boxes -> Shape Format -> Group (Ctrl + G).', result: 'All 4 elements now move together as one clean, professional KPI widget!' }
          ],
          formula: '// Cell Formula for Dynamic Variance Badge (Calc_Pivots!C4):\n=IF(B4>=B5, "▲ +" & TEXT(IFERROR((B4-B5)/B5,0),"0.0%") & " vs Target", "▼ " & TEXT(IFERROR((B4-B5)/B5,0),"0.0%") & " vs Target")',
          formulaBreakdown: [
            'IF(B4>=B5, ...) checks whether Actual Revenue (B4) met or beat Target Revenue (B5).',
            '(B4-B5)/B5 calculates the percentage difference above or below target.',
            'IFERROR(..., 0) prevents ugly #DIV/0! errors if Target is ever zero.',
            'TEXT(..., "0.0%") formats the decimal (e.g. 0.046) nicely as "4.6%" inside the text sentence.'
          ],
          proTip: 'Remember: an Excel Shape or Text Box can ONLY link to a single cell reference like =Calc_Pivots!B4 — it CANNOT run =SUM(...) directly inside the shape. Always put the formula in a cell on Calc_Pivots first, then point the shape to that cell!',
          commonMistake: 'Typing "=Calc_Pivots!B4" INSIDE the Text Box instead of clicking the outer border and typing in the top Formula Bar. If it literally displays the text "=Calc_Pivots!B4", delete it, click the outer edge of the box, and type it in the Formula Bar instead.',
          practiceTask: 'In our downloaded .xlsx file, add a 5th floating rounded KPI card on Executive_Dashboard linked to Calc_Pivots!B5 (Total Revenue Target), then switch cell D5 between Q1, Q2, Q3, and Q4 to watch it update live!',
          quiz: {
            q: 'What 4 elements constitute a best-practice KPI Card?',
            options: ['Title, Primary Big Number, Benchmark Target, and Trend Indicator', 'Name, Address, Phone, Email', 'Picture, Logo, Timestamp, Signature', 'Column A, B, C, D'],
            correctIndex: 0,
            explanation: 'A complete KPI card pairs a clear title and bold primary value with target/trend context so leaders immediately know whether performance is strong or weak.'
          }
        }
      ]
    },
    {
      module: 'Module 2: Data Modeling & Pivot Table Engines',
      tag: 'MODULE 2 • PIVOT ENGINES',
      datasetKey: 'mod2',
      lessons: [
        {
          id: 'DASH_L5',
          title: '5. The Three-Layer Dashboard Architecture (How Pros Organize Workbooks)',
          duration: '15 min self-paced',
          concept: 'Imagine a great restaurant. Customers sit in a clean, beautiful dining room (Layer 3). Behind the swinging doors is the kitchen where chefs chop, cook, and plate the food (Layer 2). In the back is the cold storage room where raw ingredients arrive in boxes (Layer 1).\n\nProfessional Excel dashboards work the EXACT same way using 3 separate worksheet tabs:\n• Layer 1 — Raw_Data (Cold Storage): Holds your raw transaction rows untouched. Zero charts, zero fancy colors, zero manual totals.\n• Layer 2 — Calc_Pivots (The Kitchen): Holds your PivotTables, SUMIFS summary tables, and helper formulas. Charts read ONLY from here!\n• Layer 3 — Executive_Dashboard (The Dining Room): Holds ONLY your KPI cards, clean charts, and clickable Slicers/Dropdowns.',
          glossary: [
            { term: 'Tabular Data (Layer 1)', meaning: 'A clean flat table where Row 1 has unique column headers, every row below is ONE transaction, and there are ZERO blank rows or merged cells.' },
            { term: 'Calculation Layer (Layer 2)', meaning: 'A dedicated middle sheet (Calc_Pivots) that summarizes raw data into small tables so charts and KPI cards stay clean and fast.' },
            { term: 'Presentation Layer (Layer 3)', meaning: 'The Executive_Dashboard sheet your boss actually views — free of raw data clutter.' }
          ],
          whyItMatters: 'When next month\'s 200 new sales arrive, you NEVER rebuild your dashboard! You simply paste the new rows at the bottom of Raw_Data and click Data -> Refresh All. Because all 3 layers are cleanly separated, your entire dashboard updates in 1 second with zero broken layouts.',
          excelSteps: [
            { title: 'Inspect the 3 color-coded tabs in our downloaded workbook', detail: 'Open Greach_Executive_Dashboard_Template.xlsx and look at the bottom worksheet tabs: Executive_Dashboard (Navy), Calc_Pivots (Amber), and Raw_Data (Blue).', result: 'You can visually tell at a glance which sheet is Data, which is Calculations, and which is Presentation.' },
            { title: 'Audit Layer 1 (Raw_Data) for clean tabular rules', detail: 'Click the Raw_Data tab. Notice Row 1 has clear single-row headers (Txn_ID, Date, Quarter, Month, Division, Channel, Revenue_NGN...), there are NO blank rows in the middle, NO merged headers, and NO "Grand Total" row typed at the bottom.', result: 'Clean tabular data guarantees PivotTables and SUMIFS work with zero errors.' },
            { title: 'Trace a number from Layer 1 -> Layer 2 -> Layer 3', detail: 'Click cell B9 on Executive_Dashboard (=Calc_Pivots!B4). Now switch to Calc_Pivots and click cell B4 (=SUMIFS(Raw_Data!$G$2:$G$37, ...)).', result: 'You just traced the exact 3-layer flow: Raw_Data feeds Calc_Pivots, and Calc_Pivots feeds Executive_Dashboard!' },
            { title: 'Color-code your own workbook tabs', detail: 'Right-click any worksheet tab at the bottom of Excel -> hover over "Tab Color" -> assign Blue to Raw_Data, Amber/Orange to Calc_Pivots, and Navy/Green to Executive_Dashboard.', result: 'Anyone who opens your file immediately understands its professional structure.' },
            { title: 'Optional: Hide the kitchen before sending to executives', detail: 'Once your dashboard is 100% tested, you can right-click the Calc_Pivots tab -> click "Hide". All formulas and charts continue working seamlessly while managers see a tidy, distraction-free workbook! (Right-click any tab -> Unhide to bring it back anytime.)', result: 'Your workbook looks like a clean executive product.' }
          ],
          formula: '// The 3-Layer Data Flow Rule:\n// [Raw_Data (Layer 1)]  --->  [Calc_Pivots (Layer 2)]  --->  [Executive_Dashboard (Layer 3)]\n//   Paste new rows here         Pivots & SUMIFS live here       KPIs, Charts & Slicers live here',
          formulaBreakdown: [
            'Never put charts directly on Raw_Data — sorting or filtering raw rows will squash your charts.',
            'Never type formulas directly inside raw data subtotals — PivotTables handle subtotals automatically.',
            'Always leave 3+ empty columns between PivotTables on Calc_Pivots so they never overlap when expanding.'
          ],
          proTip: 'In Excel interviews and portfolio reviews, the VERY FIRST thing a hiring manager checks when opening your .xlsx file is your bottom worksheet tabs. Seeing cleanly named Raw_Data, Calc_Pivots, and Executive_Dashboard tabs immediately proves you were trained properly!',
          commonMistake: 'Putting a "Total" row at the bottom of Raw_Data — when you build a PivotTable on it, Excel counts the Total row as another sale and DOUBLES your company revenue!',
          practiceTask: 'Open our downloaded workbook, trace cell K32 (Q1 Actual Revenue on Executive_Dashboard) back to Calc_Pivots and Raw_Data, and verify there is NO manual Total row inside Raw_Data.',
          quiz: {
            q: 'Why should the Calculation layer be kept separate from the Presentation Dashboard sheet?',
            options: ['To maintain clean layout architecture and protect formulas from accidental tampering', 'Because Excel crashes otherwise', 'To make files larger', 'To enable macros'],
            correctIndex: 0,
            explanation: 'Separating Raw Data, Calculations, and Presentation lets you refresh data safely without breaking dashboard visuals or exposing messy formulas.'
          }
        },
        {
          id: 'DASH_L6',
          title: '6. Converting Raw Ranges into Auto-Expanding Excel Tables (Ctrl + T)',
          duration: '15 min self-paced',
          concept: 'Here is a silent mistake that breaks 80% of beginner dashboards: you build a PivotTable pointing at Raw_Data!A1:M37. Next month, you paste 50 new rows into Rows 38–87 and click Refresh — and NOTHING changes! Why? Because Excel is still only looking at Row 1 to Row 37!\n\nThe permanent fix takes 3 seconds: convert your raw range into an official Excel Table using Ctrl + T. An Excel Table is a smart, self-expanding container. Whenever you paste new rows at the bottom, the Table automatically stretches to include them, automatically copies your Profit & Margin formulas down into the new rows, and automatically feeds them into every PivotTable when you click Refresh All!',
          glossary: [
            { term: 'Excel Table (Ctrl + T)', meaning: 'A special smart data container in Excel (NOT just colored borders!) that auto-expands when new rows are added.' },
            { term: 'Table Name (tbl_Sales)', meaning: 'A clean custom name you give your Excel Table under the Table Design tab so formulas are easy to read.' },
            { term: 'Structured Reference', meaning: 'Writing readable column names like SUM(tbl_Sales[Revenue_NGN]) instead of cryptic cell addresses like SUM(G2:G37).' }
          ],
          whyItMatters: 'With an Excel Table (tbl_Sales), updating your monthly executive dashboard drops from 45 minutes of fixing broken ranges down to 10 seconds: Paste new rows -> Click Refresh All -> Done!',
          excelSteps: [
            { title: 'Inspect tbl_Sales in our downloaded workbook', detail: 'Open Greach_Executive_Dashboard_Template.xlsx and click cell A2 on the Raw_Data tab. Look at the top Ribbon — a special tab called "Table Design" appears on the far right! Click it and check the top-left "Table Name" box: it says tbl_Sales.', result: 'You can verify anytime whether data is a real Excel Table by seeing if the "Table Design" tab appears when you click inside it.' },
            { title: 'How to convert ANY raw CSV/range into an Excel Table yourself', detail: 'Download our Practice CSV, open it in Excel, click ANY single cell inside the data (e.g., A1), and press Ctrl + T on your keyboard (or go to Insert -> Table).', result: 'A small "Create Table" popup opens with marching ants outlining all your data.' },
            { title: 'Confirm headers & name your table cleanly', detail: 'Make sure "My table has headers" IS CHECKED -> click OK. Now click the "Table Design" tab -> click the top-left Table Name box -> replace "Table1" with "tbl_Sales" (no spaces!) and press Enter.', result: 'Your data gets crisp banded rows, filter dropdowns, and a permanent smart name.' },
            { title: 'Test Auto-Expansion & Auto-Formula Copy live!', detail: 'On Raw_Data, scroll to the very first empty row right below the last row (Row 38). Type "TXN-410" in A38, "2026-09-30" in B38, "Q3" in C38, "Sep" in D38, "Retail" in E38, "Online Portal" in F38, 4500000 in G38, 2500000 in H38, 40 in K38, 4.9 in L38, 0 in M38.', result: 'Watch in amazement: the blue banded table border stretches down automatically AND Columns I (Gross_Profit = ₦2,000,000) and J (Margin = 44.4%) calculate themselves automatically!' },
            { title: 'Write a readable Structured Reference formula', detail: 'In any empty cell outside the table, type =SUM(tbl_Sales[Revenue_NGN]) and press Enter.', result: 'Excel immediately sums the entire Revenue column — and will keep summing Row 39, 40, and 10,000 automatically forever!' }
          ],
          formula: '// Structured Table Formulas (Auto-expand forever — zero range edits needed!):\n=SUM(tbl_Sales[Revenue_NGN])\n=SUMIFS(tbl_Sales[Revenue_NGN], tbl_Sales[Division], "Retail", tbl_Sales[Quarter], "Q3")',
          formulaBreakdown: [
            'tbl_Sales tells Excel to look inside the entire smart Table, no matter how many rows it grows to.',
            '[Revenue_NGN] tells Excel which exact column to add up — even if someone moves Column G to Column K later!',
            'No dollar signs ($G$2:$G$37) needed because Table column references are automatically locked.'
          ],
          proTip: 'Always start table names with "tbl_" (like tbl_Sales, tbl_Targets, tbl_Staff). When you type "=SUM(tbl" in any formula, Excel immediately lists all your tables in one neat popup!',
          commonMistake: 'Leaving a blank empty row between Row 37 and Row 39 when pasting new data — Excel only auto-expands a Table when new rows touch the bottom row with ZERO gap.',
          practiceTask: 'Add test row TXN-410 (Q3, Retail, ₦4,500,000) in Row 38 of Raw_Data in your downloaded workbook, confirm Columns I & J auto-fill, then delete Row 38 cleanly (Right-click row -> Delete -> Table Rows).',
          quiz: {
            q: 'What is the key advantage of using an Excel Table (Ctrl+T) as the dashboard data source?',
            options: ['It automatically expands to include new rows without needing to update Pivot range references', 'It locks the screen', 'It converts numbers to text', 'It adds passwords'],
            correctIndex: 0,
            explanation: 'Structured Excel Tables auto-expand their range boundaries when new rows are pasted below, keeping every PivotTable and formula current.'
          }
        },
        {
          id: 'DASH_L7',
          title: '7. Building Backend Summary PivotTables (The Zero-Code Engine)',
          duration: '22 min self-paced',
          concept: 'A PivotTable is Excel\'s built-in summarizing robot. Imagine having 10,000 sales transactions and wanting to know "Total Revenue by Channel" and "Total Revenue by Quarter" in 5 seconds without writing a single formula. You simply drag "Channel" into the Rows box and "Revenue_NGN" into the Values box — and Excel computes the exact summary table instantly!\n\nFor a real dashboard, you NEVER build one giant complicated PivotTable. Instead, you build 3 tiny, single-purpose PivotTables on your Calc_Pivots sheet — ONE PivotTable per chart/visual:\n• PT_Channel -> powers the Channel Bar Chart\n• PT_Quarter -> powers the Quarterly Actual vs Target Column Chart\n• PT_KPI -> powers your 4 Executive KPI Cards',
          glossary: [
            { term: 'PivotTable', meaning: 'An automatic summary engine in Excel that groups, sums, averages, and filters thousands of rows by dragging column names into Rows, Columns, and Values.' },
            { term: 'Pivot Cache', meaning: 'Excel\'s shared memory copy of your Raw_Data. When PivotTables share ONE cache (by copying/pasting Pivot 1), ONE Slicer can control all of them together!' },
            { term: 'Autofit Column Widths', meaning: 'An annoying default PivotTable setting that resizes your columns every time you click a Slicer. Always turn it OFF!' }
          ],
          whyItMatters: 'PivotTables let you connect clickable Excel Slicers and Timeline scrubbers with ZERO formulas and ZERO coding. Master this 5-minute workflow and you can build executive dashboards for any company in the world.',
          excelSteps: [
            { title: 'Insert PivotTable #1 (PT_Channel) in our practice sandbox', detail: 'Click inside tbl_Sales on Raw_Data -> Insert tab -> PivotTable -> verify Table/Range says "tbl_Sales" -> select "Existing Worksheet" -> click Calc_Pivots!A37 -> click OK.', result: 'An empty PivotTable placeholder appears at Calc_Pivots!A37 with the PivotTable Fields panel on the right.' },
            { title: 'Configure PT_Channel to rank Sales Channels highest to lowest', detail: 'In the right-hand Fields panel, drag "Channel" into ROWS and drag "Revenue_NGN" into VALUES. Right-click any revenue number -> Number Format -> Currency (₦, 0 decimals) -> OK. Right-click any revenue number again -> Sort -> Sort Largest to Smallest.', result: 'You immediately see Direct Sales, Online Portal, Self-Serve SaaS, Corporate Partners, and Affiliates ranked cleanly from top earner to lowest.' },
            { title: 'CRITICAL PRO SETTING: Name it & disable Autofit Column Widths!', detail: 'Click inside Pivot 1 -> PivotTable Analyze tab -> top-left "PivotTable Name" -> type "PT_Channel" -> Enter. Next, right-click inside PT_Channel -> PivotTable Options -> UNCHECK "Autofit column widths on update" -> CHECK "Preserve cell formatting on update" -> OK.', result: 'Your column widths are now locked so Slicer clicks will never ruin your layout.' },
            { title: 'Create PivotTable #2 (PT_Quarter) by duplicating Pivot 1', detail: 'Select all cells of PT_Channel -> press Ctrl + C -> click cell E37 (leaving 2–3 blank buffer columns!) -> press Ctrl + V. Rename this second PivotTable to "PT_Quarter". Drag "Channel" OUT of Rows, drag "Quarter" INTO Rows, and drag "Target_NGN" INTO Values right below Revenue_NGN.', result: 'You now have a clean Q1–Q4 table comparing Actual Revenue vs Target Revenue side by side — sharing the exact same Pivot Cache!' },
            { title: 'Create PivotTable #3 (PT_KPI) for your 4 Headline KPI Cards', detail: 'Copy PT_Quarter -> paste at J37 -> rename to "PT_KPI". Remove Quarter from Rows (leave ROWS completely empty!). Drag Revenue_NGN, Gross_Profit_NGN, Clients, and CSAT into VALUES. Click "Sum of CSAT" -> Value Field Settings -> change Sum to AVERAGE -> Number Format 0.00 -> OK!', result: 'You now have a 1-row KPI summary engine with Total Revenue, Gross Profit, Total Clients, and Average CSAT ready to feed your 4 KPI cards!' }
          ],
          formula: '// The 3-Pivot Dashboard Engine Blueprint (on Calc_Pivots starting Row 37):\n// PT_Channel (A37) -> Rows: Channel | Values: Sum of Revenue_NGN (Sorted Largest -> Smallest)\n// PT_Quarter (E37) -> Rows: Quarter | Values: Sum of Revenue_NGN, Sum of Target_NGN\n// PT_KPI     (J37) -> Rows: (none)  | Values: Sum Revenue, Sum Profit, Sum Clients, Avg CSAT',
          formulaBreakdown: [
            'Leaving Rows empty on PT_KPI gives you clean Grand Totals that never shift rows when Slicers are clicked.',
            'Changing CSAT from Sum to Average is essential — summing 36 ratings gives 168.4 instead of 4.68 / 5.0!',
            'Copying Pivot 1 to make Pivots 2 & 3 guarantees all 3 share one memory cache so Slicers link effortlessly.'
          ],
          proTip: 'Always rename every PivotTable cleanly (PT_Channel, PT_Quarter, PT_KPI) instead of leaving them as PivotTable1, PivotTable2, PivotTable3 — when you open Slicer Report Connections in Lesson 9, you will immediately know which box controls which chart!',
          commonMistake: 'Leaving "Sum of CSAT" as a SUM instead of AVERAGE, or putting two PivotTables only 1 column apart so expanding rows causes an "A PivotTable report cannot overlap another PivotTable report" error.',
          practiceTask: 'Open our downloaded .xlsx workbook, go to Calc_Pivots cell A37, build PT_Channel and PT_Quarter from tbl_Sales, disable Autofit on both, and confirm Q4 Revenue equals ₦27,450,000.',
          quiz: {
            q: 'Why should "Autofit column widths on update" be disabled in Pivot Table Options for dashboard backends?',
            options: ['To prevent Pivot updates from resizing cells and disrupting dashboard visual layouts', 'To speed up saving', 'To hide columns', 'To enable printing'],
            correctIndex: 0,
            explanation: 'Turning off Autofit stops Excel from constantly resizing columns whenever a user clicks a Slicer.'
          }
        },
        {
          id: 'DASH_L8',
          title: '8. Pulling Exact Pivot Numbers Safely with GETPIVOTDATA + IFERROR',
          duration: '16 min self-paced',
          concept: 'Have you ever typed "=" in Excel, clicked a number inside a PivotTable, and suddenly seen a scary-looking formula like =GETPIVOTDATA("Revenue_NGN", $E$37, "Quarter", "Q1") appear instead of =F38?\n\nDon\'t panic — that formula is actually protecting your dashboard! Here is why: suppose "Q1" sits on Row 38 today. Tomorrow, your manager clicks a Slicer to hide Q1 and look only at Q3 & Q4. Now Q3 slides UP into Row 38! A plain cell reference (=F38) would silently show Q3\'s revenue inside your Q1 box — lying to your boss! GETPIVOTDATA looks up the value by FIELD NAME ("Quarter" = "Q1") rather than row position, so it NEVER grabs the wrong quarter!',
          glossary: [
            { term: 'GETPIVOTDATA', meaning: 'An Excel lookup function that grabs a specific number out of a PivotTable by matching field names (like Quarter="Q1") instead of fixed row numbers.' },
            { term: 'IFERROR(formula, 0)', meaning: 'A safety wrapper around any formula: if the formula works, show the result; if filtering hides that row and causes #REF!, neatly show 0 instead of an ugly error.' }
          ],
          whyItMatters: 'Wrapping GETPIVOTDATA inside IFERROR(..., 0) guarantees your Executive Dashboard will NEVER show embarrassing #REF! or #DIV/0! errors no matter what combination of Slicers an executive clicks during a live meeting.',
          excelSteps: [
            { title: 'Trigger GETPIVOTDATA automatically', detail: 'On Calc_Pivots, click an empty cell below your PT_Quarter PivotTable (for example, cell E46). Type "=" on your keyboard and click ONCE with your mouse on the Q1 Revenue cell inside PT_Quarter, then press Enter.', result: 'Excel writes =GETPIVOTDATA("Revenue_NGN", $E$37, "Quarter", "Q1") automatically for you!' },
            { title: 'Make the "Q1" label dynamic so you can drag it down', detail: 'Type Q1, Q2, Q3, Q4 in cells D46:D49. Now edit your formula in E46 and replace the hardcoded "Q1" text with cell reference D46: =GETPIVOTDATA("Revenue_NGN", $E$37, "Quarter", D46). Drag E46 down to E49!', result: 'Each row now pulls its exact quarter dynamically (Q1, Q2, Q3, Q4) instead of repeating Q1 four times!' },
            { title: 'Wrap it in IFERROR(..., 0) so Slicers never cause #REF!', detail: 'Double-click E46 and wrap the whole formula inside IFERROR: =IFERROR(GETPIVOTDATA("Revenue_NGN", $E$37, "Quarter", D46), 0). Drag down to E49.', result: 'Test it by filtering PT_Quarter to show Q4 only: cells E46:E48 gracefully display ₦0 instead of crashing with #REF!' },
            { title: 'Pull Grand Totals cleanly from PT_KPI', detail: 'Because PT_KPI has no Row fields, pointing GETPIVOTDATA at PT_KPI ($J$37) needs ZERO filter arguments: =IFERROR(GETPIVOTDATA("Revenue_NGN", $J$37), 0).', result: 'You now have a rock-solid KPI link that always matches every active Slicer.' }
          ],
          formula: '// Bulletproof Dynamic GETPIVOTDATA Pattern:\n=IFERROR(GETPIVOTDATA("Revenue_NGN", Calc_Pivots!$E$37, "Quarter", $D46), 0)',
          formulaBreakdown: [
            '"Revenue_NGN" -> the exact column header name being summed inside the PivotTable.',
            'Calc_Pivots!$E$37 -> the top-left anchor cell of your PivotTable (locked with $ signs).',
            '"Quarter", $D46 -> look up whichever Quarter name is typed in cell D46 (Q1, Q2, Q3, or Q4).',
            'IFERROR(..., 0) -> if a Slicer hides that Quarter, return 0 cleanly instead of #REF!.'
          ],
          proTip: 'If you ever DO want a simple cell reference like =F38 without GETPIVOTDATA, simply type =F38 manually on your keyboard instead of clicking with the mouse!',
          commonMistake: 'Dragging a GETPIVOTDATA formula down 4 rows without replacing hardcoded "Q1" with a cell reference like $D46 — every row ends up repeating Q1\'s number!',
          practiceTask: 'In your workbook on Calc_Pivots, write =IFERROR(GETPIVOTDATA("Revenue_NGN", $E$37, "Quarter", D46), 0) for Q1–Q4, then temporarily filter PT_Quarter to Q4 only and confirm Q1–Q3 show ₦0 with zero #REF! errors.',
          quiz: {
            q: 'What is the purpose of the GETPIVOTDATA function?',
            options: ['To extract specific aggregated metrics from a Pivot Table based on field names', 'To download data from the internet', 'To sort rows alphabetically', 'To format dates'],
            correctIndex: 0,
            explanation: 'GETPIVOTDATA fetches metrics by matching field/item names rather than fragile row coordinates, preventing silent misreads when Pivots filter.'
          }
        }
      ]
    },
    {
      module: 'Module 3: Dynamic Visuals & Interactive Controls',
      tag: 'MODULE 3 • INTERACTIVE CONTROLS',
      datasetKey: 'mod3',
      lessons: [
        {
          id: 'DASH_L9',
          title: '9. Wiring One-Click Slicers to Control Your Entire Dashboard',
          duration: '18 min self-paced',
          concept: 'Flip to "View How It Looks" for a moment and click "Retail" or "Q4" in the Slicer bar — watch every KPI card, channel bar, and target bar move together in one click! That interactive magic is powered by Excel Slicers.\n\nA Slicer is simply a friendly visual filter button. Here is the secret step most beginners miss: when you insert a Slicer from PT_Channel, by default it ONLY controls PT_Channel! To make ONE click update ALL 3 PivotTables, ALL charts, and ALL 4 KPI cards at once, you use a hidden superpower called "Report Connections".',
          glossary: [
            { term: 'Slicer', meaning: 'A clickable button panel in Excel that filters PivotTables visually (much cleaner than tiny filter dropdown arrows).' },
            { term: 'Report Connections', meaning: 'The dialog box (Right-click Slicer -> Report Connections) where you check every PivotTable you want that single Slicer to control.' },
            { term: 'PivotChart', meaning: 'A regular Excel chart linked directly to a PivotTable so it automatically animates and redraws whenever a Slicer is clicked.' }
          ],
          whyItMatters: 'Report Connections is the exact 10-second step that turns static Excel charts into an interactive live dashboard your CEO can click through during a board meeting!',
          excelSteps: [
            { title: 'Insert PivotCharts from PT_Channel and PT_Quarter', detail: 'Click inside PT_Channel -> PivotTable Analyze tab -> PivotChart -> choose 2D Clustered Bar -> OK. Right-click any gray field button on the chart (e.g., "Sum of Revenue_NGN") -> click "Hide All Field Buttons on Chart"! Cut (Ctrl+X) and Paste (Ctrl+V) the chart onto your dashboard sheet. Repeat for PT_Quarter using a Clustered Column chart.', result: 'You now have two clean, button-free charts sitting on your dashboard canvas.' },
            { title: 'Insert Quarter & Division Slicers', detail: 'Click inside PT_Channel on Calc_Pivots -> PivotTable Analyze tab -> click "Insert Slicer" -> check BOTH "Quarter" and "Division" -> click OK.', result: 'Two interactive blue Slicer boxes appear on your sheet.' },
            { title: 'Move both Slicers onto your Dashboard & make them horizontal pill bars!', detail: 'Hold Ctrl and select both Slicers -> Ctrl + X (Cut) -> switch to your dashboard sheet -> Ctrl + V (Paste) into your top filter rail. Click the Quarter Slicer -> Slicer tab on Ribbon -> set Columns = 4 (and set Division Slicer Columns = 3), then drag the bottom resize handle UP to make sleek horizontal pill bars!', result: 'Your Slicers now look like modern web app filter buttons instead of tall clunky lists!' },
            { title: 'THE MAGIC STEP: Wire Report Connections on BOTH Slicers', detail: 'Right-click the Quarter Slicer -> click "Report Connections..." -> CHECK the boxes for PT_Channel, PT_Quarter, AND PT_KPI -> click OK! Now right-click the Division Slicer -> Report Connections... -> CHECK all 3 PivotTables too -> OK!', result: 'One single click on "Enterprise" or "Q3" now filters EVERY chart and EVERY KPI card simultaneously!' },
            { title: 'Polish Slicer aesthetics', detail: 'Right-click a Slicer -> Slicer Settings -> check "Hide items with no data" so empty ghost buttons never confuse users. Under Slicer tab -> Slicer Styles, pick a clean Navy/Indigo theme that matches your banner.', result: 'Your interactive Slicer control bar looks studio-grade!' }
          ],
          formula: '// The 2-Step Slicer Wiring Rule:\n// 1. Insert Slicer -> Cut (Ctrl+X) & Paste (Ctrl+V) onto Executive_Dashboard\n// 2. Right-Click EACH Slicer -> Report Connections -> Check PT_Channel, PT_Quarter & PT_KPI!',
          formulaBreakdown: [
            'Hiding gray PivotChart field buttons removes ugly "Sum of Revenue" pills from your executive visuals.',
            'Setting Slicer Columns = 4 turns a tall vertical list into a sleek horizontal button bar.',
            'Every single Slicer needs Report Connections checked — wiring Quarter does NOT automatically wire Division.'
          ],
          proTip: 'Remember our downloadable template ALSO demonstrates Formula-Based Dropdown Filters (Cells D5 & H5 using Data Validation + SUMIFS) — knowing BOTH PivotTable Slicers AND Formula Dropdowns makes you unstoppable in Excel!',
          commonMistake: 'Wiring Report Connections on the Quarter Slicer but forgetting to repeat it on the Division Slicer — resulting in half your charts ignoring Division clicks!',
          practiceTask: 'Using PT_Channel, PT_Quarter, and PT_KPI on Calc_Pivots, insert Quarter and Division Slicers, arrange them horizontally (Columns = 4 and 3), connect both to all 3 PivotTables via Report Connections, and test clicking "Digital" + "Q4".',
          quiz: {
            q: 'How do you configure one Slicer to filter multiple Pivot Charts simultaneously in Excel?',
            options: ['Open Slicer Report Connections and select all target Pivot Tables', 'Copy paste the slicer 5 times', 'Write a VBA macro', 'Merge all cells'],
            correctIndex: 0,
            explanation: 'Report Connections links one Slicer to every PivotTable sharing the same data cache so all charts and KPIs update together.'
          }
        },
        {
          id: 'DASH_L10',
          title: '10. Adding a Sliding Date Scrubber (Timeline Slicer)',
          duration: '14 min self-paced',
          concept: 'Regular Slicers work great for 3 Divisions or 4 Quarters — but what if you have 24 months of dates? Putting 24 separate month buttons on your dashboard would eat half the screen!\n\nExcel solves this with a special visual control called a Timeline Slicer. It gives your manager a sleek sliding time bar where they can click a dropdown to view by YEARS, QUARTERS, MONTHS, or DAYS and drag a blue bar across any custom range (like Apr–Sep)!',
          glossary: [
            { term: 'Timeline Slicer', meaning: 'A specialized Excel sliding date filter that works exclusively on valid Date columns inside PivotTables.' },
            { term: 'ISO Date (YYYY-MM-DD)', meaning: 'An unambiguous date format like 2026-01-14 so Excel never confuses January 4 with April 1.' }
          ],
          whyItMatters: 'Timeline Slicers let executives zoom from Full Year down to Q3 or a single month (October) with one smooth drag — zero extra buttons cluttering the screen.',
          excelSteps: [
            { title: 'Verify your Date column contains REAL Excel Dates', detail: 'Click Raw_Data!B2 (2026-01-14). In an empty test cell, type =ISNUMBER(Raw_Data!B2) or convert via Data -> Text to Columns -> Date (YMD) if Excel imported a CSV as plain text.', result: 'Excel recognizes every date chronologically so Timeline Slicers can group by Year, Quarter, and Month.' },
            { title: 'Insert the Timeline Slicer', detail: 'Click inside PT_Channel on Calc_Pivots -> PivotTable Analyze tab -> click "Insert Timeline" (right beside Insert Slicer) -> check the box next to "Date" -> click OK.', result: 'A sleek horizontal blue date scrubber appears!' },
            { title: 'Move it to your Dashboard & wire Report Connections', detail: 'Cut (Ctrl+X) and Paste (Ctrl+V) the Timeline onto your dashboard. Right-click the Timeline -> Report Connections -> check PT_Channel, PT_Quarter, and PT_KPI -> OK.', result: 'Dragging the Timeline scrubber now updates every chart and KPI card live.' },
            { title: 'Test switching between Quarters & Months', detail: 'Click the small "MONTHS ▼" dropdown in the top-right corner of the Timeline and switch to "QUARTERS". Click Q3, then drag the right edge of the blue bar across Q3–Q4 to compare the entire second half of the year!', result: 'You just analyzed H2 (Q3+Q4) in 2 seconds flat!' }
          ],
          formula: '// Quick Date Check Formula before inserting a Timeline:\n=ISNUMBER(Raw_Data!B2)\n// If FALSE (text date), select Column B -> Data -> Text to Columns -> Next -> Next -> Date: YMD -> Finish!',
          formulaBreakdown: [
            'Excel stores real dates internally as serial numbers (e.g., 2026-01-14 = 46036), so ISNUMBER() returns TRUE.',
            'If Insert Timeline says "We can\'t create a Timeline because there are no date fields", your dates are stored as text — Text to Columns fixes the whole column in 5 seconds!'
          ],
          proTip: 'Click the Timeline -> Timeline tab on Ribbon -> uncheck "Scrollbar" and "Selection Label" if you want an ultra-minimal, slim date bar that takes half the height!',
          commonMistake: 'Forgetting to clear a Timeline filter (clicking the red X filter-clear icon in its top-right corner) before clicking Quarter Slicer buttons, causing confusing overlapping filters.',
          practiceTask: 'Insert a Timeline Slicer on Raw_Data\'s Date column in your practice PivotTables, connect it to all Pivots, and drag the scrubber to inspect Q2–Q3 combined revenue.',
          quiz: {
            q: 'What special type of slicer provides a sliding time-scrub bar for date columns?',
            options: ['Timeline Slicer', 'Date Formula', 'VBA Timer', 'Clock Object'],
            correctIndex: 0,
            explanation: 'Timeline Slicers provide a visual sliding date scrubber built specifically for chronological PivotTable filtering.'
          }
        },
        {
          id: 'DASH_L11',
          title: '11. Dynamic Dashboard & Chart Titles That Rewrite Themselves',
          duration: '15 min self-paced',
          concept: 'Look at the top dark-navy banner of our downloaded Excel file (cell B2 on Executive_Dashboard) AND look at the `fx` Formula Bar when you click "View How It Looks" above. Whenever you choose "Retail" and "Q3", the title AUTOMATICALLY rewrites itself from "All Divisions [Full Year]" to "Retail [Q3]"!\n\nWhy does that matter? Because busy directors constantly take screenshots of Excel charts to paste into WhatsApp, email, or PowerPoint. If your chart title just says "Sales Chart", nobody in the meeting knows which division or quarter that screenshot belongs to. A dynamic formula title makes every screenshot 100% self-explanatory!',
          glossary: [
            { term: 'Concatenation (&)', meaning: 'Excel\'s glue symbol that joins pieces of text and live cell values together into one smart sentence.' },
            { term: 'TEXT(value, format)', meaning: 'An Excel function that formats numbers nicely (adding ₦ and commas) BEFORE gluing them into a text title.' }
          ],
          whyItMatters: 'Dynamic titles take 60 seconds to build and immediately separate beginner static spreadsheets from polished executive BI dashboards.',
          excelSteps: [
            { title: 'Inspect the live dynamic title already working in our .xlsx template!', detail: 'Open Greach_Executive_Dashboard_Template.xlsx -> click cell B2 on Executive_Dashboard -> look up at the Excel Formula Bar: ="EXECUTIVE PERFORMANCE SCORECARD — " & IF(H5="All","All Divisions",H5) & " [" & IF(D5="All","Full Year 2026",D5) & "]"', result: 'Change cell H5 from "All" to "Enterprise" and watch the big white banner headline rewrite itself instantly!' },
            { title: 'Build a dynamic Chart Title helper cell on Calc_Pivots', detail: 'Click an empty cell on Calc_Pivots (e.g., cell A2) and type: ="Revenue by Channel — " & IF(Executive_Dashboard!H5="All","All Divisions",Executive_Dashboard!H5) & " (Total: " & TEXT(Calc_Pivots!B4,"₦#,##0") & ")" and press Enter.', result: 'Cell A2 now displays a crisp, formatted title like: Revenue by Channel — Retail (Total: ₦23,410,000).' },
            { title: 'Link your Chart Title to that helper cell via the Formula Bar', detail: 'Switch to Executive_Dashboard -> click ONCE on the Chart Title box at the top of your Channel Bar Chart (make sure the dotted/solid outer border is selected, NOT the blinking typing cursor!). Now click into the top Excel Formula Bar, type =Calc_Pivots!A2 and press Enter!', result: 'Your Chart Title is now dynamically bound to cell A2!' },
            { title: 'Test it live!', detail: 'Change cell D5 (Quarter) to "Q4" and cell H5 (Division) to "Digital".', result: 'Both the main Dashboard Banner AND your Chart Title automatically update their text and ₦ revenue total live!' }
          ],
          formula: '// Dynamic Chart Title Formula (put in Calc_Pivots!A2, then link Chart Title via Formula Bar):\n="Revenue by Channel — " & IF(Executive_Dashboard!H5="All","All Divisions",Executive_Dashboard!H5) & " (" & TEXT(Calc_Pivots!B4,"₦#,##0") & ")"',
          formulaBreakdown: [
            'The & operator glues quoted text ("Revenue by Channel — ") to dynamic cell results.',
            'IF(H5="All", "All Divisions", H5) replaces short "All" with cleaner wording "All Divisions".',
            'TEXT(Calc_Pivots!B4, "₦#,##0") keeps the ₦ symbol and commas — without TEXT(), Excel prints ugly raw digits like 79780000!'
          ],
          proTip: 'You can link ANY chart title, text box, or KPI banner to a cell using the exact same 3-step trick: Click outer border -> Click Formula Bar -> Type =Sheet!Cell -> Press Enter!',
          commonMistake: 'Double-clicking inside the Chart Title and typing =Calc_Pivots!A2 inside the title box itself — Excel treats it as plain words instead of a live formula. Always click the Formula Bar at the top!',
          practiceTask: 'In our downloaded .xlsx workbook, create the dynamic title formula in Calc_Pivots!A2 and link the "Revenue Breakdown by Sales Channel" chart title on Executive_Dashboard to =Calc_Pivots!A2.',
          quiz: {
            q: 'How do you link an Excel chart title to a dynamic cell formula?',
            options: ['Select the chart title box, click the formula bar, type "=" and click the cell', 'Double click the title and type the formula inside the box', 'Right click and choose export', 'Press Ctrl+F'],
            correctIndex: 0,
            explanation: 'Clicking the outer chart title box and entering =CellRef in the top Formula Bar binds the chart title to update dynamically.'
          }
        },
        {
          id: 'DASH_L12',
          title: '12. In-Cell Micro Visuals: Data Bars & Sparklines',
          duration: '16 min self-paced',
          concept: 'Sometimes you want to show performance progress or a 4-quarter trend RIGHT INSIDE a compact table — without taking up huge space for another full-size chart. Microsoft Excel gives you two gorgeous micro-visual tools built directly into cells:\n\n1. Data Bars (Conditional Formatting): Draws a sleek horizontal progress bar directly behind a percentage number inside the cell — open our downloaded .xlsx workbook and look at cells N32:N35 ("% Achieved") on Executive_Dashboard to see real Green Data Bars in action!\n2. Sparklines: Draws a tiny mini line chart or mini column chart inside ONE single cell so your boss can see Q1 → Q2 → Q3 → Q4 momentum at a glance next to every Division name!',
          glossary: [
            { term: 'Data Bar', meaning: 'A Conditional Formatting rule that paints a proportional horizontal progress bar right inside each numeric cell.' },
            { term: 'Sparkline', meaning: 'A tiny word-sized chart (Line, Column, or Win/Loss) embedded inside a single Excel cell to show trends alongside numbers.' }
          ],
          whyItMatters: 'Tables packed with plain black-and-white numbers force executives to do mental math. Adding Data Bars and Sparklines turns a boring table into an instant visual scorecard.',
          excelSteps: [
            { title: 'Inspect the live Green Data Bars in our downloaded template', detail: 'Open Greach_Executive_Dashboard_Template.xlsx -> look at cells N32:N35 (% Achieved in the bottom-right Quarterly Scorecard). Notice Q1, Q2, and Q4 fill 100% green while Q3 stops shorter!', result: 'You see immediately how Data Bars highlight underperforming quarters inside a table.' },
            { title: 'Build accurate 0%-to-100% Data Bars yourself', detail: 'Select cells N32:N35 -> Home tab -> Conditional Formatting -> Data Bars -> Solid Fill -> Green Data Bar. Now click Conditional Formatting -> Manage Rules -> Edit Rule -> set Minimum Type = Number (Value: 0) and Maximum Type = Number (Value: 1) -> OK.', result: 'Setting Min=0 and Max=1 ensures 91% looks 91% full — instead of Excel stretching the biggest number to look 100% full!' },
            { title: 'Prepare a small 4-quarter trend grid for Sparklines', detail: 'On Calc_Pivots, list Enterprise, Retail, and Digital in Rows, with Q1, Q2, Q3, Q4 Revenue in 4 side-by-side columns (say B48:E50).', result: 'Each row now holds a 4-quarter sequence ready for a mini trend line.' },
            { title: 'Insert Sparklines in 3 clicks', detail: 'Click the empty cell right next to Enterprise\'s Q4 number (F48) -> Insert tab -> Sparklines group -> click "Line". Set Data Range = B48:E48 and Location Range = $F$48 -> OK. Drag F48 down to F50!', result: 'Each Division now has a crisp miniature Q1–Q4 trend curve tucked cleanly inside one cell!' },
            { title: 'Highlight High & Low points on your Sparklines', detail: 'Click your Sparklines -> Sparkline tab on Ribbon -> check "High Point" (set Marker Color to Green) and check "Low Point" (set Marker Color to Red). Also click Axis -> select "Same for All Sparklines" on Vertical Axis Minimum & Maximum.', result: 'Peak quarters get a green dot, dip quarters get a red dot, and all divisions share an honest visual scale!' }
          ],
          formula: '// Exact Conditional Formatting Data Bar Settings for Target %:\n// Home -> Conditional Formatting -> Manage Rules -> Edit Rule\n// Minimum: Type = Number, Value = 0\n// Maximum: Type = Number, Value = 1   (1 represents 100% achieved!)',
          formulaBreakdown: [
            'In Excel, percentages are stored as decimals: 0% = 0, 50% = 0.5, 100% = 1.',
            'Leaving Maximum on "Automatic" misleads viewers because if every quarter hit only 40%, Excel would still draw a 100%-full bar!',
            'Setting Sparkline Axis to "Same for All Sparklines" prevents a small ₦1M channel from looking as tall as a ₦15M channel.'
          ],
          proTip: 'To make Data Bars even cleaner, you can check "Show Bar Only" inside Edit Rule if you already display the percentage number in the column right next to it!',
          commonMistake: 'Forgetting to set Maximum = 1 (Number) on percentage Data Bars, making an 88% quarter look completely 100% full.',
          practiceTask: 'In our downloaded .xlsx workbook, inspect Conditional Formatting -> Manage Rules on N32:N35, then practice inserting a 3-row Line Sparkline on Calc_Pivots with Green High Point & Red Low Point markers.',
          quiz: {
            q: 'What are miniature charts that fit entirely inside a single Excel cell called?',
            options: ['Sparklines', 'Micro Bars', 'Thumbnail Charts', 'Nano Plots'],
            correctIndex: 0,
            explanation: 'Sparklines are miniature in-cell Line, Column, or Win/Loss charts that visualize trends directly inside single cells.'
          }
        }
      ]
    },
    {
      module: 'Module 4: Advanced Controls, Protection & Capstone',
      tag: 'MODULE 4 • CAPSTONE & POLISH',
      datasetKey: 'mod4',
      lessons: [
        {
          id: 'DASH_L13',
          title: '13. Building Clickable App-Style Navigation Menus (Zero Macros!)',
          duration: '14 min self-paced',
          concept: 'When your workbook grows to 3 or 4 pages (for example: Executive Overview, Data Model, Raw Data, and Guide), clicking tiny worksheet tabs at the bottom of Excel feels outdated. Instead, you can place sleek rounded navigation buttons across the top of every page — clicking "Raw Data" jumps straight to the Raw_Data sheet, and clicking "Dashboard" jumps right back, just like a real website — with ZERO VBA macros!',
          glossary: [
            { term: 'Internal Hyperlink (Ctrl + K)', meaning: 'A clickable link attached to a shape or button that jumps immediately to another sheet inside the exact same Excel file.' },
            { term: 'Active State Highlight', meaning: 'Coloring the button for the page you are currently on in bold Indigo while keeping the other buttons soft gray so users always know where they are.' }
          ],
          whyItMatters: 'App-style navigation buttons impress executives immediately and keep non-technical managers from getting lost inside multi-sheet workbooks.',
          excelSteps: [
            { title: 'Draw 3 matching navigation buttons at the top of Executive_Dashboard', detail: 'Go to Insert -> Shapes -> Rectangle: Rounded Corners. Draw one sleek pill button (Height 0.32", Width 1.4") and type "Dashboard". Press Ctrl + D twice to make identical copies named "Calc Engine" and "Raw Data".', result: 'You have 3 evenly sized pill buttons ready for your navigation bar.' },
            { title: 'Style the Active vs Inactive buttons', detail: 'On Executive_Dashboard, fill "Dashboard" with Indigo (#4F46E5) and White Bold text (Active!). Fill "Calc Engine" and "Raw Data" with Light Gray (#E2E8F0) and Dark Slate text (Inactive). Select all 3 -> Shape Format -> Align Top & Distribute Horizontally.', result: 'Users immediately see they are currently viewing the Dashboard page.' },
            { title: 'Wire Hyperlinks using Ctrl + K', detail: 'Right-click the "Calc Engine" button -> click Link (or press Ctrl + K) -> on the left sidebar click "Place in This Document" -> select "Calc_Pivots" -> leave Cell Reference as A1 -> OK. Repeat Ctrl + K on "Raw Data" pointing to Raw_Data!A1.', result: 'Clicking "Raw Data" now teleports you straight to the Raw_Data sheet!' },
            { title: 'Copy the exact menu bar onto your other sheets', detail: 'Select all 3 buttons (Ctrl + Click) -> Ctrl + C -> switch to Raw_Data (insert 2 clean rows above the header or place to the right) -> Ctrl + V. Swap the Indigo Active color onto "Raw Data" and wire the "Dashboard" button to Executive_Dashboard!A1!', result: 'You can now glide smoothly back and forth between sheets like a real web app!' }
          ],
          formula: '// Zero-Code Sheet Navigation Shortcut:\n// 1. Click Shape Border -> Press Ctrl + K (Insert Hyperlink)\n// 2. Choose "Place in This Document" -> Select Target Sheet -> Cell A1 -> OK',
          formulaBreakdown: [
            'Using "Place in This Document" keeps links working even when you email or rename the .xlsx file!',
            'Copying the buttons to the exact same top-left coordinates on every sheet prevents the menu from jumping left/right when clicked.'
          ],
          proTip: 'Want an ultra-clean presentation mode? Once your navigation buttons work on every sheet, go to File -> Options -> Advanced -> scroll to "Display options for this workbook" -> uncheck "Show sheet tabs"!',
          commonMistake: 'Putting navigation buttons ONLY on Executive_Dashboard and forgetting to put a "← Back to Dashboard" button on Raw_Data — stranding users if sheet tabs are hidden.',
          practiceTask: 'Add a 3-button top navigation menu ("Dashboard", "Calc Engine", "Raw Data") to your downloaded workbook using Ctrl + K and test clicking through all 3 sheets.',
          quiz: {
            q: 'How can you create clickable tab buttons to navigate between dashboard pages in Excel?',
            options: ['Format shapes and assign Hyperlinks pointing to specific sheets in the workbook', 'Write complex C++ plugins', 'Use external browser tabs', 'Duplicate Excel windows'],
            correctIndex: 0,
            explanation: 'Hyperlinked shapes ("Place in This Document") deliver smooth app-style navigation across sheets with zero coding.'
          }
        },
        {
          id: 'DASH_L14',
          title: '14. Interactive Metric Switchers (Form Controls + CHOOSE / INDEX)',
          duration: '20 min self-paced',
          concept: 'Slicers filter WHICH ROWS you see (like Q1 vs Q4 or Retail vs Enterprise). But what if your boss asks: "Can I click a radio button to switch this ONE chart between Revenue (₦), Gross Profit (₦), and Active Clients?"\n\nInstead of crowding your screen with 3 separate charts, Excel lets you add clickable Radio Buttons ("Option Buttons") from the Developer tab! Clicking Button 1 puts the number 1 into a hidden cell; clicking Button 2 puts 2; clicking Button 3 puts 3. Then a simple CHOOSE() or INDEX() formula automatically feeds the matching column to your chart!',
          glossary: [
            { term: 'Form Control (Option Button)', meaning: 'A built-in Excel radio button (under Developer -> Insert -> Form Controls) that writes 1, 2, or 3 into a linked cell when clicked.' },
            { term: 'CHOOSE(index, val1, val2, val3)', meaning: 'A simple Excel selector: if index = 1 return val1 (Revenue); if index = 2 return val2 (Profit); if index = 3 return val3 (Clients).' },
            { term: 'Chart Staging Table', meaning: 'A tiny 4-row dynamic table on Calc_Pivots whose numbers change when you click a radio button, driving one smart chart.' }
          ],
          whyItMatters: 'One metric-switching chart saves 60% of your dashboard canvas while letting executives explore 3 different business stories inside the exact same clean space.',
          excelSteps: [
            { title: 'Turn on the Excel Developer Tab (one-time setup)', detail: 'Look at your top Excel Ribbon — if you do NOT see a tab called "Developer", go to File -> Options -> Customize Ribbon -> on the right-hand list check the box next to "Developer" -> click OK.', result: 'The Developer tab now appears on your Excel Ribbon permanently.' },
            { title: 'Insert 3 Form Control Option Buttons', detail: 'Go to Developer tab -> Insert -> under FORM CONTROLS (top half — never ActiveX!), click the circle Option Button icon and draw 3 small buttons on your dashboard. Right-click each -> Edit Text -> name them "Revenue", "Gross Profit", and "Clients".', result: 'Three clean radio buttons appear — clicking one automatically unchecks the others!' },
            { title: 'Link the radio buttons to ONE helper cell (Calc_Pivots!$B$1)', detail: 'Right-click the FIRST Option Button ("Revenue") -> Format Control -> Control tab -> click inside "Cell link:" -> switch to Calc_Pivots and click cell B1 -> OK. (All 3 radio buttons automatically share this single link!)', result: 'Test clicking Revenue -> Calc_Pivots!B1 becomes 1. Click Gross Profit -> B1 becomes 2. Click Clients -> B1 becomes 3!' },
            { title: 'Build a 5-row Dynamic Staging Table using CHOOSE()', detail: 'On Calc_Pivots next to your Channel table (Rows 13–17, where Col B=Revenue, Col C=Gross Profit, Col D=Clients), type in cell F13: =CHOOSE($B$1, B13, C13, D13) and drag down to F17! In F12 (header), type =CHOOSE($B$1, "Revenue (₦)", "Gross Profit (₦)", "Active Clients").', result: 'Column F magically swaps its numbers AND its header whenever you click a radio button!' },
            { title: 'Point one Bar Chart at Column A (Channel) + Column F (Dynamic Metric)', detail: 'Select A12:A17, hold Ctrl, select F12:F17 -> Insert -> 2D Clustered Bar Chart -> move it onto Executive_Dashboard. Now click between your 3 radio buttons!', result: 'Your single bar chart smoothly animates between Revenue, Gross Profit, and Active Clients on demand!' }
          ],
          formula: '// Dynamic Metric-Switcher Formula on Calc_Pivots!F13 (where $B$1 is linked to Option Buttons 1, 2, 3):\n=CHOOSE($B$1, B13, C13, D13)\n// Equivalent INDEX version:\n=INDEX(B13:D13, 1, $B$1)',
          formulaBreakdown: [
            '$B$1 holds 1 (Revenue), 2 (Gross Profit), or 3 (Clients) directly from your Option Buttons.',
            'CHOOSE($B$1, B13, C13, D13) picks the 1st, 2nd, or 3rd cell automatically.',
            'Putting =CHOOSE($B$1, "Revenue", "Gross Profit", "Clients") in the header cell even updates your Chart Title automatically!'
          ],
          proTip: 'ALWAYS use Form Controls (top section of Developer -> Insert) and NEVER ActiveX Controls. ActiveX controls break on Mac computers and trigger scary macro warnings when emailed!',
          commonMistake: 'Forgetting to unlock cell Calc_Pivots!$B$1 (if Calc_Pivots is protected) — clicking an Option Button writes to $B$1, so that single cell must remain unlocked.',
          practiceTask: 'Enable the Developer tab, add 2 Option Buttons ("Actual Revenue" vs "Target Revenue") linked to Calc_Pivots!$F$20, and use =CHOOSE($F$20, B22, C22) to drive a dynamic quarterly column chart.',
          quiz: {
            q: 'Which function dynamically swaps metric rows based on the numeric output of a Form Control Option Button?',
            options: ['INDEX', 'SUM', 'COUNT', 'LEN'],
            correctIndex: 0,
            explanation: 'INDEX (or CHOOSE) reads the numeric 1, 2, 3 position written by Form Control Option Buttons to dynamically return the selected metric.'
          }
        },
        {
          id: 'DASH_L15',
          title: '15. Bulletproofing & Protecting Your Dashboard Before Sharing',
          duration: '14 min self-paced',
          concept: 'Imagine emailing your gorgeous Executive Dashboard to 10 department heads — and 5 minutes later someone accidentally presses Delete on your Total Revenue KPI card, turning the whole board into #VALUE! errors!\n\nExcel Sheet Protection locks every formula, header, and chart so nobody can accidentally overwrite your work — while STILL letting them click your Quarter/Division dropdowns (cells D5 & H5), Slicers, and Option Buttons smoothly!',
          glossary: [
            { term: 'Locked vs Unlocked Cells', meaning: 'Every cell in Excel is "Locked" by default, but locking ONLY takes effect AFTER you turn on Review -> Protect Sheet. Always UNLOCK your input dropdown cells first!' },
            { term: 'Edit Objects Permission', meaning: 'A Protect Sheet checkbox that MUST remain checked if you have clickable Slicers or Option Buttons on a protected sheet.' }
          ],
          whyItMatters: 'Protecting your presentation sheet makes your work survive real-world office sharing without frantic "I accidentally broke your Excel file!" phone calls.',
          excelSteps: [
            { title: 'Step 1 (BEFORE Protecting): Unlock your interactive filter cells!', detail: 'On Executive_Dashboard in our downloaded template, click cell D5 (Quarter dropdown), hold Ctrl, and click cell H5 (Division dropdown). Press Ctrl + 1 -> Protection tab -> UNCHECK "Locked" -> click OK.', result: 'D5 and H5 are now marked safe for managers to change even after the sheet is locked!' },
            { title: 'Step 2: Unlock your Slicers & prevent accidental dragging', detail: 'If you added PivotTable Slicers, right-click each Slicer -> Size and Properties -> expand Properties -> UNCHECK "Locked". Next right-click Slicer -> Slicer Settings -> check "Disable resizing and moving" so users can click buttons without dragging the Slicer box across the screen!', result: 'Slicers stay clickable AND pinned firmly in place.' },
            { title: 'Step 3: Turn on Protect Sheet with the right 3 checkboxes', detail: 'Go to the Review tab on the top Ribbon -> click "Protect Sheet". In the checklist, make sure these 3 boxes are CHECKED: (1) Select unlocked cells, (2) Use PivotTable & PivotChart, and (3) Edit objects.', result: 'Interactive controls stay 100% alive while formulas stay locked behind armor.' },
            { title: 'Step 4: Set an optional password & test every control!', detail: 'Click OK (leave password blank for light accidental-edit protection, or enter a password you save safely). Now test: try typing into KPI cell B9 -> Excel politely blocks you! Now click cell D5 dropdown and pick "Q3" -> everything recalculates smoothly!', result: 'Your Executive Dashboard is officially bulletproof and ready for leadership!' }
          ],
          formula: '// 3-Step Bulletproof Sheet Protection Sequence:\n// 1. Select Filter Cells (D5, H5) -> Ctrl+1 -> Protection -> Uncheck "Locked"\n// 2. Right-Click Slicers -> Properties -> Uncheck "Locked"\n// 3. Review -> Protect Sheet -> Allow: "Select unlocked cells" + "Use PivotTable & PivotChart" + "Edit objects"',
          formulaBreakdown: [
            'Always unlock user input cells FIRST — otherwise Protect Sheet locks your dropdowns too!',
            'Unchecking "Select locked cells" stops users from even clicking on your background canvas cells, making it feel even more like an app.'
          ],
          proTip: 'Never forget your Sheet Protection password — keep a clean master copy named "_MASTER_UNPROTECTED.xlsx" in your personal folder before sharing the protected version!',
          commonMistake: 'Clicking Review -> Protect Sheet and hitting OK immediately without unlocking D5/H5 or checking "Use PivotTable & PivotChart" + "Edit objects" — that freezes every filter on the page!',
          practiceTask: 'In our downloaded .xlsx workbook, unlock cells D5 and H5, turn on Protect Sheet (allowing unlocked cells, PivotTables, and Objects), and verify D5/H5 still filter all 3 charts while B9 cannot be overwritten.',
          quiz: {
            q: 'When protecting an interactive dashboard sheet, which permissions MUST remain checked for Slicers to function?',
            options: ['Edit Objects and Use PivotTable & PivotChart', 'Format Cells only', 'Delete Rows', 'Select Locked Cells only'],
            correctIndex: 0,
            explanation: 'Slicers are graphical Objects connected to PivotTables, so both Edit Objects and Use PivotTable & PivotChart must remain enabled.'
          }
        },
        {
          id: 'DASH_L16',
          title: '16. Final Capstone Project: Build & Submit Your Own Executive Dashboard',
          duration: '30 min capstone project',
          concept: 'Congratulations on reaching Lesson 16! You now understand EVERY single building block of a corporate-grade Microsoft Excel Dashboard — from the 5-Second Layout Rule and 3-Layer Architecture to Ctrl+T Tables, PivotTables, Slicers, Dynamic Titles, Data Bars, and Sheet Protection.\n\nYour Capstone Project brings all 15 lessons together: download the practice dataset/template, inspect how our finished dashboard works, and then rebuild (or customize with your own business data) a complete, single-screen Executive Performance Scorecard in Microsoft Excel to earn your verified Greach Impact Certificate!',
          glossary: [
            { term: 'Capstone Portfolio Workbook', meaning: 'A complete, real-world Excel file you can show employers in job interviews or attach to your LinkedIn/CV as proof of skill.' },
            { term: '100-Point Grading Rubric', meaning: 'The exact 4-part checklist (click "📋 Capstone Rubric" in the top bar) showing how your workbook is evaluated.' }
          ],
          whyItMatters: 'Anyone can write "Proficient in Microsoft Excel" on a resume. Showing a recruiter a clean, working 4-KPI, 3-chart interactive Executive Dashboard proves your ability in 5 seconds flat.',
          excelSteps: [
            { title: 'Download the Complete Visual Workbook (.xlsx) & Practice CSV', detail: 'Click "Download Excel Dashboard (.xlsx)" below to keep our finished workbook as your visual reference, and download the CSV if you want to practice building from a completely blank workbook from scratch!', result: 'You have both the clean raw dataset AND the reference executive template side by side.' },
            { title: 'Verify Layer 1 (Raw_Data)', detail: 'Confirm all 36 rows (or your own workplace dataset) are formatted as an official Excel Table named tbl_Sales (Ctrl + T) with live Gross Profit & Margin % columns and zero blank rows.', result: 'Your Data Layer is clean and auto-expanding.' },
            { title: 'Build Layer 2 (Calc_Pivots)', detail: 'Ensure PT_Channel, PT_Quarter, and PT_KPI (or dynamic SUMIFS tables) calculate cleanly with "Autofit column widths on update" unchecked and zero #REF! or #DIV/0! errors.', result: 'Your Calculation Layer powers every number reliably.' },
            { title: 'Assemble Layer 3 (Executive_Dashboard)', detail: 'Turn OFF Gridlines, apply soft slate canvas (#F1F5F9), add your Navy Dynamic Title Banner, 4 linked KPI Cards, at least 2–3 clean Charts (hidden field buttons!), Green Data Bars (Min=0, Max=1), and clickable Quarter + Division Slicers/Dropdowns.', result: 'Your dashboard passes the 5-Second Executive Glance Rule on a single screen.' },
            { title: 'Protect & Self-Audit Against the 100-Point Rubric', detail: 'Unlock your filter cells/Slicers, enable Protect Sheet, write 3 short business takeaways on the sheet, and click "📋 Capstone Rubric" in the top toolbar to verify all 4 grading criteria and claim your verified certificate!', result: 'You have built a real portfolio-ready Executive Excel Dashboard completely by yourself!' }
          ],
          formula: '// 100-Point Capstone Final Pre-Flight Checklist:\n// [25 pts] Layout & Polish  : Gridlines OFF, 4 KPI Cards, 60-30-10 Palette, Fits 1 Screen\n// [30 pts] Interactivity    : Quarter & Division Slicers/Dropdowns filter ALL KPIs & Charts\n// [25 pts] Formula Accuracy : Zero #REF!/#DIV/0! errors, Dynamic Title, 0-to-1 Data Bars\n// [20 pts] Protection & Note: Protected Sheet + 3 Written Executive Business Takeaways',
          formulaBreakdown: [
            'Double-check every filter combination (Q1–Q4 x Enterprise/Retail/Digital) before saving your final file.',
            'Right-click any PivotChart gray field button -> "Hide All Field Buttons on Chart" for an instant executive finish.'
          ],
          proTip: 'Record a 30-second video clip clicking through your finished Excel dashboard slicers (you can even use our "Live Studio & Recorder" button!) and share it on LinkedIn with a 3-bullet summary of the insights you discovered.',
          commonMistake: 'Submitting a file with Excel gridlines still ON, default gray PivotChart buttons showing, or unlinked Slicers that only filter 1 chart.',
          practiceTask: 'Complete your Executive Dashboard workbook, verify all 4 rubric criteria, pass the final Knowledge Check below, and click "📋 Capstone Rubric" to claim your verified Greach Impact Certificate!',
          quiz: {
            q: 'Congratulations! What is the final step to earn your Executive Dashboard Specialist Credential?',
            options: ['Submit your completed Dashboard workbook in the student portal', 'Close Excel', 'Delete formulas', 'Unprotect sheets'],
            correctIndex: 0,
            explanation: 'Completing and submitting your interactive Executive Dashboard workbook unlocks your official verified Greach Impact credential.'
          }
        }
      ]
    }
  ];

  // 4b. Deep Explanations & Worked Real-World Examples for all 16 Dashboard Lessons
  const DASH_DEEP_ENRICHMENT = {
    DASH_L1: {
      extraConcept: 'Think of an executive dashboard like the dashboard of a car: when you drive at 100 km/h on Third Mainland Bridge, you need Speed, Fuel Level, and Engine Warning Lights immediately at eye level — not an oil viscosity table! In corporate reporting, the exact same rule applies: put your 4 headline KPIs in the top 20% of the screen, trend and channel comparisons in the middle 50%, and detailed action tables in the bottom 30% so an executive spots risks in under 5 seconds.',
      workedExample: {
        title: 'Turning a 36-Row Sales Sheet into a 5-Second Executive Brief',
        scenario: 'Your CEO asks before a 9:00 AM board call: "How is our full-year revenue performing against our ₦55M target, and which quarter missed goal?"',
        walkthrough: '1. Place Total Revenue (₦58.34M), Gross Margin (41.5%), Active Clients (1,784), and CSAT (4.71/5.0) across Row 4–7.\n2. Place the Channel Bar Chart and Q1–Q4 Target Progress Bars directly below in Rows 9–20.\n3. Keep the 36 individual transaction rows hidden on the Raw_Data tab.',
        result: 'In 4 seconds flat, the CEO sees Revenue is +6.1% above target overall, Profit Margin is healthy at 41.5%, and Q3 is the only quarter slightly below goal — immediately triggering the right conversation.'
      }
    },
    DASH_L2: {
      extraConcept: 'Why do amateur spreadsheets feel tiring to read? Because Excel starts with visible gray gridlines, uneven column widths, and charts floating at random pixel positions. Creating a 12-column uniform grid (Columns A–L set to width 12–14 with narrow spacer columns or uniform card margins) forces every KPI card and chart edge to snap onto the same invisible vertical rail — just like a professionally typeset annual report.',
      workedExample: {
        title: 'Snapping 4 Equal KPI Cards Across Columns B to M',
        scenario: 'You want 4 KPI cards side-by-side with clean breathing room between each card so none of them collide.',
        walkthrough: '1. Turn off Gridlines (View -> uncheck Gridlines) and fill cells A1:N35 with soft light gray (#F1F5F9).\n2. Assign 3 columns per card with 1 narrow spacer column (width 2.5) between cards: B–D (Card 1), F–H (Card 2), J–L (Card 3), N–P (Card 4).\n3. Hold ALT while dragging each chart border so Excel magnetically locks every chart edge to those exact column boundaries.',
        result: 'Every card and chart shares identical margins and alignment, eliminating visual noise and giving your workbook a clean, publication-ready finish.'
      }
    },
    DASH_L3: {
      extraConcept: 'Color in analytics is data, not decoration. When every bar in a chart is a different rainbow color, the manager\'s brain wastes energy trying to decode what yellow vs. purple means. By locking 60% of the canvas to neutral white/slate, 30% to one brand Navy (#0A0A5E), and reserving 10% strictly for performance signals (Green = above target, Amber = watch, Red = below target), red alerts jump off the screen automatically.',
      workedExample: {
        title: 'Fixing a Rainbow Channel Chart with 60-30-10 Highlighting',
        scenario: 'A 5-channel revenue bar chart uses bright red, yellow, purple, green, and orange bars — making it impossible to see which channel needs attention.',
        walkthrough: '1. Recolor all 4 normal channels to soft neutral slate (#CBD5E1) or brand navy (#0A0A5E).\n2. Highlight ONLY the #1 top revenue driver (Direct Sales: ₦18.9M) in bold accent teal (#0E9AA7) or highlight an underperforming quarter in alert red (#DC2626).\n3. Use dark charcoal (#1E293B) for text on white cards so contrast exceeds WCAG 7:1 readability.',
        result: 'The audience\'s eye lands straight on the single insight you want them to act on without squinting through 5 competing colors.'
      }
    },
    DASH_L4: {
      extraConcept: 'A number by itself ("₦58,340,000") is incomplete because the reader immediately asks: "Compared to what? Is that good or bad?" Every executive KPI card therefore needs exactly 3 vertical layers: (1) a small uppercase label at the top, (2) the bold primary metric in the center, and (3) a compact variance badge underneath (such as "+6.1% vs ₦55M Target" in green or "-3.2% vs Q2" in red) powered by a live formula link.',
      workedExample: {
        title: 'Building a Self-Updating Revenue KPI Card with Target Variance',
        scenario: 'Total Revenue is calculated in Calc_Pivots!B4 (₦58,340,000) and Full-Year Target sits in Calc_Pivots!C4 (₦55,000,000).',
        walkthrough: '1. Main Value cell (B5): =Calc_Pivots!B4 formatted as ₦#,##0,,"M" (displays ₦58.3M).\n2. Variance cell (B6): =(Calc_Pivots!B4 - Calc_Pivots!C4) / Calc_Pivots!C4 -> equals +0.0607 (+6.1%).\n3. Apply Custom Number Format: [Color10]+0.0%" ▲";[Red]-0.0%" ▼";0.0% to B6.',
        result: 'Whenever new sales arrive or a Slicer changes, the card automatically switches between green "+6.1% ▲" and red "-4.2% ▼" with zero manual recoloring.'
      }
    },
    DASH_L5: {
      extraConcept: 'Most broken spreadsheets collapse because someone typed formulas right next to raw data — then pasted 500 new rows next month and overwrote their charts! Separating your workbook into 3 dedicated tabs (Layer 1: Raw_Data -> Layer 2: Calc_Pivots -> Layer 3: Executive_Dashboard) creates a clean factory assembly line: new monthly CSV exports go strictly into Layer 1, Layer 2 crunches all PivotTables safely out of sight, and Layer 3 stays pristine forever.',
      workedExample: {
        title: 'Adding January 2027 Sales in 10 Seconds Without Touching a Formula',
        scenario: 'Your finance team emails you 12 new January sales rows to add to last year\'s 36-row dashboard.',
        walkthrough: '1. Open the Raw_Data tab and paste the 12 rows immediately below row 37 inside tbl_Sales.\n2. Do NOT edit Calc_Pivots or Executive_Dashboard.\n3. Press Ctrl + Alt + F5 (Data -> Refresh All).',
        result: 'Excel expands tbl_Sales to 48 rows, recalculates every PivotTable on Calc_Pivots, and updates all 4 KPI cards and 3 charts on Executive_Dashboard in one second.'
      }
    },
    DASH_L6: {
      extraConcept: 'Why is Ctrl + T (Excel Table) the single most important keyboard shortcut for dashboard builders? With a normal range like A1:H37, Excel freezes the boundary at row 37 — meaning row 38 is silently ignored by your SUM formulas and PivotTables! Once converted into a named Excel Table (tbl_Sales), Excel dynamically tracks the exact bottom row and lets you write crystal-clear Structured References like =SUM(tbl_Sales[Revenue_NGN]).',
      workedExample: {
        title: 'Normal Range Bug vs. Structured Table Reference',
        scenario: 'Row 38 is added with a ₦4,500,000 Enterprise contract in Lagos.',
        walkthrough: '• Old fragile formula: =SUM(Raw_Data!F2:F37) -> STILL shows ₦58,340,000 (misses ₦4.5M!).\n• Structured Table formula: =SUM(tbl_Sales[Revenue_NGN]) -> automatically expands to F2:F38 and shows ₦62,840,000!',
        result: 'You eliminate silent under-reporting errors permanently and make every formula self-documenting for teammates.'
      }
    },
    DASH_L7: {
      extraConcept: 'One PivotTable cannot feed every visual on a dashboard because a Channel Bar Chart needs Channel on rows while a Quarterly Target Chart needs Quarter on rows. Professional builders place 3 to 5 lean, single-purpose PivotTables stacked vertically (with 5 empty buffer rows between them) on the hidden Calc_Pivots sheet — giving each PivotTable a descriptive name like PT_Channel, PT_Quarter, and PT_Monthly so connecting Slicers later is effortless.',
      workedExample: {
        title: 'Stacking 3 Named PivotTables Safely on Calc_Pivots',
        scenario: 'You need Channel totals, Quarterly totals, and Division summaries all controlled by the same Division Slicer.',
        walkthrough: '1. Cell A3: Insert PivotTable from tbl_Sales -> name it PT_Channel (Rows: Channel, Values: Sum of Revenue_NGN, Sort Largest to Smallest).\n2. Cell A15 (leaving room for new channels): Insert PT_Quarter (Rows: Quarter, Values: Revenue_NGN & Target_NGN).\n3. Cell A28: Insert PT_Division (Rows: Division, Values: Revenue, Profit, Clients, Avg CSAT).',
        result: 'Each visual pulls from its own dedicated, collision-free summary table, so expanding rows never throws an "Overlap" error.'
      }
    },
    DASH_L8: {
      extraConcept: 'When you link a KPI card directly to a PivotTable cell (like =Calc_Pivots!B5), what happens if a filter hides one category and shifts the Grand Total up from row 5 to row 4? Your KPI card breaks or displays the wrong number! GETPIVOTDATA solves this by fetching values by semantic field name ("Revenue_NGN" for "Enterprise") rather than fragile grid coordinates, and wrapping it in IFERROR(..., 0) guarantees clean zeros when a slice has no transactions.',
      workedExample: {
        title: 'Safely Pulling Enterprise Revenue Even When Rows Shift',
        scenario: 'A user filters the dashboard to Q4 Online Portal where Retail had ₦0 sales, causing Pivot rows to shrink from 6 rows down to 3.',
        walkthrough: '• Plain cell link (=Calc_Pivots!B7) now points to an empty cell or wrong row.\n• Protected formula: =IFERROR(GETPIVOTDATA("Revenue_NGN", Calc_Pivots!$A$3, "Division", "Enterprise"), 0).',
        result: 'Even when rows shrink or reorder, Excel reliably returns Enterprise\'s exact revenue — or clean ₦0 instead of an ugly #REF! error.'
      }
    },
    DASH_L9: {
      extraConcept: 'By default, inserting a Slicer only controls the single PivotTable you clicked — which is the #1 reason beginners see only one chart move while the other charts stay frozen! Right-clicking each Slicer and opening "Report Connections" lets you tick every PivotTable on Calc_Pivots (PT_Channel, PT_Quarter, PT_Monthly, PT_Division) so one click on "Enterprise" synchronizes the entire dashboard simultaneously.',
      workedExample: {
        title: 'Linking Quarter & Division Slicers Across All 3 Charts',
        scenario: 'Clicking "Retail" updates the Channel chart, but the Quarterly Target chart and KPI cards stay stuck on All Divisions.',
        walkthrough: '1. Right-click the Division Slicer -> click Report Connections.\n2. Tick the checkboxes for PT_Channel, PT_Quarter, PT_Monthly, and PT_KPI_Summary -> click OK.\n3. Repeat once for the Quarter Slicer and set Columns = 4 on the Slicer ribbon so buttons sit horizontally across the top.',
        result: 'Clicking "Retail" + "Q3" now filters every KPI card, bar chart, and target progress bar in perfect unison.'
      }
    },
    DASH_L10: {
      extraConcept: 'Standard Slicers work great for text categories like Division or Channel, but showing 365 individual dates as slicer buttons would clutter the screen. Excel\'s Timeline Slicer is purpose-built for true Date columns: it renders an interactive horizontal calendar bar where executives can switch seamlessly between Years, Quarters, and Months and drag handles to inspect any custom date window (like April–September).',
      workedExample: {
        title: 'Diagnosing a Mid-Year Revenue Dip with a Timeline Drag',
        scenario: 'Leadership wants to compare H1 (Jan–Jun) against Q3 (Jul–Sep) to see exactly when revenue slowed down.',
        walkthrough: '1. Confirm Raw_Data[Date] contains true Excel dates (right-aligned, format YYYY-MM-DD, not text).\n2. PivotTable Analyze -> Insert Timeline -> tick Date -> connect to all PivotTables via Report Connections.\n3. Drag the blue Timeline handle across Jul–Sep and watch monthly trend charts and KPI totals isolate Q3 immediately.',
        result: 'Managers can slice any custom multi-month range in 2 seconds without creating separate Q1/Q2/Q3 tabs.'
      }
    },
    DASH_L11: {
      extraConcept: 'Static chart titles like "Revenue Chart" force executives to guess what filters are currently active — especially when someone screenshots the dashboard and pastes it into PowerPoint! By building a helper title formula on Calc_Pivots using the "&" concatenation operator and TEXT(..., "₦#,##0"), then linking the Chart Title box to that cell via the Formula Bar, your headline updates live to say exactly what is on screen.',
      workedExample: {
        title: 'Building a Self-Narrating Headline Formula',
        scenario: 'When filtered to Retail in Q3, you want the top banner to read: "Executive Scorecard — Retail [Q3] • ₦5,120,000".',
        walkthrough: '1. In Calc_Pivots!E2 write:\n="Executive Scorecard — " & IF(E3="", "All Divisions", E3) & " [" & E4 & "] • " & TEXT(B4, "₦#,##0")\n2. Click the Chart Title frame on Executive_Dashboard -> click the Formula Bar -> type =Calc_Pivots!$E$2 -> press Enter.',
        result: 'Every screenshot or PDF export is permanently self-labeled with the exact active filter and total Naira figure.'
      }
    },
    DASH_L12: {
      extraConcept: 'You do not need 12 separate bulky charts to show 12-month trends across 5 sales channels — that would overwhelm the page. Sparklines pack an entire 12-month mini line chart inside a single Excel cell right next to each channel\'s total, while Data Bars turn a "% of Target" column into instant horizontal progress meters with fixed 0% to 100% bounds.',
      workedExample: {
        title: 'Adding Fixed-Scale Target Progress Data Bars',
        scenario: 'Q1 hit 104% of target, Q2 hit 102%, Q3 hit 86%, and Q4 hit 110%. Without fixed bounds, Excel scales the highest value (110%) as full width, distorting the visual comparison.',
        walkthrough: '1. Select your 4 "% Achieved" cells -> Home -> Conditional Formatting -> Data Bars -> Solid Fill.\n2. Open Manage Rules -> Edit Rule -> set Minimum = Number (0) and Maximum = Number (1).\n3. Next to each Channel row, click Insert -> Line Sparkline -> select Jan:Dec cells -> turn on High Point & Low Point markers.',
        result: 'Any quarter at or above 100% fills the full bar cleanly, while Q3 at 86% visibly shows the exact 14% gap right next to its 12-month sparkline trend.'
      }
    },
    DASH_L13: {
      extraConcept: 'Executives rarely notice the tiny sheet tabs at the bottom of Excel — and worse, seeing 6 raw sheet names invites them to click into Calc_Pivots by mistake. Designing a clean top Navigation Bar using rounded rectangle shapes hyperlinked to "Place in This Document" turns your Excel workbook into a guided web-like app where users click "Executive Summary", "Channel Deep Dive", or "Raw Data" effortlessly.',
      workedExample: {
        title: 'Creating a 3-Tab App Navigation Bar',
        scenario: 'You have 3 user-facing sheets: Executive_Dashboard, Regional_Breakdown, and Raw_Data.',
        walkthrough: '1. Insert 3 equal Rounded Rectangles in Row 1–2 labeled "Overview", "Channels", and "Raw Data".\n2. Style the active sheet\'s button in dark Navy (#0A0A5E) with white bold text and inactive buttons in light gray (#E2E8F0).\n3. Right-click each inactive button -> Link -> Place in This Document -> pick the target sheet. Copy the bar to all 3 sheets and swap which button is highlighted Navy on each sheet.',
        result: 'Clicking across tabs feels like navigating a real web application — and you can hide Calc_Pivots completely (Right-click tab -> Hide).'
      }
    },
    DASH_L14: {
      extraConcept: 'Sometimes a manager wants to view the EXACT same chart by Revenue first, then switch it to Gross Profit or Active Clients without crowding the page with 3 duplicate charts. Pairing Developer -> Form Controls (Option Buttons or Combo Box dropdown) with Excel\'s CHOOSE(index_num, val1, val2, val3) function lets one sleek chart morph between 3 completely different KPIs on click!',
      workedExample: {
        title: 'Switching One Chart Between Revenue, Profit & Clients',
        scenario: 'Cell L5 holds the linked Option Button index: 1 = Revenue, 2 = Gross Profit, 3 = Active Clients.',
        walkthrough: '1. Enable the Developer tab -> Insert -> Form Controls -> Option Button (create 3 buttons linked to $L$5).\n2. In your chart staging column write:\n=CHOOSE($L$5, Calc_Pivots!B5, Calc_Pivots!C5, Calc_Pivots!D5)\n3. Link the chart series to that staging column and update the chart title with =CHOOSE($L$5, "Revenue (₦)", "Gross Profit (₦)", "Active Clients").',
        result: 'Clicking any of the 3 radio buttons smoothly switches the chart bars, Y-axis values, and headline title in place.'
      }
    },
    DASH_L15: {
      extraConcept: 'One accidental keyboard press by a coworker can delete a critical GETPIVOTDATA formula and corrupt an entire board report. Excel Sheet Protection locks every formula cell by default while still letting managers click Slicers, dropdowns, and Option Buttons freely — as long as you explicitly unlock your input/linked cells (like $L$5) and uncheck "Locked" under Slicer Size & Properties before turning on Protect Sheet!',
      workedExample: {
        title: 'Locking Formulas While Keeping Slicers & Metric Switcher Clickable',
        scenario: 'You are emailing the Q4 dashboard to 12 regional managers and want zero risk of broken formulas.',
        walkthrough: '1. Select input cell L5 -> Ctrl+1 -> Protection tab -> uncheck Locked.\n2. Select all Slicers -> Right-click -> Size and Properties -> Properties -> uncheck Locked.\n3. Go to Review -> Protect Sheet -> allow "Use PivotTable & PivotChart" and "Edit objects" -> enter optional password -> OK.',
        result: 'Managers can click every Slicer and metric switch freely, but typing over any KPI card formula is safely blocked.'
      }
    },
    DASH_L16: {
      extraConcept: 'Your Capstone Dashboard ties every module together into a portfolio-grade asset you can demonstrate live during data analyst job interviews: clean 60-30-10 visual hierarchy (Module 1), 3-Layer tbl_Sales + Named PivotTables + IFERROR/GETPIVOTDATA engine (Module 2), connected Slicers + Timeline + Dynamic Title + Sparklines/Data Bars (Module 3), and App Navigation + CHOOSE Metric Switcher + Sheet Protection (Module 4).',
      workedExample: {
        title: 'Completing Your 100-Point Capstone Quality Audit',
        scenario: 'Before submitting Module4_Complete_Executive_Capstone_Dashboard.xlsx for certification, run a final 4-point executive stress test.',
        walkthrough: '1. Paste 1 brand-new test sale row into Raw_Data -> press Ctrl+Alt+F5 -> confirm all KPIs & charts update cleanly.\n2. Click every Slicer button and the L5 Metric Switcher -> confirm zero #REF!, #VALUE!, or #N/A errors appear.\n3. Press Ctrl+P (Print Preview) -> verify the entire dashboard fits neatly onto 1 Landscape page.',
        result: 'Your workbook passes all 4 rubric categories (Visual Hierarchy, Slicer Connections, Variance Formatting, Actionable Insights) and is ready for certificate verification and your portfolio.'
      }
    }
  };

  CURRICULUM.forEach(function (mod) {
    (mod.lessons || []).forEach(function (les) {
      var extra = DASH_DEEP_ENRICHMENT[les.id];
      if (!extra) return;
      if (extra.extraConcept && les.concept && les.concept.indexOf(extra.extraConcept.slice(0, 30)) === -1) {
        les.concept = les.concept + '\n\n' + extra.extraConcept;
      }
      if (extra.workedExample) {
        les.workedExample = extra.workedExample;
      }
    });
  });

  // 5. Guided Dashboard Tour Definitions (Explains every element clearly)
  const DASHBOARD_TOUR_STEPS = [
    {
      id: 'formula',
      badge: '1',
      title: 'Dynamic Formula Bar (fx)',
      targetSelector: '.formula-bar-display',
      whatItIs: 'Shows the live Excel formula generating the dashboard headline title automatically.',
      whatToTry: 'Click any Quarter or Division button below and watch the text and ₦ revenue inside this bar rewrite itself live!',
      howInExcel: 'Write ="Executive Scorecard — " & H5 & " (" & TEXT(B4,"₦#,##0") & ")" in a cell, then link your Chart Title via the Formula Bar (Lesson 11).'
    },
    {
      id: 'slicers',
      badge: '2',
      title: 'Clickable Slicers (Filters)',
      targetSelector: '.slicer-ribbon',
      whatItIs: 'Friendly visual filter buttons so managers can slice the whole company by Quarter or Division in one click.',
      whatToTry: 'Click "Retail", then click "Q3". Notice how EVERY KPI card, chart bar, and target progress bar recalculates together!',
      howInExcel: 'PivotTable Analyze -> Insert Slicer -> Right-click Slicer -> Report Connections -> check all PivotTables (Lesson 9).'
    },
    {
      id: 'kpis',
      badge: '3',
      title: '4 Executive KPI Cards',
      targetSelector: '.dash-kpi-row',
      whatItIs: 'Your 5-Second Business Health Check: Revenue (money earned), Gross Profit Margin % (profit kept per ₦100), Active Clients (customer count), and CSAT (satisfaction out of 5.0).',
      whatToTry: 'Switch between "Enterprise", "Retail", and "Digital" and watch all 4 numbers AND their green/red target badges change live!',
      howInExcel: 'Link each card cell or Text Box border to Calc_Pivots (=Calc_Pivots!B4) via the Formula Bar — never type static numbers! (Lesson 4).'
    },
    {
      id: 'channel',
      badge: '4',
      title: 'Clickable Channel Bar Chart',
      targetSelector: '#dashChannelPanel',
      whatItIs: 'Ranks which sales channel brings in the most revenue (Direct Sales, Online Portal, Self-Serve SaaS, Corporate Partners, Affiliates).',
      whatToTry: 'CLICK ANY BAR (for example, "Self-Serve SaaS") to cross-filter the entire dashboard by that channel! Click it again to clear.',
      howInExcel: 'Build PT_Channel on Calc_Pivots sorted Largest to Smallest -> Insert -> 2D Clustered Bar Chart -> Hide Field Buttons (Lesson 7).'
    },
    {
      id: 'targets',
      badge: '5',
      title: 'Quarterly Target Progress Bars',
      targetSelector: '#dashQuarterPanel',
      whatItIs: 'Compares Actual Revenue vs. Quarterly Goal for your active selection. Green = met target (>=100%), Amber = close (88–99%), Red = missed (<88%).',
      whatToTry: 'Click "Retail" or "Enterprise" in the Division Slicer and watch Q1–Q4 targets recalculate live — notice Q3 flags Amber/Red!',
      howInExcel: 'Compute % Achieved (=Actual/Target) -> Home -> Conditional Formatting -> Data Bars -> Manage Rules -> Min=0, Max=1 (Lesson 12).'
    },
    {
      id: 'live_data',
      badge: '6',
      title: 'Raw Data & Real .xlsx Download',
      targetSelector: '#dashActionStrip',
      whatItIs: 'Inspect all 36 raw transaction rows, test adding a new sale live, and download the real visual 4-sheet Microsoft Excel Dashboard (.xlsx) with 3 native charts!',
      whatToTry: 'Click "Simulate New Sale" to add a ₦4.5M Q3 Retail order and watch Q3 turn Green — then click "Download Excel Dashboard (.xlsx)" to open it in Excel!',
      howInExcel: 'Format Raw_Data as an Excel Table (Ctrl+T -> tbl_Sales) so pasting new rows and clicking Refresh All updates everything automatically (Lessons 5–6).'
    }
  ];

  window.GreachDashCurriculum = {
    INITIAL_DASH_DATA: INITIAL_DASH_DATA,
    MODULE_DATASETS: MODULE_DATASETS,
    MODULE_TOUR_STEPS: MODULE_TOUR_STEPS,
    CURRICULUM: CURRICULUM,
    DASHBOARD_TOUR_STEPS: DASHBOARD_TOUR_STEPS,
    downloadDatasetCsv: downloadDatasetCsv,
    downloadWorkingExcelWorkbook: downloadWorkingExcelWorkbook
  };
})();
