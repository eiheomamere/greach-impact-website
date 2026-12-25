/**
 * Greach Impact Academy — Power BI for Business Intelligence (Self-Paced 24-Lesson Curriculum)
 * 6 Modules x 4 Deep Lessons (PBI_1 .. PBI_24) — each module includes a concrete Worked Real-World
 * Example, 3+ numbered build steps, real downloadable datasets/DAX/JSON themes, Star Schema SVG
 * diagrams, and interactive Guided Tours.
 */
(function () {
  'use strict';

  const MODULE_META = {
    mod1: {
      moduleNum: 1,
      shortLabLabel: 'Module 1 Power Query & Ingestion Lab',
      badge: 'MODULE 1 LIVE BI LAB • Power BI Architecture, Power Query ETL & Data Cleaning',
      name: 'Module 1 Lab Pack: Dirty Retail Sales Workbook (.xlsx) for Power Query',
      fileName: 'PowerBI_M1_Raw_Sales_Dataset.xlsx',
      filePath: 'downloads/PowerBI_M1_Raw_Sales_Dataset.xlsx',
      extLabel: 'Excel (.xlsx)',
      defaultDax: 'Total Revenue = SUM(Fact_Sales[Revenue_NGN])',
      description: 'Contains dirty spaces, mixed-case cities, duplicate OrderID ORD-202, and null Units plus a Power Query checklist tab.'
    },
    mod2: {
      moduleNum: 2,
      shortLabLabel: 'Module 2 Star Schema Modeling Lab',
      badge: 'MODULE 2 LIVE BI LAB • Fact vs Dimension Tables, 1-to-Many Relationships & Date Tables',
      name: 'Module 2 Lab Pack: 4-Table Star Schema Workbook (.xlsx)',
      fileName: 'PowerBI_M2_Star_Schema_Tables.xlsx',
      filePath: 'downloads/PowerBI_M2_Star_Schema_Tables.xlsx',
      extLabel: 'Star Schema (.xlsx)',
      diagramKey: 'pbi_star_schema',
      defaultDax: 'Total Profit = [Total Revenue] - [Total Cost]',
      description: 'Clean Fact_Sales, Dim_Region, Dim_Product, and Dim_Date tabs ready for 1-to-Many Model View wiring in Power BI Desktop.'
    },
    mod3: {
      moduleNum: 3,
      shortLabLabel: 'Module 3 Core DAX & CALCULATE Lab',
      badge: 'MODULE 3 LIVE BI LAB • SUM, DIVIDE, CALCULATE Filter Context & ALL() Shares',
      name: 'Module 3 Lab Pack: Core DAX Measures Reference (.dax) + Star Schema',
      fileName: 'PowerBI_M3_Core_DAX_Measures.dax',
      filePath: 'downloads/PowerBI_M3_Core_DAX_Measures.dax',
      extLabel: 'DAX (.dax)',
      extraName: 'PowerBI_M2_Star_Schema_Tables.xlsx',
      extraPath: 'downloads/PowerBI_M2_Star_Schema_Tables.xlsx',
      extraLabel: 'Star Schema (.xlsx)',
      diagramKey: 'pbi_star_schema',
      defaultDax: 'Profit Margin % = DIVIDE([Total Profit], [Total Revenue], 0)',
      description: 'Ready-to-paste DAX measures for Total Revenue, Profit Margin %, Lagos Revenue (CALCULATE), and % of National Share (ALL).'
    },
    mod4: {
      moduleNum: 4,
      shortLabLabel: 'Module 4 Time Intelligence & YoY Lab',
      badge: 'MODULE 4 LIVE BI LAB • YTD, Prior Year (SAMEPERIODLASTYEAR), YoY % & RANKX',
      name: 'Module 4 Lab Pack: Time Intelligence & Ranking DAX (.dax)',
      fileName: 'PowerBI_M4_Time_Intelligence_DAX.dax',
      filePath: 'downloads/PowerBI_M4_Time_Intelligence_DAX.dax',
      extLabel: 'DAX (.dax)',
      extraName: 'PowerBI_M2_Star_Schema_Tables.xlsx',
      extraPath: 'downloads/PowerBI_M2_Star_Schema_Tables.xlsx',
      extraLabel: 'Star Schema (.xlsx)',
      defaultDax: 'YoY Growth % = DIVIDE([Total Revenue] - [Revenue Prior Year], [Revenue Prior Year], 0)',
      description: 'Production Time Intelligence measures requiring a marked Date Table (Dim_Date[DateKey]).'
    },
    mod5: {
      moduleNum: 5,
      shortLabLabel: 'Module 5 Executive Visuals & Theme Lab',
      badge: 'MODULE 5 LIVE BI LAB • Cross-Filtering Canvas, Bookmarks, Drill-Through & JSON Themes',
      name: 'Module 5 Lab Pack: Importable Greach Executive Theme (.json)',
      fileName: 'PowerBI_M5_Executive_Theme_Template.json',
      filePath: 'downloads/PowerBI_M5_Executive_Theme_Template.json',
      extLabel: 'Theme (.json)',
      defaultDax: 'KPI Health Label = IF([YoY Growth %] >= 0.10, "Strong Growth", "Monitor")',
      description: 'Real Power BI Desktop JSON Theme file (View -> Themes -> Browse) applying Navy/Teal/Amber styling to every chart.'
    },
    mod6: {
      moduleNum: 6,
      shortLabLabel: 'Module 6 Capstone BI Executive Lab',
      badge: 'MODULE 6 LIVE BI LAB • Row-Level Security (RLS), Publishing & Capstone Executive Report',
      name: 'Module 6 Lab Pack: Complete Capstone BI Starter Workbook (.xlsx)',
      fileName: 'PowerBI_M6_Capstone_BI_Starter_Pack.xlsx',
      filePath: 'downloads/PowerBI_M6_Capstone_BI_Starter_Pack.xlsx',
      extLabel: 'Capstone (.xlsx)',
      extraName: 'PowerBI_M5_Executive_Theme_Template.json',
      extraPath: 'downloads/PowerBI_M5_Executive_Theme_Template.json',
      extraLabel: 'Theme (.json)',
      defaultDax: 'Region Revenue Rank = RANKX(ALL(Dim_Region[City]), [Total Revenue], , DESC, DENSE)',
      description: 'All 4 Star Schema tables plus an Executive KPI Spec & Benchmark sheet to verify your Power BI Desktop Capstone.'
    }
  };

  const MODULE_TOURS = {
    mod1: [
      { id: 'pb1_canvas', badge: '1', title: 'Interactive Report Canvas', whatItIs: 'Demonstrates how clean Power Query tables feed live KPI cards and cross-filtering bar visuals in Power BI.', whatToTry: 'Click different Region Slicer pills (Lagos, Abuja, Enugu) and watch every KPI card and chart bar recalculate simultaneously.', howYourself: 'Download PowerBI_M1_Raw_Sales_Dataset.xlsx and open Power BI Desktop -> Transform Data to clean it.' }
    ],
    mod2: [
      { id: 'pb2_star', badge: '1', title: 'Star Schema Relationship Flow', whatItIs: 'Dimension tables (Dim_Date, Dim_Region, Dim_Product) sit on the "1" side and filter Fact_Sales on the "*" (many) side downward.', whatToTry: 'Inspect the Star Schema visualizer below the canvas — notice arrows point strictly from Dimension -> Fact.', howYourself: 'Download PowerBI_M2_Star_Schema_Tables.xlsx, load all 4 tabs in Power BI Desktop, and verify 1:* arrows in Model View.' }
    ],
    mod3: [
      { id: 'pb3_dax', badge: '1', title: 'Live DAX Measure Evaluator', whatItIs: 'Tests real DAX expressions (`SUM`, `DIVIDE`, `CALCULATE`, `ALL`) dynamically against the active slicer filter context.', whatToTry: 'Select Profit Margin % or Lagos Revenue in the DAX Studio dropdown, toggle Region slicers, and watch how CALCULATE overrides filters!', howYourself: 'Copy measures from PowerBI_M3_Core_DAX_Measures.dax into Modeling -> New Measure in Power BI Desktop.' }
    ],
    mod4: [
      { id: 'pb4_yoy', badge: '1', title: 'Time Intelligence & YoY Context', whatItIs: 'Compares Current Year revenue against Prior Year (`SAMEPERIODLASTYEAR`) using a dedicated marked Date Table.', whatToTry: 'Switch Quarter/Year slicers in the canvas and test YoY Growth % inside the DAX evaluator.', howYourself: 'In Power BI Desktop, right-click Dim_Date -> Mark as date table -> select DateKey before writing TOTALYTD or SAMEPERIODLASTYEAR.' }
    ],
    mod5: [
      { id: 'pb5_ux', badge: '1', title: 'Cross-Filtering & Brand Themes', whatItIs: 'Shows clean 2-color executive visual hierarchy (Navy + Amber/Teal) with zero pie-chart clutter and interactive cross-filtering.', whatToTry: 'Click any Region or Category slicer and notice how title, KPIs, and horizontal bars stay aligned.', howYourself: 'Download PowerBI_M5_Executive_Theme_Template.json and load it via View -> Themes -> Browse for themes in Power BI Desktop.' }
    ],
    mod6: [
      { id: 'pb6_cap', badge: '1', title: 'Capstone Verification & RLS', whatItIs: 'Combines Star Schema modeling, Core + Time Intelligence DAX, and clean executive canvas UX into one publishable report.', whatToTry: 'Filter by each Region (simulating Row-Level Security) and verify Profit Margin % and totals match your Capstone Spec.', howYourself: 'Download PowerBI_M6_Capstone_BI_Starter_Pack.xlsx, build your .pbix report, and click Capstone Rubric in the top bar!' }
    ]
  };

  function makePbi(id, title, duration, concept, whyItMatters, workedExample, glossary, steps, code, breakdown, proTip, commonMistake, practiceTask, quiz) {
    return { id, title, duration, concept, whyItMatters, workedExample, glossary, steps, code, breakdown, proTip, commonMistake, practiceTask, quiz };
  }

  const CURRICULUM = [
    {
      module: 'Module 1: Power BI Architecture & Power Query ETL',
      tag: 'MODULE 1 • POWER QUERY & ETL',
      modKey: 'mod1',
      lessons: [
        makePbi(
          'PBI_1', '1. What is Power BI & Modern BI Architecture?', '14 min self-paced',
          'Microsoft Power BI is an end-to-end Business Intelligence suite that transforms messy spreadsheets, CSV files, and SQL databases into interactive, auto-refreshing executive dashboards.\n\nIts architecture has three distinct workspaces: **Power BI Desktop** (free Windows authoring tool where you clean data in Power Query, build your Star Schema, and write DAX measures), **Power BI Service** (`app.powerbi.com`, the cloud workspace where you publish, schedule daily refreshes, and share reports securely), and **Power BI Mobile** (phone/tablet viewing). Mastering which job happens in which layer prevents 90% of beginner confusion.',
          'Organizations across Nigeria and globally are migrating static monthly Excel packets to live Power BI dashboards — making Power BI Desktop one of the highest-ROI skills on a Data Analyst CV.',
          {
            title: 'Replacing a 4-Hour Monthly Excel Copy-Paste Routine',
            scenario: 'Every Monday, a finance analyst merges 4 branch CSV files (Lagos, Abuja, Port Harcourt, Enugu), fixes typos, and emails a 12-slide PDF.',
            walkthrough: '1. In Power BI Desktop, connect once to the folder containing all 4 CSVs.\n2. Record cleaning steps once inside Power Query.\n3. Publish to Power BI Service and schedule an 8:00 AM daily refresh.',
            result: 'Every Monday morning, executives open one live link with updated numbers — cutting 4 hours of manual work down to 0 minutes.'
          },
          [
            { term: 'Power BI Desktop', meaning: 'Free Windows desktop application used to ingest, clean (Power Query), model (Star Schema), and design .pbix reports.' },
            { term: 'Power BI Service', meaning: 'Cloud platform (app.powerbi.com) used to publish reports, schedule automatic refreshes, and manage viewer permissions.' },
            { term: 'ETL (Extract, Transform, Load)', meaning: 'Connecting to raw data sources, cleaning/shaping rows in Power Query, and loading compressed tables into your data model.' }
          ],
          [
            { title: 'Review the 3 Power BI Views', detail: 'In Power BI Desktop, note the 3 left-rail icons: Report View (visuals), Table View (inspecting rows), and Model View (table relationships).', result: 'Clear mental map of where every authoring task lives.' },
            { title: 'Download Module 1 Raw Sales Workbook (.xlsx)', detail: 'Download `PowerBI_M1_Raw_Sales_Dataset.xlsx` above and inspect the intentionally dirty spaces, duplicate `ORD-202`, and null value.', result: 'You have a real messy dataset ready to transform in Power Query.' },
            { title: 'Test the Live Browser BI Canvas', detail: 'Click "View How It Looks (Module 1 Power Query & Ingestion Lab)" and click Region slicers to watch live cross-filtering.', result: 'Experience the finished interactive report behavior before building your own.' }
          ],
          '// Power BI 3-Stage Workflow:\n// 1. Get Data -> Power Query Editor (Clean & Shape via M)\n// 2. Model View -> Star Schema (1-to-Many Relationships)\n// 3. Report View -> DAX Measures + Interactive Visuals -> Publish',
          ['Power Query runs at Refresh time (cleaning raw rows before loading).', 'DAX measures calculate dynamically at Query time whenever a user clicks a slicer.'],
          'Install Power BI Desktop free from the Microsoft Store on Windows so it receives monthly Microsoft updates automatically.',
          'Trying to clean dirty text using DAX formulas instead of fixing it cleanly upfront inside Power Query.',
          'Open Practice Tools (My PC) in the top bar, download `PowerBI_M1_Raw_Sales_Dataset.xlsx`, and connect to it in Power BI Desktop via Home -> Get Data -> Excel Workbook.',
          { q: 'Which Power BI component is the free Windows authoring tool used to build data models and .pbix reports?', options: ['Power BI Desktop', 'Power BI Mobile', 'Excel Viewer', 'Notepad'], correctIndex: 0, explanation: 'Power BI Desktop is the free desktop authoring environment for Power Query, modeling, DAX, and report design.' }
        ),
        makePbi(
          'PBI_2', '2. Connecting Data Sources & Navigating Power Query Editor', '15 min self-paced',
          'Never click the plain **Load** button immediately when importing data! Always click **Transform Data** first to open the **Power Query Editor** — your automated data-cleaning kitchen.\n\nEvery click you make inside Power Query (removing blank rows, renaming columns, changing text to currency) is recorded chronologically in the **Applied Steps** pane on the right as reusable **M code**. Next month, when 10,000 brand-new sales rows arrive in the same file, Power BI replays your exact Applied Steps automatically in seconds!',
          'Power Query eliminates repetitive manual cleanup and creates an auditable recipe that teammates can inspect step by step.',
          {
            title: 'Inspecting Applied Steps on PowerBI_M1_Raw_Sales_Dataset.xlsx',
            scenario: 'When you load `Raw_Dirty_Sales`, Power BI auto-generates 3 Applied Steps: Source -> Navigation -> Promoted Headers -> Changed Type.',
            walkthrough: '1. Click Home -> Get Data -> Excel Workbook -> pick `PowerBI_M1_Raw_Sales_Dataset.xlsx`.\n2. Tick `Raw_Dirty_Sales` -> click **Transform Data** (NOT Load!).\n3. Inspect the 4 automatic steps in the right-hand Applied Steps pane and verify `OrderDate` has a Calendar icon and `Units` has `123` (Whole Number).',
            result: 'You catch wrong data types (like text dates or text prices) BEFORE they break your charts or DAX sums.'
          },
          [
            { term: 'Applied Steps', meaning: 'The ordered, undoable list of every cleaning transformation Power Query replays on every data refresh.' },
            { term: 'M Language', meaning: 'The functional formula language Power Query writes behind the scenes for each click you make.' }
          ],
          [
            { title: 'Click Transform Data Instead of Load', detail: 'In the Navigator dialog, select `Raw_Dirty_Sales` and always choose Transform Data to audit data types first.', result: 'Power Query Editor opens with full column quality bars.' },
            { title: 'Enable Column Quality & Distribution Bars', detail: 'In Power Query, go to the View tab and tick "Column quality" and "Column profile".', result: 'Instantly flags Valid %, Error %, and Empty % (revealing the missing `Units` cell on ORD-209!).' },
            { title: 'Rename Steps Clearly', detail: 'Right-click Applied Steps to inspect or undo any step safely — there is no Ctrl+Z inside Power Query, you delete a step using the X icon.', result: 'Full control over your ETL pipeline.' }
          ],
          'let\n  Source = Excel.Workbook(File.Contents("PowerBI_M1_Raw_Sales_Dataset.xlsx"), null, true),\n  Raw_Sheet = Source{[Item="Raw_Dirty_Sales", Kind="Sheet"]}[Data],\n  Promoted = Table.PromoteHeaders(Raw_Sheet, [PromoteAllScalars=true])\nin\n  Promoted',
          ['Every M query has a `let ... in ...` block where each line feeds into the next.', 'Table.PromoteHeaders lifts Row 1 into real column names.'],
          'Turn on View -> Column Quality on every new dataset — it catches hidden blanks and errors in 2 seconds.',
          'Clicking Load blindly without checking data types, causing `Unit_Price_NGN` to load as text so `SUM()` fails.',
          'Open `PowerBI_M1_Raw_Sales_Dataset.xlsx` in Power Query and verify Column Quality highlights 8% Empty on the `Units` column.',
          { q: 'Which button should you click in Power BI Navigator to clean and audit data before loading it into your model?', options: ['Transform Data', 'Delete Table', 'Close Window', 'Print Preview'], correctIndex: 0, explanation: 'Transform Data opens Power Query Editor so you can verify types, remove duplicates, and clean rows first.' }
        ),
        makePbi(
          'PBI_3', '3. Cleaning Dirty Data: Trim, Capitalize, Deduplicate & Nulls', '16 min self-paced',
          'Real corporate data is almost never clean: `"  lagos "`, `"LAGOS"`, and `"Lagos"` look identical to a human eye, yet Power BI treats them as **3 separate cities** on your bar chart! Similarly, duplicate Order IDs double-count revenue and `null` values distort averages.\n\nPower Query cleans all three permanently in 3 clicks: **Transform -> Format -> Trim** removes hidden leading/trailing spaces, **Capitalize Each Word** standardizes casing, **Remove Duplicates** on `OrderID` eliminates double-billing, and **Replace Values** handles `null` entries cleanly.',
          'Garbage in equals garbage out — clean Power Query dimensions guarantee your Lagos total never splits across 3 misspelled bars.',
          {
            title: 'Cleaning ORD-202 Duplicate & 4 Messy City Names',
            scenario: 'In `Raw_Dirty_Sales`, `ORD-202` appears twice (inflating Abuja by ₦200,000!) and `City_Raw` has `"  lagos "`, `"ABUJA"`, and `"port harcourt "`.',
            walkthrough: '1. Select `OrderID` -> Home -> Remove Rows -> Remove Duplicates (12 rows -> 11 unique orders).\n2. Select `City_Raw` -> Transform -> Format -> Trim, then Format -> Capitalize Each Word.\n3. Select `Units` -> Transform -> Replace Values -> replace `null` with `0`.',
            result: 'City collapses cleanly to 4 standardized names (`Lagos`, `Abuja`, `Port Harcourt`, `Enugu`) and Abuja revenue is 100% accurate.'
          },
          [
            { term: 'Trim & Clean', meaning: 'Trim removes leading/trailing spaces; Clean removes invisible non-printable line breaks from messy CSV exports.' },
            { term: 'Null Handling', meaning: 'Explicitly replacing or filtering `null` blanks so math columns never fail or drop rows unexpectedly.' }
          ],
          [
            { title: 'Deduplicate on Primary Key (`OrderID`)', detail: 'Click the `OrderID` column header -> Home -> Remove Rows -> Remove Duplicates.', result: 'Duplicate `ORD-202` disappears, leaving 11 valid transactions.' },
            { title: 'Standardize `City_Raw` Text', detail: 'Select `City_Raw` -> Transform -> Format -> Trim -> then Format -> Capitalize Each Word, and rename column to `City`.', result: 'All city values match uniformly across every row.' },
            { title: 'Fix Null `Units` & Add Revenue Column', detail: 'Replace `null` in `Units` with `0`, then click Add Column -> Custom Column: `Revenue_NGN = [Units] * [Unit_Price_NGN]`.', result: 'Clean numeric `Revenue_NGN` ready for modeling.' }
          ],
          '= Table.TransformColumns(Source, {{"City_Raw", Text.Trim, type text}})\n// Custom Column in Power Query:\nRevenue_NGN = [Units] * [Unit_Price_NGN]',
          ['Text.Trim strips extra spaces at the start and end of every string.', 'Power Query Custom Columns use square brackets `[ColumnName]` without a table prefix.'],
          'Always Trim BEFORE Remove Duplicates — otherwise `"ORD-202 "` and `"ORD-202"` look different to Power Query!',
          'Using Remove Duplicates while only the `City` column is selected — that deletes all sales except 1 row per city! Always select the unique ID column (`OrderID`).',
          'Complete all 4 steps in the `PowerQuery_Checklist` tab of `PowerBI_M1_Raw_Sales_Dataset.xlsx` and click Close & Apply.',
          { q: 'Why does Power BI split "Lagos" and "  lagos " into two separate bars if you skip Power Query formatting?', options: ['Extra spaces and inconsistent text values create distinct categories', 'Power BI ignores text columns', 'It is a monitor resolution bug', 'Bars cannot exceed 3 items'], correctIndex: 0, explanation: 'Leading/trailing spaces make strings distinct keys until you apply Trim and Capitalize Each Word in Power Query.' }
        ),
        makePbi(
          'PBI_4', '4. Shaping Tables: Unpivot, Merge & Append Queries', '16 min self-paced',
          'Spreadsheets built for human eyeballs often put Months across columns (`Jan | Feb | Mar | Apr | ... | Dec`) — which is a **nightmare** for Power BI charts and Time Intelligence! Power Query\'s **Unpivot Other Columns** flips wide 12-column spreadsheets into tall, narrow 3-column tables (`Region | Month | Revenue`) in ONE click.\n\nSimilarly, **Append Queries** stacks multiple identical monthly tables vertically (Jan + Feb + Mar -> All_Sales), while **Merge Queries** joins two tables horizontally like Excel `XLOOKUP` or SQL `LEFT JOIN`.',
          'Unpivoting wide Excel budgets into tall tables is the #1 real-world Power Query skill tested in Power BI job interviews.',
          {
            title: 'Turning a Wide 12-Month Budget Sheet into a Power BI Table',
            scenario: 'Finance sends a budget table with 4 Region rows and 12 separate columns (`Jan` through `Dec`) — 48 numbers total.',
            walkthrough: '1. Select the fixed `Region` column.\n2. Click Transform -> Unpivot Columns dropdown -> **Unpivot Other Columns**.\n3. Rename `Attribute` to `Month` and `Value` to `Budget_NGN`.',
            result: '4 wide rows cleanly become 48 tall, narrow rows (`Region | Month | Budget_NGN`) that plug straight into line charts and slicers.'
          },
          [
            { term: 'Unpivot Other Columns', meaning: 'Converts wide horizontal period columns (Jan, Feb, Mar) into two vertical Attribute/Value columns so future months auto-unpivot too.' },
            { term: 'Append vs. Merge', meaning: 'Append stacks rows vertically (like SQL UNION); Merge joins columns horizontally on a matching key (like SQL JOIN / XLOOKUP).' }
          ],
          [
            { title: 'Select Anchor Column(s) Before Unpivoting', detail: 'Select `Region` (or `Region` + `Product`) rather than selecting Jan–Dec manually.', result: 'Choosing "Unpivot Other Columns" guarantees future months (Jan 2027) auto-unpivot automatically!' },
            { title: 'Practice Merge vs Append Logic', detail: 'Use Home -> Append Queries to combine Q1_Sales + Q2_Sales; use Home -> Merge Queries to enrich Orders with Customer City.', result: 'Clean, normalized tables ready for Model View.' },
            { title: 'Disable Load on Staging Queries', detail: 'Right-click intermediate helper queries in Power Query and uncheck "Enable load" so only final clean tables consume RAM.', result: 'Faster, leaner .pbix files.' }
          ],
          '= Table.UnpivotOtherColumns(Source, {"Region"}, "Month", "Budget_NGN")',
          ['{"Region"} stays fixed as your anchor column.', 'Every other column automatically folds into vertical Month & Budget_NGN rows.'],
          'Prefer "Unpivot Other Columns" over "Unpivot Selected Columns" — if a new month column arrives next quarter, it never breaks!',
          'Merging everything back into one massive 40-column flat table instead of keeping lean Star Schema tables (covered next in Module 2!).',
          'Take any wide monthly Excel table, load it into Power Query, run Unpivot Other Columns, and verify the row count multiplies cleanly.',
          { q: 'Which Power Query operation stacks Q1_Sales and Q2_Sales (with identical columns) vertically into one table?', options: ['Append Queries', 'Merge Queries', 'Pivot Column', 'Transpose'], correctIndex: 0, explanation: 'Append stacks tables with matching columns vertically (adding rows), whereas Merge joins columns horizontally.' }
        )
      ]
    },
    {
      module: 'Module 2: Star Schema Data Modeling',
      tag: 'MODULE 2 • STAR SCHEMA MODELING',
      modKey: 'mod2',
      lessons: [
        makePbi(
          'PBI_5', '5. Star Schema: Fact Tables vs. Dimension Tables', '16 min self-paced',
          'The single biggest difference between a sluggish, broken Power BI file and an enterprise-grade BI model is **Star Schema Design**! Instead of dumping everything into one giant flat Excel sheet, a Star Schema splits your model into:\n\n1. **Fact Tables** (center of the star, e.g., `Fact_Sales`): long, narrow tables holding numerical events and Foreign Keys (`OrderID`, `DateKey`, `RegionID`, `ProductID`, `Units`, `Revenue_NGN`, `Cost_NGN`).\n2. **Dimension Tables** (points of the star, e.g., `Dim_Date`, `Dim_Region`, `Dim_Product`): short, descriptive lookup tables with a **unique Primary Key** used for all your Slicers, chart axes, and filters!',
          'Every DAX Time Intelligence function, fast VertiPaq compression, and unambiguous filter flow depends on a clean Star Schema.',
          {
            title: 'Mapping Our 4-Table Star Schema Workbook',
            scenario: 'Open `PowerBI_M2_Star_Schema_Tables.xlsx` containing 12 transactions across 4 regions, 5 products, and 2 years.',
            walkthrough: '• Center Fact Table: `Fact_Sales` (holds `Revenue_NGN`, `Cost_NGN`, `Units`, plus keys `DateKey`, `RegionID`, `ProductID`).\n• 3 Lookup Dimensions: `Dim_Region` (4 unique regions), `Dim_Product` (5 unique tracks), `Dim_Date` (unique dates).',
            result: 'Putting City on a Slicer from `Dim_Region` cleanly filters `Fact_Sales` without duplicating manager names across millions of rows.'
          },
          [
            { term: 'Fact Table', meaning: 'Stores measurable business events (sales, orders, clicks) — many rows, mostly numeric amounts and foreign key IDs.' },
            { term: 'Dimension Table', meaning: 'Stores descriptive "who, what, where, when" attributes (Region, Product, Date) — unique primary key, used on Slicers & axes.' }
          ],
          [
            { title: 'Download Module 2 Star Schema Workbook (.xlsx)', detail: 'Download `PowerBI_M2_Star_Schema_Tables.xlsx` and inspect all 4 separate tabs (`Fact_Sales`, `Dim_Region`, `Dim_Product`, `Dim_Date`).', result: 'Notice each Dim tab has unique IDs while `Fact_Sales` repeats those IDs across transactions.' },
            { title: 'Switch to View How It Looks (Module 2 Star Schema Lab)', detail: 'Click the right mode button to inspect the live interactive Star Schema diagram and canvas.', result: 'See how Dimensions radiate cleanly into the center Fact table.' },
            { title: 'Always Slice From Dimension Columns', detail: 'When building charts in Power BI Desktop, drag `Dim_Region[City]` onto Slicers — never `Fact_Sales[RegionID]`.', result: 'Clean filter propagation and rock-solid DAX measures.' }
          ],
          '// Star Schema Layout:\n//   Dim_Date (1)    ---->\n//   Dim_Region (1)  ---->  Fact_Sales (*)\n//   Dim_Product (1) ---->',
          ['"1" side = unique Primary Key in Dimension table.', '"*" (Many) side = repeated Foreign Keys in Fact table.'],
          'Hide Foreign Key columns (`RegionID`, `ProductID`) inside `Fact_Sales` in Model View (eye icon) so report builders always drag clean Dimension fields!',
          'Using a wide flat single table with 50 repeated text columns — it bloats memory and breaks multi-fact models (like Sales vs. Budget).',
          'Import all 4 sheets from `PowerBI_M2_Star_Schema_Tables.xlsx` into Power BI Desktop and arrange the 3 Dim tables above `Fact_Sales` in Model View.',
          { q: 'In a Power BI Star Schema, which table stores the numerical transactions (Revenue, Cost, Units) and Foreign Keys?', options: ['Fact Table', 'Dimension Table', 'Theme JSON', 'Bookmark Pane'], correctIndex: 0, explanation: 'Fact tables sit at the center of the Star Schema storing numeric events and Foreign Keys.' }
        ),
        makePbi(
          'PBI_6', '6. Cardinality & Single-Direction (1-to-Many) Relationships', '15 min self-paced',
          'In Model View, lines connecting tables have two critical settings: **Cardinality** (`1:*` One-to-Many) and **Cross-Filter Direction** (Single vs. Both). Always aim for **One-to-Many (`1:*`) Single-Direction** arrows pointing **FROM Dimension TO Fact**!\n\nWhy do senior BI architects warn beginners against turning on **Both (Bi-directional)** cross-filtering everywhere? Because bi-directional filters create circular ambiguity paths, dramatically slow down large models, and can silently produce wrong totals when you add a second Fact table like `Fact_Budget`.',
          'Correct `1:*` single-direction relationships ensure your numbers reconcile 100% with Finance every single time.',
          {
            title: 'Wiring Dim_Region[RegionID] -> Fact_Sales[RegionID]',
            scenario: '`Dim_Region` has 4 unique `RegionID` values (`R1..R4`), while `Fact_Sales` has 12 orders referencing `R1..R4`.',
            walkthrough: '1. In Model View, drag `Dim_Region[RegionID]` onto `Fact_Sales[RegionID]`.\n2. Double-click the relationship line: confirm Cardinality = `One to many (1:*)` and Cross filter direction = `Single`.\n3. Repeat for `Dim_Product[ProductID]` and `Dim_Date[DateKey]`.',
            result: 'Selecting "Lagos" (`R1`) in `Dim_Region` flows smoothly down the arrow and filters `Fact_Sales` to strictly Lagos orders!'
          },
          [
            { term: 'Cardinality (1:*)', meaning: 'One unique record in the Dimension table matches zero, one, or many transaction rows in the Fact table.' },
            { term: 'Filter Propagation', meaning: 'The direction an active slicer filter travels along relationship arrows — strictly Dimension -> Fact.' }
          ],
          [
            { title: 'Verify 1:* Arrows in Model View', detail: 'In Power BI Desktop Model View, inspect every relationship line to confirm "1" sits on the Dim table and "*" sits on `Fact_Sales`.', result: 'Clean waterfall layout with all arrows pointing downward into Fact_Sales.' },
            { title: 'Avoid Many-to-Many (*:*) Relationships', detail: 'If Power BI warns of Many-to-Many, check your Dimension table for duplicate keys in Power Query and remove duplicates.', result: 'Eliminates inflated cross-join totals.' },
            { title: 'Keep Cross-Filter Direction Single', detail: 'Leave Cross filter direction set to Single unless a specific advanced bridge-table pattern requires `CROSSFILTER()` inside DAX.', result: 'Fast, unambiguous data model.' }
          ],
          'Dim_Region[RegionID] (1) ---> (*) Fact_Sales[RegionID]\nDim_Product[ProductID] (1) ---> (*) Fact_Sales[ProductID]\nDim_Date[DateKey] (1) ---> (*) Fact_Sales[DateKey]',
          ['Drag from Dimension key to Fact key.', 'Always confirm Active = Checked and Cross-filter = Single.'],
          'Arrange your Dimension tables in a neat row at the TOP of Model View and Fact tables at the BOTTOM — filters literally flow downhill like water!',
          'Turning on Bi-directional cross-filtering on every relationship "just to make a slicer work" — it creates hidden circular bugs.',
          'Wire all 3 relationships in `PowerBI_M2_Star_Schema_Tables.xlsx` inside Power BI Desktop and verify every arrow points cleanly into `Fact_Sales`.',
          { q: 'What is the gold-standard relationship type between a Dimension table and a Fact table in Power BI?', options: ['One-to-Many (1:*) Single-Direction', 'Many-to-Many (*:*) Bi-Directional', 'Disconnected Text Match', 'One-to-One Circular'], correctIndex: 0, explanation: 'One-to-Many single-direction relationships from Dimension to Fact are fast, clean, and unambiguous.' }
        ),
        makePbi(
          'PBI_7', '7. Building & Marking a Dedicated Date Table', '15 min self-paced',
          'Power BI\'s built-in "Auto Date/Time" quietly creates a hidden invisible calendar table for every single date column in your file — bloating file size and breaking multi-table comparisons (like Sales vs. Targets by Month)!\n\nBest practice across every world-class BI team is building **ONE dedicated `Dim_Date` table** containing a continuous, gap-free list of every calendar day from Jan 1 of your earliest year through Dec 31 of your latest year, then clicking **Table Tools -> Mark as date table**.',
          'Without a continuous, marked Date Table, DAX Time Intelligence functions like `TOTALYTD` and `SAMEPERIODLASTYEAR` return blanks or wrong comparisons.',
          {
            title: 'Creating a Dynamic Date Table in DAX with CALENDARAUTO()',
            scenario: 'Your Fact_Sales spans 2025–2026 and you need Year, Quarter, Month Number, and Month Name columns sorted chronologically.',
            walkthrough: '1. Modeling -> New Table -> paste the `ADDCOLUMNS(CALENDAR(...))` formula below.\n2. Relate `Dim_Date[Date]` (1) -> `Fact_Sales[DateKey]` (*).\n3. Click Table Tools -> **Mark as date table** -> choose `Date`.\n4. Select `MonthName` -> Column Tools -> **Sort by column** -> pick `MonthNum` (so Jan–Dec sorts chronologically, not Apr–Aug–Dec alphabetically!).',
            result: 'Charts display Jan, Feb, Mar... Dec in exact calendar order and all YoY/YTD DAX formulas work reliably.'
          },
          [
            { term: 'Mark as Date Table', meaning: 'Tells Power BI\'s engine which unique Date column drives all Time Intelligence calculations.' },
            { term: 'Sort by Column', meaning: 'Sorts text month names ("Jan", "Feb", "Mar") by numeric `MonthNum` (1, 2, 3) instead of alphabetical A–Z.' }
          ],
          [
            { title: 'Turn Off Auto Date/Time in Options', detail: 'In Power BI Desktop go to File -> Options -> Current File -> Data Load -> uncheck "Auto date/time".', result: 'Eliminates hidden bloat tables.' },
            { title: 'Mark `Dim_Date` as Your Official Date Table', detail: 'Select `Dim_Date` -> Table Tools -> Mark as date table -> select `DateKey`.', result: 'Enables full Module 4 Time Intelligence support.' },
            { title: 'Sort Month Name by Month Number', detail: 'Click `Month_Name` in `Dim_Date` -> Column Tools -> Sort by column -> `Month_Num`.', result: 'Your monthly line chart runs Jan -> Feb -> Mar instead of alphabetical order.' }
          ],
          'Dim_Date = \nADDCOLUMNS(\n  CALENDAR(DATE(2025, 1, 1), DATE(2026, 12, 31)),\n  "Year", YEAR([Date]),\n  "Quarter", "Q" & FORMAT([Date], "Q"),\n  "MonthNum", MONTH([Date]),\n  "MonthName", FORMAT([Date], "MMM")\n)',
          ['CALENDAR(start, end) guarantees zero missing calendar days.', 'ADDCOLUMNS appends Year, Quarter, MonthNum, and MonthName automatically.'],
          'Always include a numeric `MonthNum` column (1–12) in your Date Table so you can apply Sort by Column to `MonthName`.',
          'Forgetting to Sort `MonthName` by `MonthNum` — leading to embarrassing executive charts starting with April, August, December!',
          'In Power BI Desktop, inspect `Dim_Date` from `PowerBI_M2_Star_Schema_Tables.xlsx`, mark `DateKey` as Date Table, and sort `Month_Name` by `Month_Num`.',
          { q: 'Why do you apply "Sort by Column" using MonthNum on a MonthName text column?', options: ['So months appear Jan–Dec chronologically instead of alphabetically (Apr, Aug, Dec)', 'To delete duplicate years', 'To encrypt dates', 'To convert text to currency'], correctIndex: 0, explanation: 'Text columns sort A–Z by default unless explicitly sorted by their numeric MonthNum column.' }
        ),
        makePbi(
          'PBI_8', '8. Measures vs. Calculated Columns (VertiPaq Performance)', '15 min self-paced',
          'Every Power BI beginner asks: *"Should I create a New Column or a New Measure?"* Getting this right separates fast, accurate models from broken ones!\n\n- **Calculated Columns** compute row-by-row during data refresh and are physically stored in RAM. Use them ONLY for static row attributes you want on a Slicer or axis (like `Price Tier = IF([Price]>=20000, "Premium", "Standard")`). **NEVER** use a Calculated Column for ratios like `Profit Margin %` — averaging row-level percentages gives the mathematically WRONG total!\n- **Measures** compute on the fly at query time based on whatever Slicers the user clicked, consume zero extra RAM, and aggregate ratios accurately (`DIVIDE(SUM(Profit), SUM(Revenue))`).',
          'Using a Measure for `Profit Margin %` guarantees weighted accuracy across Regions, Quarters, and Grand Totals.',
          {
            title: 'Why Averaging Row Margins Fails vs. a True DAX Measure',
            scenario: 'Order 1: Rev ₦100,000, Profit ₦50,000 (50% margin). Order 2: Rev ₦1,000,000, Profit ₦200,000 (20% margin).',
            walkthrough: '• WRONG (Averaging Calculated Column): (50% + 20%) / 2 = 35.0%!\n• RIGHT (DAX Measure `DIVIDE(SUM(Profit), SUM(Rev))`): (50k + 200k) / (100k + 1,000k) = 250k / 1,100k = **22.7%**!',
            result: 'Measures always sum numerator and denominator first before dividing — protecting your CFO from a 12.3% reporting error!'
          },
          [
            { term: 'Measure (Explicit)', meaning: 'Dynamic DAX formula evaluated on the fly under current Slicer/Chart filter context — uses zero extra table RAM.' },
            { term: 'Calculated Column', meaning: 'Static value computed per row during refresh and stored physically in memory — best for Slicer categories.' }
          ],
          [
            { title: 'Create a Dedicated `_Measures` Folder Table', detail: 'In Power BI Desktop, click Home -> Enter Data -> name it `_Measures` -> Load, then store all your DAX measures cleanly inside it.', result: 'All KPI formulas stay organized at the top of the Data pane.' },
            { title: 'Test Ratio Measures in Module 2/3 Lab', detail: 'Switch to View How It Looks and evaluate `Profit Margin %` across different Region selections.', result: 'Watch weighted margin recalculate accurately for every slice.' },
            { title: 'Audit Existing Columns vs Measures', detail: 'Check every numeric ratio in your model: if it divides two columns, convert it from a Calculated Column to an Explicit Measure.', result: 'Faster workbook and 100% mathematically sound ratios.' }
          ],
          '// ALWAYS write ratios as Measures (NEVER Calculated Columns):\nProfit Margin % = DIVIDE(SUM(Fact_Sales[Profit_NGN]), SUM(Fact_Sales[Revenue_NGN]), 0)',
          ['SUM() aggregates first under active filters, THEN DIVIDE() safely divides.', 'The 3rd argument `0` prevents ugly Infinity/NaN errors if Revenue is 0.'],
          'Rule of thumb: If you want to put it in a Slicer/Axis -> Column (preferably in Power Query). If you want to calculate a KPI number -> Measure!',
          'Writing `Fact_Sales[Profit] / Fact_Sales[Revenue]` in a Calculated Column and dragging it onto a card as Average — completely wrong math!',
          'Create a `_Measures` table in Power BI Desktop and add `Total Revenue`, `Total Profit`, and `Profit Margin %` as explicit measures.',
          { q: 'Why must Profit Margin % ALWAYS be created as a DAX Measure rather than an averaged Calculated Column?', options: ['Measures sum Total Profit and Total Revenue before dividing, producing exact weighted margins', 'Calculated Columns cannot hold decimals', 'Measures cannot be used on charts', 'Calculated Columns delete rows'], correctIndex: 0, explanation: 'Averaging individual row percentages ignores transaction size; Measures compute true weighted ratios.' }
        )
      ]
    },
    {
      module: 'Module 3: Core DAX & Filter Context Mastery',
      tag: 'MODULE 3 • CORE DAX & CALCULATE',
      modKey: 'mod3',
      lessons: [
        makePbi(
          'PBI_9', '9. Core Aggregation Measures: SUM, DISTINCTCOUNT & DIVIDE', '15 min self-paced',
          'Never drag a raw numeric column (`Revenue_NGN`) directly onto a visual and let Power BI create an "Implicit Measure"! Always write **Explicit Measures** (`Total Revenue = SUM(Fact_Sales[Revenue_NGN])`) because you can reference Explicit Measures inside other formulas (`[Total Profit] = [Total Revenue] - [Total Cost]`), format them once globally, and reuse them across dozens of visuals cleanly.\n\nUse `DIVIDE(numerator, denominator, 0)` instead of the `/` slash operator everywhere — `/` returns ugly `Infinity` or `NaN` whenever a filtered slice has zero sales, whereas `DIVIDE(..., ..., 0)` returns a clean zero!',
          'Building modular Explicit Measures turns complex business logic into clean, Lego-like building blocks.',
          {
            title: 'Chaining 4 Modular Core Measures on Fact_Sales',
            scenario: 'On our Star Schema data, Total Revenue = ₦3,830,000, Total Cost = ₦2,000,600 across 12 unique orders.',
            walkthrough: '1. `Total Revenue = SUM(Fact_Sales[Revenue_NGN])` -> ₦3,830,000\n2. `Total Profit = [Total Revenue] - SUM(Fact_Sales[Cost_NGN])` -> ₦1,829,400\n3. `Total Orders = DISTINCTCOUNT(Fact_Sales[OrderID])` -> 12\n4. `Average Order Value = DIVIDE([Total Revenue], [Total Orders], 0)` -> ₦319,167',
            result: 'Every metric is reusable, formatted once, and crash-proof against zero-denominator slices.'
          },
          [
            { term: 'Explicit Measure', meaning: 'A named DAX formula you write yourself (`Total Revenue = SUM(...)`) that can be reused inside other measures.' },
            { term: 'DIVIDE(a, b, alt)', meaning: 'Safe division function that returns `alt` (usually 0 or BLANK()) instead of Infinity when `b = 0`.' }
          ],
          [
            { title: 'Download Module 3 Core DAX Script (.dax)', detail: 'Download `PowerBI_M3_Core_DAX_Measures.dax` above for all 9 copy-pasteable Core DAX formulas.', result: 'Full reference file ready for Power BI Desktop.' },
            { title: 'Test Core Measures in Module 3 Live Lab', detail: 'Switch to View How It Looks (Module 3 DAX Lab), select `Total Revenue` and `Profit Margin %`, and toggle Region slicers.', result: 'See how explicit measures respond immediately to filter context.' },
            { title: 'Format Measures Once Globally', detail: 'In Power BI Desktop, click each measure and set Format = Currency (₦, 0 decimals) or Percentage (0.0%) in the Measure Tools ribbon.', result: 'Every card and chart inherits consistent formatting automatically.' }
          ],
          'Total Revenue = SUM(Fact_Sales[Revenue_NGN])\nTotal Orders = DISTINCTCOUNT(Fact_Sales[OrderID])\nAverage Order Value = DIVIDE([Total Revenue], [Total Orders], 0)',
          ['SUM() totals a single numeric column.', 'DISTINCTCOUNT() counts unique OrderIDs without double-counting multi-line invoices.', 'DIVIDE() protects against divide-by-zero errors.'],
          'Write `[Total Revenue]` (without the table name) when referencing another Measure, and `Table[Column]` (with the table name) when referencing a Column!',
          'Using raw `/` division (`[Profit] / [Revenue]`) which explodes into "Infinity" whenever a user filters to a brand-new product with ₦0 sales.',
          'Add `Total Revenue`, `Total Profit`, `Profit Margin %`, and `Average Order Value` to Power BI Desktop and place them in 4 KPI Cards across the top of your canvas.',
          { q: 'Why should you use DIVIDE([Profit], [Revenue], 0) instead of [Profit] / [Revenue] in DAX?', options: ['It safely handles division by zero without producing Infinity or NaN errors', 'It multiplies by 100 automatically', 'The slash operator is illegal in DAX', 'It rounds to whole integers'], correctIndex: 0, explanation: 'DIVIDE() gracefully returns the alternate result (0 or BLANK) whenever the denominator evaluates to zero.' }
        ),
        makePbi(
          'PBI_10', '10. Iterator Functions: SUMX & AVERAGEX (Row Context)', '15 min self-paced',
          'Plain `SUM()` can only add ONE existing column — it cannot multiply two columns together (`SUM(Units * Price)` throws a syntax error!). Whenever you need DAX to step through a table **row by row**, multiply or compute a line-level expression, and THEN aggregate the results, you use an **X-Iterator** function: `SUMX(Table, Expression)` or `AVERAGEX(Table, Expression)`.\n\nNotice the performance bonus too: using `SUMX(Fact_Sales, Fact_Sales[Units] * Fact_Sales[UnitPrice])` lets you calculate exact Revenue **without storing a physical `Revenue` column in RAM**!',
          'Iterators (`SUMX`, `AVERAGEX`, `MAXX`) unlock line-item margin math, weighted averages, and lean high-compression models.',
          {
            title: 'Calculating Exact Line Revenue Without Storing a Revenue Column',
            scenario: 'Row 1: 10 units × ₦15,000 = ₦150,000. Row 2: 8 units × ₦25,000 = ₦200,000.',
            walkthrough: '• WRONG: `SUM(Units) * SUM(UnitPrice)` = 18 × 40,000 = ₦720,000 (completely wrong!).\n• RIGHT: `SUMX(Fact_Sales, Fact_Sales[Units] * Fact_Sales[UnitPrice])` -> computes 150k + 200k = **₦350,000**!',
            result: 'SUMX evaluates the expression per row first, then sums the row results accurately.'
          },
          [
            { term: 'Row Context', meaning: 'Awareness of "the current row" as an iterator (`SUMX`, `AVERAGEX`) loops through a table one row at a time.' },
            { term: 'X-Iterator (`SUMX`)', meaning: 'Loops through its 1st argument (a table), evaluates its 2nd argument on every row, and sums the temporary results.' }
          ],
          [
            { title: 'Compare SUM vs SUMX Syntax', detail: 'Remember: `SUM(Table[Col])` takes 1 column; `SUMX(Table, expr)` takes a table first and an expression second.', result: 'No more syntax confusion when multiplying columns.' },
            { title: 'Compute Average Daily Revenue with AVERAGEX', detail: 'Use `AVERAGEX(VALUES(Dim_Date[DateKey]), [Total Revenue])` to compute average revenue per active sales day rather than per line item.', result: 'Exact daily executive benchmark.' },
            { title: 'Test in Power BI Desktop', detail: 'Write `Line Margin = SUMX(Fact_Sales, Fact_Sales[Revenue_NGN] - Fact_Sales[Cost_NGN])` and confirm it matches `[Total Profit]`.', result: 'Verified row-by-row iterator accuracy.' }
          ],
          'Gross Profit (SUMX) =\nSUMX(\n  Fact_Sales,\n  Fact_Sales[Revenue_NGN] - Fact_Sales[Cost_NGN]\n)',
          ['1st argument (`Fact_Sales`): the table to iterate over under active filters.', '2nd argument: expression evaluated individually on each row before summing.'],
          'Remember the memory trick: the "X" at the end of `SUMX`, `AVERAGEX`, and `RANKX` stands for "eXpression evaluated row-by-row"!',
          'Writing `SUM(Sales[Qty]) * SUM(Sales[Price])` instead of `SUMX(Sales, Sales[Qty] * Sales[Price])` — multiplying totals instead of line items inflates revenue wildly!',
          'Create `Avg Order Profit = AVERAGEX(Fact_Sales, Fact_Sales[Revenue_NGN] - Fact_Sales[Cost_NGN])` in Power BI Desktop and display it on a KPI card.',
          { q: 'Which DAX function evaluates an expression row-by-row across a table and then sums the results?', options: ['SUMX()', 'SUM()', 'COUNT()', 'FILTER()'], correctIndex: 0, explanation: 'SUMX is an iterator function that computes its expression per row before summing.' }
        ),
        makePbi(
          'PBI_11', '11. Mastering CALCULATE() & Modifying Filter Context', '17 min self-paced',
          '`CALCULATE(expression, filter1, filter2, ...)` is the **most powerful function in the entire DAX language** — it is the ONLY function that can **add, overwrite, or remove** active slicer filters before evaluating a measure!\n\nFor example, suppose a manager clicks `"Abuja"` on a Region slicer, yet your KPI card must still display **Lagos Revenue** as a fixed benchmark right next to Abuja. Wrapping `[Total Revenue]` inside `CALCULATE([Total Revenue], Dim_Region[City] = "Lagos")` temporarily replaces the Region filter with `"Lagos"` for that single measure!',
          'Nearly every advanced BI metric — regional benchmarks, % of total, high-ticket order revenue, and YoY growth — runs on `CALCULATE()`.',
          {
            title: 'Calculating High-Value Orders & Fixed Lagos Benchmark',
            scenario: 'You want two executive cards: (1) Revenue strictly from Lagos, and (2) Revenue from Corporate Orders ≥ ₦300,000.',
            walkthrough: '• `Lagos Revenue = CALCULATE([Total Revenue], Dim_Region[City] = "Lagos")`\n• `Large Orders Rev = CALCULATE([Total Revenue], Fact_Sales[Revenue_NGN] >= 300000)`',
            result: '`CALCULATE` injects or overrides the specified column filter cleanly and evaluates `[Total Revenue]` under that new filter context.'
          },
          [
            { term: 'Filter Context', meaning: 'The combined set of all active filters coming from Slicers, chart rows/columns, report filters, and `CALCULATE()`.' },
            { term: 'CALCULATE()', meaning: 'Evaluates a measure inside a modified Filter Context — adding, overwriting, or clearing filters.' }
          ],
          [
            { title: 'Test CALCULATE Live in Module 3 DAX Lab', detail: 'Switch to View How It Looks (Module 3 Lab), select `Lagos Revenue` in the DAX Studio evaluator, and click different Region slicers.', result: 'Observe how `CALCULATE` locks onto Lagos even when another city is selected!' },
            { title: 'Add Multi-Condition CALCULATE Filters', detail: 'Comma-separated filters inside `CALCULATE([Total Revenue], Dim_Region[City]="Lagos", Dim_Date[Year]=2026)` apply AND logic automatically.', result: 'Clean multi-criteria KPI isolation.' },
            { title: 'Copy from Module 3 .dax File', detail: 'Paste `Lagos Revenue` from `PowerBI_M3_Core_DAX_Measures.dax` into Power BI Desktop and verify against your table visual.', result: 'Exact match verified.' }
          ],
          'Lagos Revenue =\nCALCULATE(\n  [Total Revenue],\n  Dim_Region[City] = "Lagos"\n)',
          ['1st argument: any existing measure (`[Total Revenue]`).', '2nd+ arguments: filter overrides applied before the measure calculates.'],
          'Always filter on **Dimension columns** (`Dim_Region[City] = "Lagos"`) inside `CALCULATE`, never on the whole `Fact_Sales` table!',
          'Forgetting that `CALCULATE` **overwrites** an existing filter on the same column unless wrapped in `KEEPFILTERS(...)`.',
          'Write a measure `2026 Revenue = CALCULATE([Total Revenue], Dim_Date[Year] = 2026)` in Power BI Desktop and compare it alongside All-Years Revenue.',
          { q: 'What is the superpower of CALCULATE() in Power BI DAX?', options: ['It modifies (adds, overwrites, or removes) the active Filter Context before evaluating a measure', 'It formats fonts and colors', 'It exports Excel files', 'It creates SQL tables'], correctIndex: 0, explanation: 'CALCULATE is the primary DAX engine function for modifying Filter Context.' }
        ),
        makePbi(
          'PBI_12', '12. Removing Filters for % of Total with ALL() & ALLSELECTED()', '16 min self-paced',
          'How do you show each city\'s **% Share of National Revenue** (`Lagos = 55.2%`, `Abuja = 21.1%`, etc.) inside a table where every row is already filtered to a single city? If you simply write `DIVIDE([Total Revenue], [Total Revenue])`, every row shows `100%`!\n\nTo calculate the true denominator (Grand Total across ALL cities), wrap `[Total Revenue]` in `CALCULATE([Total Revenue], ALL(Dim_Region[City]))`. Use **`ALL()`** when you always want % of the entire company, and **`ALLSELECTED()`** when you want % of ONLY the cities currently checked in the user\'s Slicer!',
          'Market share and % contribution breakdowns appear on almost every executive board deck — knowing `ALL()` vs `ALLSELECTED()` prevents broken 100% tables.',
          {
            title: 'Lagos Share of National Revenue Using ALL()',
            scenario: 'Lagos Revenue = ₦2,336,000; National Total (all 4 cities) = ₦3,830,000.',
            walkthrough: '1. `All Regions Revenue = CALCULATE([Total Revenue], ALL(Dim_Region[City]))` -> returns ₦3,830,000 on EVERY row of the table!\n2. `% of National = DIVIDE([Total Revenue], [All Regions Revenue], 0)` -> on Lagos row: 2,336,000 / 3,830,000 = **61.0%**!',
            result: 'Every city row displays its exact national share, and the Total row sums cleanly to 100.0%.'
          },
          [
            { term: 'ALL(Column/Table)', meaning: 'Removes ALL filters from the specified column or table — ignoring both chart rows and external Slicers.' },
            { term: 'ALLSELECTED()', meaning: 'Removes filters from the current visual\'s rows while STILL respecting the user\'s external Slicer selections.' }
          ],
          [
            { title: 'Build All Regions Revenue Measure', detail: 'Write `All Regions Revenue = CALCULATE([Total Revenue], ALL(Dim_Region[City]))` and place it next to `[Total Revenue]` in a Table visual.', result: 'Verify the Grand Total repeats identically on every city row.' },
            { title: 'Divide to Get % of National Revenue', detail: 'Create `% of National Revenue = DIVIDE([Total Revenue], [All Regions Revenue], 0)` and format as Percentage (1 decimal).', result: 'Each region shows its exact share summing to 100.0%.' },
            { title: 'Compare ALL() vs ALLSELECTED() Under a Slicer', detail: 'Filter the Slicer to ONLY Lagos + Abuja: `ALL()` keeps shares out of all 4 cities, while `ALLSELECTED()` rescales Lagos + Abuja to sum to 100%!', result: 'You now control denominator behavior with precision.' }
          ],
          'All Regions Revenue = CALCULATE([Total Revenue], ALL(Dim_Region[City]))\n% of National Revenue = DIVIDE([Total Revenue], [All Regions Revenue], 0)',
          ['ALL(Dim_Region[City]) strips the row-level City filter so the denominator sees the whole nation.', 'DIVIDE() safely computes the percentage share.'],
          'When in doubt on interactive dashboards with Slicers, stakeholders usually expect `ALLSELECTED()` so filtered percentages still add up to 100%!',
          'Passing `ALL(Fact_Sales)` blindly when you only meant to clear the Region filter — that accidentally ignores Date and Product slicers too!',
          'Add `% of National Revenue` from `PowerBI_M3_Core_DAX_Measures.dax` into your Power BI table visual and verify the Total row equals 100.0%.',
          { q: 'Which DAX function removes row-level filters inside a visual while STILL honoring external Slicer selections?', options: ['ALLSELECTED()', 'SUM()', 'TRIM()', 'DISTINCTCOUNT()'], correctIndex: 0, explanation: 'ALLSELECTED ignores internal visual row/column filters while keeping external Slicer filters active.' }
        )
      ]
    },
    {
      module: 'Module 4: Time Intelligence, Variables & Ranking DAX',
      tag: 'MODULE 4 • TIME INTELLIGENCE DAX',
      modKey: 'mod4',
      lessons: [
        makePbi(
          'PBI_13', '13. Year-to-Date (YTD) & Cumulative Running Totals', '15 min self-paced',
          'Executives constantly track cumulative progress against annual goals: *"How much revenue have we earned from January 1st up through today (YTD)?"* DAX makes this effortless with **`TOTALYTD([Total Revenue], Dim_Date[DateKey])`** — which automatically resets back to ₦0 on January 1st of every new year!\n\nRemember the strict prerequisite from Module 2: Time Intelligence functions require a continuous, gap-free `Dim_Date` table properly marked via **Mark as date table**.',
          'YTD and QTD cumulative curves let CFOs see instantly whether the company is tracking ahead or behind its annual revenue run-rate.',
          {
            title: 'Watching Revenue YTD Accumulate Across Q1 2026',
            scenario: 'Jan 2026 = ₦240k, Feb 2026 = ₦300k, Mar 2026 = ₦396k.',
            walkthrough: '• Jan YTD = ₦240,000\n• Feb YTD = 240k + 300k = ₦540,000\n• Mar YTD = 540k + 396k = **₦936,000** (resets automatically on Jan 1, 2027!).',
            result: 'One single line of DAX replaces complex running-sum Excel range locks (`$B$2:B5`).'
          },
          [
            { term: 'TOTALYTD()', meaning: 'Evaluates a measure cumulatively from January 1st (or custom fiscal year start) up to the active date in Filter Context.' },
            { term: 'TOTALQTD / TOTALMTD', meaning: 'Sibling functions computing Quarter-to-Date and Month-to-Date cumulative totals.' }
          ],
          [
            { title: 'Download Module 4 Time Intelligence Script (.dax)', detail: 'Download `PowerBI_M4_Time_Intelligence_DAX.dax` above for YTD, PY, YoY %, and Rolling 3M formulas.', result: 'Complete Time Intelligence reference ready to use.' },
            { title: 'Confirm Dim_Date Is Marked as Date Table', detail: 'In Power BI Desktop, right-click `Dim_Date` -> Mark as date table -> choose `DateKey`.', result: 'Prevents blank YTD results.' },
            { title: 'Plot Monthly Revenue vs Revenue YTD', detail: 'Place `Dim_Date[Month_Name]` on X-axis with `[Total Revenue]` (bars) and `[Revenue YTD]` (line) in a Combo Chart.', result: 'Instant executive run-rate visual.' }
          ],
          'Revenue YTD = TOTALYTD([Total Revenue], Dim_Date[DateKey])',
          ['Always pass your `Dim_Date[DateKey]` column (not `Fact_Sales[DateKey]`) into Time Intelligence functions.', 'Optional 3rd argument lets you set custom fiscal year-end like `"03/31"`.'],
          'For Nigerian fiscal years ending March 31 or June 30, simply pass `"3/31"` as the optional year-end parameter in `TOTALYTD`!',
          'Passing `Fact_Sales[DateKey]` instead of `Dim_Date[DateKey]` — missing weekend/holiday dates inside Fact tables break Time Intelligence!',
          'Add `Revenue YTD` to Power BI Desktop using `PowerBI_M2_Star_Schema_Tables.xlsx` and inspect Q1–Q4 2026 cumulative totals.',
          { q: 'What is mandatory before DAX Time Intelligence functions like TOTALYTD() work reliably?', options: ['A continuous, gap-free dedicated Date Table marked as Date Table', 'Bi-directional relationships', 'A pie chart', 'Merging all tables into one'], correctIndex: 0, explanation: 'DAX Time Intelligence relies on a continuous calendar date column in a marked Date Table.' }
        ),
        makePbi(
          'PBI_14', '14. Prior Year & Year-over-Year (YoY %) Growth Analysis', '16 min self-paced',
          'Comparing December sales against November sales can mislead you because of holiday seasonality — comparing **December 2026 against December 2025 (Year-over-Year)** strips out seasonal distortion and reveals true business growth!\n\nIn DAX, `CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(Dim_Date[DateKey]))` shifts the active date filter backward by exactly 1 year, and `DIVIDE([Total Revenue] - [Revenue Prior Year], [Revenue Prior Year], 0)` computes exact **YoY Growth %**.',
          'YoY Growth % is the #1 KPI executives look for first on quarterly board reports.',
          {
            title: 'Calculating 2026 vs. 2025 YoY Growth % on Our Star Schema',
            scenario: '2025 Revenue = ₦866,000; 2026 Revenue = ₦2,964,000.',
            walkthrough: '1. `[Revenue Prior Year]` for 2026 returns ₦866,000.\n2. `[YoY Growth NGN]` = 2,964,000 − 866,000 = +₦2,098,000.\n3. `[YoY Growth %]` = `DIVIDE(2098000, 866000, 0)` = **+242.3%**!',
            result: 'Works identically at Year, Quarter, and Month granularity without rewriting a single formula!'
          },
          [
            { term: 'SAMEPERIODLASTYEAR()', meaning: 'Shifts every active date in the current filter context back by exactly 1 calendar year.' },
            { term: 'YoY Growth %', meaning: '(Current Year − Prior Year) / Prior Year — removes seasonal distortion.' }
          ],
          [
            { title: 'Switch to Module 4 Live Lab', detail: 'Click View How It Looks (Module 4 Time Intelligence Lab) and test YoY Growth % in the DAX Studio evaluator.', result: 'See how YoY evaluates live against the report canvas.' },
            { title: 'Create Revenue Prior Year & YoY % in Power BI Desktop', detail: 'Paste both measures from `PowerBI_M4_Time_Intelligence_DAX.dax` into your `_Measures` table.', result: 'Format `YoY Growth %` as `+0.0%;-0.0%;0.0%` so positive growth displays an explicit `+` sign.' },
            { title: 'Guard Blank Prior Years cleanly', detail: 'Use `IF(NOT ISBLANK([Revenue Prior Year]), DIVIDE(...))` so 2025 (your first year with no 2024 history) displays blank instead of misleading +100%.', result: 'Clean, CFO-ready YoY tables.' }
          ],
          'Revenue Prior Year = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(Dim_Date[DateKey]))\nYoY Growth % = DIVIDE([Total Revenue] - [Revenue Prior Year], [Revenue Prior Year], 0)',
          ['SAMEPERIODLASTYEAR shifts the filter context dynamically whether viewing a Month, Quarter, or Year.', 'DIVIDE prevents divide-by-zero when Prior Year has no sales.'],
          'Use Custom Format `+0.0% ▲;-0.0% ▼;0.0%` on your `YoY Growth %` measure so every KPI card shows directional arrows automatically!',
          'Showing "+100%" YoY growth for your very first year of data when Prior Year was blank — always check `NOT ISBLANK([Revenue Prior Year])`!',
          'Build a Matrix visual in Power BI Desktop with `Dim_Date[Year]` and `Quarter` on Rows and `[Total Revenue]`, `[Revenue Prior Year]`, `[YoY Growth %]` on Values.',
          { q: 'Which DAX function shifts the current date filter context backward by exactly one year?', options: ['SAMEPERIODLASTYEAR()', 'TOTALYTD()', 'ALL()', 'RANKX()'], correctIndex: 0, explanation: 'SAMEPERIODLASTYEAR() returns the matching calendar dates one year earlier.' }
        ),
        makePbi(
          'PBI_15', '15. Writing Clean, Fast DAX with VAR & RETURN + Rolling Averages', '16 min self-paced',
          'As DAX formulas grow longer, repeating `[Total Revenue]` four times inside the same formula makes code hard to read AND forces Power BI to recalculate the same value multiple times! DAX **Variables (`VAR ... RETURN`)** compute each intermediate value ONCE, give it a clear name, and speed up slow dashboards dramatically.\n\nPair `VAR` with **`DATESINPERIOD(Dim_Date[DateKey], MAX(Dim_Date[DateKey]), -3, MONTH)`** to build smooth **Rolling 3-Month** trends that filter out noisy single-month spikes.',
          'Using `VAR / RETURN` is the universal hallmark of a senior Power BI developer — cleaner to debug, easier to read, and faster to run.',
          {
            title: 'Refactoring YoY Growth % Using VAR & RETURN',
            scenario: 'Avoid calculating `[Revenue Prior Year]` twice while safely returning BLANK() when prior year is missing.',
            walkthrough: 'VAR CurrentRev = [Total Revenue]\nVAR PriorRev = [Revenue Prior Year]\nRETURN IF(NOT ISBLANK(PriorRev), DIVIDE(CurrentRev - PriorRev, PriorRev))',
            result: 'Computes `PriorRev` strictly ONCE instead of 3 times — cleaner syntax AND faster refresh/rendering!'
          },
          [
            { term: 'VAR ... RETURN', meaning: 'Stores intermediate values inside a DAX measure once so they are reused cleanly without redundant recalculation.' },
            { term: 'DATESINPERIOD()', meaning: 'Builds a rolling date window (e.g., last 3 months or last 30 days) ending on the active date.' }
          ],
          [
            { title: 'Refactor One Measure with VAR / RETURN', detail: 'Rewrite `YoY Growth %` using `VAR CurrentRev`, `VAR PriorRev`, and `RETURN` in Power BI Desktop.', result: 'Dramatically cleaner, self-documenting DAX.' },
            { title: 'Add Rolling 3M Revenue', detail: 'Copy `Rolling 3M Revenue` from `PowerBI_M4_Time_Intelligence_DAX.dax` and overlay it on your monthly line chart.', result: 'Smooth trend line cuts through monthly volatility.' },
            { title: 'Debug Step-by-Step by Returning Any VAR', detail: 'When troubleshooting a complex formula, temporarily change `RETURN` to return `PriorRev` alone to verify its exact number!', result: 'Fastest DAX debugging trick in the industry.' }
          ],
          'YoY Growth % (Clean VAR) =\nVAR CurrentRev = [Total Revenue]\nVAR PriorRev = [Revenue Prior Year]\nRETURN\nIF(NOT ISBLANK(PriorRev), DIVIDE(CurrentRev - PriorRev, PriorRev))',
          ['Every `VAR` evaluates once in the measure\'s original filter context.', '`RETURN` outputs the final scalar value using those named variables.'],
          'When debugging a broken 15-line DAX formula, temporarily return one `VAR` at a time to spot the exact step that went wrong in 10 seconds!',
          'Expecting a `VAR` defined OUTSIDE `CALCULATE` to recalculate INSIDE `CALCULATE` — variables are frozen constants once computed!',
          'Add `Rolling 3M Revenue` and `YoY Growth % (Clean VAR)` to your Power BI Desktop model and verify both on a Line Chart.',
          { q: 'What are the two main benefits of using VAR ... RETURN inside complex DAX measures?', options: ['Better readability and faster performance by avoiding redundant recalculations', 'It changes chart colors', 'It deletes null rows from CSVs', 'It connects to SQL servers'], correctIndex: 0, explanation: 'Variables store intermediate calculations once, improving both clarity and execution speed.' }
        ),
        makePbi(
          'PBI_16', '16. Dynamic Leaderboards with RANKX() & Top-N Filtering', '15 min self-paced',
          'Executives love instant leaderboards: *"Rank our 4 regions from #1 to #4 by Revenue — and update the rank automatically when I filter by Product!"* DAX\'s **`RANKX(ALL(Dim_Region[City]), [Total Revenue], , DESC, DENSE)`** computes dynamic rankings live under any combination of slicers.\n\nNotice why **`ALL(Dim_Region[City])`** is essential inside `RANKX`: without `ALL()`, each row only sees itself (1 city) and every single city gets ranked `#1`!',
          'Dynamic `RANKX` leaderboards power Top-5 Products, Bottom-3 Branches, and Sales Rep Performance Scorecards.',
          {
            title: 'Ranking Lagos, Abuja, Port Harcourt & Enugu Dynamically',
            scenario: 'Revenues: Lagos ₦2.34M, Abuja ₦0.81M, Port Harcourt ₦0.65M, Enugu ₦0.27M.',
            walkthrough: '• `RANKX(ALL(Dim_Region[City]), [Total Revenue], , DESC, DENSE)` evaluates `[Total Revenue]` for all 4 cities and ranks largest first.\n• Lagos -> 1, Abuja -> 2, Port Harcourt -> 3, Enugu -> 4.',
            result: 'Filter the Product Slicer to "Python Bootcamp" and watch Enugu & Port Harcourt jump dynamically to the top ranks!'
          },
          [
            { term: 'RANKX()', meaning: 'Ranks each item in a table by a DAX measure in Descending (`DESC`) or Ascending (`ASC`) order.' },
            { term: 'DENSE vs. SKIP Ties', meaning: 'On ties (100, 100, 90), DENSE ranks 1, 1, 2 (no skipped numbers) while SKIP ranks 1, 1, 3.' }
          ],
          [
            { title: 'Include ALL() Inside RANKX', detail: 'Write `Region Revenue Rank = RANKX(ALL(Dim_Region[City]), [Total Revenue], , DESC, DENSE)`.', result: 'Every region receives a clean 1..4 rank instead of all 1s.' },
            { title: 'Hide Rank on the Grand Total Row', detail: 'Wrap with `IF(HASONEVALUE(Dim_Region[City]), RANKX(...))` so the bottom Total row stays cleanly blank.', result: 'Professional polish on every table visual.' },
            { title: 'Apply Visual-Level Top-N Filter', detail: 'In Power BI Desktop Filters pane, set `City` Filter Type = Top N -> Top 3 -> By Value: `[Total Revenue]`.', result: 'Dynamic Top-3 leaderboard that updates with every slicer click.' }
          ],
          'Region Revenue Rank =\nIF(\n  HASONEVALUE(Dim_Region[City]),\n  RANKX(ALL(Dim_Region[City]), [Total Revenue], , DESC, DENSE)\n)',
          ['HASONEVALUE() prevents a nonsensical "1" from appearing on the Grand Total row.', 'ALL(Dim_Region[City]) lets RANKX compare every city against its peers.'],
          'Always wrap `RANKX` in `IF(HASONEVALUE(...), ...)` — leaving a "1" on the Grand Total row is a dead giveaway of a beginner report!',
          'Forgetting `ALL()` inside `RANKX(Dim_Region, ...)` — causing every single row in the table to rank #1!',
          'Add `Region Revenue Rank` to your Power BI table visual and test clicking different Product categories to watch rankings shift live.',
          { q: 'Why must you pass ALL(Dim_Region[City]) as the first argument to RANKX() when ranking cities in a table?', options: ['So RANKX compares each city against ALL cities instead of ranking every city #1 against itself', 'To sort alphabetically A–Z', 'To delete tied values', 'To turn off dark mode'], correctIndex: 0, explanation: 'Without ALL(), row filter context limits RANKX to a single city, making every row rank 1.' }
        )
      ]
    },
    {
      module: 'Module 5: Executive Visual Design, Themes & Interactivity',
      tag: 'MODULE 5 • VISUAL DESIGN & UX',
      modKey: 'mod5',
      lessons: [
        makePbi(
          'PBI_17', '17. Choosing the Right BI Visual & Eliminating Chart Clutter', '14 min self-paced',
          'Just because Power BI offers 35 visual types does not mean you should cram 10 of them onto one screen! Great executive reports follow strict visual grammar:\n\n- **4–5 KPI Cards** across the top row (headline numbers + YoY delta).\n- **Horizontal Clustered Bar Charts** for ranking categories like Regions or Products (labels read left-to-right cleanly without tilting!).\n- **Line / Area Charts** strictly for time trends (Months / Quarters).\n- **Matrix Tables with Conditional Data Bars** at the bottom for drill-down detail. Avoid 3D charts, cluttered gauges, and pie charts with more than 3 slices!',
          'Clean visual selection reduces executive decision time from 5 minutes of squinting down to 5 seconds of clarity.',
          {
            title: 'Upgrading a 5-Slice Pie Chart into a Ranked Horizontal Bar Chart',
            scenario: 'A pie chart of 5 tracks forces managers to match tiny legend colors against nearly identical 18% vs 21% wedges.',
            walkthrough: '1. Switch the visual to a Clustered Bar Chart sorted Descending by `[Total Revenue]`.\n2. Turn ON Data Labels (`₦550k`), turn OFF the redundant X-axis and gridlines.\n3. Highlight the #1 track in brand Navy (`#0A0A5E`) and others in muted slate.',
            result: 'Instantly readable ranking with zero eye bounce between slices and a legend.'
          },
          [
            { term: 'Data-Ink Ratio', meaning: 'Maximize ink spent showing real numbers and minimize decorative borders, heavy gridlines, and redundant legends.' },
            { term: 'Visual Hierarchy', meaning: 'Guiding the eye naturally top-to-bottom: KPI Cards -> Trends & Rankings -> Detailed Matrix.' }
          ],
          [
            { title: 'Limit Every Page to 5–7 Core Visuals', detail: 'Group 4 KPI cards at the top, 2 main charts in the middle, and 1 clean detail matrix or slicer panel.', result: 'Zero visual overwhelm and fast mobile/desktop loading.' },
            { title: 'Turn On Direct Data Labels & Remove Redundant Axes', detail: 'In Format Visual -> Data labels ON -> X-axis values OFF on bar charts.', result: 'Cleaner canvas with exact Naira values right next to every bar.' },
            { title: 'Inspect the Live Module 5 Report Canvas', detail: 'Click View How It Looks (Module 5 Visuals Lab) and observe how clean Navy + Amber styling keeps attention on KPIs.', result: 'Clear benchmark for your Power BI Desktop layout.' }
          ],
          '// Executive Page Grid (16:9 Canvas = 1280 x 720px):\n// Top Strip (0-140px):   Title + 4 KPI Cards\n// Middle (155-460px):    Monthly Trend (Line) + Region Ranking (Bar)\n// Bottom (475-700px):    Product Matrix with Conditional Data Bars',
          ['Consistent 16px gaps between cards make any Power BI page look professionally designed.', 'Sort all ranking bar charts Descending so #1 sits at the top.'],
          'Turn on View -> Snap to Grid in Power BI Desktop so every visual snaps to crisp, aligned edges automatically!',
          'Putting 6 pie charts and a bright rainbow palette on one canvas — executives immediately lose trust in cluttered reports.',
          'Build a 1-page 16:9 executive canvas in Power BI Desktop with 4 KPI cards, 1 Monthly Line Chart, and 1 Horizontal Region Bar Chart.',
          { q: 'Which chart type is best for ranking 5–8 business regions or product categories cleanly?', options: ['Horizontal Clustered Bar Chart sorted Descending', '3D Pie Chart', 'Scatter Plot of text labels', 'Word Cloud'], correctIndex: 0, explanation: 'Horizontal bars make category names easy to read and bar lengths effortless to compare.' }
        ),
        makePbi(
          'PBI_18', '18. Cross-Filtering, Edit Interactions & Slicer Sync', '15 min self-paced',
          'Power BI\'s magic is **Cross-Filtering**: clicking the "Lagos" bar in one chart automatically filters every other chart on the page! Even better, Power BI lets you customize how visuals interact via **Format -> Edit Interactions** — switching a chart from partial **Highlight** (dimmed bars) to crisp **Filter** (full rescaled bars) or **None** (freezing a National Benchmark card so slicers never overwrite it!).\n\nOn multi-page reports, open **View -> Sync Slicers** so selecting "2026" on Page 1 automatically carries over to Page 2 and Page 3.',
          'Tuning Edit Interactions and Sync Slicers makes your report feel like a bespoke software application rather than disconnected slides.',
          {
            title: 'Switching Bar Charts from Highlight to Filter Mode',
            scenario: 'When clicking "Q4", your Product bar chart dims 75% of each bar instead of cleanly resizing bars to Q4 values.',
            walkthrough: '1. Select the Quarter chart -> Format tab -> click **Edit Interactions**.\n2. Small icons appear above every other visual: click the **Filter** funnel icon (instead of Highlight pie icon) on the Product Bar Chart.\n3. Click Edit Interactions again to exit edit mode.',
            result: 'Clicking any quarter cleanly rescales product bars for crystal-clear comparison.'
          },
          [
            { term: 'Edit Interactions', meaning: 'Controls whether clicking visual A Filters, Highlights, or ignores (None) visual B.' },
            { term: 'Sync Slicers', meaning: 'Links one slicer selection across multiple pages of a Power BI report automatically.' }
          ],
          [
            { title: 'Switch Key Charts from Highlight to Filter', detail: 'Select your Region chart -> Format -> Edit Interactions -> set Product & Monthly charts to Filter.', result: 'Cleaner, easier-to-read filtered bars.' },
            { title: 'Lock Benchmark Cards with "None"', detail: 'Set a National Total benchmark card\'s interaction to None so it always stays visible for comparison.', result: 'Constant reference anchor.' },
            { title: 'Sync Your Year & Region Slicers Across Pages', detail: 'Open View -> Sync Slicers -> check Sync on Pages 1 & 2 for your Year slicer.', result: 'Seamless multi-page executive navigation.' }
          ],
          '// Interaction Modes (Format -> Edit Interactions):\n// [Filter]    = Re-scales target chart to strictly matching rows\n// [Highlight] = Dims unmatched portion of bars (default on bar charts)\n// [None]      = Freezes target visual (great for National Benchmark KPIs)',
          ['Filter mode is usually cleaner than Highlight mode when comparing small regions like Enugu against Lagos.'],
          'Remember to toggle OFF "Edit Interactions" when finished so the small floating icons disappear from your canvas!',
          'Leaving multi-page slicers unsynced so executives filter to 2026 on Page 1 and unknowingly read 2025+2026 combined on Page 2!',
          'Enable Edit Interactions on your Power BI Desktop report and set Region -> Product to Filter mode.',
          { q: 'Which Power BI feature ensures a Year slicer selected on Page 1 automatically applies to Page 2 as well?', options: ['Sync Slicers', 'Unpivot Columns', 'Remove Duplicates', 'Append Queries'], correctIndex: 0, explanation: 'Sync Slicers keeps slicer selections synchronized across chosen report pages.' }
        ),
        makePbi(
          'PBI_19', '19. Bookmarks, Drill-Through Pages & Custom Report Tooltips', '16 min self-paced',
          'How do top Power BI reports stay clean without hiding details? Three interactive power tools:\n\n1. **Drill-Through Pages:** Right-click "Lagos" on Page 1 -> Drill through -> jumps to a dedicated **Region Deep-Dive Page** pre-filtered strictly to Lagos orders, with an automatic Back arrow!\n2. **Custom Tooltip Pages:** Hovering over any bar pops up a mini trend sparkline card instead of a boring grey text box!\n3. **Bookmarks + Buttons:** One-click "Reset All Filters" button or "Switch to Profit View" toggle using View -> Bookmarks.',
          'Drill-through and Reset Filter buttons consistently wow hiring managers during live portfolio demos.',
          {
            title: 'Adding a 1-Click "Reset All Filters" Bookmark Button',
            scenario: 'After clicking 4 slicers, executives want one button to reset the entire dashboard back to Full Company View.',
            walkthrough: '1. Clear all slicers -> open View -> Bookmarks -> click **Add** -> name it `Reset View`.\n2. Click Insert -> Buttons -> Blank (label it `"Reset Filters"`).\n3. Select the button -> Format -> Action ON -> Type: **Bookmark** -> Bookmark: `Reset View`.',
            result: 'Ctrl+Click (or single click in Power BI Service) resets every slicer instantly!'
          },
          [
            { term: 'Drill-Through Page', meaning: 'A detail page that receives the exact right-clicked category (e.g., Lagos) as an automatic filter.' },
            { term: 'Bookmark', meaning: 'A saved snapshot of current filter states and visual visibility triggered by clicking a button.' }
          ],
          [
            { title: 'Create a Region Drill-Through Detail Page', detail: 'Add Page 2 ("Region Orders"), drag `Dim_Region[City]` into the "Add drill-through fields here" well at bottom of Visualizations.', result: 'Power BI automatically adds a Back button and enables right-click Drill-Through from Page 1!' },
            { title: 'Build a "Reset Filters" Bookmark Button', detail: 'Clear all slicers, save a Bookmark, and attach it to a clean top-right button.', result: 'Executive-friendly 1-click reset.' },
            { title: 'Test Ctrl+Click in Desktop', detail: 'Remember: inside Power BI Desktop you hold Ctrl+Click to trigger buttons; once published to the web, viewers single-click normally.', result: 'Smooth interactive navigation.' }
          ],
          '// 3 Pro UX Features:\n// 1. Drill-Through: Drag Dim_Region[City] into Drill-Through well on Detail Page\n// 2. Bookmark Reset: Clear Slicers -> Add Bookmark -> Attach to Button Action\n// 3. Report Page Tooltip: Page Size = Tooltip (320x240) -> Allow use as tooltip',
          ['Keep Bookmark "Current Page" unchecked if you want a global reset, or checked to jump to a specific view.'],
          'Always test your Drill-Through Back button and Reset Bookmark before publishing — broken navigation ruins executive trust.',
          'Saving a Bookmark WHILE filters are still selected, making your "Reset Filters" button accidentally lock the report onto Q1 Enugu!',
          'Add a "Reset Filters" Bookmark button and a Region Drill-Through page to your Power BI Desktop project.',
          { q: 'Which Power BI feature lets a viewer right-click "Lagos" on an overview chart and jump to a pre-filtered Lagos detail page?', options: ['Drill-Through', 'Append Queries', 'Transpose', 'Power Query Trim'], correctIndex: 0, explanation: 'Drill-Through passes the selected data point cleanly as a filter into a dedicated detail page.' }
        ),
        makePbi(
          'PBI_20', '20. Branding with JSON Report Themes & Conditional Formatting', '15 min self-paced',
          'Manually recoloring fonts, card borders, and chart palettes across 25 visuals wastes hours! Instead, professionals import a **JSON Report Theme** (`View -> Themes -> Browse for themes`) that locks your company\'s exact hex palette (`#0A0A5E` Navy, `#0E9AA7` Teal, `#D97706` Amber), rounded borders, and clean Segoe UI typography across the ENTIRE workbook in 2 seconds.\n\nThen layer **Conditional Formatting** (`fx` button next to colors) so Profit Margin % automatically glows Green ≥ 40%, Amber 25–39%, and Red < 25%!',
          'Consistent corporate branding + data-driven Conditional Formatting immediately elevates your portfolio above default blue Power BI screenshots.',
          {
            title: 'Importing Our Greach Executive Theme JSON in 3 Clicks',
            scenario: 'Apply unified Navy/Teal/Amber executive styling to every chart in your report instantly.',
            walkthrough: '1. Download `PowerBI_M5_Executive_Theme_Template.json` above.\n2. In Power BI Desktop, go to **View -> Themes dropdown -> Browse for themes**.\n3. Select the downloaded JSON file -> click Open.',
            result: 'Every bar chart, card border, background canvas, and title snaps cleanly to the Greach Executive color system!'
          },
          [
            { term: 'JSON Report Theme', meaning: 'A lightweight configuration file defining global colors, fonts, and visual border defaults for an entire Power BI file.' },
            { term: 'Conditional Formatting (fx)', meaning: 'Dynamically colors KPI values, bars, or matrix cells based on live DAX measure thresholds.' }
          ],
          [
            { title: 'Download Module 5 Theme JSON (.json)', detail: 'Download `PowerBI_M5_Executive_Theme_Template.json` above and open it in Notepad/VS Code to inspect its hex codes.', result: 'Understand how `dataColors`, `background`, and `visualStyles` work.' },
            { title: 'Import Theme into Power BI Desktop', detail: 'Click View -> Themes -> Browse for themes -> select `PowerBI_M5_Executive_Theme_Template.json`.', result: 'Instant cohesive brand styling across every visual.' },
            { title: 'Apply fx Conditional Formatting on Margin %', detail: 'Select your Matrix -> Cell elements -> turn on Data bars for Revenue and Font color (Rules) for Profit Margin %.', result: 'High- and low-margin regions jump off the page visually.' }
          ],
          '{\n  "name": "Greach Impact Executive BI Theme",\n  "dataColors": ["#0A0A5E", "#0E9AA7", "#D97706", "#10B981"],\n  "background": "#F8FAFC",\n  "foreground": "#0F172A"\n}',
          ['dataColors[0] sets your primary bar/line color; dataColors[1..3] set secondary series.', 'Any valid JSON theme can be reused across every client project you build.'],
          'Keep your custom JSON theme file in your analyst toolkit folder — importing it takes 2 seconds and makes every client demo look bespoke!',
          'Using bright red and bright green side-by-side without clear contrast — remember ~8% of male executives have red-green color blindness; pair colors with ▲ / ▼ icons or labels!',
          'Import `PowerBI_M5_Executive_Theme_Template.json` into Power BI Desktop and add Conditional Data Bars to your Product Revenue Matrix.',
          { q: 'How do you apply a consistent company color palette and font style across an entire Power BI report in seconds?', options: ['Import a JSON Report Theme via View -> Themes -> Browse', 'Recolor every single bar manually one by one', 'Screenshot into Paint', 'Rename the CSV file'], correctIndex: 0, explanation: 'JSON Report Themes enforce global brand colors, backgrounds, and typography across every visual automatically.' }
        )
      ]
    },
    {
      module: 'Module 6: Publishing, Row-Level Security & Capstone',
      tag: 'MODULE 6 • GOVERNANCE & CAPSTONE',
      modKey: 'mod6',
      lessons: [
        makePbi(
          'PBI_21', '21. Row-Level Security (RLS): Restricting Data by Region/Manager', '16 min self-paced',
          'Suppose you build ONE national sales dashboard, yet your Lagos Regional Manager should ONLY see Lagos sales while your Abuja Manager should ONLY see Abuja sales! Instead of maintaining 4 separate `.pbix` files (a maintenance nightmare!), Power BI **Row-Level Security (RLS)** filters rows automatically based on who logs in.\n\nIn Power BI Desktop, go to **Modeling -> Manage Roles**, create a role (e.g., `Lagos_Manager` with DAX filter `Dim_Region[City] = "Lagos"` — or Dynamic RLS matching `USERPRINCIPALNAME()`), and test it live using **Modeling -> View as**!',
          'RLS is a staple enterprise BI interview question — proving you understand secure multi-user data governance.',
          {
            title: 'Configuring & Testing a Regional Manager RLS Role',
            scenario: 'Restrict Amaka (Lagos Manager) to strictly `Dim_Region[City] = "Lagos"` inside one shared report.',
            walkthrough: '1. Modeling -> Manage Roles -> New Role: `Lagos_Only`.\n2. Select `Dim_Region` -> Table filter DAX: `[City] = "Lagos"` -> Save.\n3. Click **Modeling -> View as** -> check `Lagos_Only` -> OK.',
            result: 'Every chart and KPI immediately locks onto strictly Lagos rows — and because of our `1:*` Star Schema, `Fact_Sales` filters automatically!'
          },
          [
            { term: 'Static RLS', meaning: 'Fixed role filter per group (e.g., `Dim_Region[City] = "Lagos"`), assigned to users in Power BI Service Security.' },
            { term: 'Dynamic RLS', meaning: 'Single role using `USERPRINCIPALNAME()` matched against a Manager Email column so 500 managers need only 1 role!' }
          ],
          [
            { title: 'Always Apply RLS Rules on Dimension Tables', detail: 'Apply `[City] = "Lagos"` on `Dim_Region` so the `1:*` relationship cascades the security filter into every Fact table.', result: 'Zero data leakage across multiple fact tables.' },
            { title: 'Test with "View as" Before Publishing', detail: 'Click Modeling -> View as -> test each role and confirm unauthorized cities vanish completely.', result: 'Verified security before sharing.' },
            { title: 'Assign Users in Power BI Service', detail: 'After publishing, click the Semantic Model (...) -> Security -> add manager emails to each role (and ensure viewers have Viewer role, NOT Admin/Member!).', result: 'Production-grade row security active.' }
          ],
          '// Static RLS on Dim_Region:\n[City] = "Lagos"\n\n// Dynamic RLS (1 role for all managers!):\n[Manager_Email] = USERPRINCIPALNAME()',
          ['USERPRINCIPALNAME() returns the logged-in user\'s Microsoft email address in Power BI Service.'],
          'Remember: Workspace Admins, Members, and Contributors BYPASS RLS! Always grant business consumers the **Viewer** role in Power BI Service.',
          'Forgetting to test RLS with "View as" or granting Viewer users "Member" permissions (which silently disables RLS!).',
          'Create a `Lagos_Only` RLS role in Power BI Desktop on `Dim_Region` and test it with Modeling -> View as.',
          { q: 'Which DAX function enables Dynamic Row-Level Security by returning the logged-in viewer\'s email address?', options: ['USERPRINCIPALNAME()', 'TODAY()', 'SUMX()', 'RANKX()'], correctIndex: 0, explanation: 'USERPRINCIPALNAME() identifies the signed-in Power BI Service user so one dynamic rule secures all managers.' }
        ),
        makePbi(
          'PBI_22', '22. Publishing to Power BI Service, Gateways & Scheduled Refresh', '15 min self-paced',
          'Building a stunning `.pbix` report on your laptop is only half the job — delivering automated daily updates to leadership is where BI pays for itself! Clicking **Home -> Publish** splits your `.pbix` in Power BI Service into two linked cloud artifacts:\n\n1. **Semantic Model (Dataset):** Holds your tables, relationships, and DAX measures.\n2. **Report:** Holds your visual pages connected to that Semantic Model.\n\nIf your source files sit on OneDrive/SharePoint or cloud SQL (Supabase/Azure), Power BI refreshes directly in the cloud; if they sit on a local office server, you install the free **On-Premises Data Gateway** to bridge scheduled refreshes safely.',
          'Understanding Workspaces, Semantic Models, Gateways, and Scheduled Refresh prepares you for real enterprise BI operations.',
          {
            title: 'Zero-Gateway Cloud Refresh Using OneDrive for Business',
            scenario: 'You want your weekly sales Excel workbook to refresh automatically every morning at 7:00 AM without leaving your laptop turned on.',
            walkthrough: '1. Save `PowerBI_M6_Capstone_BI_Starter_Pack.xlsx` in OneDrive/SharePoint.\n2. Connect via Web/SharePoint connector in Power BI Desktop -> Publish to your Workspace.\n3. In Power BI Service -> Semantic Model Settings -> Scheduled Refresh -> ON (Daily at 7:00 AM WAT).',
            result: 'Reports update automatically every morning with zero manual uploads!'
          },
          [
            { term: 'Semantic Model', meaning: 'The published cloud data layer (tables + Star Schema + DAX) that multiple reports and Excel PivotTables can share.' },
            { term: 'On-Premises Data Gateway', meaning: 'Encrypted bridge software installed on an always-on server so Power BI Service can refresh local on-premise databases.' }
          ],
          [
            { title: 'Separate Dev Workspace vs Production App', detail: 'Publish to a team Workspace, then package polished reports into a clean **Power BI App** for executives.', result: 'Executives see clean navigation without accidental edit risk.' },
            { title: 'Configure Scheduled Refresh & Failure Alerts', detail: 'Under Semantic Model Settings -> Refresh -> enable "Send refresh failure notifications to me".', result: 'You catch broken source files before your boss notices.' },
            { title: 'Prefer OneDrive / Cloud Databases Over Local C:\\ Paths', detail: 'Connecting to `C:\\Users\\Desktop\\file.xlsx` fails cloud refresh unless a Gateway is running; cloud URLs refresh seamlessly.', result: 'Hands-free automation.' }
          ],
          '// Publishing Architecture:\n// Local .pbix -> [Publish] -> Workspace:\n//   ├── Semantic Model (Data + Relationships + DAX + Scheduled Refresh)\n//   └── Report Pages -> Packaged into Executive Power BI App',
          ['One verified Semantic Model can power 5 different executive reports with 100% consistent KPI definitions.'],
          'For portfolio sharing without a paid Pro license, export high-res PDF/screenshots or embed on GitHub alongside your clean `.pbix` file!',
          'Using `"Publish to Web (Public)"` on real confidential company data — Publish to Web makes your entire dataset searchable by anyone on Google!',
          'Review the Publish & Gateway checklist and organize your Capstone `.pbix` cleanly for portfolio sharing.',
          { q: 'Why should you NEVER use "Publish to Web (Public)" for confidential company sales data?', options: ['It makes the report publicly accessible to anyone on the internet without login', 'It deletes DAX measures', 'It converts charts to CSV', 'It only works on phones'], correctIndex: 0, explanation: 'Publish to Web creates an unauthenticated public embed link — use it strictly for public portfolio datasets, never private company data.' }
        ),
        makePbi(
          'PBI_23', '23. Performance Analyzer & Model Optimization Best Practices', '15 min self-paced',
          'Nobody uses a dashboard that takes 15 seconds to spin every time you click a slicer! Power BI Desktop includes a built-in stopwatch called **Performance Analyzer** (`View -> Performance Analyzer -> Start Recording -> Refresh visuals`) that breaks down every visual\'s load time into **DAX Query**, **Visual Display**, and **Other** milliseconds.\n\nThe top 4 speed boosters: (1) Remove unused high-cardinality columns (like raw timestamps or GUID notes) in Power Query, (2) Disable Auto Date/Time, (3) Keep under 8 visuals per page, and (4) Replace slow row-by-row `FILTER(Fact_Sales, ...)` inside `CALCULATE` with fast column filters!',
          'Optimizing a sluggish 12-second executive report down to 0.8 seconds makes you immediately stand out as a senior BI engineer.',
          {
            title: 'Diagnosing & Fixing a Slow 4.5-Second Matrix Visual',
            scenario: 'Performance Analyzer shows a Product Matrix taking 4,500 ms (4,100 ms in DAX Query).',
            walkthrough: '1. Inspect the measure: it used `CALCULATE([Rev], FILTER(Fact_Sales, Fact_Sales[RegionID]="R1"))` (scanning the entire Fact table!).\n2. Refactor to `CALCULATE([Rev], Dim_Region[City] = "Lagos")`.\n3. Remove 6 unused free-text columns from `Fact_Sales` in Power Query.',
            result: 'DAX Query time drops from 4,100 ms down to **120 ms** (34× faster!).'
          },
          [
            { term: 'Performance Analyzer', meaning: 'Built-in Power BI Desktop profiler measuring exact millisecond render & DAX query time for every visual.' },
            { term: 'Cardinality', meaning: 'Number of unique values in a column — high-cardinality columns (like exact timestamps or UUIDs) consume the most VertiPaq RAM.' }
          ],
          [
            { title: 'Run Performance Analyzer on Your Report', detail: 'In Power BI Desktop, open View -> Performance Analyzer -> Start recording -> Refresh visuals.', result: 'Exact millisecond breakdown per visual.' },
            { title: 'Split DateTime Columns Into Separate Date & Time', detail: 'In Power Query, splitting `2026-03-15 14:22:18` into `Date` (365 unique values) dramatically improves VertiPaq compression.', result: 'Smaller, snappier .pbix file.' },
            { title: 'Trim Unused Columns Before Loading', detail: 'Drop columns you never show or relate (`Notes`, `CreatedByHash`) inside Power Query using Choose Columns.', result: 'Leaner memory footprint.' }
          ],
          '// SLOW (scans entire Fact table):\nCALCULATE([Total Revenue], FILTER(Fact_Sales, Fact_Sales[RegionID] = "R1"))\n\n// FAST (uses VertiPaq column dictionary directly):\nCALCULATE([Total Revenue], Dim_Region[City] = "Lagos")',
          ['Filtering a Dimension column instead of iterating the full Fact table is often 10x–50x faster.'],
          'Aim for every report page to render in under **2,000 ms (2 seconds)** in Performance Analyzer!',
          'Cramming 22 KPI cards and 6 matrices onto a single page — every extra visual fires another separate DAX query on every slicer click.',
          'Open Performance Analyzer on your Power BI report, record a slicer click, and verify your slowest visual stays under 1,000 ms.',
          { q: 'Which built-in Power BI Desktop tool measures exact DAX query and visual rendering milliseconds for each chart?', options: ['Performance Analyzer', 'Bookmark Pane', 'Theme Browser', 'Sync Slicers'], correctIndex: 0, explanation: 'Performance Analyzer records and breaks down exact DAX Query and Visual Display timings per visual.' }
        ),
        makePbi(
          'PBI_24', '24. Capstone Project: Interactive Star-Schema Executive Report', '30 min capstone project',
          'Congratulations on reaching Lesson 24! You have mastered the complete Microsoft Power BI engineering stack — from Power Query ETL cleaning and Star Schema `1:*` modeling to Core DAX (`SUM`, `DIVIDE`, `SUMX`, `CALCULATE`, `ALL`), Time Intelligence (`TOTALYTD`, `SAMEPERIODLASTYEAR`, `VAR/RETURN`, `RANKX`), Executive Visual Design, JSON Themes, and Row-Level Security!\n\nYour Capstone Project brings all 6 modules together into one portfolio-ready **Interactive Star-Schema Power BI Executive Report** built from `PowerBI_M6_Capstone_BI_Starter_Pack.xlsx` and `PowerBI_M5_Executive_Theme_Template.json` that earns your verified Greach Impact Certificate.',
          'A live Power BI Star Schema report with clean DAX measures, JSON branding, and business insights is the #1 portfolio centerpiece for BI Developer & Data Analyst interviews.',
          {
            title: 'Capstone Deliverable Checklist (100-Point Rubric)',
            scenario: 'Build a 2-page interactive report (Page 1: Executive Overview; Page 2: Region Drill-Through) using `PowerBI_M6_Capstone_BI_Starter_Pack.xlsx`.',
            walkthrough: '1. Model View: 4-table Star Schema (`Dim_Date` marked as Date Table, `1:*` single-direction arrows into `Fact_Sales`).\n2. DAX `_Measures`: `Total Revenue`, `Total Profit`, `Profit Margin %`, `YoY Growth %`, and `Region Revenue Rank`.\n3. Canvas UX: Import `PowerBI_M5_Executive_Theme_Template.json`, add 4 KPI Cards, Monthly Trend, Ranked Region Bar, Reset Filters Bookmark, and 3 executive insight bullets.',
            result: 'Cross-check your totals against the `Executive_KPI_Spec` tab in the Capstone workbook — when every Naira and Margin % matches, your report is ready to submit!'
          },
          [
            { term: 'Capstone BI Deliverable', meaning: 'Your finished .pbix file (or hosted Power BI link / PDF + screenshots) verified against the 100-point Instructor Rubric.' }
          ],
          [
            { title: 'Download Module 6 Capstone Pack (.xlsx) & Theme (.json)', detail: 'Download `PowerBI_M6_Capstone_BI_Starter_Pack.xlsx` and `PowerBI_M5_Executive_Theme_Template.json` above.', result: 'All 4 Star Schema tables + benchmark KPI spec + executive theme ready.' },
            { title: 'Build & Reconcile Against Executive_KPI_Spec', detail: 'Load the 4 tables into Power BI Desktop, wire `1:*` relationships, create your DAX measures, and confirm regional totals match `Executive_KPI_Spec`.', result: '100% reconciled executive BI dashboard.' },
            { title: 'Self-Grade via Capstone Rubric & Claim Certificate', detail: 'Click "Capstone Rubric" in the top bar to review all 4 scoring criteria, complete your Knowledge Checks, and submit to claim your verified Power BI Certificate.', result: 'Your Power BI Business Intelligence Capstone is complete.' }
          ],
          '// Capstone Build Flow:\n// 1. Power Query Clean -> 2. Star Schema (1:*) + Marked Date Table\n// 3. Explicit DAX (_Measures) + YoY Growth % + RANKX\n// 4. Import JSON Theme + Drill-Through + Reset Bookmark + Executive Narrative',
          ['Review all 4 rubric criteria via "Capstone Rubric" in the top bar before submitting.'],
          'Include a concise 3-bullet "Executive Takeaways" text box on Page 1 summarizing Top Region, Highest-Margin Track, and Recommended Next Action!',
          'Submitting screenshots of raw default tables with zero DAX measures, unformatted decimals, or unsorted alphabetical months.',
          'Complete the final Knowledge Check below, verify your Power BI Desktop report against `Executive_KPI_Spec`, and open Capstone Rubric in the top toolbar.',
          { q: 'What are the four core pillars evaluated in the official Power BI Capstone Grading Rubric?', options: ['Star Schema Model, DAX Measure Mastery, Interactive Canvas UX, and Business Storytelling', 'Pie charts only', 'Bi-directional joins everywhere', 'Hardcoding static numbers'], correctIndex: 0, explanation: 'Your Capstone is graded on Star Schema Modeling (25), DAX Mastery (30), Interactive Canvas UX (25), and Business Storytelling (20).' }
        )
      ]
    }
  ];

  window.GreachPowerBICurriculum = {
    MODULE_META: MODULE_META,
    MODULE_TOURS: MODULE_TOURS,
    CURRICULUM: CURRICULUM
  };
})();
