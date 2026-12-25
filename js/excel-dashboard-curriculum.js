/**
 * Greach Impact Academy — Executive Excel Dashboard Self-Paced Curriculum & Workbook Engine
 * Built for true self-paced learners:
 * - Explains every concept, acronym, and dashboard part in clear, everyday beginner-friendly language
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
      extraConcept: 'In corporate reporting, visual hierarchy determines whether leadership trusts your numbers immediately: place your 4 headline KPIs in the top 20% of the screen, trend and channel comparisons in the middle 50%, and detailed action tables in the bottom 30% so an executive spots risks in under 5 seconds without scrolling through raw rows.',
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


  // === HUMANIZED GRANULAR DEPTH & 4-QUESTION QUIZ ENRICHMENT ===
  const DASH_ENRICHMENT = {
  "DASH_L1": {
    "zeroAssumption": "Never built a dashboard in your life? Breathe easy. A dashboard is NOT a complicated piece of software — it is simply one neat summary tab in Excel that reads your messy sales sheet and shows the 4 biggest numbers and 2 clean charts on a single screen.",
    "extraConcept": "Think about what happens when a managing director asks you on Monday morning: 'How did the business perform this quarter?' If you send them a 2,400-row transaction log, they have to spend 20 minutes squinting, filtering, and adding numbers themselves — and they will still ask you what it means.\n\nWhen you organize your sheet by the 5-Second Rule (Top = big headline numbers, Middle = visual trend charts, Bottom = detailed breakdown), your director absorbs the exact story before their coffee cools down. Every single box earns its space by answering one real decision question.",
    "workedExample": {
      "title": "Damilola Turns a 14-Tab Monday Report Into a 1-Screen Executive Scorecard",
      "scenario": "Damilola worked as a junior operations analyst for a logistics company in Ikeja. Every Monday at 8:00 AM, her CEO waited for a 14-tab Excel workbook showing deliveries across Lagos, Abuja, and Port Harcourt. Meetings dragged on for 90 minutes because nobody could agree on whether delivery revenue was ahead or behind target.",
      "walkthrough": "Damilola added one clean front sheet called Executive_Dashboard. Across the top row she placed 4 large KPI cards (Total Deliveries, Revenue vs Target, On-Time Rate %, and Average Cost per Trip). Below them she placed two 2D charts: Revenue by City and Monthly On-Time Trend, wired to clickable Quarter buttons.",
      "result": "The next Monday meeting finished in 18 minutes. Within 5 seconds, the CEO spotted that Port Harcourt on-time delivery had dropped from 94% to 81% in Q3 due to two broken vans, approved immediate repairs, and praised Damilola in front of the entire leadership team."
    },
    "extraQuizzes": [
      {
        "q": "Your manager opens your Excel dashboard for the first time. According to the 5-Second Rule, what should they be able to grasp immediately?",
        "options": [
          "Overall business health (headline KPIs vs target) and where attention is needed, without scrolling through raw rows",
          "Every individual customer phone number and invoice address",
          "How many hours you spent writing formulas",
          "A gallery of 12 different 3D pie charts"
        ],
        "correctIndex": 0,
        "explanation": "A strong executive dashboard surfaces the headline health check first so leaders know instantly whether they are winning or falling behind."
      },
      {
        "q": "Why does showing 'Revenue = ₦19.7M' by itself fail as an executive KPI?",
        "options": [
          "Without a benchmark or target (like 'vs ₦20.0M goal' or 'vs Last Quarter'), nobody knows if ₦19.7M is great news or an emergency",
          "Excel cannot display numbers in millions",
          "Managers hate seeing Naira symbols",
          "Revenue should always be hidden on a separate sheet"
        ],
        "correctIndex": 0,
        "explanation": "Context turns raw numbers into decisions. Always pair a KPI with its target, variance, or prior-period comparison."
      },
      {
        "q": "In the Inverted Pyramid (Z-Pattern) dashboard layout, where should your 4 headline KPI summary cards sit?",
        "options": [
          "Right at the top below the title and filter bar, where human eyes naturally land first",
          "Hidden at row 120 below the detailed transaction table",
          "Scattered randomly in between chart legends",
          "Inside the footer print margin"
        ],
        "correctIndex": 0,
        "explanation": "Human eyes scan top-left to top-right first, then move down to supporting charts and granular breakdowns."
      }
    ]
  },
  "DASH_L2": {
    "zeroAssumption": "You do not need graphic design training or Photoshop to make an Excel sheet look sleek. Four tiny built-in clicks — hiding gridlines, adding a soft gray background, using white card blocks, and holding Alt while snapping shapes — transform a raw spreadsheet into an executive app.",
    "extraConcept": "Raw Excel sheets look chaotic because faint gray boxes cut across every inch of your screen, fighting your charts for visual attention. The moment you uncheck View -> Gridlines and paint the sheet a whisper-soft cool gray (#F1F5F9), white rectangular cards suddenly pop forward like floating glass panels.\n\nThe secret weapon experienced BI designers use is narrow spacer columns (width 2.5) and Alt-Snapping. Holding the Alt key while dragging any chart or shape makes its edge lock magnetically to exact cell corners — zero crooked borders, zero amateur gaps.",
    "workedExample": {
      "title": "Emeka Fixes His Crooked Sales Tracker Before a Board Pitch",
      "scenario": "Emeka built accurate formulas for his FMCG distributor in Aba, but his sheet still had harsh gridlines, charts overlapping row headers, and four KPI boxes of slightly different sizes. His Sales Director quietly asked if they should pay an agency to redesign it in PowerPoint.",
      "walkthrough": "Emeka spent 10 minutes hiding gridlines, filling the sheet canvas with #F1F5F9, setting equal 3-column card zones separated by skinny 2.5-width spacers, and holding Alt to snap every white KPI card and chart to exact column edges.",
      "result": "At the board review, the Finance Director asked which expensive BI software Emeka had bought. When he revealed it was pure Microsoft Excel, he became the go-to reporting specialist for all four regional branches."
    },
    "extraQuizzes": [
      {
        "q": "Why do senior dashboard builders fill the entire dashboard worksheet with soft light gray (#F1F5F9) instead of leaving it plain white?",
        "options": [
          "So crisp pure-white (#FFFFFF) KPI cards and charts stand out cleanly with clear visual separation",
          "Because Excel formulas run faster on gray backgrounds",
          "To hide formula errors like #DIV/0!",
          "Because white sheets cannot be printed"
        ],
        "correctIndex": 0,
        "explanation": "Subtle contrast between a soft gray canvas and pure white cards creates modern depth without heavy black borders."
      },
      {
        "q": "What keyboard key should you hold down in Microsoft Excel while dragging or resizing a chart so it snaps neatly to exact cell grid edges?",
        "options": [
          "The Alt key (Option on Mac)",
          "The Caps Lock key",
          "The Tab key",
          "The Escape key"
        ],
        "correctIndex": 0,
        "explanation": "Holding Alt activates magnetic cell-border snapping, guaranteeing razor-sharp alignment across every card and chart."
      },
      {
        "q": "What is the purpose of creating skinny empty 'spacer columns' (Width = 2.5) between your KPI card columns?",
        "options": [
          "They create uniform, clean breathing room (gutters) between cards and charts just like a professional web dashboard",
          "They store secret hidden passwords",
          "Excel requires an empty column between every formula",
          "They stop PivotTables from refreshing"
        ],
        "correctIndex": 0,
        "explanation": "Consistent whitespace gutters prevent cards from colliding and make the whole layout calm and scannable."
      }
    ]
  },
  "DASH_L3": {
    "zeroAssumption": "If you have ever felt unsure which colors look 'professional' vs 'loud', the 60-30-10 rule removes all guesswork forever. You do not need an eye for art — you just follow a simple 3-color budget.",
    "extraConcept": "Beginners often fall into the 'Rainbow Chart Trap': making Lagos bright red, Abuja neon yellow, Kano purple, and Enugu lime green. When every bar screams in a different color, the reader's brain gets exhausted trying to remember what each color means.\n\nInstead, spend 60% of the screen on calm neutrals (soft gray canvas + white cards), 30% on one trustworthy brand color (Deep Navy or Indigo for standard bars and titles), and save the final 10% for meaningful traffic-light signals: Green ONLY when a metric beats target, and Red/Amber ONLY when something misses target and needs action.",
    "workedExample": {
      "title": "Aisha Replaces a 9-Color 'Skittles' Chart With 60-30-10 Visual Focus",
      "scenario": "Aisha prepared a branch performance chart for her microfinance bank's 9 branches. Excel's default 'Vary Colors by Point' made every branch bar a different bright neon shade, so during the review meeting executives spent two minutes squinting back and forth at the legend.",
      "walkthrough": "Aisha painted 8 healthy branch bars in a single calm Slate-Blue (#3B82F6), removed the redundant legend because branch names were already on the axis, and highlighted ONLY the single underperforming branch (Surulere, at 74% of target) in a crisp Coral-Red (#DC2626).",
      "result": "The moment the slide appeared, every eye jumped straight to the Surulere bar in under two seconds. The regional manager immediately asked what support Surulere needed, cutting wasted discussion time in half."
    },
    "extraQuizzes": [
      {
        "q": "In the 60-30-10 dashboard color rule, what should the bright 10% accent colors (like Emerald Green or Alert Red) be reserved for?",
        "options": [
          "Actionable performance signals — highlighting metrics that beat target or urgently missed target",
          "Painting the background of every single cell on the worksheet",
          "Giving every single bar in a 10-bar chart a different rainbow color",
          "Decorating random borders and company logos"
        ],
        "correctIndex": 0,
        "explanation": "When color is reserved for meaning (good vs warning vs danger), leaders spot problems effortlessly without reading paragraphs."
      },
      {
        "q": "Why is turning on 'Vary Colors by Point' (rainbow bars) usually a bad design choice for a business bar chart?",
        "options": [
          "It creates visual noise without adding any new information — the axis labels already tell you which category each bar represents",
          "Excel refuses to save files with more than three colors",
          "Rainbow bars change the underlying mathematical values",
          "Slicers stop working on multi-colored charts"
        ],
        "correctIndex": 0,
        "explanation": "Using one unified brand color for normal bars keeps the visual calm and lets exception highlights jump out."
      },
      {
        "q": "Roughly 1 in 12 men has red-green color vision deficiency. How can a thoughtful analyst make status indicators accessible to everyone?",
        "options": [
          "Pair colors with directional arrows or clear text labels (e.g. '▲ +12% On Target' or '▼ -8% Below Goal'), not color alone",
          "Remove all numbers and only show solid circles",
          "Use bright neon yellow text on a white background",
          "Make all text 6pt font size"
        ],
        "correctIndex": 0,
        "explanation": "Combining clear icons/symbols and high-contrast text with color guarantees every stakeholder reads the exact same message."
      }
    ]
  },
  "DASH_L4": {
    "zeroAssumption": "Ever seen a sleek rounded card in Excel that updates its big bold revenue number all by itself? Beginners often type numbers by hand inside text boxes — which breaks the moment next month's sales arrive. Here you learn the 10-second Formula Bar link trick that keeps every card 100% live.",
    "extraConcept": "A professional KPI card always answers three micro-questions inside one tidy box: (1) What metric am I looking at? (small uppercase muted label like TOTAL REVENUE), (2) What is the current number? (large bold 22pt–26pt figure like ₦79.8M), and (3) Is that good or bad? (small green/red subtitle like '+6.2% vs Target').\n\nTo make a Shape or Text Box dynamically display a live cell value, never type the formula inside the box body. Click the outer border of the shape, click UP into the Formula Bar (fx), type `=Calc_Pivots!B4`, and press Enter. Excel binds the shape directly to that live cell.",
    "workedExample": {
      "title": "Chinedu Eliminates Copy-Paste Mistakes on Monthly CEO Scorecards",
      "scenario": "Every Friday, Chinedu manually typed updated weekly sales figures into four rounded rectangle cards on his company's Excel summary. One busy Friday he accidentally typed ₦4.2M instead of ₦42M, causing a brief panic before anyone caught the missing zero.",
      "walkthrough": "Chinedu moved all four KPI calculations onto his hidden helper sheet (`Calc_Pivots!B4:B7`), clicked each card's border, and linked them via the Formula Bar (`=Calc_Pivots!B4`). He also formatted the variance subtitle with a custom green/red number format so positive numbers automatically show `▲` and negatives show `▼`.",
      "result": "Zero manual typing errors ever happened again. Whenever new sales are pasted and refreshed, all four executive cards update simultaneously in under a second."
    },
    "extraQuizzes": [
      {
        "q": "When linking a Rounded Rectangle shape to a live KPI cell (`Calc_Pivots!B4`), where MUST you type `=Calc_Pivots!B4`?",
        "options": [
          "Click the outer border of the shape first, then click inside the top Formula Bar (fx) and type `=Calc_Pivots!B4`",
          "Double-click inside the shape text area and type it as normal text",
          "Type it into the Excel search bar",
          "Paste it into the worksheet tab name"
        ],
        "correctIndex": 0,
        "explanation": "Typing inside the shape body treats `=Calc_Pivots!B4` as plain literal text. Only the Formula Bar creates a live dynamic cell link."
      },
      {
        "q": "What happens if you try to type a complex calculation like `=SUM(Raw_Data!G2:G100)` directly into a Shape's Formula Bar?",
        "options": [
          "Excel rejects it — Shapes can ONLY link to a single cell reference (like `=Calc_Pivots!B4`), so calculate in a helper cell first",
          "Excel automatically creates a PivotTable",
          "It deletes the shape permanently",
          "It turns the shape into a 3D pie chart"
        ],
        "correctIndex": 0,
        "explanation": "Shapes only accept direct cell references (or Named Ranges). Always compute the math in a clean staging cell on Layer 2 first."
      },
      {
        "q": "Which combination makes a KPI card easiest for a busy executive to read at a glance?",
        "options": [
          "Small uppercase metric title + huge bold headline value + concise vs-Target trend line below",
          "A 5-sentence paragraph explaining how SUMIFS works",
          "All three lines in the exact same tiny 9pt gray font",
          "Spinning animated clip art next to the number"
        ],
        "correctIndex": 0,
        "explanation": "Strong typographic hierarchy guides the eye straight to the headline figure while keeping context effortless."
      }
    ]
  },
  "DASH_L5": {
    "zeroAssumption": "If you have ever opened a messy spreadsheet where raw sales rows, half-broken SUM formulas, and overlapping charts were all crammed onto 'Sheet1', you already know why pros never build that way. The 3-Layer Architecture simply gives every job its own clean room.",
    "extraConcept": "Think of a well-run restaurant: (1) The Storeroom (`Raw_Data`) holds raw ingredients neatly labeled in rows and columns — zero cooking happens here. (2) The Kitchen (`Calc_Pivots`) chops, summarizes, and calculates every PivotTable and helper KPI behind the scenes. (3) The Dining Room (`Executive_Dashboard`) is what your guests see — spotless, visual, and completely free of kitchen clutter.\n\nWhy does separating these three tabs save hours every month? Because when February's raw CSV export arrives from your accounting app, you paste it straight into Layer 1 (`Raw_Data`), hit `Refresh All`, and Layer 2 and Layer 3 update automatically without you ever risking breaking your visual layout.",
    "workedExample": {
      "title": "Ngozi Cuts Her Month-End Reporting Time From 6 Hours to 4 Minutes",
      "scenario": "At an e-commerce retailer in Lekki, Ngozi inherited a single giant worksheet where raw orders sat in Columns A–M and charts floated over Columns O–Z. Every time she inserted rows for new orders, half the charts stretched vertically and formulas broke.",
      "walkthrough": "Ngozi rebuilt the workbook into 3 clean tabs: `Raw_Data` (strictly tabular order rows), `Calc_Pivots` (all summary PivotTables and KPI staging cells), and `Executive_Dashboard` (only KPI cards, charts, and Slicers).",
      "result": "Next month, Ngozi simply dropped 1,200 new order rows into `Raw_Data` and clicked Data -> Refresh All. Every single chart, KPI card, and regional scorecard updated cleanly in 4 minutes flat."
    },
    "extraQuizzes": [
      {
        "q": "In the 3-Layer Dashboard Architecture, what belongs strictly on Layer 1 (`Raw_Data`)?",
        "options": [
          "Clean tabular transaction rows (1 header row, no blank rows, no manual subtotal rows, no charts)",
          "Executive KPI cards and company logos",
          "Summary PivotTables side by side",
          "Merged decorative title banners across rows 1 to 4"
        ],
        "correctIndex": 0,
        "explanation": "Keeping Raw_Data strictly tabular ensures Excel Tables and PivotTables read every record cleanly with zero corruption."
      },
      {
        "q": "Why should you NEVER place PivotTables directly on the same tab as your Raw Data or your Executive Dashboard?",
        "options": [
          "Expanding PivotTables can collide with nearby cells, stretch row heights, and distort your polished dashboard layout",
          "Excel forbids having more than one PivotTable in a workbook",
          "PivotTables only work if placed on Sheet1",
          "Charts cannot read data from another worksheet"
        ],
        "correctIndex": 0,
        "explanation": "Isolating PivotTables on Layer 2 (`Calc_Pivots`) protects your front-end visual layout from resizing glitches."
      },
      {
        "q": "When new monthly data arrives in a 3-Layer workbook, what is the analyst's repeatable workflow?",
        "options": [
          "Append the new rows to the Layer 1 Excel Table (`Raw_Data`) and click Data -> Refresh All",
          "Delete all charts and build the dashboard from scratch every month",
          "Manually retype every KPI card number",
          "Email the raw CSV file directly to the CEO"
        ],
        "correctIndex": 0,
        "explanation": "A clean 3-Layer model turns recurring monthly reporting into a 2-step refresh instead of a painful manual rebuild."
      }
    ]
  },
  "DASH_L6": {
    "zeroAssumption": "Most Excel beginners think a colored grid with borders is already a 'Table'. In Microsoft Excel, a real Excel Table (created with `Ctrl + T`) is a supercharged container that automatically stretches to catch new data — and it takes literally two seconds to create.",
    "extraConcept": "Here is the classic trap that quietly ruins beginner dashboards: your PivotTable points to `Raw_Data!$A$1:$K$500`. Next month, you paste 80 new orders in rows 501–580 and hit Refresh. Nothing changes! Your report is now silently missing 80 sales because the old static range stopped at row 500.\n\nWhen you press `Ctrl + T` and name your table `tbl_Sales` (via Table Design -> Table Name), your PivotTables and SUMIFS formulas point to `tbl_Sales` instead of `$A$1:$K$500`. Paste row 501 tomorrow, and `tbl_Sales` expands automatically — even copying your helper columns (like `Gross_Profit = [@Revenue]-[@Cost]`) all the way down instantly!",
    "workedExample": {
      "title": "Bola Prevents a ₦14M Missing-Sales Error With One Ctrl + T Shortcut",
      "scenario": "Bola pasted 95 December invoices below row 320 of her company's sales sheet and refreshed her dashboard. Because her PivotTable referenced a fixed range `A1:J320`, December's ₦14M in sales never appeared — nearly causing the team to miss their annual bonus calculation.",
      "walkthrough": "Bola clicked inside her data, pressed `Ctrl + T`, verified 'My table has headers', named the table `tbl_Sales`, and changed her PivotTable's Data Source to `tbl_Sales`.",
      "result": "From that day forward, every pasted row snapped into `tbl_Sales` automatically, helper margin formulas auto-filled down in milliseconds, and zero invoices were ever dropped again."
    },
    "extraQuizzes": [
      {
        "q": "What happens when you paste 50 new sales rows right underneath an official Excel Table (`tbl_Sales`)?",
        "options": [
          "The table automatically expands to include the 50 new rows, copies calculated columns down, and feeds PivotTables on Refresh",
          "Excel deletes the 50 new rows to protect the table",
          "You must manually rewrite every formula range from row 100 to row 150",
          "All existing charts turn blank"
        ],
        "correctIndex": 0,
        "explanation": "Auto-expansion is the #1 reason every production Excel dashboard starts with `Ctrl + T`."
      },
      {
        "q": "In Structured Table References, what does `=[@Revenue]-[@Cost]` mean?",
        "options": [
          "Take the Revenue value in THIS same row and subtract the Cost value in THIS same row",
          "Subtract the entire Cost column total from cell A1",
          "Email the Revenue cell to an address with `@`",
          "Multiply Revenue by Cost across all sheets"
        ],
        "correctIndex": 0,
        "explanation": "The `@` symbol means 'this row', making table formulas dramatically easier to read and audit than `=G2-H2`."
      },
      {
        "q": "Which naming convention is valid and professional for an Excel Table in Table Design -> Table Name?",
        "options": [
          "`tbl_Sales` (no spaces, clear prefix)",
          "`My Sales Table 2026` (contains spaces)",
          "`2026_Sales` (starts with a number)",
          "`Table1` left unchanged across 8 different tables"
        ],
        "correctIndex": 0,
        "explanation": "Excel Table names cannot contain spaces or start with numbers. Clean prefixes like `tbl_Sales` keep formulas self-documenting."
      }
    ]
  },
  "DASH_L7": {
    "zeroAssumption": "Never built a PivotTable? Picture sorting a giant stack of paper receipts into neat piles by Sales Channel and adding up each pile automatically in 3 seconds — without writing a single formula. That is all a PivotTable does!",
    "extraConcept": "Beginners often spend an hour writing twenty fragile `SUMIFS` formulas to summarize revenue by Channel, by Quarter, and by Division. A PivotTable does the exact same aggregation in 4 drag-and-drop clicks — AND automatically adapts when a brand-new Sales Channel appears next quarter.\n\nPro tip that saves massive headaches: right-click every PivotTable -> PivotTable Options -> UNCHECK 'Autofit column widths on update'. Otherwise, every time someone clicks a Slicer, Excel resizes your columns and jumps your helper sheet around. Build your first PivotTable (`PT_Channel`), name it cleanly, then copy-paste it to create `PT_Quarter` and `PT_KPI` so they share ONE memory cache!",
    "workedExample": {
      "title": "Sadiq Builds 4 Executive Breakdowns in 90 Seconds Using Shared-Cache Pivots",
      "scenario": "Sadiq had 4,800 pharmacy sales transactions across 6 regions and needed separate charts for Revenue by Channel, Monthly Trend, Top 5 Products, and Division Margin. Writing manual formulas for all four tables was slow and broke whenever a new product launched.",
      "walkthrough": "On `Calc_Pivots`, Sadiq inserted ONE PivotTable from `tbl_Sales`, named it `PT_Channel`, unchecked Autofit Column Widths, and sorted Largest to Smallest. He then copied that PivotTable three times into clean vertical spacing to create `PT_Quarter`, `PT_Product`, and `PT_KPI`.",
      "result": "Because all four PivotTables shared one Pivot Cache, a single Slicer controlled every chart simultaneously, and file size stayed tiny and fast."
    },
    "extraQuizzes": [
      {
        "q": "Why should you copy your first PivotTable to create your 2nd and 3rd PivotTables on `Calc_Pivots`?",
        "options": [
          "They automatically share ONE Pivot Cache (keeping the file fast and letting one Slicer control all of them)",
          "Excel only allows one Insert -> PivotTable click per day",
          "It doubles the revenue numbers",
          "Copied PivotTables never need to be refreshed"
        ],
        "correctIndex": 0,
        "explanation": "Sharing a Pivot Cache cuts memory usage and guarantees smooth Slicer Report Connections across every chart."
      },
      {
        "q": "Why do experienced Excel builders uncheck 'Autofit column widths on update' in PivotTable Options?",
        "options": [
          "So clicking a Slicer does not randomly shrink or widen columns and disrupt carefully designed layouts",
          "So Excel hides all column headers",
          "To prevent numbers from calculating",
          "To convert the PivotTable into plain text"
        ],
        "correctIndex": 0,
        "explanation": "Turning off Autofit keeps your calculation sheet and aligned dashboard widgets rock-steady during filtering."
      },
      {
        "q": "When showing a horizontal Bar Chart of Revenue by Sales Channel, how should you sort the underlying PivotTable?",
        "options": [
          "Sorted by Sum of Revenue (Largest to Smallest) so the highest-earning channel immediately sits at the top",
          "Random alphabetical order so viewers have to hunt for the biggest bar",
          "Sorted by transaction ID",
          "Unsorted raw entry order"
        ],
        "correctIndex": 0,
        "explanation": "Ranking bars in descending order lets executives spot the #1 revenue driver in less than a second."
      }
    ]
  },
  "DASH_L8": {
    "zeroAssumption": "Ever typed `=` and clicked inside a PivotTable, and suddenly Excel spat out a scary-looking formula starting with `=GETPIVOTDATA(...)`? Don't panic — Excel is actually trying to protect you from broken links when filters shift rows up and down!",
    "extraConcept": "Suppose `Q3 Revenue` currently sits in cell `B12` of your PivotTable. If you write a plain link `=Calc_Pivots!B12`, what happens when a manager filters the dashboard to `Q2` only? Row 12 becomes empty or shifts to Grand Total — and your KPI card shows garbage!\n\n`GETPIVOTDATA` solves this by asking the PivotTable by NAME ('Give me Sum of Revenue where Quarter = Q3') instead of by row number. And because filtering away from Q3 causes `GETPIVOTDATA` to return `#REF!`, wrapping it in `=IFERROR(GETPIVOTDATA(...), 0)` turns scary `#REF!` errors into a spotless `₦0`.",
    "workedExample": {
      "title": "Kemi Bulletproofs Her Quarterly Target Scorecard Against #REF! Crashes",
      "scenario": "Whenever Kemi's boss clicked 'Q1' on her dashboard Slicer, her Q2, Q3, and Q4 target progress rows exploded with ugly `#REF!` errors because those quarters disappeared from the filtered PivotTable.",
      "walkthrough": "Kemi replaced her fragile cell references with `=IFERROR(GETPIVOTDATA(\"Revenue\", Calc_Pivots!$A$4, \"Quarter\", $A14), 0)` — replacing the hardcoded `\"Q1\"` text with cell `$A14` so she could drag the formula down for Q1 through Q4 cleanly.",
      "result": "Now when her boss clicks 'Q1', Q1 displays its live ₦19.2M bar while Q2–Q4 cleanly show ₦0 with zero `#REF!` errors anywhere on screen."
    },
    "extraQuizzes": [
      {
        "q": "Why does wrapping `GETPIVOTDATA(...)` inside `IFERROR(..., 0)` matter so much on interactive dashboards?",
        "options": [
          "When a Slicer filters out a specific Quarter or Region, `GETPIVOTDATA` returns `#REF!`; `IFERROR` turns that safely into `0`",
          "`GETPIVOTDATA` refuses to calculate without `IFERROR`",
          "`IFERROR` makes the font bold automatically",
          "It automatically deletes empty PivotTables"
        ],
        "correctIndex": 0,
        "explanation": "No executive should ever see `#REF!` on a live dashboard. `IFERROR(..., 0)` keeps every filtered state clean."
      },
      {
        "q": "Why should you replace hardcoded text like `\"Q1\"` inside `GETPIVOTDATA` with a cell reference like `$A14`?",
        "options": [
          "So you can write the formula once and copy it down for Q1, Q2, Q3, and Q4 without editing each row by hand",
          "Because Excel does not allow quotation marks inside formulas",
          "To slow down recalculation speed",
          "Because `$A14` hides the formula from viewers"
        ],
        "correctIndex": 0,
        "explanation": "Dynamic cell references make your staging formulas scalable and eliminate copy-paste typos."
      },
      {
        "q": "What is the main advantage of `GETPIVOTDATA` over a plain cell reference like `=B12` when pulling from a PivotTable?",
        "options": [
          "It pulls the metric by exact field and item name, so it still grabs the right value even if sorting or filtering moves rows around",
          "It works without a PivotTable",
          "It creates a 3D pie chart automatically",
          "It ignores all Slicers permanently"
        ],
        "correctIndex": 0,
        "explanation": "Name-based lookup protects your KPIs from silently pulling the wrong row whenever PivotTable order changes."
      }
    ]
  },
  "DASH_L9": {
    "zeroAssumption": "A Slicer is simply a big, friendly, clickable filter button — just like shopping filters on Jumia or Amazon ('Filter by Brand', 'Filter by Size'). One click updates every connected chart and KPI card together!",
    "extraConcept": "Most beginners insert a Slicer from their first PivotTable, move it to the dashboard, click 'Retail', and wonder why ONLY ONE chart moved while the other three stayed frozen! That happens because by default, a new Slicer is only wired to the single PivotTable it was born from.\n\nThe magic 3-second fix is **Report Connections**: right-click your Slicer -> click Report Connections -> check the box next to EVERY PivotTable (`PT_Channel`, `PT_Quarter`, `PT_KPI`). Now one click on 'Retail' updates every single KPI card and chart across the entire screen in unison. Also set Columns = 4 (in Slicer Settings) to turn tall vertical boxes into sleek horizontal button strips!",
    "workedExample": {
      "title": "Femi Turns a Static Board Slide Deck Into a Live Q&A Exploration Tool",
      "scenario": "During quarterly reviews at a telecom distributor in Abuja, executives always interrupted Femi's PowerPoint deck with 'Wait — what if we look at Enterprise only in Q4?' Femi used to say 'I will email you tomorrow' because his charts were frozen screenshots.",
      "walkthrough": "Femi added two sleek horizontal Slicers (`Quarter` and `Division`) across Row 5 of his Excel dashboard, removed Slicer headers for a clean web-app look, and wired both Slicers via Report Connections to all four PivotTables.",
      "result": "During the next board meeting, Femi projected his live Excel dashboard and answered seven ad-hoc executive questions in real time with single clicks. The COO asked him to train the rest of the finance team."
    },
    "extraQuizzes": [
      {
        "q": "You click 'Enterprise' on your Division Slicer, and your Channel chart updates — but your KPI cards and Quarterly chart do NOT move. What did you forget?",
        "options": [
          "Right-click the Slicer -> Report Connections -> check every PivotTable that should respond to this Slicer",
          "Restart Microsoft Windows",
          "Change the Slicer background color to red",
          "Delete your Raw_Data tab"
        ],
        "correctIndex": 0,
        "explanation": "Report Connections is the wiring harness that links one Slicer to multiple PivotTables sharing the same cache."
      },
      {
        "q": "How do you turn a tall, narrow vertical Slicer into a sleek horizontal row of filter pills across the top of your dashboard?",
        "options": [
          "Click the Slicer -> Slicer ribbon tab -> increase Columns (e.g. from 1 to 4) and shorten its height",
          "Rotate the monitor sideways",
          "Merge cells behind the Slicer",
          "Convert the Slicer to a PDF"
        ],
        "correctIndex": 0,
        "explanation": "Setting Columns equal to the number of options lays buttons neatly side-by-side in a horizontal bar."
      },
      {
        "q": "Why is turning on 'Hide items with no data' inside Slicer Settings helpful in clean executive dashboards?",
        "options": [
          "It removes dead grayed-out buttons for deleted or empty categories so executives only see active choices",
          "It deletes rows from your Raw_Data table",
          "It disables the Clear Filter button",
          "It locks the workbook with a password"
        ],
        "correctIndex": 0,
        "explanation": "Hiding empty items keeps Slicers uncluttered after old categories or discontinued products are removed."
      }
    ]
  },
  "DASH_L10": {
    "zeroAssumption": "Need to filter sales from March to August without clicking six separate month buttons? Excel's Timeline Slicer is a drag-and-slide calendar bar built specifically for Date columns — no coding needed!",
    "extraConcept": "Beginners often hit one frustrating snag when trying to insert a Timeline: Excel pops up a message saying 'We can't create a Timeline for this report because it doesn't have a field formatted as Date.' That happens whenever dates were typed as text (like `'14/01/2026'` stored as text or `'Jan-26'`).\n\nOnce your `Date` column holds real Excel dates (right-aligned numbers under the hood, e.g., `2026-01-14`), click inside any PivotTable -> PivotTable Analyze -> Insert Timeline -> check `Date`. Just like a regular Slicer, wire it via Report Connections to every PivotTable! Executives can even toggle the top-right dropdown of the Timeline between Years, Quarters, Months, and Days.",
    "workedExample": {
      "title": "Yusuf Diagnoses a Mid-Year Cash Dip Across April–September in 3 Seconds",
      "scenario": "Yusuf's retail chain ran a 6-month promotional campaign from April through September, crossing the Q2/Q3 boundary. Standard Quarter buttons forced him to look at Q2 and Q3 separately, hiding the exact campaign window.",
      "walkthrough": "Yusuf verified that his `Date` column in `tbl_Sales` contained true Excel date values, inserted a Timeline Slicer set to `Months`, wired it via Report Connections to all PivotTables, and dragged the blue slider cleanly from Apr to Sep.",
      "result": "The dashboard instantly isolated the exact 6-month campaign revenue, margin, and client count — revealing that promotional discounting boosted volume by 28% while holding gross margin above 37%."
    },
    "extraQuizzes": [
      {
        "q": "Excel refuses to show your `Date` column inside the Insert Timeline dialog. What is the most common cause?",
        "options": [
          "The values in the Date column are stored as plain text strings instead of true Excel numeric dates",
          "The workbook has too many colors",
          "You forgot to turn on Gridlines",
          "Timelines only work on Fridays"
        ],
        "correctIndex": 0,
        "explanation": "Excel Timelines strictly require true date serial values. Convert text dates using Text to Columns or `DATEVALUE`."
      },
      {
        "q": "Can a single Timeline Slicer filter 4 different PivotTables across your dashboard at the same time?",
        "options": [
          "Yes — right-click the Timeline -> Report Connections -> check all PivotTables sharing the same Pivot Cache",
          "No, a Timeline can only ever control one chart",
          "Only if you write VBA macros",
          "Only if you duplicate the Raw_Data tab four times"
        ],
        "correctIndex": 0,
        "explanation": "Just like standard Slicers, Timelines use Report Connections to synchronize every chart and KPI card."
      },
      {
        "q": "What built-in feature inside a Timeline lets an executive switch effortlessly between Quarters and Months?",
        "options": [
          "The Time Level dropdown in the top-right corner of the Timeline box (Years / Quarters / Months / Days)",
          "Rebuilding the entire PivotTable from scratch",
          "Manually typing new dates into the chart title",
          "Deleting the Date column"
        ],
        "correctIndex": 0,
        "explanation": "The built-in Time Level selector lets viewers zoom from yearly overviews down to individual months in one click."
      }
    ]
  },
  "DASH_L11": {
    "zeroAssumption": "Ever seen a dashboard chart whose title stays frozen as 'Sales Chart' even after someone filters to 'Q3 — Retail'? Linking a chart title to one clever Excel text formula makes the headline rewrite itself automatically like live web software!",
    "extraConcept": "Here is why dynamic titles prevent embarrassing boardroom misunderstandings: when an executive screenshots your dashboard and pastes it into WhatsApp or an email, a static title like 'Executive Revenue Scorecard' hides the fact that a Slicer was still filtered to `Retail · Q3`! Someone looking at the screenshot thinks the entire company only made ₦4.9M.\n\nBy building a helper headline cell with `&` and `TEXT()` — for example `=\"Executive Scorecard — \" & H5 & \" (\" & D5 & \"): \" & TEXT(B4, \"₦#,##0\")` — and linking your Chart Title or Banner shape to that cell via the Formula Bar (`=Calc_Pivots!B2`), every screenshot carries its exact filter context and headline total automatically.",
    "workedExample": {
      "title": "Grace Stops Misleading Dashboard Screenshots Across Executive WhatsApp Groups",
      "scenario": "A regional director filtered Grace's dashboard to 'Digital · Q1', snapped a screenshot, and forwarded it to the Managing Director asking why total revenue looked so low. Grace had to spend 20 minutes clarifying that the screenshot only showed one division.",
      "walkthrough": "Grace added a dynamic banner formula in `Calc_Pivots!B2`: `=\"Executive Performance — \" & IF(H5=\"All\",\"All Divisions\",H5) & \" | \" & D5 & \" (Total: \" & TEXT(B4,\"₦#,##0\") & \")\"` and linked both her top banner and main chart title to that cell.",
      "result": "Now every single view and screenshot explicitly stamps the active division, quarter, and exact formatted Naira total right into the headline — eliminating confusion forever."
    },
    "extraQuizzes": [
      {
        "q": "Why must you wrap a numeric cell inside `TEXT(B4, \"₦#,##0\")` when joining it with text using `&`?",
        "options": [
          "Without `TEXT()`, Excel strips currency symbols and commas — turning `₦79,800,000` into an ugly raw `79800000`",
          "Excel crashes if you use `&` with numbers",
          "`TEXT()` converts Naira into US Dollars automatically",
          "Chart titles cannot display letters without `TEXT()`"
        ],
        "correctIndex": 0,
        "explanation": "Concatenating raw numbers drops cell formatting; `TEXT()` locks in clean currency symbols, commas, and decimal places."
      },
      {
        "q": "How do you connect a Microsoft Excel Chart Title to a dynamic formula stored in cell `Calc_Pivots!B2`?",
        "options": [
          "Click the Chart Title box once (border selected), click into the Formula Bar, type `=Calc_Pivots!B2`, and press Enter",
          "Double-click the title and paste the formula text inside the chart",
          "Rename the Excel file to `B2.xlsx`",
          "Change the chart type to a Pie Chart"
        ],
        "correctIndex": 0,
        "explanation": "Selecting the Chart Title frame and entering `=Sheet!Cell` in the Formula Bar binds it permanently to that live cell."
      },
      {
        "q": "What real-world communication risk do Dynamic Titles solve?",
        "options": [
          "When someone screenshots or prints a filtered view, the title explicitly declares WHICH filters are active so nobody misreads a subset as the whole company",
          "They increase the file size by 50MB",
          "They hide Slicers from executives",
          "They replace the need for PivotTables"
        ],
        "correctIndex": 0,
        "explanation": "Self-documenting titles protect executives from misinterpreting filtered snapshots out of context."
      }
    ]
  },
  "DASH_L12": {
    "zeroAssumption": "You don't always need a giant full-width chart to show a trend or target progress. Excel lets you tuck tiny crisp progress bars (Data Bars) and mini trend lines (Sparklines) right inside individual table cells!",
    "extraConcept": "Imagine a compact Quarterly Target Scorecard showing Q1, Q2, Q3, and Q4 achievement percentages: `101%`, `104%`, `91%`, and `112%`. Plain percentages make the eye read every digit. Adding **Conditional Formatting -> Data Bars** paints a sleek progress bar right behind each number — but watch out for the #1 beginner trap! By default, Excel sets Maximum = Automatic, which stretches `91%` or `50%` all the way to the right edge if it happens to be the largest number! Always open Manage Rules -> Edit Rule -> set Minimum Type = Number (`0`) and Maximum Type = Number (`1`) so `100%` is always a true full bar.\n\nPair that with **Sparklines** (Insert -> Sparklines -> Line) and check High Point (green dot) + Low Point (red dot) so a 4-quarter trend fits cleanly inside a single cell!",
    "workedExample": {
      "title": "Tobi Fits 12 Months of Product Trends Into a Compact 1-Page Executive Table",
      "scenario": "Tobi's product manager asked to see 12-month sales trajectories for all 8 product lines on one screen. Putting 8 full line charts on the dashboard looked cluttered and unreadable.",
      "walkthrough": "Tobi built an 8-row summary table with Total Revenue, % of Target (using 0-to-1 anchored Green Data Bars), and a 12-Month Line Sparkline column with Green High Point and Red Low Point markers enabled.",
      "result": "In one tidy half-screen panel, leadership spotted both which products missed target and the exact month each product peaked or dipped — with zero chart sprawl."
    },
    "extraQuizzes": [
      {
        "q": "Why should you manually set Data Bar Minimum = Number `0` and Maximum = Number `1` (100%) on a `% of Target` scorecard?",
        "options": [
          "Otherwise Excel scales the bar to the highest value in the column — making even a 60% miss look like a 100% full bar!",
          "Because Excel only accepts 0 and 1 in formulas",
          "To hide all percentages above 50%",
          "So Sparklines turn into Pie Charts"
        ],
        "correctIndex": 0,
        "explanation": "Anchoring Data Bars explicitly from `0` to `1` ensures visual bar length honestly reflects true goal completion."
      },
      {
        "q": "What is a Sparkline in Microsoft Excel?",
        "options": [
          "A tiny, word-sized trend chart embedded directly inside a single worksheet cell (with optional High/Low point markers)",
          "A glowing animated mouse cursor",
          "A formula that deletes blank rows",
          "A password-protected worksheet tab"
        ],
        "correctIndex": 0,
        "explanation": "Sparklines deliver rich trend context inline inside compact tables without consuming giant chart real estate."
      },
      {
        "q": "If you put Sparklines on 5 different rows (one per Division), when should you set Sparkline Axis -> 'Same for All Sparklines'?",
        "options": [
          "When you want executives to compare the true relative size/height of trends across divisions honestly, not just each row's internal ups and downs",
          "Never — different rows should always hide their scale",
          "Only when all numbers are text",
          "Only when exporting to `.txt`"
        ],
        "correctIndex": 0,
        "explanation": "Shared axes prevent a tiny ₦100k product from looking identical in scale to a ₦50M flagship line."
      }
    ]
  },
  "DASH_L13": {
    "zeroAssumption": "Ever opened an Excel workbook built by a top consultant and felt like you were clicking tabs inside a sleek website? You don't need VBA coding or macros to build that — just neat Rounded Rectangle buttons connected with plain `Ctrl + K` internal hyperlinks!",
    "extraConcept": "Default sheet tabs along the very bottom of Excel are tiny, easy to overlook, and look dated. By placing a consistent row of 3 clean navigation pills at the top of every page (`Executive Overview` | `Channel Deep-Dive` | `Raw Data`), copying that exact menu strip onto each sheet, and highlighting the active tab in solid Deep Navy while keeping inactive tabs soft light gray, your workbook behaves like an intuitive web application.\n\nAnd because it uses pure native Excel hyperlinks (`Ctrl + K` -> Place in This Document -> cell `A1`), corporate IT firewalls never block it with scary 'Macro Security Warning' popups!",
    "workedExample": {
      "title": "Miriam Delivers a Zero-Macro 3-Page Financial App Accepted by Bank IT Security",
      "scenario": "Miriam previously used VBA macros to switch sheets, but her bank's strict IT security policy stripped macros out of `.xlsm` email attachments, breaking her buttons for senior directors.",
      "walkthrough": "Miriam converted her workbook back to standard `.xlsx`, designed a clean 3-pill navigation header (`Overview`, `Regional Audit`, `Data Dictionary`), linked each pill via `Ctrl + K` -> Place in This Document, and hid the clunky bottom sheet tabs in Excel Options.",
      "result": "Every email attachment opened cleanly with zero security warnings, and executives navigated smoothly across all three views like a native BI portal."
    },
    "extraQuizzes": [
      {
        "q": "Why are `Ctrl + K` internal hyperlinks superior to VBA macros for dashboard sheet navigation in most workplaces?",
        "options": [
          "They work in standard `.xlsx` files without triggering corporate macro security warnings or IT email blocks",
          "Hyperlinks automatically rewrite SQL queries",
          "VBA macros cannot switch worksheets",
          "Hyperlinks make charts 3D"
        ],
        "correctIndex": 0,
        "explanation": "Standard `.xlsx` hyperlinks are 100% secure, portable across Windows/Mac/Web Excel, and never blocked by security banners."
      },
      {
        "q": "How do you make a multi-page navigation bar feel rock-steady instead of jumping left and right as users click between tabs?",
        "options": [
          "Copy and paste the exact same menu buttons into the exact same cell coordinates on every sheet, changing ONLY the active button's fill color",
          "Put the menu at the top of Sheet 1 and at the bottom of Sheet 2",
          "Use different font sizes on every page",
          "Leave out the active page button on each sheet"
        ],
        "correctIndex": 0,
        "explanation": "Identical placement across pages creates spatial continuity so the user's cursor and eyes stay effortlessly anchored."
      },
      {
        "q": "Which option inside the `Ctrl + K` Insert Hyperlink dialog links a button to another tab inside the SAME workbook?",
        "options": [
          "Place in This Document",
          "Create New Document",
          "E-mail Address",
          "External Web Page"
        ],
        "correctIndex": 0,
        "explanation": "'Place in This Document' lets you pick any worksheet tab and target cell (like `A1`) cleanly."
      }
    ]
  },
  "DASH_L14": {
    "zeroAssumption": "Want one single sleek chart to dynamically switch between Revenue (₦), Gross Profit (₦), and Active Clients when your boss clicks a radio button? You can build this interactive 'Metric Switcher' in 5 minutes using Excel's free Developer Form Controls and one tiny `CHOOSE()` formula!",
    "extraConcept": "Instead of cramming three separate giant bar charts onto your dashboard (one for Revenue, one for Profit, one for Clients), senior analysts save 60% of the screen by letting the viewer toggle which metric fills ONE flagship chart.\n\nHere is how the plumbing works under the hood: you insert three Option Buttons (Developer tab -> Insert -> Form Controls -> Option Button) and link them all to ONE helper cell (`Calc_Pivots!$B$1`). Clicking button 1 writes `1` into `$B$1`; button 2 writes `2`; button 3 writes `3`. Then your chart's staging column simply uses `=CHOOSE(Calc_Pivots!$B$1, C10, D10, E10)`! One click swaps every bar and even updates the chart title dynamically!",
    "workedExample": {
      "title": "Ibrahim Cuts a Cluttered 6-Chart Dashboard Down to 2 High-Impact Visuals",
      "scenario": "Ibrahim's marketing director demanded Revenue, Profit, and Customer Count charts by Channel — plus the same three by Quarter. Putting 6 charts on one screen made every bar tiny and squeezed labels into unreadable diagonal text.",
      "walkthrough": "Ibrahim added three radio buttons (`Revenue (₦)`, `Gross Profit (₦)`, `Active Clients`) linked to `Calc_Pivots!$B$1`, drove BOTH main charts from `=CHOOSE($B$1, ...)` staging columns, and linked the chart titles to `=CHOOSE($B$1, \"Revenue by Channel\", \"Gross Profit by Channel\", \"Clients by Channel\")`.",
      "result": "The dashboard now had generous breathing room, huge legible labels, and allowed executives to toggle between all three business lenses in one satisfying click."
    },
    "extraQuizzes": [
      {
        "q": "When you place three Form Control Option Buttons (`Revenue`, `Profit`, `Clients`) linked to cell `$B$1`, what value does Excel automatically put in `$B$1` when you click the 2nd button?",
        "options": [
          "The number `2`",
          "The text `\"Profit\"`",
          "`TRUE`",
          "`#N/A`"
        ],
        "correctIndex": 0,
        "explanation": "Option Buttons output their integer index (`1`, `2`, `3`...) into the linked cell — which plugs directly into `CHOOSE($B$1, ...)`!"
      },
      {
        "q": "What does `=CHOOSE($B$1, C10, D10, E10)` return when `$B$1` equals `3`?",
        "options": [
          "The value in cell `E10` (the 3rd choice in the list)",
          "The sum of C10, D10, and E10",
          "The value in cell `C10`",
          "The number `3`"
        ],
        "correctIndex": 0,
        "explanation": "`CHOOSE(index, val1, val2, val3)` picks the exact Nth option matching the index cell."
      },
      {
        "q": "Where do you turn on the 'Developer' tab in Microsoft Excel if you don't see it on your top Ribbon?",
        "options": [
          "File -> Options -> Customize Ribbon -> check the 'Developer' box on the right panel -> OK",
          "Uninstall and buy a special developer version of Excel",
          "Press Alt + F4 twice",
          "Insert a Pie Chart first"
        ],
        "correctIndex": 0,
        "explanation": "The Developer tab is already built into every standard copy of desktop Excel — it is just hidden by default until you check one box."
      }
    ]
  },
  "DASH_L15": {
    "zeroAssumption": "You spent hours perfecting your Excel dashboard — then you email it to a colleague, and five minutes later they accidentally hit Backspace on a KPI formula and break the whole page! Sheet Protection stops accidental edits while keeping every filter button 100% clickable.",
    "extraConcept": "Every single cell in Excel starts out with its 'Locked' property checked by default, which does NOTHING until you turn on Review -> Protect Sheet. That is why beginners sometimes lock themselves out of their own filter dropdowns!\n\nFollow the 3-step Bulletproofing Sequence every single time before sharing: (1) Select ONLY your interactive input/dropdown cells (like `D5`, `H5`, `L5`), press `Ctrl + 1` -> Protection tab -> UNCHECK `Locked`. (2) Click Review -> Protect Sheet -> check 'Use PivotTable & PivotChart' and 'Edit objects' (so Slicers and Option Buttons stay clickable!). (3) Hide `Calc_Pivots` cleanly so casual users see only the spotless front dashboard.",
    "workedExample": {
      "title": "Seyi Prevents Accidental Formula Overwrites Across 15 Branch Managers",
      "scenario": "Seyi emailed a monthly performance workbook to 15 branch managers. Within two days, three managers accidentally typed notes directly over his KPI cells, breaking the dynamic scorecard and emailing him panicked screenshots.",
      "walkthrough": "Seyi unlocked only the dropdown filter cells (`D5`, `H5`), enabled Protect Sheet with 'Edit objects' and 'Use PivotTable & PivotChart' checked so Slicers kept working smoothly, and hid the `Calc_Pivots` calculation sheet.",
      "result": "All 15 managers filtered their branch numbers effortlessly for the entire quarter with zero broken formulas and zero emergency support calls."
    },
    "extraQuizzes": [
      {
        "q": "Before clicking Review -> Protect Sheet, what MUST you do to any user-editable dropdown or filter input cells (like `D5` and `H5`)?",
        "options": [
          "Select those input cells -> press `Ctrl + 1` -> Protection tab -> UNCHECK 'Locked'",
          "Delete the dropdown menus",
          "Color them dark black",
          "Convert them into static text"
        ],
        "correctIndex": 0,
        "explanation": "Because all Excel cells are marked 'Locked' by default, explicitly unlocking input cells is required so users can still change filters."
      },
      {
        "q": "After turning on Sheet Protection, your Slicers suddenly become unclickable! Which checkbox inside Protect Sheet fixes that?",
        "options": [
          "Allow 'Edit objects' (and 'Use PivotTable & PivotChart') — or unlock the Slicer under Size & Properties -> Properties",
          "Delete all Slicers",
          "Turn Gridlines back ON",
          "Save the file as `.csv`"
        ],
        "correctIndex": 0,
        "explanation": "Slicers and Form Controls are worksheet objects; allowing object interaction keeps filters clickable while guarding cell formulas."
      },
      {
        "q": "Why is it good practice to inspect your finished dashboard at 100% zoom and check Print Preview (`Ctrl + P` -> Landscape -> Fit Sheet on One Page) before emailing it?",
        "options": [
          "So your boss doesn't get a 6-page sliced-up PDF if they hit Print or Export to PDF before a board meeting",
          "Because Excel formulas only recalculate in Print Preview",
          "To force Gridlines to reappear on screen",
          "Because Fit-to-1-Page speeds up PivotTables"
        ],
        "correctIndex": 0,
        "explanation": "Executives frequently hit Print or Save as PDF — configuring Landscape Fit-on-One-Page guarantees a boardroom-ready printout."
      }
    ]
  },
  "DASH_L16": {
    "zeroAssumption": "Ready to prove you can build an executive dashboard from scratch without hand-holding? Your Capstone Project is not just a graduation box to tick — it is the exact portfolio showpiece you will screen-share during data analyst job interviews!",
    "extraConcept": "Hiring managers rarely care about bullet points on a CV that just say 'Proficient in Microsoft Excel'. What makes an interviewer lean forward is seeing a clean, 3-Layer Executive Dashboard where they can ask you to click 'Q3 -> Retail', watch every KPI card, dynamic headline, bar chart, and target data bar update in real time, and then ask you to flip to `Calc_Pivots` to explain how `tbl_Sales` and `IFERROR(GETPIVOTDATA(...), 0)` power it.\n\nUse the 100-Point Rubric in Module 4's Capstone Workbook to audit your own build before submitting: Architecture (25 pts), Live Dynamic Interactivity (25 pts), Executive 5-Second UI/UX & 60-30-10 Color Discipline (25 pts), and Error-Free Bulletproofing & Insight Storytelling (25 pts).",
    "workedExample": {
      "title": "Oluwaseun Lands a Junior BI Analyst Role by Live-Demoing His Capstone Workbook",
      "scenario": "Oluwaseun applied for a Junior Data Analyst position in Victoria Island against 40 candidates. Instead of only emailing a static CV, he uploaded his Greach Impact Executive Dashboard Capstone (plus a 2-minute walkthrough video) to his portfolio link.",
      "walkthrough": "During the technical interview, the hiring manager asked him to open the Excel file, add one new simulated Q3 Retail sale into `tbl_Sales`, click Refresh All, and explain how the Q3 Target Data Bar flipped from Amber to Green automatically.",
      "result": "The manager told him he was the ONLY candidate who built a real 3-Layer Refreshable model instead of static charts — and extended a full-time offer the next afternoon."
    },
    "extraQuizzes": [
      {
        "q": "During a real data analyst job interview, what is the strongest way to demonstrate your Excel Dashboard Capstone?",
        "options": [
          "Demo the 5-Second executive story first, click Slicers live, paste one test row into `tbl_Sales` and hit Refresh All, then explain the 3-Layer architecture",
          "Read out 500 rows of raw transaction numbers",
          "Show only a blurred static screenshot with no live file",
          "Say 'I copied the formulas from Google and don't remember how they work'"
        ],
        "correctIndex": 0,
        "explanation": "Showing both business storytelling and live refreshable engineering proves you are ready for real workplace analytics."
      },
      {
        "q": "Before submitting your Capstone Dashboard for certificate review, what final audit check catches hidden mistakes?",
        "options": [
          "Click EVERY Slicer combination (including filters with zero rows) to verify zero `#REF!` or `#DIV/0!` errors appear, and test adding a new row to `tbl_Sales`",
          "Turn Gridlines back ON across the whole dashboard",
          "Delete the `Calc_Pivots` tab to save space",
          "Replace all live formulas with hardcoded typed numbers"
        ],
        "correctIndex": 0,
        "explanation": "Stress-testing every filter state and refresh cycle guarantees your workbook survives real executive exploration."
      },
      {
        "q": "What 3-sentence Executive Summary should accompany your Capstone submission?",
        "options": [
          "1) Headline performance vs target, 2) Key driver or problem area spotted (e.g. Q3 Retail dip), and 3) One concrete business recommendation backed by the numbers",
          "A list of every font color Hex code you used",
          "An apology that Excel has many tabs",
          "Only the total number of rows in the CSV file"
        ],
        "correctIndex": 0,
        "explanation": "Great analysts never stop at building pretty charts — they translate numbers into clear, actionable business recommendations."
      }
    ]
  }
};
  CURRICULUM.forEach(function (mod) {
    (mod.lessons || []).forEach(function (l) {
      const e = DASH_ENRICHMENT[l.id];
      if (!e) return;
      l.zeroAssumption = e.zeroAssumption;
      if (e.extraConcept && String(l.concept || '').indexOf(e.extraConcept.slice(0, 40)) === -1) {
        l.concept = String(l.concept || '') + '\n\n' + e.extraConcept;
      }
      if (e.workedExample) l.workedExample = e.workedExample;
      const baseQuiz = l.quiz ? [l.quiz] : [];
      l.quizzes = baseQuiz.concat(e.extraQuizzes || []);
    });
  });


  // === MODULE EXPANSION, ONLINE RESOURCES & END-OF-MODULE EXAMS ===
  const DASH_EXTRA_LESSONS = {
  "mod1": [
    {
      "id": "DASH_L17",
      "title": "17. Executive Variance Storytelling: Waterfall & Actual-vs-Target Bullet Charts",
      "duration": "18 min self-paced",
      "zeroAssumption": "Plain bar charts show HOW MUCH you sold — but CFOs and founders always ask *'HOW did we get from ₦60M Gross Revenue down to ₦18M Net Profit, and how close is each branch to its goal?'* Waterfall and Bullet charts tell that exact story in 3 seconds!",
      "concept": "Think about walking into a quarterly finance review with two choices: (A) A 12-row plain income statement table where everyone squints at numbers, or (B) A crisp **Waterfall Chart** (`Insert -> Waterfall`) showing Starting Revenue (+₦79.8M) stepping down through Cost of Goods (-₦46.5M), Marketing (-₦8.2M), and Operations (-₦7.1M) to land on Final Net Profit (=₦18.0M)! Every single person in the room grasps where the money went in under 3 seconds.\n\nPair Waterfall charts with **Actual-vs-Target Comparison Charts** (a sleek thick Navy Actual bar overlaid against a wider pale gray Target benchmark bar at `100% Series Overlap`, or a crisp vertical Target marker). Always right-click total bars inside an Excel Waterfall Chart (`Gross Revenue`, `Net Profit`) and click **'Set as Total'** — otherwise Excel floats your final profit bar awkwardly up in mid-air instead of grounding it at zero!\n\nBefore finalizing any Waterfall or Actual-vs-Target chart for the boardroom, double-check that your headline title explicitly states the unit (for example, 'FY2026 P&L Bridge in Naira Millions') and that every intermediate cost deduction reconciles to the exact bottom-line Net Profit figure.",
      "workedExample": {
        "title": "Adaeze Wins Instant Budget Approval With One P&L Waterfall Chart",
        "scenario": "Adaeze's CFO couldn't quickly show board members why record ₦80M sales still resulted in tight cash flow because the P&L sat inside a dense 24-row accounting sheet.",
        "walkthrough": "Adaeze inserted a clean 6-step Excel Waterfall Chart (`Gross Sales -> Returns -> COGS -> Delivery -> Marketing -> Net Profit`), clicked 'Set as Total' on `Gross Sales` and `Net Profit`, and colored costs muted Coral while keeping Net Profit Deep Navy.",
        "result": "Within 4 seconds the board spotted that Delivery costs had swelled to 19% of revenue and immediately approved a regional warehouse hub."
      },
      "glossary": [
        {
          "term": "Waterfall Chart (Bridge Chart)",
          "meaning": "Visualizes how a starting figure rises and falls through positive and negative steps to reach an ending total (ideal for P&L and YoY bridges)."
        },
        {
          "term": "Set as Total",
          "meaning": "Mandatory right-click step on subtotal/final bars in Excel Waterfall Charts so they anchor cleanly down to the horizontal zero baseline."
        },
        {
          "term": "Bullet / Target-Overlay Chart",
          "meaning": "Plots Actual Performance directly on top of a muted Target bar so executives see achievement vs goal in a single glance."
        }
      ],
      "steps": [
        {
          "title": "Stage a clean 6-row P&L bridge table",
          "detail": "Enter labels `Gross Revenue`, `Discounts`, `COGS`, `Operating Costs`, `Net Profit` with positive/negative numbers (`79.8`, `-3.2`, `-46.5`, `-12.1`, `18.0`).",
          "result": "Clean bridge inputs ready for visual plotting."
        },
        {
          "title": "Insert Waterfall Chart and Set Totals",
          "detail": "Select the bridge table -> Insert -> Waterfall Chart -> double-click ONLY the `Net Profit` bar -> right-click -> **Set as Total**.",
          "result": "The final Net Profit bar anchors cleanly to zero while deductions step downward smoothly!"
        },
        {
          "title": "Apply executive 60-30-10 bridge colors",
          "detail": "Set Increase = Emerald (`#10B981`), Decrease = Muted Coral (`#EF4444`), Total = Deep Navy (`#0A0A5E`), and delete the legend if labels are self-explanatory.",
          "result": "A McKinsey-grade financial bridge ready for any board pack."
        }
      ],
      "excelSteps": [
        {
          "title": "Stage a clean 6-row P&L bridge table",
          "detail": "Enter labels `Gross Revenue`, `Discounts`, `COGS`, `Operating Costs`, `Net Profit` with positive/negative numbers (`79.8`, `-3.2`, `-46.5`, `-12.1`, `18.0`).",
          "result": "Clean bridge inputs ready for visual plotting."
        },
        {
          "title": "Insert Waterfall Chart and Set Totals",
          "detail": "Select the bridge table -> Insert -> Waterfall Chart -> double-click ONLY the `Net Profit` bar -> right-click -> **Set as Total**.",
          "result": "The final Net Profit bar anchors cleanly to zero while deductions step downward smoothly!"
        },
        {
          "title": "Apply executive 60-30-10 bridge colors",
          "detail": "Set Increase = Emerald (`#10B981`), Decrease = Muted Coral (`#EF4444`), Total = Deep Navy (`#0A0A5E`), and delete the legend if labels are self-explanatory.",
          "result": "A McKinsey-grade financial bridge ready for any board pack."
        }
      ],
      "formula": "// P&L Bridge Staging Values (₦ Millions):\nGross Revenue   :  79.8  (Set as Total)\nDiscounts       :  -3.2  (Decrease)\nCOGS            : -46.5  (Decrease)\nOperating Costs : -12.1  (Decrease)\nNet Profit      :  18.0  (Set as Total)",
      "code": "// P&L Bridge Staging Values (₦ Millions):\nGross Revenue   :  79.8  (Set as Total)\nDiscounts       :  -3.2  (Decrease)\nCOGS            : -46.5  (Decrease)\nOperating Costs : -12.1  (Decrease)\nNet Profit      :  18.0  (Set as Total)",
      "breakdown": [
        "Negative values automatically step downward while positive values step upward.",
        "Double-clicking ONE single bar selects just that data point so you can click 'Set as Total' cleanly.",
        "Direct data labels above/below each bar eliminate the need for a cluttered Y-axis."
      ],
      "formulaBreakdown": [
        "Negative values automatically step downward while positive values step upward.",
        "Double-clicking ONE single bar selects just that data point so you can click 'Set as Total' cleanly.",
        "Direct data labels above/below each bar eliminate the need for a cluttered Y-axis."
      ],
      "proTip": "Use a Waterfall Chart to explain Year-over-Year revenue change (`2025 Revenue` -> `+Enterprise Growth` -> `+Digital Growth` -> `-Retail Dip` -> `2026 Revenue`) — CFOs adore YoY bridges!",
      "commonMistake": "Forgetting to right-click the final Net Profit bar and click 'Set as Total' — leaving the ending total hovering awkwardly off the baseline.",
      "practiceTask": "Open Module 1's workbook, add a 5-row P&L bridge on `KPI_Helper_Cells`, insert a Waterfall Chart, and set `Net Profit` as Total.",
      "quizzes": [
        {
          "q": "When building a P&L Waterfall Chart in Microsoft Excel, what MUST you do to the final `Net Profit` bar so it anchors cleanly at zero?",
          "options": [
            "Double-click ONLY the `Net Profit` bar -> right-click -> click **Set as Total**",
            "Make the number negative",
            "Delete the Y-axis",
            "Change it to a Pie Chart"
          ],
          "correctIndex": 0,
          "explanation": "'Set as Total' anchors subtotal and final columns down to the horizontal zero baseline."
        },
        {
          "q": "Which business question is a **Waterfall (Bridge) Chart** uniquely designed to answer?",
          "options": [
            "How a starting value rises and falls through sequential positive and negative drivers to arrive at a final total (e.g., Revenue -> Net Profit or 2025 -> 2026)",
            "Showing 100 individual customer names",
            "Testing whether two variables correlate",
            "Listing phone numbers"
          ],
          "correctIndex": 0,
          "explanation": "Waterfall charts expose cumulative step-by-step drivers better than any other business visual."
        },
        {
          "q": "How do you build a clean **Actual vs Target** comparison bar chart in Excel without confusing side-by-side clutter?",
          "options": [
            "Place a narrower bold Navy Actual bar cleanly inside a slightly wider pale-gray Target bar using `100% Series Overlap` (or Secondary Axis gap width)",
            "Put Actual on Sheet 1 and Target on Sheet 2",
            "Use two separate 3D Pie Charts",
            "Remove all Target numbers"
          ],
          "correctIndex": 0,
          "explanation": "Bullet/overlay bars pack Actual vs Goal into half the horizontal space with instant visual clarity."
        },
        {
          "q": "Why should you turn on direct **Data Labels** on a clean 5-bar Waterfall Chart and hide the horizontal gridlines?",
          "options": [
            "Executives read exact Naira figures straight off each bar without eye-straining back and forth to a cluttered axis",
            "Excel refuses to print gridlines on Waterfall charts",
            "Data labels recalculate formulas faster",
            "Gridlines hide negative numbers"
          ],
          "correctIndex": 0,
          "explanation": "Direct labeling removes visual friction and speeds up boardroom comprehension."
        }
      ],
      "quiz": {
        "q": "When building a P&L Waterfall Chart in Microsoft Excel, what MUST you do to the final `Net Profit` bar so it anchors cleanly at zero?",
        "options": [
          "Double-click ONLY the `Net Profit` bar -> right-click -> click **Set as Total**",
          "Make the number negative",
          "Delete the Y-axis",
          "Change it to a Pie Chart"
        ],
        "correctIndex": 0,
        "explanation": "'Set as Total' anchors subtotal and final columns down to the horizontal zero baseline."
      }
    }
  ],
  "mod2": [
    {
      "id": "DASH_L18",
      "title": "18. Feeding Your 3-Layer Excel Dashboard Automatically With Power Query",
      "duration": "19 min self-paced",
      "zeroAssumption": "Copying and pasting monthly CSV files into `Raw_Data` works great — until you have 6 branch files arriving every Monday! Connecting **Power Query** straight into Layer 1 (`tbl_Sales`) means you just drop new CSVs into a folder and click ONE button (`Refresh All`)!",
      "concept": "Look at how cleanly Power Query supercharges our 3-Layer Architecture: instead of manually opening 4 regional CSV exports, stripping spaces, fixing dates, and copy-pasting them into `Raw_Data`, you click `Data -> Get Data -> From File -> From Folder`, point Excel to your `Monthly_Sales_Exports` folder, clean the sample file ONCE inside Power Query (Trim, Clean, Set Types, Remove Grand Totals), and click **Close & Load To... -> Table** directly onto Layer 1 (or straight into the Data Model!).\n\nFrom that moment forward, your 3-Layer Dashboard becomes a true **Zero-Touch Automated Reporting App**: when April's CSV arrives, drag it into that folder, open your Excel Dashboard, press `Ctrl + Alt + F5` (**Refresh All**), and watch Power Query -> `tbl_Sales` -> `Calc_Pivots` -> every KPI card, Slicer, and chart update simultaneously in 3 seconds!\n\nOnce your Power Query pipeline feeds `tbl_Sales` cleanly, keep your raw folder neatly archived by month (`2026_01.csv`, `2026_02.csv`) so any auditor can trace every number on your live dashboard all the way back to the original untouched accounting export in seconds.",
      "workedExample": {
        "title": "Chukwudi Connects 5 Branch CSV Folders Directly Into His Executive Excel Dashboard",
        "scenario": "Every Monday, five branch managers uploaded separate sales CSVs to OneDrive. Merging them into `Raw_Data` manually took Chukwudi 90 minutes and occasionally dropped a branch.",
        "walkthrough": "Chukwudi used `Data -> Get Data -> From Folder`, cleaned branch casing and dates once in Power Query, loaded the unified output directly into `tbl_Sales`, and kept all his existing PivotTables and Slicers intact.",
        "result": "Monday morning reporting dropped from 90 minutes to literally ONE click on `Refresh All` (`Ctrl + Alt + F5`)!"
      },
      "glossary": [
        {
          "term": "From Folder Connector",
          "meaning": "A Power Query connector that automatically stacks every CSV or Excel file dropped into a single folder."
        },
        {
          "term": "Refresh All (Ctrl + Alt + F5)",
          "meaning": "Replays Power Query steps, updates `tbl_Sales`, and refreshes every PivotTable and chart across the workbook in sequence."
        },
        {
          "term": "Background Refresh (Turn OFF!)",
          "meaning": "In Query Properties, UNCHECK 'Enable background refresh' so PivotTables ALWAYS wait for Power Query to finish before refreshing!"
        }
      ],
      "steps": [
        {
          "title": "Connect Power Query to a clean CSV or Folder",
          "detail": "Click `Data -> Get Data -> From File -> From Text/CSV` (or `From Folder`), select your Module 2 CSV export, and click **Transform Data**.",
          "result": "Power Query Editor opens with your raw transactions."
        },
        {
          "title": "Apply repeatable cleaning steps",
          "detail": "Verify Date, Revenue, and Cost data types, Trim/Capitalize `Division` and `Channel`, and click **Close & Load To -> Table**.",
          "result": "Excel creates a self-refreshing green Table synced to your source file."
        },
        {
          "title": "Disable Background Refresh so Pivots stay in sync",
          "detail": "Right-click the query in `Queries & Connections` -> Properties -> UNCHECK **Enable background refresh** -> OK.",
          "result": "Clicking `Refresh All` now finishes Power Query FIRST, then refreshes PivotTables cleanly in one single click!"
        }
      ],
      "excelSteps": [
        {
          "title": "Connect Power Query to a clean CSV or Folder",
          "detail": "Click `Data -> Get Data -> From File -> From Text/CSV` (or `From Folder`), select your Module 2 CSV export, and click **Transform Data**.",
          "result": "Power Query Editor opens with your raw transactions."
        },
        {
          "title": "Apply repeatable cleaning steps",
          "detail": "Verify Date, Revenue, and Cost data types, Trim/Capitalize `Division` and `Channel`, and click **Close & Load To -> Table**.",
          "result": "Excel creates a self-refreshing green Table synced to your source file."
        },
        {
          "title": "Disable Background Refresh so Pivots stay in sync",
          "detail": "Right-click the query in `Queries & Connections` -> Properties -> UNCHECK **Enable background refresh** -> OK.",
          "result": "Clicking `Refresh All` now finishes Power Query FIRST, then refreshes PivotTables cleanly in one single click!"
        }
      ],
      "formula": "// One-Click Automated Pipeline inside Excel:\nFolder of CSVs -> Power Query (Applied Steps) -> Layer 1 Table -> Layer 2 Pivots -> Layer 3 Dashboard\nShortcut: Ctrl + Alt + F5 (Refresh All)",
      "code": "// One-Click Automated Pipeline inside Excel:\nFolder of CSVs -> Power Query (Applied Steps) -> Layer 1 Table -> Layer 2 Pivots -> Layer 3 Dashboard\nShortcut: Ctrl + Alt + F5 (Refresh All)",
      "breakdown": [
        "Unchecking 'Enable background refresh' guarantees PivotTables never refresh with stale pre-query data!",
        "Every time a new monthly file lands in the folder, zero manual copy-paste is needed.",
        "Your Layer 3 visual dashboard never needs to be redesigned."
      ],
      "formulaBreakdown": [
        "Unchecking 'Enable background refresh' guarantees PivotTables never refresh with stale pre-query data!",
        "Every time a new monthly file lands in the folder, zero manual copy-paste is needed.",
        "Your Layer 3 visual dashboard never needs to be redesigned."
      ],
      "proTip": "If you ever hit a 'Click Refresh All TWICE to see new numbers' bug in Excel, unchecking **Enable background refresh** on your Power Query connection fixes it 100% of the time!",
      "commonMistake": "Renaming or moving the source folder on your hard drive without updating the Power Query Source path — store shared source folders in a stable path or OneDrive/SharePoint!",
      "practiceTask": "Download Module 2's CSV file, import it into a blank Excel workbook via `Data -> From Text/CSV -> Transform Data`, uncheck Background Refresh, and build one live PivotTable on top of it.",
      "quizzes": [
        {
          "q": "Why should you UNCHECK **Enable background refresh** in Power Query Properties when PivotTables feed off that query?",
          "options": [
            "So clicking `Refresh All` finishes Power Query FIRST before refreshing PivotTables — avoiding the bug where you have to click Refresh twice!",
            "So Power Query runs twice as slowly",
            "To delete the PivotTables",
            "To turn off Slicers"
          ],
          "correctIndex": 0,
          "explanation": "Synchronous refresh guarantees PivotTables always read freshly loaded Power Query rows on the very first click."
        },
        {
          "q": "Which Power Query connector automatically combines 12 separate monthly CSV files (`Jan.csv` .. `Dec.csv`) stored inside one folder?",
          "options": [
            "`Data -> Get Data -> From File -> From Folder`",
            "`Insert -> Shapes`",
            "`View -> Freeze Panes`",
            "`Review -> Protect Sheet`"
          ],
          "correctIndex": 0,
          "explanation": "The Folder connector appends every matching file automatically whenever new months are dropped in."
        },
        {
          "q": "What is the keyboard shortcut for **Refresh All** in Microsoft Excel?",
          "options": [
            "`Ctrl + Alt + F5`",
            "`Ctrl + B`",
            "`Alt + =`",
            "`Ctrl + K`"
          ],
          "correctIndex": 0,
          "explanation": "`Ctrl + Alt + F5` triggers a complete workbook refresh across Power Query and every PivotTable."
        },
        {
          "q": "When new branch sales files arrive next month in a Power Query-backed 3-Layer Dashboard, what does the analyst do?",
          "options": [
            "Drop the new CSV into the connected folder and press `Refresh All` — zero copy-pasting or chart rebuilding!",
            "Rebuild all KPI cards from scratch",
            "Delete Layer 2",
            "Manually retype every number"
          ],
          "correctIndex": 0,
          "explanation": "Combining Power Query with 3-Layer Design turns recurring dashboards into effortless one-click reporting systems."
        }
      ],
      "quiz": {
        "q": "Why should you UNCHECK **Enable background refresh** in Power Query Properties when PivotTables feed off that query?",
        "options": [
          "So clicking `Refresh All` finishes Power Query FIRST before refreshing PivotTables — avoiding the bug where you have to click Refresh twice!",
          "So Power Query runs twice as slowly",
          "To delete the PivotTables",
          "To turn off Slicers"
        ],
        "correctIndex": 0,
        "explanation": "Synchronous refresh guarantees PivotTables always read freshly loaded Power Query rows on the very first click."
      }
    }
  ],
  "mod3": [
    {
      "id": "DASH_L19",
      "title": "19. Exporting Crisp 1-Page Executive PDF Packs & Print-Ready Board Layouts",
      "duration": "15 min self-paced",
      "zeroAssumption": "Nothing ruins a gorgeous interactive Excel dashboard faster than an executive hitting Print or Save as PDF — and getting 4 awkward sliced-up pages with half a chart on Page 1 and 2 lonely numbers on Page 4! Five quick Page Layout settings make every export look magazine-printed.",
      "concept": "Executives LOVE interactive Slicers on their laptops, AND they STILL export dashboards to PDF every Monday to forward on WhatsApp, email board packets, or print for in-person meetings! If you don't configure Print Area and Scaling before sharing your `.xlsx`, Excel chops your dashboard across multiple ugly portrait pages.\n\nRun this 60-second **Boardroom PDF Polish Checklist** on `Executive_Dashboard` before emailing ANY workbook: (1) Highlight ONLY your dashboard canvas (`B2:P42`) -> `Page Layout -> Print Area -> Set Print Area`. (2) Set `Orientation -> Landscape` (matching widescreen monitors!). (3) Set `Scale to Fit -> Width: 1 page` and `Height: 1 page`. (4) Open `Page Setup -> Margins -> Center on page: Horizontally & Vertically` with slim `0.25 in` margins. (5) Press `Ctrl + P` to inspect the live preview — if it looks crisp enough to frame, click `File -> Export -> Create PDF/XPS`!",
      "workedExample": {
        "title": "Miriam Delivers Spotless 1-Page PDF Snapshots Straight From Her Live Excel Dashboard",
        "scenario": "A board member clicked Print on Miriam's unconfigured Excel dashboard and walked into the meeting holding 6 chopped-up pages with cut-off charts.",
        "walkthrough": "Miriam locked `Print Area = B2:P42`, set Landscape + Narrow Margins + Center Horizontally/Vertically + `Fit Sheet on One Page`, and verified cleanly in `Ctrl + P`.",
        "result": "From that week forward, every executive PDF export looked like a custom graphic-designed consulting report."
      },
      "glossary": [
        {
          "term": "Set Print Area",
          "meaning": "Tells Excel the EXACT rectangular cell boundary (`B2:P42`) to export, ignoring stray scratch notes outside the canvas."
        },
        {
          "term": "Fit Sheet on One Page",
          "meaning": "Scales your entire Landscape dashboard proportionally onto a single crisp PDF page with zero awkward page splits."
        },
        {
          "term": "Page Break Preview",
          "meaning": "View tab mode that draws bright blue boundary lines showing exactly where Excel will slice pages when printed."
        }
      ],
      "steps": [
        {
          "title": "Lock your exact dashboard Print Area",
          "detail": "Select `B2:P42` on `Executive_Dashboard` -> `Page Layout` tab -> `Print Area` -> `Set Print Area`.",
          "result": "Excel ignores empty trailing columns and rows."
        },
        {
          "title": "Configure Landscape + 1×1 Scaling + Centered Margins",
          "detail": "`Page Layout -> Orientation -> Landscape` -> `Width: 1 page`, `Height: 1 page` -> `Margins -> Custom Margins -> Center Horizontally`.",
          "result": "Your entire dashboard centers harmoniously across one widescreen page."
        },
        {
          "title": "Inspect Print Preview & Export crisp PDF",
          "detail": "Press `Ctrl + P` to audit every label and border, then save via `File -> Save As -> PDF`.",
          "result": "A sharp, shareable 1-page PDF executive pack ready for email or WhatsApp."
        }
      ],
      "excelSteps": [
        {
          "title": "Lock your exact dashboard Print Area",
          "detail": "Select `B2:P42` on `Executive_Dashboard` -> `Page Layout` tab -> `Print Area` -> `Set Print Area`.",
          "result": "Excel ignores empty trailing columns and rows."
        },
        {
          "title": "Configure Landscape + 1×1 Scaling + Centered Margins",
          "detail": "`Page Layout -> Orientation -> Landscape` -> `Width: 1 page`, `Height: 1 page` -> `Margins -> Custom Margins -> Center Horizontally`.",
          "result": "Your entire dashboard centers harmoniously across one widescreen page."
        },
        {
          "title": "Inspect Print Preview & Export crisp PDF",
          "detail": "Press `Ctrl + P` to audit every label and border, then save via `File -> Save As -> PDF`.",
          "result": "A sharp, shareable 1-page PDF executive pack ready for email or WhatsApp."
        }
      ],
      "formula": "Page Layout -> Print Area -> Set Print Area (B2:P42)\nOrientation: Landscape | Width: 1 Page | Height: 1 Page\nPage Setup -> Margins: 0.25\" + Center Horizontally",
      "code": "Page Layout -> Print Area -> Set Print Area (B2:P42)\nOrientation: Landscape | Width: 1 Page | Height: 1 Page\nPage Setup -> Margins: 0.25\" + Center Horizontally",
      "breakdown": [
        "Landscape orientation matches standard 16:9 executive dashboards far better than Portrait.",
        "Setting `Print Area` explicitly guarantees stray helper cells never bleed onto Page 2.",
        "Remember to hide or move interactive Slicers cleanly into the top bar so PDF snapshots look intentional and tidy."
      ],
      "formulaBreakdown": [
        "Landscape orientation matches standard 16:9 executive dashboards far better than Portrait.",
        "Setting `Print Area` explicitly guarantees stray helper cells never bleed onto Page 2.",
        "Remember to hide or move interactive Slicers cleanly into the top bar so PDF snapshots look intentional and tidy."
      ],
      "proTip": "Want to hide an ugly helper button (like a 'Reset' instruction box) from printed PDFs while keeping it visible on screen? Right-click the shape -> Size & Properties -> Properties -> UNCHECK **Print object**!",
      "commonMistake": "Leaving Page Orientation on default Portrait — squeezing a wide 4-card dashboard into tiny microscopic text.",
      "practiceTask": "Open Module 3's downloadable Excel workbook, configure Landscape 1-Page Print Setup, and preview it with `Ctrl + P` to confirm all 3 visuals fit cleanly on Page 1.",
      "quizzes": [
        {
          "q": "Which combination of Excel Page Layout settings prevents a wide executive dashboard from slicing across 4 awkward pages when exported to PDF?",
          "options": [
            "Set explicit `Print Area` + `Orientation: Landscape` + `Scale to Fit: 1 Page Wide by 1 Page Tall`",
            "Portrait mode at 200% zoom",
            "Turn Gridlines ON",
            "Delete all charts before printing"
          ],
          "correctIndex": 0,
          "explanation": "Landscape + explicit Print Area + 1×1 Fit guarantees a clean single-page executive PDF every time."
        },
        {
          "q": "How can you make a dashboard helper button visible on screen for Excel users, yet **invisible** when someone prints or exports to PDF?",
          "options": [
            "Right-click the shape -> Format Shape -> Size & Properties -> Properties -> UNCHECK **Print object**",
            "Delete the button before every print",
            "Paint the button white",
            "Hide the entire worksheet"
          ],
          "correctIndex": 0,
          "explanation": "Unchecking 'Print object' keeps interactive on-screen UX clutter off formal printed board packets!"
        },
        {
          "q": "What should you always check right before clicking `Export to PDF` after filtering Slicers?",
          "options": [
            "Verify your Dynamic Title clearly stamps which Quarter/Division filter is active (or reset to `'All'`) so PDF readers never mistake a filtered slice for the whole company",
            "Change all numbers to text",
            "Turn on rainbow bar colors",
            "Unlock all formula cells"
          ],
          "correctIndex": 0,
          "explanation": "Self-documenting titles protect printed/emailed snapshots from misinterpretation."
        },
        {
          "q": "Which shortcut opens Microsoft Excel's live Print Preview so you can inspect margins and text legibility in 1 second?",
          "options": [
            "`Ctrl + P`",
            "`Ctrl + T`",
            "`Ctrl + K`",
            "`Alt + =`"
          ],
          "correctIndex": 0,
          "explanation": "`Ctrl + P` lets you visually verify page balance before exporting."
        }
      ],
      "quiz": {
        "q": "Which combination of Excel Page Layout settings prevents a wide executive dashboard from slicing across 4 awkward pages when exported to PDF?",
        "options": [
          "Set explicit `Print Area` + `Orientation: Landscape` + `Scale to Fit: 1 Page Wide by 1 Page Tall`",
          "Portrait mode at 200% zoom",
          "Turn Gridlines ON",
          "Delete all charts before printing"
        ],
        "correctIndex": 0,
        "explanation": "Landscape + explicit Print Area + 1×1 Fit guarantees a clean single-page executive PDF every time."
      }
    }
  ],
  "mod4": [
    {
      "id": "DASH_L20",
      "title": "20. Executive Presentation, Live Slicer Storytelling & Stakeholder Q&A Defense",
      "duration": "16 min self-paced",
      "zeroAssumption": "Building a world-class dashboard is only 70% of the job — the final 30% is walking into a boardroom (or Zoom interview!) and presenting the **business story** calmly in 3 minutes instead of reading out every chart like a robot!",
      "concept": "Most junior analysts lose the room in the first 30 seconds by saying: *'Here on the left is a PivotTable chart I made with GETPIVOTDATA and over here is a Slicer...'* Executives do NOT care about how hard you worked on formulas — they care about **What happened, Why it happened, and What decision we should make today!**\n\nFollow the **3-Minute Executive Dashboard Briefing Script** used by top consulting analysts worldwide:\n1. **30 Seconds — The Headline Verdict**: Start unfiltered (`All Divisions · Full Year`): *'We beat annual revenue target by +4.8% at ₦79.8M with a healthy 38.9% gross margin — however, Q3 Retail missed target by 12% and needs immediate focus.'*\n2. **90 Seconds — Live Slicer Proof**: Click `Q3` and `Retail` LIVE on screen! Watch the entire board lean forward as the KPI cards and Channel bars immediately reveal *which specific channel* (`Affiliates` & `Direct Sales`) drove the Q3 gap.\n3. **60 Seconds — One Concrete Recommendation + Q&A**: Propose one quantified action, then invite leaders to ask live *'What about Enterprise in Q4?'* questions and answer them with single Slicer clicks!",
      "workedExample": {
        "title": "Tolu Turns a Technical Interview Demo Into a Senior Analyst Job Offer",
        "scenario": "Tolu was given 5 minutes to present his Excel Dashboard Capstone to a VP of Finance and Lead Analyst on Zoom.",
        "walkthrough": "Instead of explaining Excel menus, Tolu led with the 30-second headline verdict, clicked `Q3 -> Retail` live to prove the root cause, recommended reallocating 15% of Q3 affiliate spend to Self-Serve SaaS (+14% higher margin), and smoothly flipped to `Calc_Pivots` only when the Lead Analyst asked how his `tbl_Sales` model refreshed.",
        "result": "Both interviewers praised his rare blend of executive communication and bulletproof spreadsheet engineering — extending an offer above his initial salary band."
      },
      "glossary": [
        {
          "term": "BLUF (Bottom Line Up Front)",
          "meaning": "Starting your presentation with the #1 business conclusion and recommendation in the first 30 seconds, then backing it up with live visuals."
        },
        {
          "term": "Live Guided Slicing",
          "meaning": "Clicking 1–2 planned Slicer combinations during your walkthrough to visually prove a root cause in real time."
        },
        {
          "term": "Technical Appendix Defense",
          "meaning": "Keeping `Calc_Pivots` and `Raw_Data` tidy and ready ONLY if a technical reviewer asks to inspect formulas, tables, or refresh speed."
        }
      ],
      "steps": [
        {
          "title": "Rehearse your 30-second BLUF headline",
          "detail": "Write down ONE crisp opening sentence covering Headline Performance + Key Exception + Recommended Action before opening Excel.",
          "result": "You hook executive attention immediately instead of rambling through chart labels."
        },
        {
          "title": "Pre-test your 2 planned live Slicer clicks",
          "detail": "Reset all filters (`All`), then practice clicking `Q3` -> `Retail` -> clear -> `Enterprise` cleanly so there are zero awkward pauses.",
          "result": "Smooth, confident live interaction that showcases true mastery."
        },
        {
          "title": "Prepare a 20-second architecture defense",
          "detail": "Practice summarizing your 3-Layer architecture (`tbl_Sales` -> `Calc_Pivots` -> `Executive_Dashboard` + `IFERROR(GETPIVOTDATA)`) in 3 crisp sentences.",
          "result": "You ace BOTH executive business questions AND technical hiring-manager deep dives."
        }
      ],
      "excelSteps": [
        {
          "title": "Rehearse your 30-second BLUF headline",
          "detail": "Write down ONE crisp opening sentence covering Headline Performance + Key Exception + Recommended Action before opening Excel.",
          "result": "You hook executive attention immediately instead of rambling through chart labels."
        },
        {
          "title": "Pre-test your 2 planned live Slicer clicks",
          "detail": "Reset all filters (`All`), then practice clicking `Q3` -> `Retail` -> clear -> `Enterprise` cleanly so there are zero awkward pauses.",
          "result": "Smooth, confident live interaction that showcases true mastery."
        },
        {
          "title": "Prepare a 20-second architecture defense",
          "detail": "Practice summarizing your 3-Layer architecture (`tbl_Sales` -> `Calc_Pivots` -> `Executive_Dashboard` + `IFERROR(GETPIVOTDATA)`) in 3 crisp sentences.",
          "result": "You ace BOTH executive business questions AND technical hiring-manager deep dives."
        }
      ],
      "formula": "// 3-Minute Executive Briefing Framework (BLUF):\n0:00–0:30 : Headline KPIs vs Target + Biggest Opportunity/Risk\n0:30–2:00 : 2 Live Slicer Clicks proving the Root Cause visually\n2:00–3:00 : Quantified Action Recommendation + Live Executive Q&A",
      "code": "// 3-Minute Executive Briefing Framework (BLUF):\n0:00–0:30 : Headline KPIs vs Target + Biggest Opportunity/Risk\n0:30–2:00 : 2 Live Slicer Clicks proving the Root Cause visually\n2:00–3:00 : Quantified Action Recommendation + Live Executive Q&A",
      "breakdown": [
        "Lead with business outcomes (Naira, %, customer retention), NOT Excel mechanics.",
        "Use live Slicers selectively to answer real questions — don't click randomly like a video game!",
        "Always keep your data refresh check verified 10 minutes before presenting."
      ],
      "formulaBreakdown": [
        "Lead with business outcomes (Naira, %, customer retention), NOT Excel mechanics.",
        "Use live Slicers selectively to answer real questions — don't click randomly like a video game!",
        "Always keep your data refresh check verified 10 minutes before presenting."
      ],
      "proTip": "Before screen-sharing in Zoom or Teams, press `Ctrl + F1` to collapse Excel's bulky top Ribbon and zoom to `100%` so your dashboard fills the entire audience screen cleanly like a native BI portal!",
      "commonMistake": "Spending 4 minutes explaining how you formatted colors and fonts instead of telling leadership what business decision the numbers point to.",
      "practiceTask": "Record a 2-minute practice screen walkthrough (using our built-in Live Studio Recorder!) presenting your Module 4 Capstone Dashboard using the 3-Minute BLUF script.",
      "quizzes": [
        {
          "q": "When presenting an Excel Dashboard to a CEO or CFO, what should you say in the VERY FIRST 30 seconds (BLUF)?",
          "options": [
            "The headline business verdict (performance vs target, biggest opportunity or risk spotted, and key takeaway) before diving into slices",
            "A 5-minute walkthrough of how you hid Excel gridlines",
            "Reading out every single row of `Raw_Data`",
            "Apologizing for using Excel"
          ],
          "correctIndex": 0,
          "explanation": "Bottom Line Up Front (BLUF) immediately aligns busy leaders on what matters most."
        },
        {
          "q": "What quick Excel keyboard shortcut collapses the bulky top Ribbon menus right before you screen-share a dashboard in a boardroom?",
          "options": [
            "`Ctrl + F1` (toggles Ribbon collapse cleanly so the dashboard fills the screen like an app!)",
            "`Alt + F4`",
            "`Ctrl + X`",
            "`Ctrl + H`"
          ],
          "correctIndex": 0,
          "explanation": "Collapsing the Ribbon gives your visual dashboard maximum screen elegance during live demos."
        },
        {
          "q": "During Q&A, an executive asks 'Wait — what happened to Digital division margins in Q2?' What is the strongest response?",
          "options": [
            "Click `Digital` and `Q2` live on your Slicers, let the KPI cards and Dynamic Title answer in 1 second, and interpret the margin clearly",
            "Say 'I'll have to rebuild the workbook next week'",
            "Close Excel and guess from memory",
            "Scroll manually through 36 raw rows"
          ],
          "correctIndex": 0,
          "explanation": "Answering ad-hoc executive questions smoothly with 1-click Slicers demonstrates the exact ROI of interactive dashboards."
        },
        {
          "q": "When SHOULD you unhide `Calc_Pivots` and show your `tbl_Sales` and `GETPIVOTDATA` engine?",
          "options": [
            "When a technical interviewer, senior analyst, or finance auditor specifically asks how the workbook refreshes and calculates under the hood",
            "Before stating any business insights to the CEO",
            "Never — delete `Calc_Pivots` before interviews",
            "Only if a `#REF!` error appears"
          ],
          "correctIndex": 0,
          "explanation": "Match technical depth to your audience: business story for executives, clean engineering proof for technical reviewers."
        }
      ],
      "quiz": {
        "q": "When presenting an Excel Dashboard to a CEO or CFO, what should you say in the VERY FIRST 30 seconds (BLUF)?",
        "options": [
          "The headline business verdict (performance vs target, biggest opportunity or risk spotted, and key takeaway) before diving into slices",
          "A 5-minute walkthrough of how you hid Excel gridlines",
          "Reading out every single row of `Raw_Data`",
          "Apologizing for using Excel"
        ],
        "correctIndex": 0,
        "explanation": "Bottom Line Up Front (BLUF) immediately aligns busy leaders on what matters most."
      }
    }
  ]
};
  const DASH_MOD_RESOURCES = {
  "mod1": [
    {
      "type": "Free Video Course",
      "title": "Leila Gharani: Executive Excel Dashboard Design Tips",
      "description": "Practical video guide to 5-second visual hierarchy, 60-30-10 branding, and clean KPI cards.",
      "url": "https://www.youtube.com/@LeilaGharani",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Official Docs",
      "title": "Microsoft Support: Waterfall Charts & Visual Design",
      "description": "Official Microsoft guide on Waterfall charts, KPI card formatting, and chart cleanup.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 1 Layout & KPI Cards Workshop (.xlsx)",
      "description": "Real 4-tab visual Excel workbook with 12-col grid, 4 KPI cards, and H1 chart.",
      "downloadPath": "downloads/Module1_Layout_and_KPI_Cards_Workshop.xlsx",
      "downloadName": "Module1_Layout_and_KPI_Cards_Workshop.xlsx",
      "actionLabel": "Module 1 (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "XelPlus Dashboard Charts & Visuals Library",
      "description": "Curated library of clean executive chart patterns (bullet, variance, waterfall, KPIs).",
      "url": "https://www.xelplus.com/tutorials/",
      "actionLabel": "Open Library"
    }
  ],
  "mod2": [
    {
      "type": "Official Docs",
      "title": "Microsoft Learn: Excel Tables, PivotTables & Power Query",
      "description": "Official guides on `Ctrl+T` Tables, `GETPIVOTDATA`, and connecting Power Query into dashboards.",
      "url": "https://learn.microsoft.com/en-us/power-query/",
      "actionLabel": "Power Query Docs"
    },
    {
      "type": "Free Video Course",
      "title": "ExcelIsFun: 3-Layer PivotTable & Power Query Automation",
      "description": "Thorough walkthroughs showing how to automate Layer 1 -> Layer 2 -> Layer 3 with Refresh All.",
      "url": "https://www.youtube.com/@excelisfun",
      "actionLabel": "Watch Course"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 2 3-Layer Pivot Engine Workshop (.xlsx)",
      "description": "Practice `tbl_Sales`, shared-cache PivotTables, and `IFERROR(GETPIVOTDATA)` locally.",
      "downloadPath": "downloads/Module2_ThreeLayer_Pivot_Engine_Workshop.xlsx",
      "downloadName": "Module2_ThreeLayer_Pivot_Engine_Workshop.xlsx",
      "actionLabel": "Module 2 (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "Exceljet GETPIVOTDATA & Structured Table Guide",
      "description": "Clear examples of dynamic cell-referenced `GETPIVOTDATA` and table syntax.",
      "url": "https://exceljet.net/formulas",
      "actionLabel": "Open Guide"
    }
  ],
  "mod3": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: Slicers, Timelines & Sparklines",
      "description": "Official instructions on Report Connections, Timeline controls, Data Bars, and Sparklines.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "Leila Gharani: Interactive Slicers, Dynamic Titles & PDF Packs",
      "description": "Watch exact clicks for linking dynamic formula titles and exporting crisp 1-page PDFs.",
      "url": "https://www.youtube.com/@LeilaGharani",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 3 Slicers, 12-Month Trend & Sparklines (.xlsx)",
      "description": "Explore live Dynamic Titles, 12-Month Line Charts, Green Data Bars, and Sparkline Matrix.",
      "downloadPath": "downloads/Module3_Slicers_Timelines_Sparklines_Workshop.xlsx",
      "downloadName": "Module3_Slicers_Timelines_Sparklines_Workshop.xlsx",
      "actionLabel": "Module 3 (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "Exceljet TEXT() Formatting & Dynamic Labels",
      "description": "Complete reference for `TEXT(val, \"₦#,##0\")` custom number codes inside dynamic headlines.",
      "url": "https://exceljet.net/formulas",
      "actionLabel": "TEXT() Guide"
    }
  ],
  "mod4": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: Form Controls & Sheet Protection",
      "description": "Official guide to Option Buttons, `CHOOSE`, unlocking input cells, and safe sheet protection.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "Leila Gharani: Interactive Metric Switchers & Presenting Dashboards",
      "description": "Build zero-macro navigation bars and dynamic metric switchers ready for boardrooms.",
      "url": "https://www.youtube.com/@LeilaGharani",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 4 Complete Executive Capstone Dashboard (.xlsx)",
      "description": "Full 4-sheet Executive Dashboard with Metric Switcher, Protection, and 100-pt Rubric.",
      "downloadPath": "downloads/Module4_Complete_Executive_Capstone_Dashboard.xlsx",
      "downloadName": "Module4_Complete_Executive_Capstone_Dashboard.xlsx",
      "actionLabel": "Capstone (.xlsx)"
    },
    {
      "type": "Next Career Step",
      "title": "Power BI Studio (Scale Your Dashboards to Cloud BI!)",
      "description": "Take your 3-Layer Excel Dashboard skills directly into Star Schema Power BI reports.",
      "url": "PowerBI_Master_Course_Hub.html",
      "actionLabel": "Open Power BI Studio"
    }
  ]
};
  CURRICULUM.forEach(function (mod) {
    const mk = mod.datasetKey || 'mod1';
    const add = DASH_EXTRA_LESSONS[mk];
    if (add && add.length) {
      add.forEach(function (nl) {
        if (!mod.lessons.some(function (x) { return x.id === nl.id; })) {
          mod.lessons.push(nl);
        }
      });
    }
    const res = DASH_MOD_RESOURCES[mk] || [];
    mod.resources = res;
    if (MODULE_DATASETS[mk]) MODULE_DATASETS[mk].resources = res;
    const examQs = [];
    mod.lessons.forEach(function (l) {
      if (examQs.length >= 5) return;
      const ql = Array.isArray(l.quizzes) && l.quizzes.length ? l.quizzes : (l.quiz ? [l.quiz] : []);
      if (ql.length) examQs.push(ql[ql.length - 1]);
    });
    mod.moduleExam = examQs;
    if (MODULE_DATASETS[mk]) MODULE_DATASETS[mk].moduleExam = examQs;
  });


  // === ATTACH DOWNLOADABLE COURSE PDF CHEAT SHEET ===
  const COURSE_PDF_CARD = {"type": "PDF Cheat Sheet", "title": "Greach Executive Excel Dashboard Cheat Sheet (.pdf)", "description": "Downloadable printable PDF covering the 5-Second Rule, 3-Layer Pivot Engine, Slicers, Protection, and PDF Print Packs.", "downloadPath": "downloads/Greach_Excel_Dashboard_CheatSheet.pdf", "downloadName": "Greach_Excel_Dashboard_CheatSheet.pdf", "actionLabel": "PDF Cheat Sheet"};
  CURRICULUM.forEach(function (mod) {
    mod.resources = Array.isArray(mod.resources) ? mod.resources : [];
    if (!mod.resources.some(function (r) { return r.downloadName === COURSE_PDF_CARD.downloadName; })) {
      mod.resources.push(COURSE_PDF_CARD);
    }
  });

  // === SEQUENTIAL LESSON NUMBERING (1..20) ===
  (function normalizeSequentialLessonNumbers() {
    let seq = 1;
    CURRICULUM.forEach(function (mod) {
      (mod.lessons || []).forEach(function (les) {
        if (les && les.title) {
          les.title = seq + '. ' + String(les.title).replace(/^\d+\.\s*/, '');
        }
        seq++;
      });
    });
  })();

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
