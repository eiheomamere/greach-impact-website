/**
 * Greach Impact Academy — Executive Excel Dashboard Self-Paced Curriculum & Workbook Engine
 * Contains:
 * 1. Complete 36-row 4-Quarter x 3-Division x 3-Channel dataset (zero empty filter gaps)
 * 2. Real multi-sheet Excel (.xlsx) workbook generator via SheetJS (with live Excel formulas!)
 * 3. Per-module downloadable CSV datasets
 * 4. 16 deep, self-paced, step-by-step Microsoft Excel lessons (Modules 1-4)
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

    // Q3 (Slightly tougher quarter to demonstrate real variance & warning colors!)
    { id: 'TXN-301', date: '2026-07-12', quarter: 'Q3', month: 'Jul', division: 'Enterprise', channel: 'Direct Sales',       revenue: 3950000, cost: 2370000, clients: 22, csat: 4.7, target: 4500000 },
    { id: 'TXN-302', date: '2026-08-14', quarter: 'Q3', month: 'Aug', division: 'Enterprise', channel: 'Corporate Partners', revenue: 2950000, cost: 1829000, clients: 18, csat: 4.6, target: 3300000 },
    { id: 'TXN-303', date: '2026-09-19', quarter: 'Q3', month: 'Sep', division: 'Enterprise', channel: 'Online Portal',      revenue: 1500000, cost:  930000, clients: 14, csat: 4.5, target: 1750000 },
    { id: 'TXN-304', date: '2026-07-21', quarter: 'Q3', month: 'Jul', division: 'Retail',     channel: 'Online Portal',      revenue: 2250000, cost: 1507500, clients: 64, csat: 4.4, target: 2650000 },
    { id: 'TXN-305', date: '2026-08-23', quarter: 'Q3', month: 'Aug', division: 'Retail',     channel: 'Affiliates',         revenue: 1420000, cost:  979800, clients: 42, csat: 4.3, target: 1700000 },
    { id: 'TXN-306', date: '2026-09-25', quarter: 'Q3', month: 'Sep', division: 'Retail',     channel: 'Direct Sales',       revenue: 1290000, cost:  864300, clients: 36, csat: 4.4, target: 1500000 },
    { id: 'TXN-307', date: '2026-07-28', quarter: 'Q3', month: 'Jul', division: 'Digital',    channel: 'Self-Serve SaaS',    revenue: 3450000, cost: 1828500, clients: 105, csat: 4.8, target: 3200000 },
    { id: 'TXN-308', date: '2026-08-29', quarter: 'Q3', month: 'Aug', division: 'Digital',    channel: 'Online Portal',      revenue: 1720000, cost:  980400, clients: 63, csat: 4.7, target: 1700000 },
    { id: 'TXN-309', date: '2026-09-28', quarter: 'Q3', month: 'Sep', division: 'Digital',    channel: 'Affiliates',         revenue: 1150000, cost:  690000, clients: 41, csat: 4.6, target: 1250000 },

    // Q4 (Strong year-end surge)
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

  // 2. Module Dataset Metadata (Every module has its own tailored dataset & explanation)
  const MODULE_DATASETS = {
    mod1: {
      name: 'Module 1 Practice Dataset — Executive KPI Layout Starter',
      fileBase: 'Greach_M1_Executive_KPI_Starter',
      description: '36-row clean quarterly revenue, cost, clients, and CSAT dataset used to sketch your Z-Pattern wireframe, 12-column grid, and 4 KPI cards.',
      columns: ['Txn_ID', 'Date', 'Quarter', 'Month', 'Division', 'Channel', 'Revenue_NGN', 'Cost_NGN', 'Gross_Profit_NGN', 'Margin_%', 'Clients', 'CSAT', 'Target_NGN']
    },
    mod2: {
      name: 'Module 2 Practice Dataset — Three-Layer Pivot Engine Data',
      fileBase: 'Greach_M2_Pivot_Engine_Data',
      description: 'Structured transactional data designed for converting into an Excel Table (Ctrl+T), feeding hidden summary PivotTables, and practicing GETPIVOTDATA.',
      columns: ['Txn_ID', 'Date', 'Quarter', 'Month', 'Division', 'Channel', 'Revenue_NGN', 'Cost_NGN', 'Gross_Profit_NGN', 'Margin_%', 'Clients', 'CSAT', 'Target_NGN']
    },
    mod3: {
      name: 'Module 3 Practice Dataset — Slicers, Timelines & Sparklines',
      fileBase: 'Greach_M3_Interactive_Controls_Data',
      description: 'Full 12-month chronological dataset with real dates (2026-01 to 2026-12) so Excel Timeline Slicers, Multi-Pivot Report Connections, and Sparklines work out of the box.',
      columns: ['Txn_ID', 'Date', 'Quarter', 'Month', 'Division', 'Channel', 'Revenue_NGN', 'Cost_NGN', 'Gross_Profit_NGN', 'Margin_%', 'Clients', 'CSAT', 'Target_NGN']
    },
    mod4: {
      name: 'Module 4 Capstone Dataset — Full Executive Scorecard Workbook',
      fileBase: 'Greach_M4_Capstone_Executive_Scorecard',
      description: 'Complete multi-sheet Capstone workbook with Raw_Data, Calc_Pivots, Executive_Dashboard formulas, and Step-by-Step Guide ready for submission.',
      columns: ['Txn_ID', 'Date', 'Quarter', 'Month', 'Division', 'Channel', 'Revenue_NGN', 'Cost_NGN', 'Gross_Profit_NGN', 'Margin_%', 'Clients', 'CSAT', 'Target_NGN']
    }
  };

  // 3. Real Working Multi-Sheet Excel (.xlsx) & CSV Exporter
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

  function downloadDatasetCsv(rows, fileBase) {
    const csv = rowsToCsv(rows);
    downloadBlob((fileBase || 'Greach_Executive_Dashboard_Dataset') + '.csv', new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    if (window.GreachToast) window.GreachToast('Downloaded CSV dataset: ' + (fileBase || 'Greach_Executive_Dashboard_Dataset') + '.csv', 'success');
  }

  function downloadWorkingExcelWorkbook(rows, options) {
    const opts = options || {};
    const fileBase = opts.fileBase || 'Greach_Executive_Dashboard_Workbook';
    const activeQuarter = opts.quarter || 'All';
    const activeDivision = opts.division || 'All';

    if (typeof window.XLSX === 'undefined') {
      // Fallback to CSV if offline
      downloadDatasetCsv(rows, fileBase);
      if (window.GreachToast) window.GreachToast('Offline mode: downloaded CSV dataset (open in Excel and save as .xlsx).', 'info');
      return;
    }

    const wb = window.XLSX.utils.book_new();
    const lastRow = rows.length + 1;

    // Sheet 1: Start_Here_Guide (Step-by-step instructions right inside Excel!)
    const guideAoa = [
      ['GREACH IMPACT ACADEMY — EXECUTIVE EXCEL DASHBOARD WORKBOOK'],
      ['How to use this workbook to practice step-by-step in Microsoft Excel:'],
      [''],
      ['Sheet Name', 'Layer Role', 'What To Do Here'],
      ['Raw_Data', 'Layer 1: Data Layer', 'Click cell A1 -> Press Ctrl + T -> Name table "tbl_Sales" -> Never mix charts here.'],
      ['Calc_Pivots', 'Layer 2: Calculation Layer', 'Contains live SUMIFS formulas AND space to insert your own PivotTables (Insert -> PivotTable).'],
      ['Executive_Dashboard', 'Layer 3: Presentation Layer', 'Pre-linked KPI cards, Channel Summary, and Quarterly Target Scorecard using live Excel formulas!'],
      [''],
      ['QUICK 5-STEP EXCEL BUILD CHECKLIST:'],
      ['Step 1:', 'Open Raw_Data tab, click any cell inside the table, press Ctrl + T (My table has headers), and rename the table to tbl_Sales under Table Design.'],
      ['Step 2:', 'Go to Insert -> PivotTable -> Place on Calc_Pivots sheet. Create Pivot 1 (Channel vs Revenue) and Pivot 2 (Quarter vs Revenue & Target).'],
      ['Step 3:', 'Click inside Pivot 1 -> PivotTable Analyze -> Insert Slicer -> Check Quarter and Division. Cut (Ctrl+X) and Paste (Ctrl+V) both Slicers onto Executive_Dashboard.'],
      ['Step 4:', 'Right-click each Slicer -> Report Connections -> Check BOTH PivotTables so one click filters your entire dashboard simultaneously.'],
      ['Step 5:', 'Go to View tab on Executive_Dashboard -> Uncheck Gridlines -> Link KPI shapes to Calc_Pivots cells using =Calc_Pivots!B4 in the Formula Bar.']
    ];
    const wsGuide = window.XLSX.utils.aoa_to_sheet(guideAoa);
    wsGuide['!cols'] = [{ wch: 24 }, { wch: 28 }, { wch: 88 }];
    window.XLSX.utils.book_append_sheet(wb, wsGuide, 'Start_Here_Guide');

    // Sheet 2: Executive_Dashboard (Formula-driven presentation sheet!)
    const dashAoa = [
      ['EXECUTIVE PERFORMANCE SCORECARD (LIVE FORMULA DASHBOARD)', '', '', '', '', ''],
      ['Active Simulator Snapshot:', 'Quarter = ' + activeQuarter, 'Division = ' + activeDivision, '', 'Tip: Change cells B4/C4 or edit Raw_Data to watch formulas recalculate!', ''],
      [''],
      ['FILTER CONTROL (Edit "All" to Q1/Q2/Q3/Q4 or Enterprise/Retail/Digital):', 'All', 'All', '', '', ''],
      ['(Cell B4 = Quarter Filter, Cell C4 = Division Filter — try typing "Q4" in B4 or "Retail" in C4!)', '', '', '', '', ''],
      [''],
      ['KPI SCORECARD (AUTO-CALCULATED FROM RAW_DATA)', 'Value', 'Formula Used (Inspect in Formula Bar)', 'Benchmark / Status', '', ''],
      [
        'Total Revenue Generated (NGN)',
        { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!C2:C' + lastRow + ',IF(B4="All","*",B4),Raw_Data!E2:E' + lastRow + ',IF(C4="All","*",C4))', z: '#,##0' },
        '=SUMIFS(Raw_Data!G2:G' + lastRow + ', ...)',
        { t: 's', f: 'IF(B8>=B12,"Above Target","Below Target")' }
      ],
      [
        'Total Gross Profit (NGN)',
        { t: 'n', f: 'SUMIFS(Raw_Data!I2:I' + lastRow + ',Raw_Data!C2:C' + lastRow + ',IF(B4="All","*",B4),Raw_Data!E2:E' + lastRow + ',IF(C4="All","*",C4))', z: '#,##0' },
        '=SUMIFS(Raw_Data!I2:I' + lastRow + ', ...)',
        'Revenue minus Cost'
      ],
      [
        'Gross Profit Margin %',
        { t: 'n', f: 'IFERROR(B9/B8,0)', z: '0.0%' },
        '=IFERROR(Gross_Profit / Revenue, 0)',
        { t: 's', f: 'IF(B10>=0.35,"Healthy (>=35%)","Review Costs (<35%)")' }
      ],
      [
        'Active Students & Clients',
        { t: 'n', f: 'SUMIFS(Raw_Data!K2:K' + lastRow + ',Raw_Data!C2:C' + lastRow + ',IF(B4="All","*",B4),Raw_Data!E2:E' + lastRow + ',IF(C4="All","*",C4))', z: '#,##0' },
        '=SUMIFS(Raw_Data!K2:K' + lastRow + ', ...)',
        'Filtered Client Count'
      ],
      [
        'Total Revenue Target (NGN)',
        { t: 'n', f: 'SUMIFS(Raw_Data!M2:M' + lastRow + ',Raw_Data!C2:C' + lastRow + ',IF(B4="All","*",B4),Raw_Data!E2:E' + lastRow + ',IF(C4="All","*",C4))', z: '#,##0' },
        '=SUMIFS(Raw_Data!M2:M' + lastRow + ', ...)',
        { t: 'n', f: 'IFERROR((B8-B12)/B12,0)', z: '+0.0%;-0.0%;0.0%' }
      ],
      [
        'Average Customer Satisfaction (CSAT)',
        { t: 'n', f: 'IFERROR(AVERAGEIFS(Raw_Data!L2:L' + lastRow + ',Raw_Data!C2:C' + lastRow + ',IF(B4="All","*",B4),Raw_Data!E2:E' + lastRow + ',IF(C4="All","*",C4)),0)', z: '0.00' },
        '=AVERAGEIFS(Raw_Data!L2:L' + lastRow + ', ...)',
        'Out of 5.00'
      ],
      [''],
      ['REVENUE BREAKDOWN BY CHANNEL (Select A16:B20 -> Insert -> 2D Bar Chart)', 'Revenue (NGN)', 'Gross Profit (NGN)', 'Margin %', 'Clients', ''],
      ['Direct Sales',       { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A16,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'SUMIFS(Raw_Data!I2:I' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A16,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'IFERROR(C16/B16,0)', z: '0.0%' }, { t: 'n', f: 'SUMIFS(Raw_Data!K2:K' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A16,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }],
      ['Online Portal',      { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A17,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'SUMIFS(Raw_Data!I2:I' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A17,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'IFERROR(C17/B17,0)', z: '0.0%' }, { t: 'n', f: 'SUMIFS(Raw_Data!K2:K' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A17,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }],
      ['Self-Serve SaaS',    { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A18,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'SUMIFS(Raw_Data!I2:I' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A18,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'IFERROR(C18/B18,0)', z: '0.0%' }, { t: 'n', f: 'SUMIFS(Raw_Data!K2:K' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A18,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }],
      ['Corporate Partners', { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A19,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'SUMIFS(Raw_Data!I2:I' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A19,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'IFERROR(C19/B19,0)', z: '0.0%' }, { t: 'n', f: 'SUMIFS(Raw_Data!K2:K' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A19,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }],
      ['Affiliates',         { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A20,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'SUMIFS(Raw_Data!I2:I' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A20,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'IFERROR(C20/B20,0)', z: '0.0%' }, { t: 'n', f: 'SUMIFS(Raw_Data!K2:K' + lastRow + ',Raw_Data!F2:F' + lastRow + ',A20,Raw_Data!C2:C' + lastRow + ',IF($B$4="All","*",$B$4),Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }],
      [''],
      ['QUARTERLY TARGET COMPLETION (Select A23:C26 -> Insert -> Clustered Column Chart)', 'Actual Revenue', 'Target Revenue', '% Achieved', 'Variance (NGN)', ''],
      ['Q1', { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!C2:C' + lastRow + ',A23,Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'SUMIFS(Raw_Data!M2:M' + lastRow + ',Raw_Data!C2:C' + lastRow + ',A23,Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'IFERROR(B23/C23,0)', z: '0.0%' }, { t: 'n', f: 'B23-C23', z: '+#,##0;-#,##0;0' }],
      ['Q2', { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!C2:C' + lastRow + ',A24,Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'SUMIFS(Raw_Data!M2:M' + lastRow + ',Raw_Data!C2:C' + lastRow + ',A24,Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'IFERROR(B24/C24,0)', z: '0.0%' }, { t: 'n', f: 'B24-C24', z: '+#,##0;-#,##0;0' }],
      ['Q3', { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!C2:C' + lastRow + ',A25,Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'SUMIFS(Raw_Data!M2:M' + lastRow + ',Raw_Data!C2:C' + lastRow + ',A25,Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'IFERROR(B25/C25,0)', z: '0.0%' }, { t: 'n', f: 'B25-C25', z: '+#,##0;-#,##0;0' }],
      ['Q4', { t: 'n', f: 'SUMIFS(Raw_Data!G2:G' + lastRow + ',Raw_Data!C2:C' + lastRow + ',A26,Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'SUMIFS(Raw_Data!M2:M' + lastRow + ',Raw_Data!C2:C' + lastRow + ',A26,Raw_Data!E2:E' + lastRow + ',IF($C$4="All","*",$C$4))', z: '#,##0' }, { t: 'n', f: 'IFERROR(B26/C26,0)', z: '0.0%' }, { t: 'n', f: 'B26-C26', z: '+#,##0;-#,##0;0' }]
    ];
    const wsDash = window.XLSX.utils.aoa_to_sheet(dashAoa);
    wsDash['!cols'] = [{ wch: 46 }, { wch: 18 }, { wch: 36 }, { wch: 24 }, { wch: 18 }, { wch: 12 }];
    window.XLSX.utils.book_append_sheet(wb, wsDash, 'Executive_Dashboard');

    // Sheet 3: Calc_Pivots (Division Summary Calculation Layer)
    const calcAoa = [
      ['CALCULATION LAYER — SUMMARY BY DIVISION (Feed KPI Cards & Charts From Here)'],
      ['Division', 'Total Revenue (NGN)', 'Total Cost (NGN)', 'Gross Profit (NGN)', 'Margin %', 'Active Clients', 'Target (NGN)', '% of Target'],
      ['Enterprise', { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A3,Raw_Data!G2:G' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A3,Raw_Data!H2:H' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'B3-C3', z: '#,##0' }, { t: 'n', f: 'IFERROR(D3/B3,0)', z: '0.0%' }, { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A3,Raw_Data!K2:K' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A3,Raw_Data!M2:M' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'IFERROR(B3/G3,0)', z: '0.0%' }],
      ['Retail',     { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A4,Raw_Data!G2:G' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A4,Raw_Data!H2:H' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'B4-C4', z: '#,##0' }, { t: 'n', f: 'IFERROR(D4/B4,0)', z: '0.0%' }, { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A4,Raw_Data!K2:K' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A4,Raw_Data!M2:M' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'IFERROR(B4/G4,0)', z: '0.0%' }],
      ['Digital',    { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A5,Raw_Data!G2:G' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A5,Raw_Data!H2:H' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'B5-C5', z: '#,##0' }, { t: 'n', f: 'IFERROR(D5/B5,0)', z: '0.0%' }, { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A5,Raw_Data!K2:K' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'SUMIF(Raw_Data!E2:E' + lastRow + ',A5,Raw_Data!M2:M' + lastRow + ')', z: '#,##0' }, { t: 'n', f: 'IFERROR(B5/G5,0)', z: '0.0%' }],
      ['TOTAL',      { t: 'n', f: 'SUM(B3:B5)', z: '#,##0' }, { t: 'n', f: 'SUM(C3:C5)', z: '#,##0' }, { t: 'n', f: 'SUM(D3:D5)', z: '#,##0' }, { t: 'n', f: 'IFERROR(D6/B6,0)', z: '0.0%' }, { t: 'n', f: 'SUM(F3:F5)', z: '#,##0' }, { t: 'n', f: 'SUM(G3:G5)', z: '#,##0' }, { t: 'n', f: 'IFERROR(B6/G6,0)', z: '0.0%' }]
    ];
    const wsCalc = window.XLSX.utils.aoa_to_sheet(calcAoa);
    wsCalc['!cols'] = [{ wch: 16 }, { wch: 20 }, { wch: 18 }, { wch: 20 }, { wch: 12 }, { wch: 15 }, { wch: 18 }, { wch: 14 }];
    window.XLSX.utils.book_append_sheet(wb, wsCalc, 'Calc_Pivots');

    // Sheet 4: Raw_Data (All transactions with live Gross Profit & Margin formulas!)
    const rawAoa = [
      ['Txn_ID', 'Date', 'Quarter', 'Month', 'Division', 'Channel', 'Revenue_NGN', 'Cost_NGN', 'Gross_Profit_NGN', 'Margin_Pct', 'Clients', 'CSAT', 'Target_NGN']
    ];
    rows.forEach(function (r, i) {
      const rn = i + 2;
      rawAoa.push([
        r.id,
        r.date,
        r.quarter,
        r.month,
        r.division,
        r.channel,
        r.revenue,
        r.cost,
        { t: 'n', f: 'G' + rn + '-H' + rn, z: '#,##0' },
        { t: 'n', f: 'IFERROR(I' + rn + '/G' + rn + ',0)', z: '0.0%' },
        r.clients,
        r.csat,
        r.target
      ]);
    });
    const wsRaw = window.XLSX.utils.aoa_to_sheet(rawAoa);
    wsRaw['!cols'] = [
      { wch: 10 }, { wch: 12 }, { wch: 9 }, { wch: 8 }, { wch: 13 }, { wch: 20 },
      { wch: 15 }, { wch: 14 }, { wch: 17 }, { wch: 12 }, { wch: 10 }, { wch: 8 }, { wch: 15 }
    ];
    window.XLSX.utils.book_append_sheet(wb, wsRaw, 'Raw_Data');

    window.XLSX.writeFile(wb, fileBase + '.xlsx');
    if (window.GreachToast) window.GreachToast('Downloaded working Excel Workbook: ' + fileBase + '.xlsx (4 formula-driven sheets!)', 'success');
  }

  // 4. Full Self-Paced 16-Lesson Curriculum (Step-by-Step Excel Build Guides)
  const CURRICULUM = [
    {
      module: 'Module 1: Dashboard UI/UX & Executive Layout',
      tag: 'MODULE 1 • UI/UX ARCHITECTURE',
      datasetKey: 'mod1',
      lessons: [
        {
          id: 'DASH_L1',
          title: '1. The 5-Second Rule of Executive Dashboards',
          duration: '12 min self-paced',
          concept: 'A spreadsheet is for storing and editing numbers; an Executive Dashboard is a one-screen decision board. Your manager should open your Excel file and answer three questions in under 5 seconds: (1) Are we winning or losing right now? (2) Which division or channel is driving the result? (3) Where do we need to take action this week?',
          whyItMatters: 'Look at the live Executive Scorecard right above this lesson. Notice how it follows the Z-Pattern / Inverted Pyramid: the 4 big KPI cards sit at the very top (Revenue, Gross Profit Margin, Active Clients, CSAT), the interactive Slicers sit right above them so leadership can filter by Quarter or Division in one click, and the Channel Bar Chart + Quarterly Target Progress sit below to explain WHY the numbers look that way.',
          excelSteps: [
            'Download the Module 1 Excel Workbook (.xlsx) below and open it in Microsoft Excel.',
            'Click the Executive_Dashboard tab and notice how all four top KPIs sit in one clean horizontal band — no scrolling required.',
            'Before building any chart, write down your 3 audience questions on paper (e.g., Total Revenue vs Target, Top Channel, Weakest Quarter).',
            'Sketch three horizontal zones on your blank Excel sheet: Zone 1 (Rows 1–6: Title + Slicers), Zone 2 (Rows 7–13: 4 KPI Cards), Zone 3 (Rows 15–32: 2 Side-by-Side Charts).',
            'In the live simulator above, click "Q3" in the Quarter Slicer and watch how the dashboard instantly reveals Q3 fell below target — that is the 5-Second Rule in action.'
          ],
          formula: '// 5-Second Z-Pattern Layout Blueprint in Excel:\n// Rows  1–3 : Title Banner + Dynamic Subtitle Formula\n// Rows  4–6 : Slicer Control Rail (Quarter | Division)\n// Rows  7–13: 4 Executive KPI Cards (Revenue, Margin %, Clients, CSAT)\n// Rows 15–32: Left Chart (Channel Breakdown) | Right Chart (Quarterly Target %)',
          proTip: 'Show your finished Excel dashboard to a colleague for 5 seconds, close the laptop, and ask what the #1 takeaway was. If they cannot answer, remove clutter and enlarge your 4 KPI numbers.',
          commonMistake: 'Putting 8 to 12 tiny charts, 3D pie charts, and raw data tables all on the same tab. That turns your dashboard into a wall of noise nobody reads.',
          practiceTask: 'Test the simulator above: click "Retail" then "Q3", then click "Reset All Filters". Write down which Quarter missed its target and by how much before answering the Knowledge Check.',
          quiz: {
            q: 'What is the primary objective of an Executive Dashboard?',
            options: ['To display high-level strategic metrics at a glance within 5 seconds', 'To show thousands of raw rows of numbers', 'To animate spinning 3D charts', 'To print long PDF booklets'],
            correctIndex: 0,
            explanation: 'Executive dashboards prioritize instant 5-second comprehension with clean KPI cards, filters, and focused visuals.'
          }
        },
        {
          id: 'DASH_L2',
          title: '2. Grid Systems, Spacing & Container Architecture',
          duration: '15 min self-paced',
          concept: 'Default Excel spreadsheets look cluttered because of gray gridlines, uneven column widths, and charts floating randomly on top of text. Professional Excel dashboard builders treat their worksheet like a web app: they hide default gridlines, set a soft off-white canvas background (#F8FAFC), and place every KPI card and chart inside crisp white rounded containers with equal spacing.',
          whyItMatters: 'Clean alignment instantly signals executive credibility. Even with identical numbers, a dashboard built on a structured 12-column spacing grid looks like a $5,000 BI tool rather than a rushed spreadsheet.',
          excelSteps: [
            'Open a new sheet in Excel and rename it "Executive_Dashboard".',
            'Go to the View tab on the top Ribbon -> in the Show group, UNCHECK "Gridlines" (and optionally uncheck "Headings" when presenting).',
            'Press Ctrl + A to select the whole sheet -> Home tab -> Fill Color -> More Colors -> Custom -> enter Hex #F1F5F9 (soft cool slate gray canvas).',
            'Select Columns A through N -> Right-click a column header -> Column Width -> set to 12 (creating a uniform spacing grid). Use narrow spacer columns (Width = 2) between cards.',
            'Insert a card container: Insert tab -> Illustrations -> Shapes -> Rectangle: Rounded Corners. Set Shape Fill to White (#FFFFFF), Shape Outline to Light Gray (#CBD5E1, 0.75 pt), and Shape Effects -> Shadow -> Outer (subtle).',
            'Hold Alt while dragging shapes or charts in Excel — holding Alt snaps edges cleanly to the cell grid so every card aligns pixel-perfectly!'
          ],
          formula: '// Exact Excel Canvas Setup Checklist:\n// 1. View -> Uncheck Gridlines\n// 2. Ctrl+A -> Fill Background: #F1F5F9 (Soft Slate)\n// 3. Card Containers: Rounded Rectangle, Fill #FFFFFF, Border #CBD5E1\n// 4. Pro Shortcut: Hold ALT while dragging any chart/shape to snap to grid!',
          proTip: 'To duplicate a perfectly sized KPI card 4 times with identical alignment, click the card and press Ctrl + D, then select all 4 cards -> Shape Format -> Align -> Distribute Horizontally & Align Top.',
          commonMistake: 'Merging dozens of worksheet cells to draw boxes. Merged cells break formulas and sorting; use clean Rounded Rectangle shapes or simple cell borders with uniform column widths instead.',
          practiceTask: 'Download the workbook below, open Executive_Dashboard in Excel, turn off Gridlines (View -> Gridlines), and draw 4 aligned white rounded cards across Row 6 using Hold-Alt snapping.',
          quiz: {
            q: 'Why should default Excel gridlines be unchecked on an executive dashboard sheet?',
            options: ['To give the dashboard a polished, professional software application look', 'To reduce Excel file size', 'To disable cell editing', 'To speed up formula calculation'],
            correctIndex: 0,
            explanation: 'Disabling default gridlines removes visual noise so your white KPI cards and charts stand out cleanly.'
          }
        },
        {
          id: 'DASH_L3',
          title: '3. Professional Color Palettes & Contrast Guidelines',
          duration: '12 min self-paced',
          concept: 'Color in an executive dashboard is NOT decoration — it is data encoding. Follow the 60-30-10 Design Rule: 60% neutral canvas and white cards (#F8FAFC / #FFFFFF), 30% primary brand color (e.g., Deep Navy #0A0A5E or Indigo #4F46E5 for headers and main bars), and 10% semantic signal color (Emerald Green #10B981 strictly for target achieved, Amber #F59E0B for caution, Crimson #EF4444 strictly for missed targets).',
          whyItMatters: 'If every bar on a chart is a different rainbow color, executives waste mental energy decoding what orange vs. purple means instead of spotting the one red bar that needs urgent attention.',
          excelSteps: [
            'In Excel, go to the Page Layout tab -> Themes -> Colors -> Customize Colors to save your company brand palette once.',
            'Set Accent 1 to your primary brand color (#4F46E5 Indigo or #0A0A5E Navy) so every new chart automatically matches your brand.',
            'For bar charts (like Revenue by Channel above), use ONE unified bar color — never check "Vary colors by point" on a standard bar chart.',
            'Apply semantic colors ONLY to variance and status cells: select your "% Achieved" column -> Home -> Conditional Formatting -> Highlight Cells Rules -> Greater Than 100% (Green) and Less Than 90% (Light Red).',
            'Format currency KPIs with custom dark slate text (#0F172A) on white cards for WCAG AA contrast (at least 7:1 readability on projectors).'
          ],
          formula: '// Custom Excel Number Format for Colored Up/Down Variance:\n// Select variance cell -> Press Ctrl+1 -> Custom -> Type:\n[Color10]+0.0% "▲";[Red]-0.0% "▼";0.0% "—"   // Auto-turns Green (+) or Red (-)!',
          proTip: 'Look at the Quarterly Target Completion bars in the live simulator above: Q1, Q2, and Q4 glow Emerald Green (>=100%), while Q3 turns Amber/Red because it fell below 100%. That lets your eye spot Q3 in 1 second.',
          commonMistake: 'Using bright neon yellow text on white backgrounds or giving every single category a different rainbow color in a column chart.',
          practiceTask: 'In your downloaded workbook, select cell D12 (Target Variance) on Executive_Dashboard, press Ctrl + 1 -> Custom, and apply the Green ▲ / Red ▼ custom format above.',
          quiz: {
            q: 'In dashboard design, what should vibrant accent colors (like Red or Emerald) be reserved for?',
            options: ['Alerts, target thresholds, and focal KPI callouts', 'Every column in a table', 'Header backgrounds only', 'Random chart bars'],
            correctIndex: 0,
            explanation: 'Semantic accent colors immediately draw executive attention to goals achieved (green) or risks requiring action (red).'
          }
        },
        {
          id: 'DASH_L4',
          title: '4. Designing Compact & High-Impact KPI Cards',
          duration: '18 min self-paced',
          concept: 'A KPI (Key Performance Indicator) Card summarizes one critical business metric in 4 layers: (1) Small uppercase Metric Label (e.g., TOTAL REVENUE GENERATED), (2) Large bold Hero Number (22pt–28pt font, e.g., ₦79,780,000), (3) Context / Variance Badge (e.g., +5.8% vs Target), and (4) Optional Icon. Crucially, NEVER type numbers directly into a shape — link the shape dynamically to a formula cell!',
          whyItMatters: 'Hard-typed numbers inside shapes become stale the minute next month’s sales arrive. Linked KPI shapes update automatically every single time you click a Slicer or refresh your PivotTables.',
          excelSteps: [
            'First, make sure your live KPI formulas exist on your Calc_Pivots or Executive_Dashboard helper area (e.g., cell B8 = Total Revenue, cell D12 = Variance %).',
            'Insert a white Rounded Rectangle shape (Insert -> Shapes -> Rounded Rectangle) to serve as the KPI card background.',
            'Insert a Text Box (Insert -> Text Box) inside the top of the card and type the static label: "TOTAL REVENUE GENERATED" (9pt, Bold, Uppercase, Gray #64748B).',
            'Insert a SECOND Text Box in the middle of the card for the Hero Number. Click the OUTER BORDER of that Text Box (not inside typing!), click into the top Excel Formula Bar, type =Executive_Dashboard!B8 and press Enter!',
            'Style the linked Hero Number text box: Font = Segoe UI or Calibri, Size = 22pt, Bold, Color = #0F172A, Shape Fill = No Fill, Shape Outline = No Outline.',
            'Insert a THIRD Text Box at the bottom for the Variance badge, click its outer border, click the Formula Bar, and link it to a dynamic text formula (see below), then Select all 4 pieces (Ctrl+Click) -> Shape Format -> Group (Ctrl+G)!'
          ],
          formula: '// Helper Cell Formula for Dynamic KPI Variance Text (paste in a helper cell, then link a Text Box to it):\n=IF(B8>=B12, "▲ +" & TEXT((B8-B12)/B12,"0.0%") & " Above Target", "▼ " & TEXT((B8-B12)/B12,"0.0%") & " Below Target")',
          proTip: 'Always click the BORDER of a Text Box before typing "=" in the Formula Bar. If your cursor is blinking inside the box, Excel treats "=" as plain text instead of a live formula link!',
          commonMistake: 'Linking a Text Box directly to a complex formula like =SUM(A1:A10). Excel shapes ONLY accept a single cell reference (like =Calc_Pivots!B4) — put the formula in a cell first, then link the shape to that cell.',
          practiceTask: 'In your downloaded workbook, build one grouped KPI card linked to cell B8 (Total Revenue), then change cell B4 from "All" to "Q4" and verify your KPI card shape updates automatically.',
          quiz: {
            q: 'What 4 elements constitute a best-practice KPI Card?',
            options: ['Title, Primary Big Number, Benchmark Target, and Trend Indicator', 'Name, Address, Phone, Email', 'Picture, Logo, Timestamp, Signature', 'Column A, B, C, D'],
            correctIndex: 0,
            explanation: 'A great KPI card pairs the metric label and bold primary number with target/trend context so managers immediately know if the number is good or bad.'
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
          title: '5. The Three-Layer Dashboard Architecture',
          duration: '15 min self-paced',
          concept: 'Every scalable Excel dashboard in corporate finance, consulting, and analytics separates work into 3 distinct tabs — never cramming raw data, calculations, and visuals onto one messy sheet: Layer 1 (Raw_Data) holds untouched source transactions; Layer 2 (Calc_Pivots) holds PivotTables and helper formulas; Layer 3 (Executive_Dashboard) holds ONLY clean KPI cards, charts, and Slicers.',
          whyItMatters: 'When next month’s 500 new rows arrive, you simply paste them at the bottom of Raw_Data and click Data -> Refresh All. Your entire Executive_Dashboard updates in 1 second without touching a single chart or formula!',
          excelSteps: [
            'Open the downloaded workbook and inspect the bottom sheet tabs: Start_Here_Guide, Executive_Dashboard, Calc_Pivots, and Raw_Data.',
            'Color-code your sheet tabs for instant clarity: Right-click Raw_Data -> Tab Color -> Blue; Calc_Pivots -> Amber; Executive_Dashboard -> Indigo/Green.',
            'Keep Raw_Data strictly "tabular": Row 1 = unique column headers, Rows 2+ = one transaction per row, ZERO blank rows, ZERO subtotal rows, ZERO merged cells.',
            'Build all PivotTables, SUMIFS staging tables, and dynamic chart title helper cells exclusively on Calc_Pivots.',
            'Place ONLY charts, Slicers, and linked KPI shapes on Executive_Dashboard — once finished, you can even right-click Calc_Pivots -> Hide so executives see a clean executive app.'
          ],
          formula: '// The 3-Layer Data Flow (Never skip Layer 2!):\n// [Tab 1: Raw_Data (Ctrl+T Table)] ---> [Tab 2: Calc_Pivots (PivotTables + SUMIFS)] ---> [Tab 3: Executive_Dashboard (Charts + Slicers + KPI Cards)]',
          proTip: 'Leave at least 3 blank columns between side-by-side PivotTables on Calc_Pivots (or stack them vertically with 10+ buffer rows) so refreshing new categories never causes a "PivotTable overlap" error.',
          commonMistake: 'Putting raw transaction rows right next to charts on the Dashboard tab. One inserted column or filter on the raw data will squash or hide your dashboard charts!',
          practiceTask: 'Open your downloaded workbook, color-code the 3 main layer tabs, and inspect how Executive_Dashboard cells B8:B13 pull cleanly from Raw_Data without cluttering the visual layer.',
          quiz: {
            q: 'Why should the Calculation layer be kept separate from the Presentation Dashboard sheet?',
            options: ['To maintain clean layout architecture and protect formulas from accidental tampering', 'Because Excel crashes otherwise', 'To make files larger', 'To enable macros'],
            correctIndex: 0,
            explanation: 'Separating Data, Calculation, and Presentation layers lets you refresh data safely without breaking dashboard formatting.'
          }
        },
        {
          id: 'DASH_L6',
          title: '6. Converting Raw Ranges into Structured Excel Tables',
          duration: '14 min self-paced',
          concept: 'If you point a PivotTable at a fixed range like Raw_Data!$A$1:$M$37, pasting new rows into Row 38 next month will be SILENTLY IGNORED! Converting your raw range into an official Excel Table (Ctrl + T) turns it into a dynamic, self-expanding container named tbl_Sales.',
          whyItMatters: 'Structured Excel Tables automatically expand to include newly pasted rows, auto-copy calculated columns (like Gross_Profit = [@Revenue_NGN]-[@Cost_NGN]) down to every new row, and let you write readable formulas like SUM(tbl_Sales[Revenue_NGN]).',
          excelSteps: [
            'Open the Raw_Data tab in your downloaded workbook and click any single cell inside the data (e.g., cell A1).',
            'Press Ctrl + T on your keyboard (or go to Insert tab -> Table).',
            'Verify the range covers A1:M37 and ensure "My table has headers" is CHECKED, then click OK.',
            'With a cell inside the table selected, click the new "Table Design" tab on the Ribbon -> Top-left "Table Name" box -> rename Table1 to tbl_Sales and press Enter.',
            'Test auto-expansion right now: click cell A38 directly below the last row, type "TXN-410", and press Tab — notice how the banded formatting and the Gross_Profit / Margin formulas in columns I and J copy down automatically!'
          ],
          formula: '// Structured Table Formulas (auto-expand forever when new rows are added!):\n=SUM(tbl_Sales[Revenue_NGN])\n=SUMIFS(tbl_Sales[Revenue_NGN], tbl_Sales[Division], "Enterprise", tbl_Sales[Quarter], "Q4")',
          proTip: 'Never use spaces in Table Names (use tbl_Sales, not "Raw Sales Data"). Prefixing tables with tbl_ makes them pop right to the top of Excel’s formula autocomplete dropdown!',
          commonMistake: 'Leaving a blank row between Row 37 and newly pasted rows — Excel only auto-expands a Table when new data is pasted immediately below the last row with zero gap.',
          practiceTask: 'Convert Raw_Data into tbl_Sales using Ctrl + T, add one test row in Row 38 (Q4, Digital, Self-Serve SaaS, ₦1,000,000), and verify columns I and J auto-calculate.',
          quiz: {
            q: 'What is the key advantage of using an Excel Table (Ctrl+T) as the dashboard data source?',
            options: ['It automatically expands to include new rows without needing to update Pivot range references', 'It locks the screen', 'It converts numbers to text', 'It adds passwords'],
            correctIndex: 0,
            explanation: 'Structured Excel Tables dynamically expand their named range so PivotTables and SUMIFS always include new data on Refresh All.'
          }
        },
        {
          id: 'DASH_L7',
          title: '7. Building Backend Summary Pivot Tables',
          duration: '20 min self-paced',
          concept: 'PivotTables are the engine of a zero-code interactive Excel Dashboard. Instead of writing complex nested array formulas, you build 3 small, single-purpose PivotTables on your Calc_Pivots sheet: Pivot 1 (Revenue by Channel), Pivot 2 (Revenue & Target by Quarter), and Pivot 3 (Totals for KPI Cards).',
          whyItMatters: 'Each PivotTable powers one visual on your dashboard — and because all 3 PivotTables share the same tbl_Sales cache, a single Slicer can filter every chart and KPI card simultaneously.',
          excelSteps: [
            'Click inside tbl_Sales on Raw_Data -> Insert tab -> PivotTable -> choose "Existing Worksheet" -> click Calc_Pivots!A10 -> OK.',
            'Build Pivot 1 (Channel Breakdown): drag "Channel" into Rows, and drag "Revenue_NGN" into Values. Right-click a revenue number -> Number Format -> Currency (₦, 0 decimals) -> Sort Largest to Smallest.',
            'CRITICAL SETTING: Right-click inside Pivot 1 -> PivotTable Options -> UNCHECK "Autofit column widths on update" and CHECK "Preserve cell formatting on update". Also rename the PivotTable (PivotTable Analyze -> PivotTable Name) to "PT_Channel".',
            'Duplicate Pivot 1 to create Pivot 2 cleanly: select Pivot 1 -> Ctrl + C -> click Calc_Pivots!E10 -> Ctrl + V. Rename it "PT_Quarter". Swap "Channel" out of Rows and drag "Quarter" into Rows; drag "Target_NGN" into Values alongside Revenue.',
            'Create Pivot 3 ("PT_KPI") at Calc_Pivots!J10 with NOTHING in Rows, and drag Revenue_NGN, Gross_Profit_NGN, Clients, and CSAT (change CSAT Value Field Settings from Sum to Average!) into Values.'
          ],
          formula: '// Naming Convention for Clean Backend PivotTables on Calc_Pivots:\n// PT_Channel  -> Rows: Channel  | Values: Sum of Revenue_NGN (powers Bar Chart)\n// PT_Quarter  -> Rows: Quarter  | Values: Sum of Revenue_NGN, Sum of Target_NGN\n// PT_KPI      -> Rows: (none)   | Values: Sum Revenue, Sum Profit, Sum Clients, Avg CSAT',
          proTip: 'Always duplicate your first PivotTable (Copy -> Paste) instead of inserting fresh ones from scratch — that guarantees Excel shares ONE Pivot Cache in memory, keeping your workbook fast and allowing Slicers to connect instantly.',
          commonMistake: 'Leaving "Autofit column widths on update" checked. Every time a user clicks a Slicer, Excel resizes columns and mangles nearby tables or charts.',
          practiceTask: 'Create PT_Channel and PT_Quarter on Calc_Pivots from tbl_Sales, disable Autofit on both, and verify Q4 total revenue equals ₦27,450,000.',
          quiz: {
            q: 'Why should "Autofit column widths on update" be disabled in Pivot Table Options for dashboard backends?',
            options: ['To prevent Pivot updates from resizing cells and disrupting dashboard visual layouts', 'To speed up saving', 'To hide columns', 'To enable printing'],
            correctIndex: 0,
            explanation: 'Turning off Autofit freezes your carefully engineered column widths so Slicer clicks never distort your layout.'
          }
        },
        {
          id: 'DASH_L8',
          title: '8. Using the GETPIVOTDATA Function Safely',
          duration: '16 min self-paced',
          concept: 'When you type "=" in a KPI helper cell and click inside a PivotTable, Excel automatically generates a GETPIVOTDATA(...) formula instead of a plain cell address like B12. Many beginners panic and turn it off — but for dashboards, GETPIVOTDATA is actually a superpower because it looks up values by FIELD NAME even if the PivotTable shifts rows!',
          whyItMatters: 'Suppose Q1 is in Row 11 today, but when a user filters out Q1 with a Slicer, Q2 moves into Row 11. A hardcoded =B11 reference would silently show Q2’s revenue in your Q1 card — whereas =IFERROR(GETPIVOTDATA(...), 0) safely returns ₦0 instead of the wrong quarter!',
          excelSteps: [
            'On Calc_Pivots, locate your PT_Quarter PivotTable (suppose its top-left corner starts at cell E10).',
            'Click an empty helper cell (e.g., E20), type "=", and click directly on the Q1 Revenue cell inside PT_Quarter. Press Enter to inspect the generated GETPIVOTDATA formula.',
            'Notice the hardcoded text "Q1" inside the formula. Replace "Q1" with a dynamic cell reference (like $A23 where you typed Q1, Q2, Q3, Q4) so you can drag the formula down cleanly!',
            'ALWAYS wrap GETPIVOTDATA inside IFERROR(..., 0) — because when a user clicks a Slicer that hides Q1, GETPIVOTDATA returns #REF! unless wrapped in IFERROR.',
            'To extract the Grand Total for a KPI card (which never disappears), point GETPIVOTDATA directly at your PT_KPI PivotTable with zero row filter arguments: =IFERROR(GETPIVOTDATA("Revenue_NGN", Calc_Pivots!$J$10), 0).'
          ],
          formula: '// Safe Dynamic GETPIVOTDATA Pattern (never shows #REF! when filtered out):\n=IFERROR(GETPIVOTDATA("Revenue_NGN", Calc_Pivots!$E$10, "Quarter", $A23), 0)',
          proTip: 'If you ever need to drag a regular cell reference across a PivotTable without GETPIVOTDATA, simply type the cell address manually (e.g., =E11) instead of clicking with your mouse — or toggle PivotTable Analyze -> Options -> Generate GetPivotData.',
          commonMistake: 'Forgetting IFERROR() around GETPIVOTDATA. The very first time a manager filters to Q4 only, every Q1/Q2/Q3 KPI card explodes with ugly #REF! errors.',
          practiceTask: 'In your workbook, write one IFERROR(GETPIVOTDATA(...), 0) formula pulling Q4 revenue from PT_Quarter and verify it drops cleanly to 0 (not #REF!) when you filter PT_Quarter to Q1 only.',
          quiz: {
            q: 'What is the purpose of the GETPIVOTDATA function?',
            options: ['To extract specific aggregated metrics from a Pivot Table based on field names', 'To download data from the internet', 'To sort rows alphabetically', 'To format dates'],
            correctIndex: 0,
            explanation: 'GETPIVOTDATA retrieves PivotTable metrics by field/item name so row shifts during filtering never pull the wrong number.'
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
          title: '9. Connecting Slicers to Multiple Pivot Tables',
          duration: '16 min self-paced',
          concept: 'A Slicer is a clickable visual filter button — just like the Quarter (All | Q1 | Q2 | Q3 | Q4) and Division (All | Enterprise | Retail | Digital) pills in the live dashboard above. By default, a newly inserted Slicer only controls the ONE PivotTable you clicked. Using Report Connections wires ONE Slicer to control ALL PivotTables, Charts, and KPI Cards across your entire workbook in one click!',
          whyItMatters: 'This is the exact moment a static Excel spreadsheet transforms into an interactive executive web app. One click on "Enterprise" simultaneously updates your 4 KPI cards, your Channel bar chart, and your Quarterly target bars.',
          excelSteps: [
            'Click inside PT_Channel on Calc_Pivots -> PivotTable Analyze tab -> Insert Slicer.',
            'In the popup dialog, check BOTH "Quarter" and "Division", then click OK. Two blue Slicer boxes appear.',
            'Select both Slicers (Ctrl + Click), press Ctrl + X (Cut), switch to your Executive_Dashboard tab, and press Ctrl + V (Paste) into your top Slicer Control Rail (Rows 4–6).',
            'Make the Slicers horizontal pill bars like our simulator above: click the Quarter Slicer -> Slicer tab on Ribbon -> Columns -> change from 1 to 4 (or 3 for Division), then drag the bottom handle upward to make it a sleek 1-row bar!',
            'WIRE TO ALL PIVOTS: Right-click the Quarter Slicer -> Report Connections... -> CHECK PT_Channel, PT_Quarter, and PT_KPI -> OK. Repeat the exact same Report Connections step for the Division Slicer!',
            'Clean up styling: Right-click Slicer -> Slicer Settings -> uncheck "Display header" if you prefer compact controls, and check "Hide items with no data".'
          ],
          formula: '// The 2-Click Slicer Wiring Rule:\n// Right-Click Slicer -> Report Connections -> Check ALL PivotTables (PT_Channel, PT_Quarter, PT_KPI)\n// Layout Tip: Slicer Tab -> Columns: 4 -> Resize height to sleek horizontal pill bar!',
          proTip: 'Match your Slicer style to your brand! Select a Slicer -> Slicer tab -> Slicer Styles dropdown -> New Slicer Style -> customize Selected Item with Data to Navy/Indigo fill (#4F46E5) and white bold text.',
          commonMistake: 'Forgetting to repeat Report Connections for the second Slicer (Division), causing Quarter to update all charts while Division only updates one chart!',
          practiceTask: 'Insert Quarter and Division Slicers from PT_Channel, move them to Executive_Dashboard, set Columns = 4 / 3, connect both to all 3 PivotTables, and test clicking "Digital" + "Q4".',
          quiz: {
            q: 'How do you configure one Slicer to filter multiple Pivot Charts simultaneously in Excel?',
            options: ['Open Slicer Report Connections and select all target Pivot Tables', 'Copy paste the slicer 5 times', 'Write a VBA macro', 'Merge all cells'],
            correctIndex: 0,
            explanation: 'Report Connections links one Slicer to every PivotTable sharing the same data source so all charts update together.'
          }
        },
        {
          id: 'DASH_L10',
          title: '10. Building Timeline Slicers for Chronological Filtering',
          duration: '14 min self-paced',
          concept: 'While regular Slicers filter text categories (like Division or Region), a Timeline Slicer is a specialized sliding date scrubber built exclusively for Date columns. Executives can switch between Years, Quarters, and Months inside the Timeline dropdown and drag a blue bar across Q2–Q3 to inspect any custom date window.',
          whyItMatters: 'Instead of cluttering your screen with 12 separate Month buttons (Jan through Dec), one compact Timeline Slicer handles Years, Quarters, Months, and Days cleanly in one strip.',
          excelSteps: [
            'First verify your Date column in Raw_Data contains REAL Excel dates (e.g., 2026-01-14 formatted as Date, NOT plain text strings). Our downloaded dataset already uses valid ISO dates!',
            'Click inside any PivotTable on Calc_Pivots -> PivotTable Analyze tab -> click "Insert Timeline" (right next to Insert Slicer).',
            'Check the "Date" field and click OK. Cut (Ctrl+X) and Paste (Ctrl+V) the Timeline onto Executive_Dashboard.',
            'Right-click the Timeline -> Report Connections -> check ALL PivotTables (PT_Channel, PT_Quarter, PT_KPI) so dragging the scrubber updates the whole dashboard.',
            'Click the timeframe dropdown in the top-right corner of the Timeline and switch between QUARTERS and MONTHS — drag the blue handle across Jul–Sep to isolate Q3!'
          ],
          formula: '// Prerequisite Check for Excel Timeline Slicer:\n// Test cell B2 with =ISNUMBER(Raw_Data!B2)\n// TRUE  = Valid Excel Date (Timeline Slicer works!)\n// FALSE = Text string (Fix via Data -> Text to Columns -> Date YMD)',
          proTip: 'If "Insert Timeline" shows an empty list of fields, your Date column is stored as text! Select the Date column -> Data tab -> Text to Columns -> Next -> Next -> Date (YMD) -> Finish, then refresh your PivotTable.',
          commonMistake: 'Leaving both a Quarter Slicer AND a Timeline Slicer unconnected to one of the PivotTables, causing KPI cards to disagree with the chart dates.',
          practiceTask: 'Insert a Timeline Slicer on the Date column of your downloaded workbook, wire it via Report Connections, and drag it to select Oct–Dec (Q4).',
          quiz: {
            q: 'What special type of slicer provides a sliding time-scrub bar for date columns?',
            options: ['Timeline Slicer', 'Date Formula', 'VBA Timer', 'Clock Object'],
            correctIndex: 0,
            explanation: 'Timeline Slicers give executives a visual drag-and-drop date scrubber across Years, Quarters, Months, and Days.'
          }
        },
        {
          id: 'DASH_L11',
          title: '11. Dynamic Chart Titles Linked to Formulas',
          duration: '14 min self-paced',
          concept: 'Look at the top purple Formula Bar (`fx`) inside our live simulator above: whenever you click "Retail" and "Q2", the dashboard title automatically rewrites itself to "Executive Scorecard: Retail • Q2" and updates the revenue total inside the subtitle! You can build this exact effect in Excel in 60 seconds with zero VBA.',
          whyItMatters: 'When a director takes a screenshot of your Excel chart and pastes it into a PowerPoint deck, a static title like "Sales Chart" leaves the boardroom guessing which division or quarter is shown. A dynamic title makes every screenshot self-documenting.',
          excelSteps: [
            'Create a helper PivotTable (or cell) on Calc_Pivots that shows the currently filtered Division/Quarter, or reference cell Executive_Dashboard!B4 (Quarter) and C4 (Division) in our downloaded workbook.',
            'In an empty helper cell on Calc_Pivots (say A2), enter the dynamic title formula shown below using the "&" concatenation operator and TEXT() formatting.',
            'Click your PivotChart on Executive_Dashboard -> click ONCE on the Chart Title box (so the outer border is selected, NOT the text cursor inside).',
            'Click into the Excel Formula Bar at the top, type "=", switch to Calc_Pivots, click cell A2, and press Enter!',
            'Test it: click different Slicer buttons (or change B4/C4) and watch your Chart Title rewrite itself live in real time!'
          ],
          formula: '// Dynamic Chart Title Formula (put in Calc_Pivots!A2, then link Chart Title via Formula Bar):\n="Executive Performance Scorecard — " & IF(Executive_Dashboard!C4="All","All Divisions",Executive_Dashboard!C4) & " [" & IF(Executive_Dashboard!B4="All","Full Year",Executive_Dashboard!B4) & "] (₦" & TEXT(Executive_Dashboard!B8,"#,##0") & ")"',
          proTip: 'Always use TEXT(value, "#,##0") when combining numbers with text using "&" — otherwise Excel strips all commas and displays ugly raw digits like "₦79780000" instead of "₦79,780,000"!',
          commonMistake: 'Double-clicking inside the Chart Title and typing the formula directly into the title box — Excel will display the literal formula text instead of evaluating it. Always use the top Formula Bar!',
          practiceTask: 'Create the dynamic title formula in Calc_Pivots!A2, insert a Bar Chart for Revenue by Channel, and link the Chart Title to =Calc_Pivots!A2.',
          quiz: {
            q: 'How do you link an Excel chart title to a dynamic cell formula?',
            options: ['Select the chart title box, click the formula bar, type "=" and click the cell', 'Double click the title and type the formula inside the box', 'Right click and choose export', 'Press Ctrl+F'],
            correctIndex: 0,
            explanation: 'Selecting the Chart Title border and entering =CellRef in the Formula Bar binds the title dynamically to that cell.'
          }
        },
        {
          id: 'DASH_L12',
          title: '12. In-Cell Micro Charts: Sparklines & Data Bars',
          duration: '15 min self-paced',
          concept: 'Sometimes executives want a compact summary table (e.g., all 5 Sales Channels side by side) WITH visual trend cues — without drawing 5 separate full-size charts. Excel solves this with two in-cell micro-visuals: Data Bars (horizontal progress bars inside percentage cells, like our Quarterly Target bars above) and Sparklines (miniature Q1→Q4 trend lines tucked inside a single cell!).',
          whyItMatters: 'Sparklines and Data Bars pack 10x more visual information into tight dashboard space while keeping the layout effortless to scan.',
          excelSteps: [
            'To add Data Bars (like the Quarterly Target Completion panel above): open Executive_Dashboard -> select cells D23:D26 (% Achieved).',
            'Go to Home tab -> Conditional Formatting -> Data Bars -> Solid Fill -> Green Data Bar.',
            'Make the scale accurate to 100%: Home -> Conditional Formatting -> Manage Rules -> Edit Rule -> set Minimum = Number (0) and Maximum = Number (1.0) so 100% fills the entire cell cleanly!',
            'To add Sparklines: create a 4-column table on Calc_Pivots showing Q1, Q2, Q3, Q4 revenue for each Division (Columns B:E).',
            'Click cell F3 next to Enterprise -> Insert tab -> Sparklines -> Line -> set Data Range = B3:E3 -> OK. Drag the fill handle down to Retail and Digital!',
            'Style your Sparklines: Sparkline tab -> check "High Point" (Green) and "Low Point" (Red) markers so peak and dip quarters stand out instantly.'
          ],
          formula: '// Conditional Formatting Data Bar Rule Settings (for 0% to 100% Target Bars):\n// Home -> Conditional Formatting -> Data Bars -> Manage Rules -> Edit Rule:\n// Type: Number | Minimum: 0 | Maximum: 1  (Prevents 85% from looking 100% full!)',
          proTip: 'Always set Data Bar Minimum = 0 and Maximum = 1 (for percentages) manually in Manage Rules. Leaving Excel on "Automatic" stretches the highest row to 100% even if it only achieved 65% of target!',
          commonMistake: 'Leaving Sparkline Y-axis on "Automatic for each sparkline" when comparing divisions — switch Sparkline -> Axis -> "Same for All Sparklines" so small and large divisions are compared fairly.',
          practiceTask: 'Apply Solid Green Data Bars (Min=0, Max=1) to cells D23:D26 on Executive_Dashboard in your downloaded workbook and check how Q3 visually stands out below 100%.',
          quiz: {
            q: 'What are miniature charts that fit entirely inside a single Excel cell called?',
            options: ['Sparklines', 'Micro Bars', 'Thumbnail Charts', 'Nano Plots'],
            correctIndex: 0,
            explanation: 'Sparklines embed compact Line, Column, or Win/Loss trend visuals directly inside single worksheet cells.'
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
          title: '13. Creating Seamless Sheet Navigation Menus',
          duration: '12 min self-paced',
          concept: 'Multi-page executive workbooks (e.g., Overview, Regional Deep Dive, Raw Data) feel clunky when managers have to hunt for tiny worksheet tabs at the bottom of Excel. Creating a sleek top or left Navigation Menu using hyperlinked shapes turns your workbook into a modern interactive app.',
          whyItMatters: 'Once you add clean top navigation buttons across every view sheet, you can even hide Excel’s bottom sheet tabs (File -> Options -> Advanced -> uncheck "Show sheet tabs") for a true executive presentation feel.',
          excelSteps: [
            'At the top of Executive_Dashboard (Rows 1–2), insert 3 small Rounded Rectangle buttons side by side: "Overview", "Data Model", and "Raw Data".',
            'Style the ACTIVE button ("Overview") with solid Indigo fill (#4F46E5) and white bold text; style inactive buttons with light gray fill (#E2E8F0) and dark slate text.',
            'Right-click the "Data Model" button -> click Link (or press Ctrl + K) -> select "Place in This Document" on the left -> choose "Calc_Pivots" -> cell A1 -> OK.',
            'Repeat Ctrl + K on the "Raw Data" button pointing to "Raw_Data" cell A1.',
            'Copy the entire 3-button menu bar onto Calc_Pivots and Raw_Data (swapping which button is highlighted Indigo on each sheet) so executives can click back and forth seamlessly!'
          ],
          formula: '// Zero-Code Sheet Navigation Setup:\n// Select Button Shape -> Press Ctrl + K (Insert Hyperlink) -> "Place in This Document" -> Target Sheet (A1)\n// Tip: Copy identical menu coordinates across all sheets so buttons never jump when clicked!',
          proTip: 'Paste the navigation bar at the EXACT same row/column coordinates (e.g., B1:H2) on every sheet so clicking tabs feels like switching screens in a real web application.',
          commonMistake: 'Forgetting to put a "Back to Dashboard" button on the Raw_Data or Calc_Pivots tabs — leaving the viewer stranded if sheet tabs are hidden.',
          practiceTask: 'Add a 3-button top navigation menu linking Executive_Dashboard, Calc_Pivots, and Raw_Data in your downloaded workbook and test clicking through every tab.',
          quiz: {
            q: 'How can you create clickable tab buttons to navigate between dashboard pages in Excel?',
            options: ['Format shapes and assign Hyperlinks pointing to specific sheets in the workbook', 'Write complex C++ plugins', 'Use external browser tabs', 'Duplicate Excel windows'],
            correctIndex: 0,
            explanation: 'Hyperlinked shapes ("Place in This Document") deliver seamless app-style tab navigation without needing VBA macros.'
          }
        },
        {
          id: 'DASH_L14',
          title: '14. Form Controls: Option Buttons & Dropdowns',
          duration: '18 min self-paced',
          concept: 'Slicers filter ROWS (like Q1 vs Q4), but what if an executive wants a radio button to swap WHICH METRIC a chart displays — toggling the same chart between Revenue (₦), Gross Profit (₦), and Active Clients? That is where Excel’s Developer Tab Form Controls (Option Buttons / Combo Boxes) combined with INDEX() or CHOOSE() shine!',
          whyItMatters: 'One metric-switching chart replaces three separate charts, saving 60% of your screen space while letting executives explore Revenue, Profit, and Client volume interactively.',
          excelSteps: [
            'Enable the Developer tab (if hidden): File -> Options -> Customize Ribbon -> check "Developer" on the right panel -> OK.',
            'Go to Developer tab -> Insert -> under Form Controls (top section, NOT ActiveX!) click "Option Button" and draw 3 buttons on your dashboard: "Revenue", "Gross Profit", and "Clients".',
            'Right-click the first Option Button -> Format Control -> Control tab -> set Cell Link to Calc_Pivots!$B$1 -> OK. (Clicking button 1 puts 1 in B1; button 2 puts 2; button 3 puts 3!).',
            'Create a small 4-row Chart Staging Table on Calc_Pivots (Q1 to Q4) using INDEX() or CHOOSE() linked to $B$1 (see exact formula below).',
            'Insert a Column Chart pointing ONLY to that Chart Staging Table — now click between your 3 Option Buttons and watch the exact same chart morph smoothly between Revenue, Gross Profit, and Clients!'
          ],
          formula: '// Metric-Switcher Formula on Calc_Pivots (where $B$1 is linked to Option Buttons 1=Revenue, 2=Profit, 3=Clients):\n=CHOOSE($B$1, B23, C23, D23)\n// Or with INDEX across 3 columns:\n=INDEX(B23:D23, 1, $B$1)',
          proTip: 'Always pick Form Controls (top half of Developer -> Insert), NEVER ActiveX Controls — Form Controls work reliably on both Windows and Mac Excel without macro security warnings!',
          commonMistake: 'Linking Option Buttons to a cell on the protected dashboard sheet without unlocking that linked cell first — always unlock the linked cell or store it on Calc_Pivots!',
          practiceTask: 'Enable the Developer tab in Excel, add 2 Option Buttons ("Actual Revenue" vs "Target Revenue") linked to Calc_Pivots!$B$1, and drive a staging column with =CHOOSE($B$1, B23, C23).',
          quiz: {
            q: 'Which function dynamically swaps metric rows based on the numeric output of a Form Control Option Button?',
            options: ['INDEX', 'SUM', 'COUNT', 'LEN'],
            correctIndex: 0,
            explanation: 'INDEX (or CHOOSE) reads the 1, 2, 3 index produced by an Option Button to dynamically return the selected metric.'
          }
        },
        {
          id: 'DASH_L15',
          title: '15. Protecting Dashboard Sheets from User Tampering',
          duration: '14 min self-paced',
          concept: 'After spending 4 hours crafting a pristine dashboard, the worst nightmare is a manager accidentally typing over a KPI formula or dragging a chart off-screen. Excel Sheet Protection locks every formula and chart in place while STILL letting users click your Slicers, Timelines, and Option Buttons smoothly.',
          whyItMatters: 'Professional analysts deliver "bulletproof" workbooks that survive executive hands without a single accidental #VALUE! error.',
          excelSteps: [
            'Unlock any intentional user-input cells FIRST (for example, filter cells B4 and C4 in our downloaded workbook): select B4:C4 -> press Ctrl + 1 -> Protection tab -> UNCHECK "Locked" -> OK.',
            'Unlock your Slicers so users can click them while protected: Right-click each Slicer -> Size and Properties -> Properties -> UNCHECK "Locked" (and check "Disable resizing and moving" so nobody drags them!).',
            'Go to the Review tab on the top Ribbon -> click "Protect Sheet".',
            'In the "Allow all users of this worksheet to:" checklist, ensure you CHECK: (1) Select unlocked cells, (2) Use PivotTable & PivotChart, and (3) Edit objects (required for clicking Slicers & Form Controls).',
            'Enter a memorable password (or leave blank for accidental-edit protection), click OK, and test: try typing into a KPI formula (blocked!) vs clicking a Slicer (works smoothly!).'
          ],
          formula: '// Bulletproof Dashboard Protection Checklist:\n// 1. Unlock Input Cells (Ctrl+1 -> Protection -> Uncheck Locked)\n// 2. Right-Click Slicers -> Size & Properties -> Uncheck "Locked"\n// 3. Review -> Protect Sheet -> Allow: "Select unlocked cells" + "Use PivotTable & PivotChart" + "Edit objects"',
          proTip: 'Check "Disable resizing and moving" inside Slicer Settings -> Position and Layout so users can click Slicer buttons even with Edit Objects enabled without accidentally dragging the Slicer box across the screen!',
          commonMistake: 'Protecting the sheet with default checkboxes only — that freezes every Slicer so executives call you saying "your dashboard buttons stopped working!"',
          practiceTask: 'In your downloaded workbook, unlock cells B4:C4, protect Executive_Dashboard allowing unlocked cells + PivotTables + Objects, and verify you can change B4 to "Q4" while cell B8 remains safely locked.',
          quiz: {
            q: 'When protecting an interactive dashboard sheet, which permissions MUST remain checked for Slicers to function?',
            options: ['Edit Objects and Use PivotTable & PivotChart', 'Format Cells only', 'Delete Rows', 'Select Locked Cells only'],
            correctIndex: 0,
            explanation: 'Slicers are interactive objects connected to PivotTables, so both Edit Objects and Use PivotTable & PivotChart must remain allowed.'
          }
        },
        {
          id: 'DASH_L16',
          title: '16. Capstone Portfolio: Executive Scorecard Submission',
          duration: '30 min capstone project',
          concept: 'Now put everything from Modules 1–4 together to build your portfolio-ready Executive Performance Scorecard in Microsoft Excel! Using the downloadable 4-sheet workbook (or your own workplace data), build a clean, single-screen dashboard that passes the 5-Second Rule and responds in 1 click to Quarter and Division Slicers.',
          whyItMatters: 'Employers and freelance clients hire analysts who can SHOW a working, interactive dashboard — not just list "Microsoft Excel" on a CV. This Capstone workbook becomes your #1 portfolio showcase and unlocks your verified Greach Impact Certificate.',
          excelSteps: [
            'Click "Download Working Excel Dashboard (.xlsx)" above to grab the complete 36-row dataset and starter workbook.',
            'Layer 1 (Raw_Data): Verify all 36 rows are formatted as an Excel Table named tbl_Sales (Ctrl + T) with zero errors.',
            'Layer 2 (Calc_Pivots): Build PT_Channel, PT_Quarter, and PT_KPI with "Autofit column widths on update" unchecked, plus a dynamic title formula in cell A2.',
            'Layer 3 (Executive_Dashboard): Turn OFF Gridlines, arrange 4 grouped KPI Cards linked via Formula Bar (Revenue, Gross Margin %, Active Clients, CSAT), place your Channel Bar Chart + Quarterly Target Chart side by side, and add Conditional Formatting Data Bars (Min=0, Max=1).',
            'Wire BOTH Quarter and Division Slicers (plus a Timeline Slicer) via Report Connections to all PivotTables, add a 3-button Sheet Navigation menu, and Protect the Executive_Dashboard sheet cleanly.',
            'Click "📋 Capstone Rubric" in the top bar to self-grade your workbook against the 100-point rubric, then submit/claim your verified certificate!'
          ],
          formula: '// 100-Point Capstone Final Pre-Flight Audit:\n// [25 pts] Visual Hierarchy: Gridlines OFF, 4 KPI Cards, 60-30-10 Brand Palette, Fits 1 Screen\n// [30 pts] Interactive Controls: Quarter + Division Slicers wired via Report Connections to ALL Pivots\n// [25 pts] Dynamic Accuracy: Zero #REF!/#DIV/0! errors, Dynamic Chart Title, Data Bars (0 to 1)\n// [20 pts] Protection & Insights: Protected Dashboard Sheet + 3 Written Executive Takeaways',
          proTip: 'Take a 30-second screen recording of yourself clicking the Quarter and Division Slicers in your finished Excel dashboard (use our Live Studio Recorder button!) and post it on LinkedIn — recruiters love seeing interactive Excel demos!',
          commonMistake: 'Leaving PivotTable field buttons ("Sum of Revenue", gray dropdown pills) visible on PivotCharts. Right-click any gray field button on a PivotChart -> "Hide All Field Buttons on Chart" for an instant executive upgrade!',
          practiceTask: 'Finish your Excel workbook, verify every item in the 100-point Capstone Rubric, complete the final Knowledge Check below, and click "📋 Capstone Rubric" to claim your verified Greach Impact Certificate.',
          quiz: {
            q: 'Congratulations! What is the final step to earn your Executive Dashboard Specialist Credential?',
            options: ['Submit your completed Dashboard workbook in the student portal', 'Close Excel', 'Delete formulas', 'Unprotect sheets'],
            correctIndex: 0,
            explanation: 'Submitting your completed interactive Excel Dashboard workbook activates your verified Greach Impact Academy credential.'
          }
        }
      ]
    }
  ];

  // 5. Guided Dashboard Tour Definitions (Explains every element in plain English!)
  const DASHBOARD_TOUR_STEPS = [
    {
      id: 'formula',
      badge: '1',
      title: 'Dynamic Formula Bar (fx)',
      targetSelector: '.formula-bar-display',
      whatItIs: 'Shows the live Excel formula generating the dashboard title.',
      whatToTry: 'Click any Quarter or Division button below and watch the text inside this bar rewrite itself automatically.',
      howInExcel: 'Put ="Executive Scorecard - " & C4 & " (" & TEXT(B8,"₦#,##0") & ")" in a cell, then link your Chart Title to that cell via the Formula Bar (Lesson 11).'
    },
    {
      id: 'slicers',
      badge: '2',
      title: 'Interactive Excel Slicers',
      targetSelector: '.slicer-ribbon',
      whatItIs: 'Clickable visual filter buttons — instead of messy dropdown menus, managers click one button to slice the entire company.',
      whatToTry: 'Click "Retail", then click "Q3". Notice how EVERY KPI card, chart bar, and target progress bar recalculates together. Click "Reset Filters" anytime.',
      howInExcel: 'Insert -> PivotTable -> PivotTable Analyze -> Insert Slicer -> Right-click Slicer -> Report Connections -> check all PivotTables (Lesson 9).'
    },
    {
      id: 'kpis',
      badge: '3',
      title: '4 Executive KPI Cards',
      targetSelector: '.dash-kpi-row',
      whatItIs: 'Your 5-Second Health Check: Revenue (money earned), Gross Profit Margin % (profit kept per ₦100), Active Clients (customer volume), and CSAT (customer satisfaction out of 5.0).',
      whatToTry: 'Switch between "Enterprise", "Retail", and "Digital" and watch all 4 numbers AND their green/red target badges change live!',
      howInExcel: 'Insert -> Shapes -> Rounded Rectangle + Text Box -> click the Text Box border -> type =Executive_Dashboard!B8 in the Formula Bar (Lesson 4).'
    },
    {
      id: 'channel',
      badge: '4',
      title: 'Clickable Channel Bar Chart',
      targetSelector: '#dashChannelPanel',
      whatItIs: 'Ranks which sales channel brings in the most revenue (Direct Sales, Online Portal, Self-Serve SaaS, Corporate Partners, Affiliates).',
      whatToTry: 'CLICK ANY BAR (e.g., "Self-Serve SaaS") to cross-filter the whole dashboard by that channel! Click it again to clear.',
      howInExcel: 'Build PT_Channel on Calc_Pivots sorted Largest to Smallest -> Insert -> 2D Clustered Bar Chart -> Hide Field Buttons (Lesson 7).'
    },
    {
      id: 'targets',
      badge: '5',
      title: 'Quarterly Target Progress Bars',
      targetSelector: '#dashQuarterPanel',
      whatItIs: 'Compares Actual Revenue vs. Quarterly Goal for the currently selected Division/Channel. Green = met target (>=100%), Amber = close (85–99%), Red = missed (<85%).',
      whatToTry: 'Click "Retail" or "Enterprise" in the Division Slicer and watch Q1–Q4 targets and percentages recalculate live — notice Q3 turns amber/red!',
      howInExcel: 'Build PT_Quarter with Actual & Target -> calculate % Achieved -> Home -> Conditional Formatting -> Data Bars (Min=0, Max=1) (Lesson 12).'
    },
    {
      id: 'live_data',
      badge: '6',
      title: 'Live Raw Data & Excel Download',
      targetSelector: '#dashActionStrip',
      whatItIs: 'A dashboard is only as real as the data underneath it! You can inspect all 36 raw rows, add a new simulated sale live, AND download the real 4-sheet .xlsx Excel workbook.',
      whatToTry: 'Click "➕ Simulate Sale" to add a ₦5M Q3 Retail order and watch Q3 jump from Amber to Green — then click "⬇ Download Excel Dashboard (.xlsx)" to open it in Microsoft Excel!',
      howInExcel: 'Store data on Raw_Data as Ctrl+T Table (tbl_Sales) so pasting new rows and clicking Data -> Refresh All updates everything automatically (Lessons 5–6).'
    }
  ];

  window.GreachDashCurriculum = {
    INITIAL_DASH_DATA: INITIAL_DASH_DATA,
    MODULE_DATASETS: MODULE_DATASETS,
    CURRICULUM: CURRICULUM,
    DASHBOARD_TOUR_STEPS: DASHBOARD_TOUR_STEPS,
    downloadDatasetCsv: downloadDatasetCsv,
    downloadWorkingExcelWorkbook: downloadWorkingExcelWorkbook
  };
})();
