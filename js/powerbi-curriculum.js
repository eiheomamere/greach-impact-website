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


  // === HUMANIZED GRANULAR DEPTH & 4-QUESTION QUIZ ENRICHMENT ===
  const PBI_ENRICHMENT = {
  "PBI_1": {
    "zeroAssumption": "Never opened Microsoft Power BI Desktop before? Don't let the fancy 'Business Intelligence' label intimidate you! If you know what an Excel spreadsheet and a bar chart are, you already understand 80% of Power BI — it is simply Microsoft's dedicated, free desktop tool built to connect to millions of rows, clean them once automatically, and publish live interactive dashboards to the web.",
    "extraConcept": "Think of Power BI's 4-stage pipeline just like building a modern restaurant:\n1. **Power Query (Get & Transform)**: Automatically washes and chops raw ingredients every time new data arrives — zero manual copy-paste ever again!\n2. **Data Model (Star Schema)**: Connects your clean tables cleanly (Sales linked to Products, Customers, and Dates) inside Power BI's ultra-fast VertiPaq compression engine.\n3. **DAX Measures**: Dynamic formulas (`Total Revenue`, `YoY Growth %`) that recalculate instantly whenever a boss clicks ANY chart or filter.\n4. **Report Canvas & Power BI Service**: Visual pages published securely online so directors view live numbers on laptops and phones with automatic scheduled refresh!",
    "workedExample": {
      "title": "Chinedu Replaces 18 Emailed Excel Attachments With One Live Power BI Link",
      "scenario": "At an FMCG distributor in Ikeja, Chinedu used to email 18 separate regional Excel files every Monday morning. By Tuesday afternoon, three managers were quoting outdated numbers from last week's attachment.",
      "walkthrough": "Chinedu connected Power BI Desktop directly to their central sales folder, automated cleanup once in Power Query, modeled a clean Star Schema, and published one live interactive report to Power BI Service.",
      "result": "Every director now opens ONE bookmarked link with fresh 7:00 AM daily numbers — saving Chinedu 8 hours a week and ending 'which spreadsheet is the latest?' arguments forever."
    },
    "extraQuizzes": [
      {
        "q": "What is the role of **Power BI Desktop** compared to **Power BI Service (`app.powerbi.com`)**?",
        "options": [
          "Power BI Desktop is the free Windows authoring tool where you clean data, model tables, write DAX, and design reports; Power BI Service is the cloud portal where you publish, share, and schedule automatic refreshes",
          "Power BI Desktop only runs on smartphones",
          "Power BI Service cannot display charts",
          "They are two completely unrelated companies"
        ],
        "correctIndex": 0,
        "explanation": "You build in Desktop (free) and publish to the cloud Service for secure executive sharing and scheduled refreshes."
      },
      {
        "q": "In Power BI's 4-stage workflow, what happens inside **Power Query** BEFORE data ever reaches your charts?",
        "options": [
          "Raw files are imported, cleaned, reshaped, and standardized into repeatable Applied Steps that replay automatically on every Refresh",
          "Charts are colored and aligned",
          "Row-Level Security emails are typed",
          "DAX time-intelligence measures are written"
        ],
        "correctIndex": 0,
        "explanation": "Power Query is Power BI's repeatable ETL (Extract-Transform-Load) kitchen — clean once, refresh forever."
      },
      {
        "q": "Why can Power BI smoothly analyze 10 million sales rows on an ordinary laptop where Excel would freeze?",
        "options": [
          "Power BI's in-memory VertiPaq columnar compression engine compresses repetitive columns up to 10× smaller and scans columns directly in RAM",
          "Power BI deletes 90% of the rows randomly",
          "Power BI ignores all decimal numbers",
          "Power BI only allows 1 column per table"
        ],
        "correctIndex": 0,
        "explanation": "Columnar compression (VertiPaq) is the secret powerhouse underneath both Power BI and Excel Power Pivot."
      }
    ]
  },
  "PBI_2": {
    "zeroAssumption": "The very first habit separating beginner Power BI builders from pros happens inside the Get Data preview popup: **ALWAYS click 'Transform Data' — NEVER click 'Load' directly!** Clicking Transform Data opens Power Query Editor so you can inspect and fix dirty data before it pollutes your model.",
    "extraConcept": "Inside Power Query Editor, look at the right-hand panel called **Applied Steps**. Think of Applied Steps as an invisible macro recorder that writes clean M-code behind the scenes for every click you make (Promoted Headers -> Changed Type -> Filtered Rows -> Removed Duplicates)!\n\nWhy is this life-changing? Because next month, when a brand-new CSV lands in the exact same folder and you click **Refresh**, Power Query silently replays EVERY single Applied Step from top to bottom in 2 seconds — zero repetitive manual work ever again! And remember: Power Query NEVER edits your original source Excel/CSV file (it is 100% non-destructive!).",
    "workedExample": {
      "title": "Ngozi Eliminates 45 Minutes of Monthly CSV Prep Using Power Query Applied Steps",
      "scenario": "Every month, Ngozi's accounting software exported a messy CSV with 3 useless title rows at the top and a 'Grand Total' row at the bottom that accidentally doubled her Power BI revenue!",
      "walkthrough": "Ngozi clicked **Transform Data**, clicked Remove Top Rows (3), clicked Use First Row as Headers, filtered out `Branch <> 'Grand Total'`, and verified every column's Data Type icon (`123`, `$`, Calendar, `ABC`) before clicking Close & Apply.",
      "result": "Next month she simply replaced the CSV file and clicked Refresh — all 4 cleanup steps replayed automatically in 1.4 seconds with zero double-counting!"
    },
    "extraQuizzes": [
      {
        "q": "When connecting to a new Excel or CSV file in Power BI Desktop, why should you click **Transform Data** instead of **Load**?",
        "options": [
          "Transform Data opens Power Query Editor so you can inspect headers, fix data types, remove junk rows, and clean text BEFORE loading into your model",
          "Clicking Load deletes the Excel file from your computer",
          "Transform Data automatically publishes the report to the public internet",
          "Load only imports 5 rows"
        ],
        "correctIndex": 0,
        "explanation": "Inspecting and cleaning inside Power Query first prevents broken data types and garbage rows from poisoning your visuals."
      },
      {
        "q": "What happens to your original raw Excel or CSV file on your hard drive when you delete columns or filter rows inside Power Query Editor?",
        "options": [
          "Nothing! Power Query is strictly read-only and non-destructive — your original source file remains 100% untouched",
          "Power Query permanently overwrites and erases those columns from your original Excel file",
          "The original file is converted into a PDF",
          "The original file is moved to the Recycle Bin"
        ],
        "correctIndex": 0,
        "explanation": "Non-destructive transformation lets you experiment fearlessly — you can even undo any step by clicking its `X` in Applied Steps!"
      },
      {
        "q": "How do you undo an accidental transformation step inside Power Query Editor?",
        "options": [
          "Click the small `X` icon next to that step in the right-hand **Applied Steps** list (there is no Ctrl+Z in Power Query!)",
          "Press Ctrl + Z five times",
          "Close Power BI without saving your computer",
          "Delete the entire dataset"
        ],
        "correctIndex": 0,
        "explanation": "Every transformation lives transparently in Applied Steps; clicking `X` cleanly reverses it (or click the gear icon to edit it!)."
      }
    ]
  },
  "PBI_3": {
    "zeroAssumption": "Just like in SQL and Python, real company spreadsheets arrive dirty: extra spaces (`' lagos '`), mixed capitalization (`'ABUJA'` vs `'Abuja'`), blank cells (`null`), and duplicate invoices. Power Query fixes ALL of these in 4 right-click menu steps with ZERO coding!",
    "extraConcept": "Follow this exact 4-step Power Query Cleaning Sequence on every new table:\n1. **Trim & Clean**: Right-click text columns -> Transform -> **Trim** (strips leading/trailing spaces) + **Clean** (strips invisible line-break characters copied from web forms!) + **Capitalize Each Word**.\n2. **Verify Data Types Explicitly**: Never leave a Revenue column as `ABC` (Text) or a Date column as `ABC` — click the top-left icon of every column and set Fixed Decimal Number (`Currency`), Whole Number (`123`), or Date!\n3. **Handle `null`s Deliberately**: Right-click -> Replace Values (`null` -> `0` for optional discounts, or `'Unassigned'` for missing regions).\n4. **Deduplicate Carefully**: Select `Order_ID` -> Remove Rows -> **Remove Duplicates** (ONLY on true unique ID columns, never on Category or Region!).",
    "workedExample": {
      "title": "Amina Fixes Split 'Lagos' Bars and Broken Date Sorting in 60 Seconds",
      "scenario": "Amina's Power BI chart showed THREE separate bars for `'Lagos'`, `'lagos'`, and `'Lagos '` — and her Revenue column refused to sum because 3 rows contained `'₦150,000'` as text!",
      "walkthrough": "In Power Query, Amina applied Transform -> Trim -> Capitalize Each Word on `Region`, replaced `'₦'` with blank on `Revenue`, changed Data Type to Fixed Decimal Number, and turned on View -> Column Quality to verify 100% Valid / 0% Error / 0% Empty!",
      "result": "All three Lagos variants merged instantly into one accurate bar, and every KPI summed cleanly with zero errors."
    },
    "extraQuizzes": [
      {
        "q": "In Power Query's `View` ribbon, what does turning on **Column Quality** display right under every column header?",
        "options": [
          "Instant green/red/gray health percentages showing `% Valid`, `% Error`, and `% Empty` rows across the preview",
          "The font color of each bar chart",
          "The author's email address",
          "How much RAM Excel is using"
        ],
        "correctIndex": 0,
        "explanation": "Column Quality + Column Distribution + Column Profile give you an instant X-ray of data dirtiness before modeling."
      },
      {
        "q": "Why should you be VERY careful before clicking 'Remove Duplicates' on a `Customer_City` column inside a `Sales` table?",
        "options": [
          "Removing duplicates on `Customer_City` would delete 99% of your sales orders, keeping only ONE single order per city! Only deduplicate on true unique ID columns like `Order_ID` or Dimension keys!",
          "Power Query refuses to remove duplicates on text",
          "It doubles all revenue values",
          "It converts cities into dates"
        ],
        "correctIndex": 0,
        "explanation": "Always select the exact primary key column(s) before removing duplicates so you never accidentally wipe out legitimate sales."
      },
      {
        "q": "What is the difference between Power Query's **Trim** and **Clean** transformations?",
        "options": [
          "**Trim** removes leading and trailing spaces; **Clean** removes hidden non-printable control characters like invisible line breaks or tabs",
          "Trim deletes rows while Clean deletes columns",
          "Clean converts numbers to currency",
          "They do the exact same thing"
        ],
        "correctIndex": 0,
        "explanation": "Running Trim + Clean together eliminates invisible copy-paste gremlins that break relationships and grouping."
      }
    ]
  },
  "PBI_4": {
    "zeroAssumption": "Ever inherited an ugly 'wide' Excel budget sheet where columns are `Jan`, `Feb`, `Mar`, `Apr` ... `Dec` across the top? Power BI HATES wide month columns — you can't slice by Month or build a 12-month line chart! Power Query's **Unpivot Other Columns** fixes that entire table in TWO clicks!",
    "extraConcept": "Master the 3 powerhouse reshaping moves in Power Query:\n1. **Unpivot Other Columns**: Select your fixed ID columns (`Region`, `Product`) -> right-click -> **Unpivot Other Columns**! Instantly `Jan..Dec` columns flip neatly into TWO vertical columns (`Month` and `Sales`), AND if `Jan_2027` is added next year, it auto-unpivots too!\n2. **Append Queries (Stack Vertically)**: Like SQL `UNION ALL` — stacks `Q1_Sales`, `Q2_Sales`, `Q3_Sales`, and `Q4_Sales` cleanly on top of each other (just make sure column names match identically!).\n3. **Merge Queries (Join Horizontally)**: Like Excel `XLOOKUP` or SQL `LEFT JOIN` — looks up columns from another table by matching key IDs.",
    "workedExample": {
      "title": "Emeka Flips a 12-Column Wide Budget Sheet Into a Dynamic Power BI Model in 2 Clicks",
      "scenario": "Finance handed Emeka a spreadsheet with `Department` in Column A and `Jan` through `Dec` spread across Columns B–M. Dropping it straight into Power BI made building an Actual-vs-Budget trend line impossible.",
      "walkthrough": "In Power Query, Emeka selected `Department`, clicked **Unpivot Other Columns**, renamed `Attribute` -> `Month` and `Value` -> `Budget_NGN`, and appended it cleanly alongside actuals.",
      "result": "Within 3 minutes he had a sleek 12-month Actual vs Budget variance chart that automatically absorbs next year's columns on Refresh!"
    },
    "extraQuizzes": [
      {
        "q": "Why is selecting your fixed anchor columns (like `Region`, `Product`) and clicking **Unpivot Other Columns** smarter than selecting `Jan..Dec` and clicking 'Unpivot Selected Columns'?",
        "options": [
          "When future months (`Jan_2027`, `Feb_2027`) appear next year, 'Unpivot Other Columns' automatically unpivots them too without you editing Power Query!",
          "It runs 50× faster on 3 rows",
          "It deletes the `Region` column",
          "Unpivot Selected Columns doesn't work on numbers"
        ],
        "correctIndex": 0,
        "explanation": "Future-proofing your Applied Steps with 'Unpivot Other Columns' stops annual spreadsheet refresh failures."
      },
      {
        "q": "What is the exact difference between **Append Queries** and **Merge Queries** in Power Query?",
        "options": [
          "**Append** stacks tables vertically (adding more ROWS, like `Jan + Feb + Mar`); **Merge** joins tables horizontally (adding matching COLUMNS, like `XLOOKUP` / SQL `JOIN`)",
          "Append joins columns while Merge stacks rows",
          "Append deletes duplicate columns",
          "Merge converts CSVs into JSON"
        ],
        "correctIndex": 0,
        "explanation": "Memory hook: **A**ppend = **A**dd rows down; **M**erge = **M**atch columns sideways."
      },
      {
        "q": "When using **Append Queries** to stack `Lagos_Sales` and `Abuja_Sales`, what happens if one table names the column `Revenue` and the other names it `Total_Revenue`?",
        "options": [
          "Power Query creates TWO separate half-empty columns (`Revenue` and `Total_Revenue`) full of `null`s — always standardize identical column names BEFORE appending!",
          "Power Query reads your mind and merges them automatically",
          "Power Query deletes Abuja's rows",
          "Power BI crashes immediately"
        ],
        "correctIndex": 0,
        "explanation": "Append matches strictly by exact case-sensitive column header spelling."
      }
    ]
  },
  "PBI_5": {
    "zeroAssumption": "The #1 mistake beginners make in Power BI is dumping ONE gigantic 40-column 'flat' Excel sheet straight into Power BI! Instead, world-class BI engineers organize data like a **Star**: ONE central **Fact Table** (`Fact_Sales` holding numbers & IDs) surrounded by crisp **Dimension Tables** (`Dim_Date`, `Dim_Product`, `Dim_Customer`, `Dim_Region`) that filter it!",
    "extraConcept": "Tell **Fact** and **Dimension** tables apart in 2 seconds with this simple rule:\n- **Fact Table (The 'Events & Numbers' — tall & narrow)**: Records business transactions (each sale, invoice, or shipment). Contains numeric metrics (`Revenue`, `Cost`, `Quantity`) + Foreign Key IDs (`Product_ID`, `Date`, `Region_ID`). Lots of rows, very few text columns!\n- **Dimension Table (The 'Who, What, Where, When' — short & wide)**: Lookup tables describing each unique entity ONCE (`Dim_Product`: Product_ID, Name, Category, Brand). Every Slicer, axis label, and chart legend MUST come from your Dimension tables — while every `SUM()` measure reads from your Fact table!",
    "workedExample": {
      "title": "Femi Shrinks a Laggy 90MB Flat Power BI Model Down to 12MB With a Clean Star Schema",
      "scenario": "Femi imported one giant 1.2-million-row flat sales table repeating full customer addresses, product descriptions, and regional manager names on every single row. Visuals took 9 seconds to update on every click.",
      "walkthrough": "Femi split the flat file into `Fact_Sales` (numeric columns + integer IDs) surrounded by `Dim_Date`, `Dim_Customer`, `Dim_Product`, and `Dim_Region` in Model View.",
      "result": "Model size dropped 86% (90MB -> 12MB), slicers responded instantaneously, and DAX formulas became half as long and far simpler to debug!"
    },
    "extraQuizzes": [
      {
        "q": "In a Power BI **Star Schema**, where should the fields you place on Slicers, Bar Chart Axes, and Matrix Row Headers come from?",
        "options": [
          "From your **Dimension Tables** (`Dim_Date`, `Dim_Product`, `Dim_Region`), while your aggregated DAX Measures calculate on your **Fact Table** (`Fact_Sales`)",
          "Only from the Fact Table",
          "From a separate Excel sheet",
          "From random unlinked tables"
        ],
        "correctIndex": 0,
        "explanation": "Dimensions filter; Facts measure. Following this rule makes DAX filter propagation predictable and effortless."
      },
      {
        "q": "Which of the following tables is a classic **Fact Table**?",
        "options": [
          "`Fact_Sales` (500,000 transaction rows with `Order_Date`, `Product_ID`, `Region_ID`, `Quantity`, `Revenue`, `Cost`)",
          "`Dim_Product` (80 unique products with Name, Category, and SKU)",
          "`Dim_Date` (365 unique calendar dates with Year, Quarter, Month)",
          "`Dim_Region` (6 unique Nigerian geopolitical zones)"
        ],
        "correctIndex": 0,
        "explanation": "Fact tables store recurring measurable events/transactions along with foreign keys linking out to Dimensions."
      },
      {
        "q": "Why should you hide Foreign Key columns (like `Fact_Sales[Product_ID]`) in Report View once your Star Schema relationships are wired?",
        "options": [
          "So report builders don't accidentally drag raw `Product_ID` onto a chart instead of `Dim_Product[Product_Name]` — keeping the Fields pane clean and foolproof",
          "Hiding a column deletes all its values",
          "Relationships break unless keys are visible",
          "Power BI requires hiding every numeric column"
        ],
        "correctIndex": 0,
        "explanation": "Hiding fact foreign keys prevents accidental filtering from the wrong side of a relationship."
      }
    ]
  },
  "PBI_6": {
    "zeroAssumption": "In Power BI's Model View, those thin lines connecting your tables have a `1` on one end, a `*` (Many) on the other, and a tiny **arrow** in the middle. That arrow is like a one-way traffic sign: **filters flow DOWNHILL from the `1` (Dimension) to the `*` (Fact), NEVER uphill!**",
    "extraConcept": "Master two critical Model View rules that prevent 90% of mysterious wrong Power BI numbers:\n1. **Always aim for `One-to-Many (1:*)`, Single-Direction Filtering**: Each unique `Product_ID` appears ONCE (`1`) in `Dim_Product` and MANY times (`*`) in `Fact_Sales`. Clicking `'Laptops'` on `Dim_Product` flows cleanly down the arrow to filter `Fact_Sales`!\n2. **Avoid Bi-Directional (`Both`) and Many-to-Many (`*:*`) shortcuts!** Beginners turn on `Cross filter direction = Both` to make slicers sync, unknowingly creating circular filter loops, ambiguity errors, and silently broken totals! Keep relationships Single-Direction (`1 -> *`) and use `CROSSFILTER()` inside a specific DAX measure only when truly needed.",
    "workedExample": {
      "title": "Sola Fixes a Identical-Repeating-Number Chart Caused by a Reversed/Missing Relationship",
      "scenario": "Sola dragged `Dim_Region[Region_Name]` onto a bar chart with `[Total Revenue]`, and every single region bar displayed the EXACT SAME Grand Total `₦79,800,000`!",
      "walkthrough": "Sola opened Model View and immediately spotted the problem: there was NO active relationship line (or the arrow pointed the wrong way!) between `Dim_Region` and `Fact_Sales`. Dragging `Dim_Region[Region_ID]` -> `Fact_Sales[Region_ID]` created a clean `1 -> *` single-direction link.",
      "result": "The instant the `1 -> *` relationship activated, every region bar snapped immediately to its true individual revenue!"
    },
    "extraQuizzes": [
      {
        "q": "Every single bar on your Power BI bar chart (`Dim_Product[Category]` vs `[Total Revenue]`) shows the EXACT SAME Grand Total number! What is the #1 most likely cause?",
        "options": [
          "There is a missing, inactive, or wrongly-directed relationship between `Dim_Product` and `Fact_Sales`, so the Category filter cannot flow to `Fact_Sales`",
          "Power BI cannot sum numbers over ₦1,000,000",
          "You forgot to turn on a JSON theme",
          "You need a 3D pie chart"
        ],
        "correctIndex": 0,
        "explanation": "Identical repeated Grand Totals across every category is the unmistakable signature of an unlinked or wrong-direction relationship!"
      },
      {
        "q": "In a `1 -> *` single-direction relationship from `Dim_Customer` (1) to `Fact_Sales` (*), which way do filters flow?",
        "options": [
          "From `Dim_Customer` (the `1` side) TO `Fact_Sales` (the `*` side)",
          "From `Fact_Sales` UP to `Dim_Customer`",
          "Neither direction",
          "Randomly depending on the day"
        ],
        "correctIndex": 0,
        "explanation": "Filters always travel in the direction of the arrow: Dimension (`1`) filters Fact (`*`)."
      },
      {
        "q": "Why do senior Power BI architects avoid setting relationship Cross-Filter Direction to **Both (Bi-Directional)** across a model?",
        "options": [
          "Bi-directional filters hurt performance, risk ambiguous filter paths between multiple Fact tables, and can silently distort totals",
          "Power BI Desktop does not allow single-direction relationships",
          "Bi-directional relationships delete Dimension tables",
          "Single-direction relationships don't work with Slicers"
        ],
        "correctIndex": 0,
        "explanation": "Clean Star Schemas rely on single-direction `1 -> *` filtering from shared Dimensions into one or more Fact tables."
      }
    ]
  },
  "PBI_7": {
    "zeroAssumption": "Why can't you just use the `Order_Date` column inside `Fact_Sales` for Year-to-Date (YTD) and Year-over-Year (YoY) reports? Because if your shop closed on Sundays or public holidays, `Fact_Sales` has MISSING calendar dates — and Power BI Time Intelligence breaks silently whenever a single day is missing!",
    "extraConcept": "Building a **Dedicated Date Table (`Dim_Date`)** is a 60-second mandatory ritual on EVERY Power BI project:\n1. Create a continuous unbroken calendar spanning full years (`Jan 1` through `Dec 31`) with `CALENDAR(DATE(2025,1,1), DATE(2027,12,31))` or `CALENDARAUTO()`.\n2. Add clean human columns: `Year`, `Quarter`, `Month Name` (`January`), `Month Number` (`1–12`).\n3. **Sort `Month Name` by `Month Number`** (Column Tools -> Sort by Column) — otherwise Power BI sorts months alphabetically: *April, August, December, February*!\n4. Click **Table Tools -> Mark as Date Table** and link `Dim_Date[Date]` (`1`) -> `Fact_Sales[Order_Date]` (`*`). Also turn OFF 'Auto Date/Time' in Options so Power BI stops bloating your file with hidden auto calendars!",
    "workedExample": {
      "title": "Damilola Fixes Alphabetical Months ('April, August, December') & Broken YoY Math",
      "scenario": "Damilola's 12-month line chart started with April, then August, then December — and `SAMEPERIODLASTYEAR()` threw blank values whenever a weekend had zero sales.",
      "walkthrough": "She generated a clean unbroken `Dim_Date` table covering Jan 1 to Dec 31, marked it as a Date Table, sorted `Month Name` by `Month Number`, and switched all visuals and DAX measures to `Dim_Date[Date]`.",
      "result": "Her chart snapped cleanly to `Jan -> Feb -> Mar ... Dec` and every YTD, QTD, and YoY growth measure worked flawlessly!"
    },
    "extraQuizzes": [
      {
        "q": "Your Power BI monthly column chart displays months in alphabetical order (`April, August, December, February...`). What 2-click fix puts them in true `Jan -> Dec` order?",
        "options": [
          "Select `Dim_Date[Month Name]` -> Column Tools -> **Sort by Column** -> pick `Dim_Date[Month Number]` (`1` to `12`)",
          "Rename January to `'A_January'`",
          "Change the chart to a Pie Chart",
          "Delete April and August"
        ],
        "correctIndex": 0,
        "explanation": "Sort by Column lets text labels (`Jan`, `Feb`, `Mar`) inherit true chronological order from their numeric helper column (`1`, `2`, `3`)."
      },
      {
        "q": "What strict requirement must a **Dedicated Date Table (`Dim_Date`)** meet for DAX Time Intelligence (`TOTALYTD`, `SAMEPERIODLASTYEAR`) to work reliably?",
        "options": [
          "One unique row per calendar day with ZERO gaps/missing days across full calendar years, linked `1 -> *` to your Fact table, and Marked as Date Table",
          "Only Mondays and Fridays included",
          "Dates stored as text strings",
          "Duplicate dates for busy sales days"
        ],
        "correctIndex": 0,
        "explanation": "Unbroken contiguous dates from Jan 1 to Dec 31 ensure shift functions like `SAMEPERIODLASTYEAR` always find exact matching windows."
      },
      {
        "q": "Why do Power BI pros recommend turning OFF Power BI's built-in **Auto Date/Time** setting?",
        "options": [
          "Auto Date/Time silently generates a hidden calendar table behind EVERY date column in your model, bloating file size and slowing refreshes",
          "Auto Date/Time deletes all dates from 2026",
          "It prevents charts from showing Naira symbols",
          "It disables Power Query"
        ],
        "correctIndex": 0,
        "explanation": "Replacing hidden auto-date tables with ONE shared `Dim_Date` keeps models slim and lets one Date slicer filter multiple Fact tables together!"
      }
    ]
  },
  "PBI_8": {
    "zeroAssumption": "Every Power BI learner asks this exact question on Week 2: *'Should I write a Calculated Column or a Measure?'* Memorize one golden rule and you will sound like a Microsoft Certified BI Architect: **Use Calculated Columns ONLY for row-level labels/buckets you want to put on a Slicer; use Measures for ALL numbers, totals, ratios, and KPIs!**",
    "extraConcept": "Look at WHY Measures crush Calculated Columns for business KPIs:\n- **Calculated Column**: Runs once at data refresh, evaluates **row by row (Row Context)**, and **physically stores every single result in RAM** — bloating large tables! Worse: if you build a Calculated Column for `Margin % = (Rev - Cost) / Rev` and drag it to a card, Power BI SUMS or AVERAGES row percentages — giving a **mathematically WRONG weighted margin**!\n- **Measure**: Uses **ZERO extra RAM**, recalculates dynamically on the fly under whatever Slicers/Filters are clicked (**Filter Context**), and computes true weighted corporate ratios cleanly (`DIVIDE([Gross Profit], [Total Revenue])`)!",
    "workedExample": {
      "title": "Uche Catches a 9% Profit Margin Error Caused by Averaging a Calculated Column",
      "scenario": "A junior analyst created a Calculated Column `Row_Margin = (Rev - Cost)/Rev` and dragged `Average of Row_Margin` onto a KPI card: it showed `46.5%`, while Finance's audited P&L proved true company margin was `37.4%`!",
      "walkthrough": "Tiny ₦5,000 accessories had 60% margins while massive ₦5,000,000 enterprise deals had 35% margins — averaging the column gave every tiny row equal weight! Uche replaced it with a true DAX Measure: `Profit Margin % = DIVIDE([Gross Profit], [Total Revenue], 0)`.",
      "result": "The KPI card snapped straight to the audited `37.4%` — matching Finance's books across every single slice of the dashboard!"
    },
    "extraQuizzes": [
      {
        "q": "Why MUST `Gross Profit Margin %` ALWAYS be written as a **DAX Measure** (`DIVIDE(SUM(Profit), SUM(Revenue))`) rather than a Calculated Column?",
        "options": [
          "A Measure computes the true weighted ratio-of-sums dynamically for ANY slicer filter, whereas averaging a Calculated Column gives mathematically wrong unweighted percentages!",
          "Calculated Columns cannot divide two numbers",
          "Measures take up 10× more RAM than Calculated Columns",
          "Power BI forbids percentages inside Calculated Columns"
        ],
        "correctIndex": 0,
        "explanation": "Ratios and percentages can NEVER be summed or blindly averaged across rows — always compute `SUM(Numerator) / SUM(Denominator)` in a Measure!"
      },
      {
        "q": "When IS a **Calculated Column** (or Power Query custom column) the exact right tool?",
        "options": [
          "When you need a static row-level category label to place on a Slicer, Legend, or Axis (e.g., `Price Tier = 'High' / 'Medium' / 'Low'`)",
          "When calculating Year-over-Year revenue growth",
          "When summing total sales",
          "When calculating % of Grand Total"
        ],
        "correctIndex": 0,
        "explanation": "If you need to slice or group BY the result, you need a column (preferably built in Power Query!); if you need to aggregate a KPI, you need a Measure!"
      },
      {
        "q": "How much extra permanent RAM does storing a brand-new **DAX Measure** consume inside your Power BI data model?",
        "options": [
          "Virtually ZERO RAM — Measures are just tiny formula definitions evaluated at query time only for the visuals currently on screen",
          "100 MB per Measure",
          "Double the size of `Fact_Sales`",
          "It duplicates every row in the Fact table"
        ],
        "correctIndex": 0,
        "explanation": "Measures keep your VertiPaq model lean, fast, and responsive even with hundreds of business KPIs."
      }
    ]
  },
  "PBI_9": {
    "zeroAssumption": "Writing your very first real **DAX Measures** feels just like writing clean Excel formulas (`SUM`, `DISTINCTCOUNT`, `DIVIDE`) — except you write them ONCE in a dedicated `_Measures` table and reuse them across every single chart in your entire report!",
    "extraConcept": "Build 3 professional DAX habits right from Measure #1:\n1. **Always write Explicit Measures** (`Total Revenue = SUM(Fact_Sales[Revenue])`) instead of dragging raw columns into visuals ('Implicit Measures') — Explicit Measures stay reusable inside future DAX formulas like `[YoY Growth %]`!\n2. **ALWAYS use `DIVIDE(numerator, denominator, 0)` instead of `/`!** Why? If a filtered slice has `0` revenue, `A / B` displays an ugly `Infinity` or `NaN` on your executive card, whereas `DIVIDE(A, B, 0)` cleanly returns `0` (or `BLANK()`) — and is faster than `IF(B=0, 0, A/B)`!\n3. **Use `DISTINCTCOUNT(Fact_Sales[Customer_ID])`** for unique buyers (never `COUNTROWS` when one customer buys 4 times!).",
    "workedExample": {
      "title": "Ireti Builds a Clean `_Measures` Folder and Eliminates `Infinity` KPI Errors",
      "scenario": "Whenever an executive filtered Ireti's dashboard to a newly opened branch with ₦0 sales in Q1, her `Margin % = [Profit] / [Revenue]` card displayed an embarrassing `Infinity`!",
      "walkthrough": "Ireti created a dedicated `_Measures` home table (via Enter Data), organized base measures (`Total Revenue`, `Total Cost`, `Gross Profit`, `Unique Customers`), and replaced `/` with `DIVIDE([Gross Profit], [Total Revenue], 0)`.",
      "result": "Every single empty filter slice now showed clean `0.0%` instead of `Infinity`, and teammates found every KPI neatly in one folder at the top of the Fields list."
    },
    "extraQuizzes": [
      {
        "q": "Why do Power BI specialists ALWAYS write `DIVIDE([Gross Profit], [Total Revenue], 0)` instead of `[Gross Profit] / [Total Revenue]`?",
        "options": [
          "`DIVIDE()` safely handles divide-by-zero slices by returning `0` (or `BLANK()`) instead of breaking executive KPI cards with `Infinity` or errors",
          "`/` is invalid syntax in DAX",
          "`DIVIDE()` multiplies by 100 automatically",
          "`DIVIDE()` works only on Date tables"
        ],
        "correctIndex": 0,
        "explanation": "Safe division is one of the simplest, highest-polish DAX habits you can adopt."
      },
      {
        "q": "Why should you create an explicit measure `Total Revenue = SUM(Fact_Sales[Revenue])` instead of simply dragging the raw `Revenue` column onto a visual?",
        "options": [
          "Explicit measures can be formatted once, referenced inside advanced measures (`CALCULATE`, `YoY %`, `Margin %`), and stay 100% consistent across every page",
          "Dragging raw columns deletes the column",
          "Explicit measures automatically build a Star Schema",
          "Power BI forbids dragging numeric columns"
        ],
        "correctIndex": 0,
        "explanation": "Measure branching (building complex KPIs cleanly on top of base Explicit Measures) is the heart of scalable DAX."
      },
      {
        "q": "In a `Fact_Sales` table with 500 invoice rows placed by 180 returning customers, which DAX measure counts unique active buyers?",
        "options": [
          "`Unique Customers = DISTINCTCOUNT(Fact_Sales[Customer_ID])`",
          "`COUNTROWS(Fact_Sales)`",
          "`SUM(Fact_Sales[Customer_ID])`",
          "`AVERAGE(Fact_Sales[Customer_ID])`"
        ],
        "correctIndex": 0,
        "explanation": "`DISTINCTCOUNT` deduplicates customer IDs within the active filter context, giving exact unique customer reach."
      }
    ]
  },
  "PBI_10": {
    "zeroAssumption": "Suppose `Fact_Sales` has `Quantity` and `Unit_Price` columns, but NO `Revenue` column! If you try `SUM(Quantity) * SUM(Unit_Price)`, you will get a wildly wrong, astronomical number (multiplying ALL quantities by ALL prices combined!). **`SUMX()`** solves this cleanly by multiplying row-by-row first, then summing!",
    "extraConcept": "Think of the **`X`** at the end of `SUMX`, `AVERAGEX`, `MINX`, `MAXX` as standing for **'eXpress row-by-row iterator'**:\n```dax\nTotal Revenue = SUMX(\n    Fact_Sales,\n    Fact_Sales[Quantity] * Fact_Sales[Unit_Price]\n)\n```\nWatch what happens under the hood: Step 1 — `SUMX` walks through `Fact_Sales` one row at a time (**Row Context**), multiplying `Quantity × Unit_Price` in memory without ever saving a bloated Calculated Column to RAM! Step 2 — Once every row finishes, `SUMX` adds all those temporary products together into one spotless total!\n\nEven better: `AVERAGEX(VALUES(Dim_Date[Month]), [Total Revenue])` lets you calculate **Average Monthly Revenue** cleanly in 1 line!",
    "workedExample": {
      "title": "Bamidele Saves 40MB of Model Memory by Replacing 3 Calculated Columns With SUMX",
      "scenario": "Bamidele had 2 million order line-items with `Qty`, `Unit_Price`, and `Discount_Pct`. Adding 3 physical Calculated Columns (`Gross`, `Discount_Amt`, `Net_Rev`) bloated his Power BI file by 40MB.",
      "walkthrough": "He deleted all 3 Calculated Columns and wrote ONE clean iterator measure: `Net Revenue = SUMX(Fact_Sales, Fact_Sales[Qty] * Fact_Sales[Unit_Price] * (1 - Fact_Sales[Discount_Pct]))`.",
      "result": "The workbook shrank by 40MB, refreshed twice as fast, and calculated exact net revenue on every single slicer combination!"
    },
    "extraQuizzes": [
      {
        "q": "Row 1 sold `2` units at `₦100`, and Row 2 sold `3` units at `₦200` (true total = `₦200 + ₦600 = ₦800`). What wrong number does `SUM(Qty) * SUM(Price)` return vs `SUMX(Sales, Sales[Qty] * Sales[Price])`?",
        "options": [
          "`SUM(Qty) * SUM(Price)` returns `5 × 300 = ₦1,500` (WRONG!), while `SUMX` multiplies row-by-row and returns exact `₦800`!",
          "Both return `₦800`",
          "`SUMX` returns `₦1,500`",
          "Both return `₦300`"
        ],
        "correctIndex": 0,
        "explanation": "Multiplying sums mixes prices across unrelated rows; `SUMX` evaluates `Qty × Price` inside each row before summing."
      },
      {
        "q": "What does `AVERAGEX(VALUES(Dim_Region[Region]), [Total Revenue])` calculate?",
        "options": [
          "Average revenue PER REGION (it computes `[Total Revenue]` for each unique region, then averages those regional totals!)",
          "Average of every single individual invoice row",
          "Total revenue summed across all regions",
          "Count of regions"
        ],
        "correctIndex": 0,
        "explanation": "Iterating over a Dimension table with `AVERAGEX(VALUES(...), [Measure])` unlocks clean executive benchmarks like Average Daily or Regional Sales."
      },
      {
        "q": "What kind of evaluation context does an iterator function (`SUMX`, `AVERAGEX`) create over its first-argument table?",
        "options": [
          "Row Context (processing the specified table one row at a time before aggregating the results)",
          "Only Slicer Context",
          "Page Theme Context",
          "SQL Index Context"
        ],
        "correctIndex": 0,
        "explanation": "Knowing Row Context (iterators & calculated columns) vs Filter Context (visuals & `CALCULATE`) is the master key to all of DAX."
      }
    ]
  },
  "PBI_11": {
    "zeroAssumption": "If you learn ONLY ONE function in all of DAX, make it **`CALCULATE()`**! `CALCULATE(expression, filter1, filter2, ...)` is literally the boss of Power BI — the ONLY function in DAX that can **add, overwrite, or remove filters** on the fly!",
    "extraConcept": "Look at how clean and readable `CALCULATE()` is in action:\n```dax\nLagos Revenue = CALCULATE(\n    [Total Revenue],\n    Dim_Region[Region] = \"Lagos\"\n)\n```\nNotice what happens if a manager puts `Dim_Region[Region]` on a table visual alongside `[Lagos Revenue]`: `CALCULATE()` **OVERWRITES** the visual's row filter (`Abuja`, `Kano`, `Enugu`) with `\"Lagos\"`! Want to respect the user's existing slicer instead of overwriting it? Wrap the filter in **`KEEPFILTERS(Dim_Region[Region] = \"Lagos\")`** so non-Lagos rows cleanly show BLANK instead of repeating Lagos's number!\n\nThink of `CALCULATE()` as Excel's `SUMIFS` on rocket fuel — because it works on *any* measure (`[Profit Margin %]`, `[Unique Customers]`, `[YoY Growth %]`), not just plain `SUM`!",
    "workedExample": {
      "title": "Kola Builds Side-by-Side Online vs Retail KPI Comparison Cards With CALCULATE()",
      "scenario": "Executives wanted to see `Enterprise Revenue`, `Online Portal Revenue`, and `Enterprise Share %` side-by-side in a single executive summary table without clicking Slicers back and forth.",
      "walkthrough": "Kola wrote `Enterprise Rev = CALCULATE([Total Revenue], Dim_Division[Division] = \"Enterprise\")` and `Enterprise Share % = DIVIDE([Enterprise Rev], [Total Revenue], 0)`.",
      "result": "One clean scorecard immediately displayed total revenue alongside Enterprise's exact ₦ value and % share across every single quarter!"
    },
    "extraQuizzes": [
      {
        "q": "What unique superpower makes `CALCULATE()` the single most important function in DAX?",
        "options": [
          "It is the ONLY DAX function that modifies Filter Context (adding, overwriting, or clearing filters before evaluating any measure)",
          "It is the only function that can add two numbers",
          "It replaces Power Query completely",
          "It changes chart colors to green"
        ],
        "correctIndex": 0,
        "explanation": "Nearly every advanced BI KPI — segment shares, YTD, YoY growth, and dynamic benchmarks — runs through `CALCULATE()`."
      },
      {
        "q": "What happens when you write `CALCULATE([Total Revenue], Dim_Region[Region] = \"Lagos\")` inside a table visual grouped by `Dim_Region[Region]`?",
        "options": [
          "`CALCULATE` overwrites the row's Region filter with `\"Lagos\"`, so every row (Abuja, Kano, Enugu) shows Lagos's revenue — wrap in `KEEPFILTERS(...)` if you want ONLY the Lagos row to show a value!",
          "It shows zero for every row",
          "It deletes Abuja from the table",
          "It throws a syntax error"
        ],
        "correctIndex": 0,
        "explanation": "Understanding overwrite behavior vs `KEEPFILTERS()` separates true DAX pros from people confused by repeated numbers."
      },
      {
        "q": "Inside `CALCULATE([Total Revenue], Dim_Region[Region] = \"Lagos\", Fact_Sales[Status] = \"Paid\")`, how are multiple comma-separated filters combined?",
        "options": [
          "With logical **AND** (BOTH `Region = \"Lagos\"` AND `Status = \"Paid\"` must be true simultaneously)",
          "With logical **OR**",
          "Only the first filter runs",
          "Only the last filter runs"
        ],
        "correctIndex": 0,
        "explanation": "Comma-separated filter arguments inside `CALCULATE()` intersect with `AND` logic (use `||` or `IN { ... }` for `OR`)."
      }
    ]
  },
  "PBI_12": {
    "zeroAssumption": "How do you calculate **'% of Total Revenue'** for every Sales Channel when each row of your table is already filtered to ONE single channel? You tell `CALCULATE()` to temporarily **erase** that channel filter in the denominator using **`ALL()` or `ALLSELECTED()`**!",
    "extraConcept": "Know the exact difference between **`ALL()`** and **`ALLSELECTED()`** — this is one of the top 3 Power BI job interview questions worldwide:\n- **`ALL(Dim_Channel)`** ignores EVERY filter on Channel (even external Slicers!), so `% of Grand Total` always divides by 100% of all channels combined!\n- **`ALLSELECTED(Dim_Channel)`** removes ONLY the inner chart/row filter while **RESPECTING the user's external Slicer**! So if a boss selects ONLY `Direct Sales` and `Online Portal` in a Slicer, `% of Selected Total` neatly sums up to **100.0%** across those two chosen channels instead of 64%!\n```dax\n% of Selected Revenue = DIVIDE(\n    [Total Revenue],\n    CALCULATE([Total Revenue], ALLSELECTED(Dim_Channel)),\n    0\n)\n```",
    "workedExample": {
      "title": "Miriam Fixes Broken Slicer Percentages by Switching ALL() to ALLSELECTED()",
      "scenario": "When Miriam's director selected ONLY Lagos and Abuja in the Region Slicer, her `% Share` column showed `38%` and `24%` (adding up to `62%` instead of `100%`!), confusing the meeting.",
      "walkthrough": "Miriam switched the denominator from `ALL(Dim_Region)` to `ALLSELECTED(Dim_Region)`.",
      "result": "Now whenever any subset of regions is clicked in the Slicer, the visible shares always sum cleanly to `100.0%` (`61.3%` Lagos vs `38.7%` Abuja)!"
    },
    "extraQuizzes": [
      {
        "q": "Your manager filters a Region Slicer to `Lagos` and `Abuja` only, and wants the `% Share` column in the table to sum cleanly to **100%** across those two selected regions. Which function goes inside your denominator's `CALCULATE()`?",
        "options": [
          "`ALLSELECTED(Dim_Region)` (respects external Slicers while clearing the inner table row filter!)",
          "`ALL(Dim_Region)` (ignores the Slicer and divides by all regions nationwide)",
          "`SUMX(Dim_Region)`",
          "`DISTINCTCOUNT(Dim_Region)`"
        ],
        "correctIndex": 0,
        "explanation": "`ALLSELECTED()` dynamically recalculates the 100% denominator to match whatever subset the viewer sliced."
      },
      {
        "q": "When SHOULD you use `ALL(Dim_Region)` (or `REMOVEFILTERS(Dim_Region)`) instead of `ALLSELECTED()`?",
        "options": [
          "When you want each region's true fixed **% of Nationwide Company Total** even when a user filters down to a single region!",
          "Never — `ALL()` is useless",
          "Only when creating a Date table",
          "Only when exporting to CSV"
        ],
        "correctIndex": 0,
        "explanation": "`ALL()` / `REMOVEFILTERS()` anchors the denominator permanently to the entire company regardless of slicer clicks."
      },
      {
        "q": "What is `REMOVEFILTERS(Dim_Channel)` in modern DAX?",
        "options": [
          "A clearer, self-documenting synonym for using `ALL(Dim_Channel)` as a filter-clearing modifier inside `CALCULATE()`",
          "A button that deletes Slicers from the report page",
          "A Power Query step",
          "A function that removes rows from Excel"
        ],
        "correctIndex": 0,
        "explanation": "`REMOVEFILTERS()` makes your DAX intent crystal clear to teammates reading your code."
      }
    ]
  },
  "PBI_13": {
    "zeroAssumption": "Every CFO asks two questions in the first 30 seconds of a financial review: *'What did we sell THIS month, and what is our cumulative **Year-to-Date (YTD)** total since January 1st?'* With a properly Marked `Dim_Date` table, DAX gives you YTD in ONE clean line!",
    "extraConcept": "Look how clean **Time Intelligence YTD** is:\n```dax\nRevenue YTD = TOTALYTD([Total Revenue], Dim_Date[Date])\n```\n(Under the hood, `TOTALYTD` is simply shorthand for `CALCULATE([Total Revenue], DATESYTD(Dim_Date[Date]))`!) Notice how it automatically accumulates `Jan -> Jan+Feb -> Jan+Feb+Mar ... -> Dec` AND automatically **resets cleanly back to zero on January 1st of the next year**! Need a Nigerian or UK **Fiscal Year** ending March 31 instead of Dec 31? Just pass the optional 3rd parameter: `TOTALYTD([Total Revenue], Dim_Date[Date], \"03/31\")`!",
    "workedExample": {
      "title": "Tunde Builds an Automated Cumulative Fiscal-Year Scorecard in 1 Line of DAX",
      "scenario": "Every month-end, Tunde manually added up running January-to-Current-Month totals in Excel and constantly forgot to reset the running formula every new fiscal year.",
      "walkthrough": "He wrote `Revenue YTD = TOTALYTD([Total Revenue], Dim_Date[Date])` and plotted Monthly Revenue (bars) alongside Revenue YTD (smooth line) on a Combo Chart.",
      "result": "Leadership tracked both monthly spikes and cumulative progress toward the ₦100M annual target on one single crystal-clear visual."
    },
    "extraQuizzes": [
      {
        "q": "What does `TOTALYTD([Total Revenue], Dim_Date[Date])` automatically do when a line chart crosses from December 2025 into January 2026?",
        "options": [
          "It automatically resets the running cumulative total back to zero on January 1, 2026 and starts accumulating 2026 fresh!",
          "It keeps adding 2025 and 2026 together forever",
          "It throws an error on January 1",
          "It deletes 2025 from the model"
        ],
        "correctIndex": 0,
        "explanation": "`TOTALYTD` / `DATESYTD` scopes accumulation strictly within each calendar (or configured fiscal) year."
      },
      {
        "q": "Which date column MUST you pass inside `TOTALYTD([Total Revenue], ...)`?",
        "options": [
          "`Dim_Date[Date]` from your continuous, unbroken Dedicated Date Table (Marked as Date Table)",
          "`Fact_Sales[Order_Date]` (which may have missing weekend dates)",
          "`Dim_Date[Month Name]` (text)",
          "`Dim_Region[Region]`"
        ],
        "correctIndex": 0,
        "explanation": "Time intelligence functions require the contiguous date column of your Marked Date Table."
      },
      {
        "q": "If your company's Fiscal Year ends on **June 30** instead of December 31, how do you adjust `TOTALYTD()`?",
        "options": [
          "Pass the year-end date as the optional 3rd parameter: `TOTALYTD([Total Revenue], Dim_Date[Date], \"06/30\")`",
          "Delete July through December from `Dim_Date`",
          "You cannot do fiscal years in Power BI",
          "Multiply `[Total Revenue]` by `0.5`"
        ],
        "correctIndex": 0,
        "explanation": "The optional `year_end_date` parameter adapts YTD cleanly to any corporate or government fiscal calendar worldwide."
      }
    ]
  },
  "PBI_14": {
    "zeroAssumption": "Knowing you sold ₦28M in Q4 sounds exciting — until someone asks, *'Wait, didn't we sell ₦31M in Q4 LAST YEAR?!'* **Prior Year (PY) & Year-over-Year (YoY %) Growth** compare every month or quarter directly against the exact same period 12 months ago — automatically!",
    "extraConcept": "Watch how cleanly **Measure Branching** builds Executive YoY Growth in 3 tiny reusable steps:\n```dax\nRevenue PY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(Dim_Date[Date]))\nRevenue YoY Diff = [Total Revenue] - [Revenue PY]\nRevenue YoY % = DIVIDE([Revenue YoY Diff], [Revenue PY])\n```\nWhy leave the 3rd argument of `DIVIDE()` empty (so it returns `BLANK()` instead of `0%`) when `Revenue PY` is missing in your very first year of business? Because showing `BLANK` hides nonsensical '0% growth' bars in Year 1 when there was no prior year to compare against! Also know `DATEADD(Dim_Date[Date], -1, MONTH)` for smooth **Month-over-Month (MoM %)** comparisons!",
    "workedExample": {
      "title": "Folake Exposes a Hidden Seasonal Illusion Using YoY % Instead of MoM %",
      "scenario": "Every January, retail sales dropped 22% compared to festive December (`MoM = -22%`), making new managers panic that the business was failing.",
      "walkthrough": "Folake added `Revenue PY` (`SAMEPERIODLASTYEAR`) and `Revenue YoY %` side-by-side — revealing that January 2026 was actually **+19.4% HIGHER than January 2025**!",
      "result": "Comparing apples-to-apples seasons with YoY % eliminated annual January panic and gave leadership honest growth clarity."
    },
    "extraQuizzes": [
      {
        "q": "Which DAX Time Intelligence pattern shifts the current date filter (whether a Month, Quarter, or Year) backward by exactly 1 year?",
        "options": [
          "`CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(Dim_Date[Date]))` (or `DATEADD(Dim_Date[Date], -1, YEAR)`)",
          "`SUM(Fact_Sales[Revenue]) - 365`",
          "`TOTALYTD([Total Revenue], Dim_Date[Date])`",
          "`ALL(Dim_Date)`"
        ],
        "correctIndex": 0,
        "explanation": "`SAMEPERIODLASTYEAR` works seamlessly at Day, Month, Quarter, and Year granularity automatically."
      },
      {
        "q": "Why is **Year-over-Year (YoY %)** often much more reliable than **Month-over-Month (MoM %)** in seasonal businesses like retail, tourism, or education?",
        "options": [
          "YoY compares December to last December (holding holiday/seasonal spikes equal), whereas MoM compares festive December directly against quiet January",
          "MoM cannot be computed in DAX",
          "YoY is always a positive number",
          "MoM ignores Revenue"
        ],
        "correctIndex": 0,
        "explanation": "YoY strips out recurring seasonal calendar swings so true underlying growth stands out clearly."
      },
      {
        "q": "How do you compute **Prior Month Revenue** cleanly in DAX so you can track Month-over-Month momentum?",
        "options": [
          "`CALCULATE([Total Revenue], DATEADD(Dim_Date[Date], -1, MONTH))` (or `PREVIOUSMONTH(Dim_Date[Date])`)",
          "`[Total Revenue] / 12`",
          "`SAMEPERIODLASTYEAR(Dim_Date[Date])`",
          "`ALLSELECTED(Dim_Date)`"
        ],
        "correctIndex": 0,
        "explanation": "`DATEADD(Dim_Date[Date], -1, MONTH)` shifts any active selection backward by exactly one month."
      }
    ]
  },
  "PBI_15": {
    "zeroAssumption": "Writing long nested DAX formulas with repeating `[Total Revenue]` calls 4 times in one equation is slow AND hard to read! **`VAR` and `RETURN`** let you name each intermediate step cleanly — making your DAX run **faster** AND read like clear everyday language!",
    "extraConcept": "Look at how crystal-clear `VAR / RETURN` makes a YoY Growth or **90-Day Rolling Average** measure:\n```dax\nRevenue YoY % =\nVAR CurrentRev = [Total Revenue]\nVAR PriorRev   = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(Dim_Date[Date]))\nRETURN\n    IF(NOT ISBLANK(CurrentRev) && NOT ISBLANK(PriorRev),\n       DIVIDE(CurrentRev - PriorRev, PriorRev))\n```\nTwo huge perks of `VAR`: (1) **Performance**: Each variable is evaluated ONLY ONCE and cached in memory — even if you reuse `PriorRev` three times inside `RETURN`! (2) **Easy Debugging**: Need to verify `PriorRev`? Temporarily change `RETURN PriorRev` to inspect it directly on a card! Pair `VAR` with `DATESINPERIOD(Dim_Date[Date], MAX(Dim_Date[Date]), -3, MONTH)` to build smooth **3-Month Rolling Averages** that calm noisy daily spikes!",
    "workedExample": {
      "title": "Derrick Speeds Up a Sluggish Matrix Visual 3× Using VAR Caching + 3-Month Rolling Trend",
      "scenario": "Derrick's complex variance measure called `[Revenue PY]` four separate times inside nested `IF`s, causing a 200-row matrix to lag for 4 seconds on every scroll.",
      "walkthrough": "He refactored the measure using `VAR CurrentRev = ...` and `VAR PriorRev = ...` (evaluated once!) and added a smooth 3-Month Rolling Average using `DATESINPERIOD`.",
      "result": "Matrix render time dropped below 1 second, and executives loved the smooth rolling trendline showing true underlying momentum."
    },
    "extraQuizzes": [
      {
        "q": "What are the TWO biggest advantages of using `VAR` and `RETURN` inside complex DAX measures?",
        "options": [
          "1) Better performance (each variable calculates ONCE and is reused) and 2) Much cleaner readability & step-by-step debugging",
          "It lets you skip building a Star Schema",
          "It automatically turns tables into Pie Charts",
          "Variables dynamically recalculate to a different value inside `CALCULATE`"
        ],
        "correctIndex": 0,
        "explanation": "Variables are evaluated ONCE in their defining filter context, cutting duplicate engine scans and clarifying complex logic."
      },
      {
        "q": "Watch this senior DAX gotcha: if you store `VAR Rev = [Total Revenue]` BEFORE `CALCULATE(Rev, Dim_Region[Region] = \"Lagos\")`, does `CALCULATE` change `Rev`?",
        "options": [
          "NO! A `VAR` is frozen as a constant value at the moment it is declared — put `[Total Revenue]` (NOT `Rev`) inside `CALCULATE()`!",
          "Yes, `CALCULATE` always recalculates every `VAR` above it",
          "DAX forbids `VAR` and `CALCULATE` in the same measure",
          "It returns `0`"
        ],
        "correctIndex": 0,
        "explanation": "Remembering that DAX variables are immutable constants prevents one of the sneakiest bugs in advanced DAX!"
      },
      {
        "q": "Which DAX function builds a sliding 3-Month or 90-Day window ending on the latest visible date for a smooth **Rolling Average**?",
        "options": [
          "`DATESINPERIOD(Dim_Date[Date], MAX(Dim_Date[Date]), -3, MONTH)`",
          "`TOTALYTD(Dim_Date[Date])`",
          "`DISTINCTCOUNT(Dim_Date[Date])`",
          "`ALL(Dim_Region)`"
        ],
        "correctIndex": 0,
        "explanation": "`DATESINPERIOD(dateCol, startDate, -N, interval)` cleanly defines moving rolling windows for trend smoothing."
      }
    ]
  },
  "PBI_16": {
    "zeroAssumption": "Every sales director loves a live leaderboard: *'Who are our Top 5 Products right now in Lagos?'* **`RANKX()`** ranks every product dynamically in real time as Slicers change — without ever needing manual sorting!",
    "extraConcept": "Avoid the #1 beginner mistake that makes EVERY row show Rank `1` in `RANKX()`:\n```dax\nProduct Rank =\nIF(\n    HASONEVALUE(Dim_Product[Product_Name]),\n    RANKX(\n        ALLSELECTED(Dim_Product[Product_Name]),\n        [Total Revenue],\n        ,\n        DESC,\n        DENSE\n    )\n)\n```\nWhy MUST you wrap the first argument inside **`ALLSELECTED(Dim_Product[Product_Name])`**? Because on a single table row (say `'Vitamin C'`), the row's own filter hides every other product — ranking `'Vitamin C'` against ONLY itself always gives Rank `1`! Clearing the row filter with `ALLSELECTED()` lets `'Vitamin C'` compete fairly against ALL visible products — and `HASONEVALUE()` hides a silly Rank `1` on the Grand Total row!",
    "workedExample": {
      "title": "Adaeze Builds a Dynamic 'Top 5 Products' Board That Adapts to Every Regional Slicer",
      "scenario": "Adaeze initially wrote `RANKX(Dim_Product, [Total Revenue])` without `ALLSELECTED()`, and every single product in her table displayed Rank `1`!",
      "walkthrough": "She wrapped the table argument in `ALLSELECTED(Dim_Product[Product_Name])`, guarded the Total row with `HASONEVALUE()`, and used `DENSE` so ties didn't skip rank numbers.",
      "result": "Clicking `Lagos`, `Abuja`, or `Q4` instantly re-ranked all products live with crisp `1, 2, 3, 4, 5` badges and zero fake rank on the Grand Total row."
    },
    "extraQuizzes": [
      {
        "q": "You write `RANKX(Dim_Product, [Total Revenue])` in a Product table visual and EVERY SINGLE product shows Rank `1`! Why?",
        "options": [
          "Each table row filters `Dim_Product` down to just 1 product, so it ranks against ONLY itself — wrap the 1st argument in `ALLSELECTED(Dim_Product[Product_Name])`!",
          "Every product has identical revenue",
          "`RANKX` only returns `1`",
          "You forgot `ASC`"
        ],
        "correctIndex": 0,
        "explanation": "Passing `ALL()` or `ALLSELECTED()` as the first argument of `RANKX()` exposes the full peer list needed for real ranking."
      },
      {
        "q": "Why do pros wrap `RANKX()` inside `IF(HASONEVALUE(Dim_Product[Product_Name]), ...)`?",
        "options": [
          "So the bottom **Grand Total** row cleanly shows BLANK instead of displaying a confusing `Rank = 1` next to the company total!",
          "To make `RANKX` sort ascending",
          "Because `RANKX` crashes without `HASONEVALUE`",
          "To delete the #1 product"
        ],
        "correctIndex": 0,
        "explanation": "A Grand Total row isn't a single product — returning `BLANK()` on totals keeps executive leaderboards spotless."
      },
      {
        "q": "How does Power BI's built-in visual **Top N Filter** compare to a `RANKX()` measure?",
        "options": [
          "Visual Top N Filter quickly keeps only the Top 5 bars in one chart; a `RANKX()` measure also lets you display explicit `#1, #2, #3` rank columns and drive conditional formatting or 'Top 5 vs Others' logic",
          "Visual Top N Filter deletes rows from Power Query",
          "`RANKX` cannot filter Top 5",
          "They cannot be used in the same report"
        ],
        "correctIndex": 0,
        "explanation": "Use visual Top N filters for quick Top-5 charts and `RANKX()` whenever you need visible rank numbers or dynamic tiering."
      }
    ]
  },
  "PBI_17": {
    "zeroAssumption": "Power BI gives you 30+ chart icons — and beginners often try to squeeze 8 different fancy visuals onto one page! Senior BI designers stick to **5 crisp, universally understood visuals** and ruthlessly strip away every pixel of chart junk.",
    "extraConcept": "Match the exact right visual to the business question every single time:\n- **Single Big Metric** -> **KPI Card** (with vs-Target or YoY subtitle).\n- **Compare Categories (Cities, Channels, Products)** -> **Clustered Bar Chart** (horizontal bars sorted largest-to-smallest — NEVER a 10-slice Pie Chart!).\n- **Trend Over Time (Jan -> Dec)** -> **Line Chart** (or Area Chart).\n- **Two Different Scales Together (Revenue ₦ + Margin %)** -> **Line and Clustered Column Combo Chart**.\n- **Exact Multi-Metric Drilldown** -> **Clean Matrix** with subtle Data Bars or conditional icons.\n\nApply the **30-Second Declutter Pass** to every visual: turn off redundant Axis Titles when the Chart Title already says 'Revenue by Region (₦)', use direct Data Labels instead of cluttered gridlines, and keep at most 4–6 visuals per page!",
    "workedExample": {
      "title": "Nkem Redesigns a 12-Visual Cluttered Report Page Into a Crisp 5-Visual Executive Story",
      "scenario": "A cluttered Sales Overview page packed 3 pie charts, 2 gauges, 4 tables, and 3 bar charts onto one 16:9 canvas. Executives complained it gave them a headache.",
      "walkthrough": "Nkem kept ONLY 4 clean KPI cards across the top, 1 Horizontal Bar Chart (Revenue by Channel), 1 12-Month Line Chart (Actual vs Prior Year), and 1 clean Regional Matrix — with generous whitespace and clear action titles.",
      "result": "Executive weekly report opens jumped 3× because leaders could read the entire business narrative in 5 seconds flat."
    },
    "extraQuizzes": [
      {
        "q": "Why do data visualization specialists warn against using **Pie Charts or Donut Charts** when comparing 7 different Sales Channels?",
        "options": [
          "Human eyes are terrible at comparing subtle slice angles and areas — a sorted Horizontal Bar Chart communicates exact rank and size gaps 5× faster and more accurately",
          "Power BI cannot draw more than 3 pie slices",
          "Pie charts break DAX formulas",
          "Bar charts cannot show percentages"
        ],
        "correctIndex": 0,
        "explanation": "Reserve Donut/Pie charts strictly for simple 2-or-3-part shares (e.g., Paid vs Pending); use sorted Bar Charts for 4+ categories."
      },
      {
        "q": "You want to display **Monthly Revenue (₦ Millions)** and **Gross Profit Margin (%)** on the exact same 12-month visual. Which visual fits cleanly?",
        "options": [
          "Line and Clustered Column Chart (Columns = Revenue on left axis, Line = Margin % on secondary right axis)",
          "A single Pie Chart",
          "A single Card visual",
          "A Treemap"
        ],
        "correctIndex": 0,
        "explanation": "Combo charts gracefully combine a volume metric (bars) with a percentage/rate metric (line) over time."
      },
      {
        "q": "How many core visuals (excluding KPI cards and Slicers) fit comfortably on one clean 16:9 Power BI Executive page?",
        "options": [
          "3 to 5 focused visuals with generous whitespace so every chart breathes and reads clearly",
          "15 to 20 cramped tiny charts",
          "Only 1 giant 40-column raw table",
          "Zero visuals — only paragraphs of text"
        ],
        "correctIndex": 0,
        "explanation": "Clean whitespace and focus turn overwhelming dashboards into executive decision engines."
      }
    ]
  },
  "PBI_18": {
    "zeroAssumption": "Out of the box, clicking a bar in Power BI **Cross-Highlights** neighboring bar charts (fading unselected slices) — which often makes tiny slices impossible to read! Two clicks in **Format -> Edit Interactions** switches that to crisp **Cross-Filtering** AND lets you sync Slicers smoothly across every page!",
    "extraConcept": "Know these 2 high-polish interaction controls:\n1. **Edit Interactions (Filter vs Highlight vs None)**: Click a chart -> Format tab -> **Edit Interactions**. Now tiny icons appear over every other visual! Switch bar charts from Highlight to **Filter** (so the bars cleanly rescale to 100% height for the chosen segment!), and set fixed benchmark cards (like 'Annual Target') to **None** so clicking a single region never accidentally distorts a company-wide goal!\n2. **Sync Slicers (View -> Sync Slicers)**: Put a `Year` or `Region` slicer on Page 1 and check the **Sync** column for Pages 2 and 3 — now when an executive picks `2026` on Page 1 and flips to Page 2, `2026` stays smoothly active!",
    "workedExample": {
      "title": "Oluwafemi Turns Confusing Dimmed Bars Into Crisp Interactive Cross-Filtering",
      "scenario": "When executives clicked `'Affiliates'` (a small 6% channel), the neighboring Monthly Column Chart showed tiny slivers at the bottom of faded ghost bars that nobody could read.",
      "walkthrough": "Oluwafemi clicked Format -> Edit Interactions and switched the interaction from Cross-Highlight to **Cross-Filter**, then enabled Sync Slicers on `Year` and `Region` across all 3 pages.",
      "result": "Clicking `'Affiliates'` now rescaled the monthly chart cleanly to full height so its exact Q4 growth spike jumped right off the screen!"
    },
    "extraQuizzes": [
      {
        "q": "What is the visual difference between **Cross-Highlighting** and **Cross-Filtering** when you click `'Retail'` on a Division bar chart?",
        "options": [
          "**Cross-Highlighting** keeps full bars faded and highlights only Retail's sliver inside them; **Cross-Filtering** removes other divisions completely and rescales the bars cleanly for Retail only",
          "Cross-Filtering deletes data from the database",
          "Cross-Highlighting hides the entire chart",
          "They look 100% identical"
        ],
        "correctIndex": 0,
        "explanation": "Use Cross-Filter on detailed trend charts so small segments stay easy to read, and Cross-Highlight when seeing share-of-whole matters."
      },
      {
        "q": "How do you stop a `Region` slicer from filtering one specific `'Company Nationwide Benchmark'` KPI card on the same page?",
        "options": [
          "Select the `Region` slicer -> Format -> **Edit Interactions** -> click the **None** (`⊘`) icon on the corner of that KPI card",
          "Delete the `Region` slicer",
          "Move the KPI card to PowerPoint",
          "Break the Star Schema relationship"
        ],
        "correctIndex": 0,
        "explanation": "Edit Interactions gives you pinpoint control over exactly which visuals respond to each slicer or click."
      },
      {
        "q": "What does the **Sync Slicers** pane let you do in a multi-page Power BI report?",
        "options": [
          "Keep a user's Slicer selection (like `2026` or `Lagos`) automatically synchronized across multiple report pages — even if the slicer itself is only visible on Page 1!",
          "Connect Power BI to Excel spreadsheets",
          "Auto-save the file every 5 minutes",
          "Sync font colors with Windows Dark Mode"
        ],
        "correctIndex": 0,
        "explanation": "Synced slicers eliminate the frustration of re-selecting filters every time an executive clicks to Page 2 or Page 3."
      }
    ]
  },
  "PBI_19": {
    "zeroAssumption": "Ever seen a Power BI report that feels like a sleek mobile app — with a **'Reset All Filters'** button, a **pop-up Hover Tooltip chart** when your mouse glides over a region, and a **Right-Click -> Drill Through** into individual customer invoices? All three are 100% built-in zero-code features!",
    "extraConcept": "Build these 3 crowd-pleasing executive UX features in minutes:\n1. **Bookmarks + Buttons**: Capture a clean 'All Filters Cleared' state inside View -> Bookmarks -> name it `Reset_All` -> wire a crisp `'Reset Filters'` button to Action -> Bookmark -> `Reset_All`! (Pro tip: uncheck 'Data' on layout-only bookmarks so switching charts doesn't wipe out the user's chosen Region!)\n2. **Drill-Through Detail Page**: Create a hidden `Region_Detail` page and drag `Dim_Region[Region]` into its **Add drill-through fields here** well. Right-clicking `'Lagos'` on Page 1 now lets executives jump straight into Lagos's invoice ledger — with an automatic Back arrow!\n3. **Custom Report Page Tooltip**: Create a small 320×240 canvas page (`Page Information -> Allow use as tooltip`) with a mini 6-month trend sparkline — hovering over ANY bar pops up a gorgeous live mini-dashboard!",
    "workedExample": {
      "title": "Yusuf Replaces a Massive 50-Row Cluttered Table With Right-Click Drill-Through & Hover Tooltips",
      "scenario": "Directors wanted an ultra-clean high-level overview page AND wanted instant access to individual overdue invoices whenever a region looked weak.",
      "walkthrough": "Yusuf kept Page 1 pure executive KPIs + charts, added a sleek Custom Hover Tooltip showing 6-month margin trend, wired a Drill-Through `Invoice_Audit` page, and placed a 1-click `Reset Filters` Bookmark button in the top-right corner.",
      "result": "Executives got BOTH 5-second executive simplicity AND instant invoice-level drilldown in two clicks."
    },
    "extraQuizzes": [
      {
        "q": "When building a **Bookmark** that simply toggles between showing a Bar Chart vs a Table (without resetting the executive's active `Region` and `Year` Slicers), which Bookmark option MUST you uncheck?",
        "options": [
          "Uncheck **Data** (click `...` on the Bookmark -> uncheck `Data` so only visual Show/Hide display state toggles while Slicer filters stay intact!)",
          "Uncheck Display",
          "Delete the Bookmark",
          "Uncheck Current Page"
        ],
        "correctIndex": 0,
        "explanation": "Unchecking `Data` on visual-toggle bookmarks keeps the user's chosen filters intact while swapping views smoothly."
      },
      {
        "q": "How does a **Drill-Through Page** improve dashboard cleanliness?",
        "options": [
          "It keeps heavy row-level invoice tables tucked neatly off the Executive Overview — executives right-click any Region or Product to jump straight to its pre-filtered details",
          "It deletes raw invoices from the model",
          "It replaces DAX Measures",
          "It disables Slicers"
        ],
        "correctIndex": 0,
        "explanation": "Drill-through delivers 'Overview first, details on demand' — the golden mantra of great information design."
      },
      {
        "q": "What makes a **Custom Report Page Tooltip** better than Power BI's default black text hover box?",
        "options": [
          "Hovering over a single bar or region dynamically renders a live mini-chart, KPI breakdown, or trend sparkline filtered to that exact hovered item",
          "It permanently covers the entire screen",
          "It prints the report to PDF automatically",
          "It changes the data source to SQL"
        ],
        "correctIndex": 0,
        "explanation": "Rich hover tooltips pack secondary insights cleanly on demand without crowding the main canvas."
      }
    ]
  },
  "PBI_20": {
    "zeroAssumption": "Tired of manually changing font family, Navy brand colors, and card rounded corners on 15 separate visuals one by one? One tiny **JSON Report Theme file** (like our downloadable `PowerBI_M5_Executive_Theme_Template.json`) brands your ENTIRE multi-page report in ONE click!",
    "extraConcept": "Combine two visual polish superpowers:\n1. **JSON Theme File** (`View -> Themes -> Browse for themes`): Locks in your exact corporate Hex palette (`#0A0A5E` Navy, `#0E9AA7` Teal, `#107C41` Green), clean typography (`Segoe UI` / `DIN`), and uniform card styling across every page instantly!\n2. **DAX-Driven Conditional Formatting (`fx`)**: Write one reusable color measure:\n```dax\nTarget Status Color = IF([Total Revenue] >= [Target Revenue], \"#10B981\", \"#EF4444\")\n```\nThen click the tiny `fx` icon next to any KPI Card font color or Bar color -> Format Style: **Field value** -> pick `[Target Status Color]`! Every visual dynamically paints itself Green when hitting goal and Red when missing — 100% consistently across the entire workbook!",
    "workedExample": {
      "title": "Grace Brands a 6-Page Corporate BI Pack in 10 Seconds Using a JSON Theme + fx Color Measure",
      "scenario": "Grace's company rebranded its corporate colors two days before a major board deck. Re-coloring 28 visuals by hand would have taken half a day and left mismatched shades.",
      "walkthrough": "Grace updated 4 Hex codes inside her JSON Theme file, imported it once via View -> Themes -> Browse for themes, and wired her KPI cards and variance bars to `[Target Status Color]` via `fx` Field Value formatting.",
      "result": "All 28 visuals snapped cleanly to the exact new corporate identity in 10 seconds with zero missed hex codes."
    },
    "extraQuizzes": [
      {
        "q": "What happens when you import a custom **JSON Theme file** via `View -> Themes -> Browse for themes` in Power BI Desktop?",
        "options": [
          "Your corporate color palette, typography, and default visual styles apply consistently across the ENTIRE report in one click",
          "It replaces your Fact_Sales data with JSON rows",
          "It publishes your report publicly",
          "It deletes all existing DAX measures"
        ],
        "correctIndex": 0,
        "explanation": "JSON themes enforce instant agency-grade brand consistency across every page and future visual."
      },
      {
        "q": "Why is **Field Value Conditional Formatting** powered by a DAX measure (`IF([YoY %] >= 0, \"#10B981\", \"#EF4444\")`) better than setting manual color rules inside every single visual?",
        "options": [
          "You define the business threshold and Hex color ONCE in DAX and reuse it across 10 visuals — changing the threshold once updates every card and bar simultaneously!",
          "Manual rules cannot use green or red",
          "DAX color measures double your revenue",
          "Field Value formatting disables Slicers"
        ],
        "correctIndex": 0,
        "explanation": "Centralized DAX formatting measures obey DRY engineering discipline and prevent inconsistent red/green rules across pages."
      },
      {
        "q": "What small icon inside Power BI's Format Pane lets you bind a chart title, bar color, or card font color dynamically to a DAX measure?",
        "options": [
          "The **`fx`** (Conditional Formatting) button right beside the property",
          "The Trash Can icon",
          "The Zoom slider",
          "The Refresh icon"
        ],
        "correctIndex": 0,
        "explanation": "Look for `fx` across Power BI's Format Pane — it unlocks dynamic titles, dynamic colors, and dynamic icons everywhere!"
      }
    ]
  },
  "PBI_21": {
    "zeroAssumption": "Imagine a nationwide company with 10 Regional Managers. You do NOT build 10 separate Power BI files so Lagos can't peek at Abuja's numbers! **Row-Level Security (RLS)** lets you build **ONE single report** that automatically filters each person's view to ONLY the rows they are authorized to see!",
    "extraConcept": "Understand the 2 clean flavors of Row-Level Security:\n1. **Static RLS**: Inside `Modeling -> Manage Roles`, create a role `Lagos_Manager` with DAX filter `Dim_Region[Region] = \"Lagos\"`, then assign Lagos managers in Power BI Service Security. Great for 3–5 fixed regions!\n2. **Dynamic RLS (Enterprise Scale!)**: Store an `Access_Table` mapping `User_Email` -> `Allowed_Region`, and write ONE single role rule using **`USERPRINCIPALNAME()`**: `Access_Table[User_Email] = USERPRINCIPALNAME()`! When 500 managers log in with their Microsoft work email, ONE single role automatically filters each person to their exact territory!\n\nAlways verify BEFORE publishing using **`Modeling -> View As`** — AND remember: RLS ONLY restricts users with the **Viewer** workspace role (Admins, Members, and Contributors bypass RLS!).",
    "workedExample": {
      "title": "Seyi Secures 12 Regional P&L Dashboards Using One Dynamic USERPRINCIPALNAME() Role",
      "scenario": "Seyi's retail chain previously maintained 12 cloned Power BI files — one per branch manager — because salaries and branch profits were strictly confidential.",
      "walkthrough": "Seyi built ONE master Star Schema report, added a `User_Security` mapping table (`Manager_Email -> Branch_ID`), defined ONE Dynamic RLS role `User_Security[Manager_Email] = USERPRINCIPALNAME()`, tested every manager with `View As`, and assigned managers strictly as Workspace **Viewers**.",
      "result": "Maintenance dropped from 12 files down to 1 single source of truth, with airtight branch confidentiality verified!"
    },
    "extraQuizzes": [
      {
        "q": "In Dynamic Row-Level Security (RLS), which DAX function returns the logged-in user's exact email address (`manager@company.com`) in Power BI Service?",
        "options": [
          "`USERPRINCIPALNAME()`",
          "`TODAY()`",
          "`DISTINCTCOUNT()`",
          "`ALLSELECTED()`"
        ],
        "correctIndex": 0,
        "explanation": "`USERPRINCIPALNAME()` matches the signed-in executive's email against your security mapping table dynamically."
      },
      {
        "q": "A manager is assigned to the `Lagos_Only` RLS role, yet when they open the report in Power BI Service they can STILL see Abuja and Kano! What workspace permission mistake happened?",
        "options": [
          "They were given **Admin, Member, or Contributor** workspace access instead of **Viewer** — RLS ONLY enforces restrictions on Workspace **Viewers**!",
          "Power BI RLS only works on Tuesdays",
          "They used Google Chrome instead of Edge",
          "JSON Themes disable RLS"
        ],
        "correctIndex": 0,
        "explanation": "This is the #1 real-world RLS security trap: always grant report consumers **Viewer** permissions (or share via a Power BI App) so RLS enforces strictly!"
      },
      {
        "q": "How do you test and verify your RLS filters directly inside Power BI Desktop BEFORE publishing to executives?",
        "options": [
          "Click `Modeling -> View As` -> check your RLS role (and enter a test email for Dynamic RLS) to preview the exact filtered canvas",
          "Publish it to the whole company and hope for the best",
          "Export the file to `.csv`",
          "Delete `Dim_Region`"
        ],
        "correctIndex": 0,
        "explanation": "`View As` lets you impersonate any role or user email safely on your desktop before going live."
      }
    ]
  },
  "PBI_22": {
    "zeroAssumption": "Building a gorgeous report on your laptop is only half the job — executives need it live in their browser with fresh numbers every morning at 7:00 AM! **Publishing to Power BI Service + Gateways + Scheduled Refresh** completes the last mile into real corporate production.",
    "extraConcept": "Understand how cloud refresh actually connects back to your files:\n- **Cloud Sources** (SharePoint Online, OneDrive for Business, Azure SQL, BigQuery, Supabase/Postgres): Power BI Service refreshes directly in the cloud — **NO Gateway needed!**\n- **On-Premises / Local Office Sources** (local SQL Server behind company firewall, local network folder): Install Microsoft's free **On-Premises Data Gateway (Standard Mode)** on an always-on server so Power BI Service can securely pull fresh data without opening firewall ports!\n- **Publish via Power BI Apps**: Never share raw Workspace edit views with 50 executives — package polished reports into a clean, read-only **Power BI App** with a sleek left-hand navigation menu!",
    "workedExample": {
      "title": "Chukwudi Moves Local Excel Files to SharePoint Online for Zero-Gateway 7 AM Refreshes",
      "scenario": "Chukwudi's Power BI report failed to auto-refresh whenever he closed his laptop lid because the source Excel file sat on his local `C:\\Users\\Desktop` drive!",
      "walkthrough": "He moved the source workbook to the team's SharePoint Online folder, updated the Power Query web path, published to a dedicated Finance Workspace, scheduled a 7:00 AM daily refresh, and distributed it via a read-only Power BI App.",
      "result": "Fresh daily numbers refreshed reliably every morning at 7:00 AM even while Chukwudi was on vacation!"
    },
    "extraQuizzes": [
      {
        "q": "Why does a Power BI Scheduled Refresh FAIL if your source Excel file is stored on your personal laptop's `C:\\Desktop` folder and you turn your laptop off at night?",
        "options": [
          "Power BI Service runs in the cloud and cannot reach a turned-off personal `C:\\` drive — store shared files in SharePoint/OneDrive (cloud) OR connect an always-on server via an On-Premises Data Gateway!",
          "Power BI Service cannot read `.xlsx` files",
          "Scheduled Refresh only works on Sundays",
          "Excel files delete themselves at midnight"
        ],
        "correctIndex": 0,
        "explanation": "Moving source files to SharePoint/OneDrive or cloud databases eliminates fragile laptop dependencies."
      },
      {
        "q": "When is an **On-Premises Data Gateway** required for Power BI Scheduled Refresh?",
        "options": [
          "Whenever Power BI Service in the cloud needs to securely pull fresh data from an internal company database or file server behind a private office firewall",
          "Whenever connecting to SharePoint Online",
          "Whenever creating a Bar Chart in Desktop",
          "Whenever writing a `SUM()` measure"
        ],
        "correctIndex": 0,
        "explanation": "The Data Gateway acts as an encrypted bridge between Power BI Service and private on-premises servers."
      },
      {
        "q": "What is the cleanest, safest way to distribute finished reports to 100 executives in Power BI Service?",
        "options": [
          "Package the reports into a read-only **Power BI App** (or assign Viewer roles) so executives get a clean portal without accidentally editing your workspace models",
          "Email the `.pbix` file attachment to all 100 executives every week",
          "Make all 100 executives Workspace Admins",
          "Paste static screenshots into WhatsApp"
        ],
        "correctIndex": 0,
        "explanation": "Power BI Apps provide clean navigation, controlled release cycles, and strict Viewer security."
      }
    ]
  },
  "PBI_23": {
    "zeroAssumption": "Ever opened a Power BI report where clicking ONE Slicer makes every chart spin for 8 painful seconds? Power BI's built-in **Performance Analyzer** acts like a stopwatch, telling you to the exact millisecond which specific visual or DAX formula is causing the lag!",
    "extraConcept": "Follow the 5 High-Impact Power BI Speed Optimizations used by enterprise BI architects:\n1. **Run `Optimize -> Performance Analyzer -> Start Recording -> Refresh Visuals`**: Sort by slowest duration and inspect the 3 timings (`DAX Query`, `Visual Display`, `Other`).\n2. **Keep Visual Count Lean**: Too many visuals (15+ cards/charts) on one page queue up and choke `Visual Display` time! Consolidate using a Matrix or New Card visual.\n3. **Drop Unused Columns in Power Query**: Every unnecessary high-cardinality column (like `Transaction_Timestamp_Milliseconds` or `Long_Notes`) eats massive VertiPaq RAM — remove unused columns early!\n4. **Enable Query Folding** (SQL/Database sources): Right-click Applied Steps -> if `View Native Query` is lit up, Power BI pushed your filter straight to the SQL server for blazing refresh speeds!\n5. **Prefer `Import` Mode + Star Schema** over `DirectQuery` unless strict sub-minute real-time data is truly required.",
    "workedExample": {
      "title": "Efe Cuts a 9-Second Laggy Executive Page Down to 0.9 Seconds Using Performance Analyzer",
      "scenario": "Executives complained the Finance Overview page felt painfully slow every time they clicked a Quarter slicer.",
      "walkthrough": "Efe ran Performance Analyzer and spotted two culprits: (1) 14 separate individual Card visuals queuing up, and (2) an unused 200-character `Audit_Log_Text` column bloating the 3M-row Fact table. He dropped unused columns in Power Query, consolidated KPIs into a single multi-card layout, and refactored a slow nested `FILTER(Fact_Sales, ...)` into a crisp column filter inside `CALCULATE()`.",
      "result": "Page load time dropped 90% from 9.2 seconds down to 0.9 seconds — silky instant clicks!"
    },
    "extraQuizzes": [
      {
        "q": "Which built-in Power BI Desktop tool measures the exact millisecond cost of `DAX Query`, `Visual Display`, and `Other` for every visual on a page?",
        "options": [
          "**Performance Analyzer** (under the Optimize / View ribbon)",
          "Sync Slicers",
          "Conditional Formatting",
          "JSON Theme Viewer"
        ],
        "correctIndex": 0,
        "explanation": "Always measure with Performance Analyzer first so you optimize the real bottleneck instead of guessing."
      },
      {
        "q": "Why does removing unused high-cardinality columns (like unique millisecond timestamps or free-text comments) in Power Query dramatically speed up Power BI?",
        "options": [
          "High-cardinality columns with millions of unique values compress poorly in VertiPaq RAM; dropping unused ones slashes model size and accelerates scans",
          "Power BI cannot load more than 3 columns",
          "Text columns disable Star Schemas",
          "Removing columns makes bar charts taller"
        ],
        "correctIndex": 0,
        "explanation": "VertiPaq loves narrow Fact tables with low-cardinality columns — remove every column your report doesn't use!"
      },
      {
        "q": "What is **Query Folding** when connecting Power Query to a SQL database?",
        "options": [
          "Power Query translates your click-based filters, joins, and renames back into a single native SQL query so the fast database server does the heavy lifting BEFORE sending data to Power BI",
          "Folding a chart in half",
          "Merging two PDF files",
          "Hiding columns in Report View"
        ],
        "correctIndex": 0,
        "explanation": "Preserving Query Folding speeds up refreshes massively and unlocks Incremental Refresh on huge enterprise tables."
      }
    ]
  },
  "PBI_24": {
    "zeroAssumption": "You now command the entire Microsoft Power BI stack from messy raw CSV -> Power Query ETL -> Star Schema -> DAX Time Intelligence & Ranking -> Executive UI -> Row-Level Security -> Cloud Publishing! This Capstone brings all 6 modules into ONE portfolio-grade Interactive Executive BI Report.",
    "extraConcept": "Build your Capstone `.pbix` using this world-class 4-Page Enterprise Blueprint:\n- **Page 1 — Executive Overview**: 4 dynamic KPI cards (Revenue, Gross Margin %, Unique Customers, YoY Growth %) + Regional Bar Chart + 12-Month Actual vs PY Line Chart + Top 5 Products leaderboard + 1-click Reset Filters Bookmark.\n- **Page 2 — Profitability & Channel Mix**: Combo Chart (Revenue + Margin %), `% of Selected Revenue` (`ALLSELECTED`), and Dynamic `RANKX` Channel Matrix with conditional `fx` color arrows.\n- **Page 3 — Drill-Through Regional Audit** (hidden): Pre-filtered transaction ledger + Custom Hover Tooltip.\n- **Under the Hood**: Clean Power Query ETL -> Star Schema (`Fact_Sales` + `Dim_Date` Marked + `Dim_Product` + `Dim_Region`) -> `_Measures` folder -> JSON Theme -> Tested Dynamic RLS + Performance Analyzer < 1.5s!",
    "workedExample": {
      "title": "Oluwaseun Publishes His Interactive Star-Schema Power BI Capstone and Lands a BI Developer Role",
      "scenario": "Oluwaseun interviewed for a Business Intelligence Analyst role requiring hands-on proof of Star Schema modeling and DAX Time Intelligence.",
      "walkthrough": "During the live interview, he shared his Greach Power BI Capstone: opened Model View to walk through his clean `1 -> *` Star Schema + Marked `Dim_Date`, explained `DIVIDE()`, `SUMX()`, `ALLSELECTED()`, and `SAMEPERIODLASTYEAR()` in `_Measures`, and demonstrated live Drill-Through + `View As` RLS.",
      "result": "The hiring lead praised his production-grade Star Schema and DAX discipline, offering him the BI Analyst position that week."
    },
    "extraQuizzes": [
      {
        "q": "During a Power BI technical interview, what is the FIRST screen a senior BI hiring manager often asks to see inside your Capstone `.pbix` file?",
        "options": [
          "**Model View** (to verify a clean single-direction `1 -> *` Star Schema with a Marked `Dim_Date` table) AND your `_Measures` DAX code (`DIVIDE`, `CALCULATE`, `VAR/RETURN`)!",
          "Only the cover splash image",
          "A single giant unmodeled flat CSV table",
          "Ten spinning 3D pie charts"
        ],
        "correctIndex": 0,
        "explanation": "Pretty visuals catch the eye, but clean Star Schema modeling and bulletproof DAX are what earn senior BI offers!"
      },
      {
        "q": "Before publishing your Capstone `.pbix` report, which 4-point Pre-Flight QA Checklist guarantees an executive-ready release?",
        "options": [
          "1) Verify totals match raw source data, 2) Test every Slicer & Reset Bookmark, 3) Test RLS via `View As`, and 4) Confirm Performance Analyzer loads every page cleanly under ~1.5s",
          "Turn Auto Date/Time back ON and add 20 extra visuals",
          "Replace all Measures with Calculated Columns",
          "Delete `Dim_Date`"
        ],
        "correctIndex": 0,
        "explanation": "Reconciled accuracy, clean UX, verified security, and snappy speed define world-class BI delivery."
      },
      {
        "q": "Why should every KPI on your Capstone Executive Overview include a comparison (Target, Prior Year, or % Share) alongside the raw headline number?",
        "options": [
          "A standalone number lacks decision context — pairing Revenue with YoY % and vs-Target status tells executives immediately whether to celebrate or intervene",
          "Power BI Cards require at least 5 numbers",
          "Without comparisons, Slicers stop working",
          "To make the font smaller"
        ],
        "correctIndex": 0,
        "explanation": "Great BI reports never just display numbers — they spotlight variance, momentum, and actionable business decisions."
      }
    ]
  }
};
  CURRICULUM.forEach(function (mod) {
    (mod.lessons || []).forEach(function (l) {
      const e = PBI_ENRICHMENT[l.id];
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
  const EXTRA_LESSONS = {
  "mod4": [
    {
      "id": "PBI_25",
      "title": "25. Advanced Time Intelligence: QTD, Rolling 12M & Semi-Additive Balances (CLOSINGBALANCEMONTH)",
      "duration": "19 min self-paced",
      "zeroAssumption": "Not every business metric can be summed across time! You CAN sum January + February + March Revenue, yet you can NEVER sum January Inventory (500 units) + February Inventory (480 units) + March Inventory (510 units) into '1,490 units'! **Semi-Additive DAX** handles bank balances, headcount, and warehouse stock honestly!",
      "concept": "Finance and Operations analysts hit this exact puzzle constantly: **Flow Metrics** (Revenue, Units Sold, Expenses) add up cleanly across days and months (`SUM()`). **Snapshot / Semi-Additive Metrics** (Cash Balance, Employee Headcount, Warehouse Stock on Hand) can be summed across *Branches* (Lagos stock + Abuja stock = Company stock), yet MUST take ONLY the **LAST visible date** across *Time*!\n\nDAX gives you crystal-clear functions for this:\n- **`LASTNONBLANKVALUE(Dim_Date[Date], [Stock Balance])`** (or `CLOSINGBALANCEMONTH([Cash Balance], Dim_Date[Date])`): Automatically pulls the exact end-of-month or end-of-quarter closing balance — NEVER triple-counting January + February + March inventory!\n- **`Rolling 12M Revenue = CALCULATE([Total Revenue], DATESINPERIOD(Dim_Date[Date], MAX(Dim_Date[Date]), -12, MONTH))`**: Smooths away ALL 12-month seasonal spikes into one rock-steady Trailing Twelve Months (TTM) curve beloved by investors and CFOs!\n\nAlways test your Semi-Additive closing balance measure at EVERY level of your Date hierarchy — Day, Month, Quarter, and Full Year — inside a Matrix visual so you verify with 100% certainty that Q1 shows March's true closing balance rather than summing January, February, and March together.",
      "workedExample": {
        "title": "Seyi Stops Triple-Counted Quarterly Warehouse Stock With LASTNONBLANKVALUE",
        "scenario": "A logistics dashboard summed monthly closing stock (`Jan 400 + Feb 420 + Mar 410 = 1,230 cartons`), tricking procurement into thinking Q1 had 3× more inventory than actually existed!",
        "walkthrough": "Seyi replaced `SUM(Inventory[Qty])` with `Closing Stock = CALCULATE(SUM(Inventory[Qty]), LASTDATE(Inventory[Snapshot_Date]))` (via `LASTNONBLANKVALUE`) and added a Rolling 12M Sales curve with `DATESINPERIOD(..., -12, MONTH)`.",
        "result": "Q1 stock immediately corrected from fake `1,230` to true closing balance `410` cartons — preventing a costly stockout."
      },
      "glossary": [
        {
          "term": "Semi-Additive Measure",
          "meaning": "A metric (Inventory, Cash Balance, Headcount) that sums cleanly across Locations/Products, yet must show the **Closing / Latest Value** across Time!"
        },
        {
          "term": "TTM (Trailing Twelve Months)",
          "meaning": "Rolling 12-month sum (`DATESINPERIOD(..., -12, MONTH)`) that eliminates calendar seasonality to show pure annualized run-rate."
        },
        {
          "term": "LASTNONBLANKVALUE",
          "meaning": "Finds the most recent date that actually has data and returns its balance cleanly (even if month-end fell on a Sunday!)."
        }
      ],
      "steps": [
        {
          "title": "Identify Additive vs Semi-Additive metrics first",
          "detail": "Ask: 'Does adding Jan + Feb + Mar make business sense?' Yes = Revenue (`SUM`). No = Cash/Headcount/Stock (`LASTNONBLANKVALUE`).",
          "result": "Zero triple-counted balance sheet KPIs."
        },
        {
          "title": "Write a Rolling 12-Month (TTM) Revenue measure",
          "detail": "Use `CALCULATE([Total Revenue], DATESINPERIOD(Dim_Date[Date], MAX(Dim_Date[Date]), -12, MONTH))`.",
          "result": "Smooth annualized revenue run-rate across every month."
        },
        {
          "title": "Write a Quarter-to-Date (QTD) measure",
          "detail": "Add `Revenue QTD = TOTALQTD([Total Revenue], Dim_Date[Date])` right beside `Revenue YTD`.",
          "result": "Executives track both quarterly and annual cumulative pace simultaneously."
        }
      ],
      "formula": "Closing Cash Balance =\nVAR LastDataDate = LASTNONBLANK(Dim_Date[Date], [Cash Balance])\nRETURN CALCULATE([Cash Balance], LastDataDate)\n\nRevenue Rolling 12M =\nCALCULATE([Total Revenue], DATESINPERIOD(Dim_Date[Date], MAX(Dim_Date[Date]), -12, MONTH))",
      "syntax": "Closing Cash Balance =\nVAR LastDataDate = LASTNONBLANK(Dim_Date[Date], [Cash Balance])\nRETURN CALCULATE([Cash Balance], LastDataDate)\n\nRevenue Rolling 12M =\nCALCULATE([Total Revenue], DATESINPERIOD(Dim_Date[Date], MAX(Dim_Date[Date]), -12, MONTH))",
      "code": "Closing Cash Balance =\nVAR LastDataDate = LASTNONBLANK(Dim_Date[Date], [Cash Balance])\nRETURN CALCULATE([Cash Balance], LastDataDate)\n\nRevenue Rolling 12M =\nCALCULATE([Total Revenue], DATESINPERIOD(Dim_Date[Date], MAX(Dim_Date[Date]), -12, MONTH))",
      "breakdown": [
        "`LASTNONBLANK` safely ignores trailing empty weekend dates where no balance snapshot was recorded.",
        "`DATESINPERIOD(..., -12, MONTH)` builds a crisp Trailing Twelve Months (TTM) trend line.",
        "Every bank, HR, and supply-chain BI interview tests semi-additive balance handling!"
      ],
      "proTip": "Whenever you plot a Rolling 12M (`TTM`) curve on a 24-month dataset, hide the first 11 incomplete months cleanly with `IF(COUNTROWS(DATESINPERIOD(...)) >= 360, ...)` so Month 1 doesn't look artificially tiny!",
      "commonMistake": "Leaving Employee Headcount or Inventory Quantity on plain `SUM()` inside a Quarterly or Yearly matrix — silently multiplying actual headcount by 3× or 12×!",
      "practiceTask": "Audit your own company KPIs right now and sort them into two columns: Additive (`Revenue`, `Units`, `Cost`) vs Semi-Additive (`Headcount`, `Stock`, `Cash`, `Active Subscribers`).",
      "quizzes": [
        {
          "q": "If a warehouse holds `500` laptops in Jan, `520` in Feb, and `490` in Mar, why is `SUM(Inventory[Qty])` WRONG for Q1 Inventory?",
          "options": [
            "It triple-counts the exact same laptops as `1,510`! Inventory is **semi-additive** and must return the **closing balance (`490`)** using `LASTNONBLANK` / `CLOSINGBALANCEMONTH`",
            "DAX `SUM()` cannot add numbers over 1,000",
            "Q1 has 4 months",
            "Inventory should be multiplied by 3"
          ],
          "correctIndex": 0,
          "explanation": "Balance-sheet snapshots (cash, headcount, stock) never sum across time — take the latest period value."
        },
        {
          "q": "Which DAX pattern calculates a **Trailing Twelve Months (TTM / Rolling 12M)** revenue total?",
          "options": [
            "`CALCULATE([Total Revenue], DATESINPERIOD(Dim_Date[Date], MAX(Dim_Date[Date]), -12, MONTH))`",
            "`TOTALYTD([Total Revenue], Dim_Date[Date])`",
            "`SUMX(Dim_Date, 12)`",
            "`ALL(Dim_Date)`"
          ],
          "correctIndex": 0,
          "explanation": "`DATESINPERIOD` with `-12, MONTH` rolls smoothly across year boundaries unlike `TOTALYTD` which resets every January 1st."
        },
        {
          "q": "Why is `LASTNONBLANK(Dim_Date[Date], [Cash Balance])` often safer than `CLOSINGBALANCEMONTH` in real corporate data?",
          "options": [
            "If March 31 falls on a Sunday with no bank ledger entry, `LASTNONBLANK` smartly grabs Friday March 29's real closing balance instead of returning BLANK!",
            "`CLOSINGBALANCEMONTH` only works in leap years",
            "`LASTNONBLANK` adds all days together",
            "They return random numbers"
          ],
          "correctIndex": 0,
          "explanation": "Real banking and stock snapshots often skip weekends/holidays; `LASTNONBLANK` finds the exact last populated date."
        },
        {
          "q": "Which of the following is a classic **Semi-Additive** metric?",
          "options": [
            "Monthly Active Subscribers (or Employee Headcount / Bank Account Balance)",
            "Daily Coffee Cups Sold",
            "Monthly Electricity Expense (₦)",
            "Website Page Clicks"
          ],
          "correctIndex": 0,
          "explanation": "Headcount, account balances, and active subscribers can be summed across departments, never across consecutive months."
        }
      ],
      "quiz": {
        "q": "If a warehouse holds `500` laptops in Jan, `520` in Feb, and `490` in Mar, why is `SUM(Inventory[Qty])` WRONG for Q1 Inventory?",
        "options": [
          "It triple-counts the exact same laptops as `1,510`! Inventory is **semi-additive** and must return the **closing balance (`490`)** using `LASTNONBLANK` / `CLOSINGBALANCEMONTH`",
          "DAX `SUM()` cannot add numbers over 1,000",
          "Q1 has 4 months",
          "Inventory should be multiplied by 3"
        ],
        "correctIndex": 0,
        "explanation": "Balance-sheet snapshots (cash, headcount, stock) never sum across time — take the latest period value."
      }
    }
  ],
  "mod5": [
    {
      "id": "PBI_26",
      "title": "26. Field Parameters & Calculation Groups (Modern Dynamic Axis & Metric Switchers)",
      "duration": "18 min self-paced",
      "zeroAssumption": "Remember how Excel dashboards used radio buttons + `CHOOSE()` to switch one chart between Revenue, Profit, and Clients? Power BI has a native 3-click superpower called **Field Parameters** that lets executives swap BOTH the **Metric** AND the **Axis** (`By Region` vs `By Channel` vs `By Product`) inside ONE single chart!",
      "concept": "Previously in Power BI, switching a bar chart dynamically between `[Total Revenue]`, `[Gross Profit]`, and `[Profit Margin %]` forced analysts to write ugly `SWITCH(SELECTEDVALUE(...))` measures — which broke number formatting because Revenue needed `₦#,##0` while Margin needed `0.0%`!\n\nModern Power BI solves this effortlessly with **Field Parameters** (`Modeling -> New Parameter -> Fields`):\n1. **Dynamic Metric Switcher**: Check `[Total Revenue]`, `[Gross Profit]`, `[Profit Margin %]`, and `[Unique Customers]` -> click Create! Power BI automatically builds a clean Slicer AND preserves EVERY measure's exact native format (`₦` vs `%` vs whole number)!\n2. **Dynamic Axis Switcher**: Create a 2nd Field Parameter containing `Dim_Region[Region]`, `Dim_Channel[Channel]`, and `Dim_Product[Category]`. Drop it on your bar chart's Y-Axis! Now executives can explore 12 different chart combinations inside ONE ultra-clean visual with ZERO bookmarks and ZERO ugly `SWITCH()` formatting hacks!\n\nBecause a Field Parameter creates a small calculated table inside your model, you can even group related metrics into folders (`Financials` vs `Operations`) by adding a 4th column to the parameter table — turning one parameter into a sleek executive navigation hub.",
      "workedExample": {
        "title": "Grace Replaces 9 Cluttered Report Tabs With 2 Clean Field-Parameter Interactive Pages",
        "scenario": "Executives kept asking for Revenue, Profit, and Margin broken down separately by Region, Channel, and Product — causing Grace's report to swell to 9 nearly identical tabs.",
        "walkthrough": "Grace added two **Field Parameters** (`Select Metric` and `Slice By Dimension`), placed both on one flagship bar chart and line chart, and kept native `₦` and `%` formatting spotless.",
        "result": "Executives explored all 9 views smoothly from ONE clean Overview page, cutting report maintenance by 75%."
      },
      "glossary": [
        {
          "term": "Field Parameter",
          "meaning": "A built-in Power BI feature (`Modeling -> New Parameter -> Fields`) letting end-users dynamically switch which Measures or Dimension columns appear inside a visual."
        },
        {
          "term": "Calculation Group",
          "meaning": "An enterprise Model View feature (e.g., `Actual`, `YTD`, `PY`, `YoY %`) that applies time intelligence dynamically to ANY measure without creating 40 separate measures!"
        },
        {
          "term": "Dynamic Format Strings",
          "meaning": "Allows one dynamic visual or Calculation Item to format Revenue as `₦#,##0` AND YoY Growth as `+0.0%;-0.0%` seamlessly."
        }
      ],
      "steps": [
        {
          "title": "Create a Dynamic Metric Field Parameter",
          "detail": "Click `Modeling` tab -> `New Parameter` -> `Fields` -> name it `Metric Selector` -> drag `[Total Revenue]`, `[Gross Profit]`, `[Profit Margin %]`, and `[Unique Customers]` -> keep 'Add slicer to this page' checked -> Create!",
          "result": "A sleek clickable Metric Slicer appears on canvas immediately."
        },
        {
          "title": "Bind your Bar Chart to the Field Parameter",
          "detail": "Replace your chart's X-Axis measure with `Metric Selector` and click between Revenue (`₦`) and Margin (`%`)!",
          "result": "Watch both the bar lengths AND the `₦` / `%` number formatting update cleanly in one click."
        },
        {
          "title": "Add a Dynamic Axis Field Parameter",
          "detail": "Repeat `New Parameter -> Fields` with `Dim_Region[Region]`, `Dim_Channel[Channel]`, and `Dim_Product[Category]` and drag it onto the chart's Y-Axis.",
          "result": "One single sleek chart now replaces 9 separate static visuals!"
        }
      ],
      "formula": "// Auto-Generated Field Parameter DAX Table:\nMetric Selector = {\n    (\"Total Revenue\", NAMEOF('_Measures'[Total Revenue]), 0),\n    (\"Gross Profit\",  NAMEOF('_Measures'[Gross Profit]),  1),\n    (\"Margin %\",      NAMEOF('_Measures'[Profit Margin %]), 2)\n}",
      "syntax": "// Auto-Generated Field Parameter DAX Table:\nMetric Selector = {\n    (\"Total Revenue\", NAMEOF('_Measures'[Total Revenue]), 0),\n    (\"Gross Profit\",  NAMEOF('_Measures'[Gross Profit]),  1),\n    (\"Margin %\",      NAMEOF('_Measures'[Profit Margin %]), 2)\n}",
      "code": "// Auto-Generated Field Parameter DAX Table:\nMetric Selector = {\n    (\"Total Revenue\", NAMEOF('_Measures'[Total Revenue]), 0),\n    (\"Gross Profit\",  NAMEOF('_Measures'[Gross Profit]),  1),\n    (\"Margin %\",      NAMEOF('_Measures'[Profit Margin %]), 2)\n}",
      "breakdown": [
        "`NAMEOF()` binds cleanly to your real Explicit Measures so renaming a measure never breaks the parameter!",
        "Each selected measure keeps its exact native currency/percentage formatting automatically.",
        "Combine a Metric Field Parameter + Dimension Field Parameter for maximum self-service exploration on a calm, uncluttered canvas."
      ],
      "proTip": "Turn your Field Parameter Slicer into sleek horizontal **Tile / Button** pills (`Format Visual -> Slicer settings -> Style: Tile`) tucked neatly right above your chart title!",
      "commonMistake": "Writing a giant manual `SWITCH()` measure that mixes `₦` currency and `%` percentages in one measure without Dynamic Format Strings — causing `38.5%` to display awkwardly as `₦0`!",
      "practiceTask": "In Power BI Desktop, create a 3-metric Field Parameter (`Total Revenue`, `Gross Profit`, `Unique Customers`) and test clicking each tile live on a Regional Bar Chart.",
      "quizzes": [
        {
          "q": "What major headache do Power BI **Field Parameters** eliminate compared to older manual `SWITCH()` metric switchers?",
          "options": [
            "Field Parameters automatically preserve each measure's native formatting (`₦` currency vs `%` vs integers) AND let users swap chart axes dynamically in 3 clicks!",
            "Field Parameters delete all Dimension tables",
            "Field Parameters replace SQL databases",
            "Field Parameters disable Slicers"
          ],
          "correctIndex": 0,
          "explanation": "Native format preservation plus dynamic axis switching makes Field Parameters a modern Power BI essential."
        },
        {
          "q": "What enterprise problem do **Calculation Groups** solve when a Finance model has 15 KPIs (`Revenue`, `COGS`, `Profit`, `EBITDA`...) that all need `Actual`, `YTD`, `PY`, and `YoY %`?",
          "options": [
            "Instead of writing `15 × 4 = 60` repetitive DAX measures, you write just ONE 4-item Calculation Group that applies `YTD`/`PY`/`YoY %` dynamically to all 15 measures!",
            "They compress `.csv` files into `.zip`",
            "They replace Row-Level Security",
            "They remove the Date table"
          ],
          "correctIndex": 0,
          "explanation": "Calculation Groups eliminate measure sprawl across large enterprise finance models."
        },
        {
          "q": "Inside a Field Parameter's auto-generated DAX table, what does the `NAMEOF('_Measures'[Total Revenue])` function ensure?",
          "options": [
            "It dynamically tracks the measure reference so even if you rename `[Total Revenue]` later, the Field Parameter updates cleanly without breaking!",
            "It prints the user's username",
            "It converts numbers into uppercase text",
            "It sorts rows descending"
          ],
          "correctIndex": 0,
          "explanation": "`NAMEOF()` provides refactoring safety across your semantic model."
        },
        {
          "q": "Which Slicer style turns a Field Parameter into clean horizontal app-style toggle pills above a chart?",
          "options": [
            "`Format Visual -> Slicer settings -> Style: Tile` (or Button Slicer)",
            "Dropdown list hidden off screen",
            "Pie Chart",
            "Vertical scrollbar"
          ],
          "correctIndex": 0,
          "explanation": "Horizontal Tile/Button slicers look clean, modern, and instantly inviting to executives."
        }
      ],
      "quiz": {
        "q": "What major headache do Power BI **Field Parameters** eliminate compared to older manual `SWITCH()` metric switchers?",
        "options": [
          "Field Parameters automatically preserve each measure's native formatting (`₦` currency vs `%` vs integers) AND let users swap chart axes dynamically in 3 clicks!",
          "Field Parameters delete all Dimension tables",
          "Field Parameters replace SQL databases",
          "Field Parameters disable Slicers"
        ],
        "correctIndex": 0,
        "explanation": "Native format preservation plus dynamic axis switching makes Field Parameters a modern Power BI essential."
      }
    }
  ],
  "mod6": [
    {
      "id": "PBI_27",
      "title": "27. Enterprise Governance: Incremental Refresh, Deployment Pipelines & Certified Semantic Models",
      "duration": "18 min self-paced",
      "zeroAssumption": "Refreshing 50,000 rows takes 4 seconds — but what happens when you join a bank or telecom with **80 million rows** spanning 5 years? Reloading all 5 years every morning would time out! **Incremental Refresh** refreshes ONLY the last 7 days while leaving historical years safely archived!",
      "concept": "Moving from solo Power BI reports to **Enterprise BI Architecture** rests on 3 clean governance pillars:\n1. **Incremental Refresh**: Instead of re-downloading 5 years of frozen 2021–2025 invoices every morning, you create two Power Query DateTime parameters (`RangeStart` and `RangeEnd`), filter your Fact table (`>= RangeStart` and `< RangeEnd` — ensuring Query Folding stays active!), and configure Incremental Refresh: *'Archive 5 Years, Refresh ONLY the last 7 Days!'* Refresh time drops from 40 minutes down to 90 seconds!\n2. **Shared Semantic Models (Golden Datasets)**: Publish ONE vetted, certified Star Schema Semantic Model (`Finance_Core_Model`), and connect 5 separate thin reports directly to it — zero conflicting definitions of `'Gross Revenue'` across departments!\n3. **Deployment Pipelines (`Dev -> Test -> Prod`)**: Build new measures safely in **Development**, let Finance verify numbers in **Test**, and promote cleanly to **Production** with 1 click — never breaking a live executive dashboard mid-meeting!",
      "workedExample": {
        "title": "Femi Cuts a Bank's 45-Minute Nightly Power BI Refresh Down to 2 Minutes With Incremental Refresh",
        "scenario": "A 40-million-row banking ledger timed out during scheduled refresh every week because Power BI re-imported 4 years of unchanged historical transactions from scratch.",
        "walkthrough": "Femi added `RangeStart` and `RangeEnd` DateTime parameters with verified Query Folding (`View Native Query`), configured Incremental Refresh (Store 4 Years, Refresh last 7 Days), and split out a Certified Golden Semantic Model.",
        "result": "Nightly refresh completed reliably in 2 minutes flat with 100% uptime and zero broken downstream reports."
      },
      "glossary": [
        {
          "term": "Incremental Refresh",
          "meaning": "Splits huge Fact tables into time partitions so Power BI Service refreshes ONLY recent changing days/months while freezing historical years."
        },
        {
          "term": "RangeStart & RangeEnd",
          "meaning": "The two exact case-sensitive DateTime Power Query parameters required by Microsoft Power BI to activate Incremental Refresh."
        },
        {
          "term": "Deployment Pipeline (Dev -> Test -> Prod)",
          "meaning": "Structured release workflow letting BI teams test new changes safely before pushing to live executive Production workspaces."
        }
      ],
      "steps": [
        {
          "title": "Create exact RangeStart & RangeEnd parameters",
          "detail": "In Power Query -> Manage Parameters -> create two DateTime parameters named EXACTLY `RangeStart` and `RangeEnd` (case-sensitive!).",
          "result": "Incremental Refresh hooks activated cleanly."
        },
        {
          "title": "Apply >= RangeStart AND < RangeEnd filter",
          "detail": "Filter `Fact_Sales[Order_Date]` strictly `>= RangeStart` and strictly `< RangeEnd` (NEVER `<=` on both ends, or midnight rows get duplicated across partitions!).",
          "result": "Exact non-overlapping partition boundaries with Query Folding preserved."
        },
        {
          "title": "Separate Model from Reports (Thin Reports)",
          "detail": "Publish your clean Star Schema once, mark it Certified/Promoted, and connect new executive reports via `Get Data -> Power BI Semantic Models`.",
          "result": "One single source of truth across the entire enterprise."
        }
      ],
      "formula": "// Incremental Refresh Filter Rule (Power Query M):\nTable.SelectRows(Source, each [Order_Date] >= RangeStart and [Order_Date] < RangeEnd)\n// Architecture: Dev Workspace -> Test Workspace -> Production App",
      "syntax": "// Incremental Refresh Filter Rule (Power Query M):\nTable.SelectRows(Source, each [Order_Date] >= RangeStart and [Order_Date] < RangeEnd)\n// Architecture: Dev Workspace -> Test Workspace -> Production App",
      "code": "// Incremental Refresh Filter Rule (Power Query M):\nTable.SelectRows(Source, each [Order_Date] >= RangeStart and [Order_Date] < RangeEnd)\n// Architecture: Dev Workspace -> Test Workspace -> Production App",
      "breakdown": [
        "Using `>= RangeStart` and strictly `< RangeEnd` guarantees zero duplicate rows at midnight partition boundaries!",
        "Query Folding MUST hold on the date filter so the SQL server sends only the last 7 days instead of all 5 years.",
        "Separating a Certified Semantic Model from thin visual reports stops 'dueling numbers' across departments."
      ],
      "proTip": "In enterprise BI interviews, mentioning **'Separate a Certified Star Schema Semantic Model from thin reports, and promote via Dev -> Test -> Prod Deployment Pipelines'** immediately signals senior-level architectural maturity!",
      "commonMistake": "Using `<= RangeEnd` alongside `>= RangeStart` in Incremental Refresh — silently duplicating midnight transactions at the boundary of every partition!",
      "practiceTask": "Sketch your company's ideal 3-stage BI Governance diagram: `Source DB -> Certified Semantic Model (Incremental Refresh + RLS) -> Dev / Test / Prod Power BI App`.",
      "quizzes": [
        {
          "q": "What are the two exact, case-sensitive Power Query parameter names required to configure **Incremental Refresh** in Power BI?",
          "options": [
            "`RangeStart` and `RangeEnd` (DateTime type)",
            "`StartDate` and `EndDate`",
            "`MinRow` and `MaxRow`",
            "`From` and `To`"
          ],
          "correctIndex": 0,
          "explanation": "Power BI Service specifically looks for `RangeStart` and `RangeEnd` to dynamically build time partitions."
        },
        {
          "q": "Why MUST your Incremental Refresh filter use `>= RangeStart` and strictly **`< RangeEnd`** (NOT `<= RangeEnd`)?",
          "options": [
            "Using `<=` on both edges causes rows sitting on exact midnight boundaries (`00:00:00`) to fall into TWO neighboring partitions and get double-counted!",
            "Power Query forbids `<=`",
            "`<` makes dates sort alphabetically",
            "It skips Mondays"
          ],
          "correctIndex": 0,
          "explanation": "Half-open intervals `[RangeStart, RangeEnd)` ensure every timestamp lands in strictly ONE partition."
        },
        {
          "q": "What is the main advantage of building **Thin Reports** connected to ONE **Certified Semantic Model**?",
          "options": [
            "Every department builds its own tailored visuals while sharing ONE single, audited, consistent definition of Revenue, Margin, and RLS security!",
            "Thin reports don't need an internet connection",
            "It deletes all DAX measures",
            "It allows unlimited pie charts"
          ],
          "correctIndex": 0,
          "explanation": "Decoupling the semantic model from visual reports creates enterprise 'single version of truth' governance."
        },
        {
          "q": "Why do mature BI teams use **Deployment Pipelines (`Dev -> Test -> Prod`)** instead of editing live Production reports directly?",
          "options": [
            "So new DAX measures and layout edits are thoroughly audited in Test BEFORE executives ever see them, preventing mid-meeting Production breakages",
            "Because Power BI forbids saving in Production",
            "To double license costs",
            "To turn off Scheduled Refresh"
          ],
          "correctIndex": 0,
          "explanation": "Structured release gates protect executive trust in company dashboards."
        }
      ],
      "quiz": {
        "q": "What are the two exact, case-sensitive Power Query parameter names required to configure **Incremental Refresh** in Power BI?",
        "options": [
          "`RangeStart` and `RangeEnd` (DateTime type)",
          "`StartDate` and `EndDate`",
          "`MinRow` and `MaxRow`",
          "`From` and `To`"
        ],
        "correctIndex": 0,
        "explanation": "Power BI Service specifically looks for `RangeStart` and `RangeEnd` to dynamically build time partitions."
      }
    },
    {
      "id": "PBI_28",
      "title": "28. Microsoft PL-300 Certification Prep & Global Power BI Technical Interview Drills",
      "duration": "18 min self-paced",
      "zeroAssumption": "Ready to earn the globally respected **Microsoft Certified: Power BI Data Analyst Associate (Exam PL-300)** credential AND crush global BI interviews? This final capstone briefing aligns every skill you mastered directly against Microsoft's official 4-domain PL-300 blueprint!",
      "concept": "The **PL-300 Certification Exam** (passing score: `700 / 1000`, ~45–60 scenario & case-study questions) is one of the highest-ROI analytics credentials recognized by employers across Nigeria, the UK, Europe, Canada, and the US — and you have ALREADY studied all 4 official domains right inside this studio!\n\nMap your final 2-week PL-300 revision directly to Microsoft's exact exam weights:\n1. **Prepare the Data (25–30%)**: Power Query connectors, Import vs DirectQuery, Column Quality/Profile, Unpivot, Merge vs Append, Query Folding, and resolving Data Type errors.\n2. **Model the Data (25–30%)**: Star Schema (`1 -> *` Single-Direction), Role-Playing Dimensions (`USERELATIONSHIP`), Marked `Dim_Date` + Sort by Column, Explicit Measures vs Calculated Columns, `CALCULATE`, `SUMX`, `ALL`/`ALLSELECTED`, Time Intelligence, `RANKX`, and Performance Analyzer.\n3. **Visualize & Analyze the Data (25–30%)**: Right visual choice, Edit Interactions, Sync Slicers, Bookmarks, Drill-Through, Custom Tooltips, Field Parameters, Conditional Formatting (`fx`), and Key Influencers / Decomposition Tree.\n4. **Manage & Secure Power BI (15–20%)**: Workspace Roles (Viewer vs Contributor/Member/Admin), Static & Dynamic RLS (`USERPRINCIPALNAME()`), Power BI Apps, On-Premises Data Gateways, Scheduled Refresh, and Sensitivity Labels.",
      "workedExample": {
        "title": "Kemi Passes Microsoft PL-300 on Her First Attempt With 865 / 1000",
        "scenario": "Kemi wanted an internationally verifiable Microsoft credential to stand out for remote European BI Analyst roles.",
        "walkthrough": "After finishing all 6 Greach Power BI modules, Kemi spent 10 days completing Microsoft Learn's free PL-300 Practice Assessment, drilling SQLBI's `dax.guide` context puzzles, and reviewing Workspace Role + RLS edge cases.",
        "result": "She scored `865 / 1000` on her first sitting and added her verified Microsoft PL-300 badge to LinkedIn — triggering recruiter outreach within 2 weeks!"
      },
      "glossary": [
        {
          "term": "Exam PL-300",
          "meaning": "Microsoft's flagship global certification for Power BI Data Analysts (passing score `700/1000`), covering Prepare, Model, Visualize, and Manage/Secure."
        },
        {
          "term": "USERELATIONSHIP(col1, col2)",
          "meaning": "PL-300 favorite! Activates a dotted inactive relationship (e.g., `Dim_Date[Date]` -> `Fact_Sales[Ship_Date]`) inside `CALCULATE()` for Role-Playing Dimensions!"
        },
        {
          "term": "Microsoft Learn Free Practice Assessment",
          "meaning": "Official free unlimited PL-300 mock exam on `learn.microsoft.com` with full answer rationales."
        }
      ],
      "steps": [
        {
          "title": "Master Role-Playing Dimensions with USERELATIONSHIP",
          "detail": "When `Fact_Sales` has BOTH `Order_Date` (active solid line) and `Ship_Date` (inactive dotted line) linked to `Dim_Date`, write `Shipped Rev = CALCULATE([Total Revenue], USERELATIONSHIP(Dim_Date[Date], Fact_Sales[Ship_Date]))`!",
          "result": "You nail one of the most frequent PL-300 exam scenarios effortlessly."
        },
        {
          "title": "Memorize the Workspace Role vs RLS matrix",
          "detail": "Only **Viewers** are restricted by RLS; **Contributors, Members, and Admins** can edit workspace items and bypass RLS!",
          "result": "Guaranteed easy points on Domain 4 security questions."
        },
        {
          "title": "Take Microsoft's official free PL-300 Practice Assessment",
          "detail": "Open the Microsoft Learn PL-300 link in the End-of-Module Resource Hub below and aim for 85%+ consistently before booking your exam.",
          "result": "Total confidence for both PL-300 certification and live BI interviews."
        }
      ],
      "formula": "// Classic PL-300 Role-Playing Dimension Measure:\nShipped Revenue =\nCALCULATE(\n    [Total Revenue],\n    USERELATIONSHIP(Dim_Date[Date], Fact_Sales[Ship_Date])\n)",
      "syntax": "// Classic PL-300 Role-Playing Dimension Measure:\nShipped Revenue =\nCALCULATE(\n    [Total Revenue],\n    USERELATIONSHIP(Dim_Date[Date], Fact_Sales[Ship_Date])\n)",
      "code": "// Classic PL-300 Role-Playing Dimension Measure:\nShipped Revenue =\nCALCULATE(\n    [Total Revenue],\n    USERELATIONSHIP(Dim_Date[Date], Fact_Sales[Ship_Date])\n)",
      "breakdown": [
        "Only ONE active relationship can exist between `Dim_Date` and `Fact_Sales` at a time — additional date links stay inactive (dotted) and activate cleanly via `USERELATIONSHIP()`.",
        "Always read PL-300 case studies for clues like 'minimize model size' (-> Import + drop columns + Measures) vs 'restrict branch managers' (-> Dynamic RLS + Viewer role).",
        "Pairing our Capstone `.pbix` portfolio with PL-300 certification creates an unstoppable global BI resume!"
      ],
      "proTip": "During PL-300 case studies, read the **actual question sentence FIRST** before reading the 4-paragraph company background — you'll spot the exact relevant requirement in half the time!",
      "commonMistake": "Relying only on memorizing definitions without opening Power BI Desktop to test `CALCULATE`, `USERELATIONSHIP`, `View As` RLS, and `Performance Analyzer` hands-on.",
      "practiceTask": "Take our Module 6 Mastery Exam below, then click the official Microsoft Learn PL-300 link in the Resource Hub to benchmark your readiness score today!",
      "quizzes": [
        {
          "q": "Your `Fact_Sales` table has BOTH `Order_Date` (active solid link to `Dim_Date`) and `Ship_Date` (inactive dotted link to `Dim_Date`). How do you calculate `Shipped Revenue` without duplicating `Dim_Date`?",
          "options": [
            "`CALCULATE([Total Revenue], USERELATIONSHIP(Dim_Date[Date], Fact_Sales[Ship_Date]))`",
            "`SUM(Fact_Sales[Ship_Date])`",
            "`ALL(Dim_Date)`",
            "`TOTALYTD([Total Revenue], Fact_Sales[Ship_Date])`"
          ],
          "correctIndex": 0,
          "explanation": "`USERELATIONSHIP()` temporarily activates a dotted inactive relationship for the duration of that `CALCULATE()` call — a classic PL-300 staple!"
        },
        {
          "q": "Which Power BI Workspace role allows a business analyst to publish and edit reports inside a workspace WITHOUT being able to delete the workspace or add new Admin users?",
          "options": [
            "**Contributor** (can publish/edit content, cannot manage workspace access or delete the workspace)",
            "**Viewer** (read-only)",
            "**Admin** (full control including deletion)",
            "Guest"
          ],
          "correctIndex": 0,
          "explanation": "PL-300 loves testing least-privilege workspace roles: Viewer (read + RLS) < Contributor (publish/edit) < Member (share/apps) < Admin (full control)."
        },
        {
          "q": "A PL-300 question asks how to minimize `.pbix` file size and maximize refresh speed on a 10M-row table. Which 2 actions help MOST?",
          "options": [
            "Remove unused high-cardinality columns in Power Query AND replace numeric Calculated Columns with Explicit DAX Measures (plus disable Auto Date/Time)",
            "Switch every measure to a Calculated Column and turn Auto Date/Time ON",
            "Duplicate `Dim_Date` 5 times",
            "Use 3D pie charts"
          ],
          "correctIndex": 0,
          "explanation": "Lean Star Schemas + Explicit Measures + disabling Auto Date/Time maximize VertiPaq compression."
        },
        {
          "q": "Which built-in Power BI AI visual lets executives interactively break down `Total Revenue` step-by-step across ANY order of dimensions (`Region -> Channel -> Product` or `Product -> Region`) to find root causes?",
          "options": [
            "**Decomposition Tree** (interactive root-cause drilldown visual)",
            "Pie Chart",
            "Gauge Visual",
            "Plain Card"
          ],
          "correctIndex": 0,
          "explanation": "Decomposition Tree and Key Influencers are Microsoft's flagship built-in AI exploratory visuals frequently tested on PL-300."
        }
      ],
      "quiz": {
        "q": "Your `Fact_Sales` table has BOTH `Order_Date` (active solid link to `Dim_Date`) and `Ship_Date` (inactive dotted link to `Dim_Date`). How do you calculate `Shipped Revenue` without duplicating `Dim_Date`?",
        "options": [
          "`CALCULATE([Total Revenue], USERELATIONSHIP(Dim_Date[Date], Fact_Sales[Ship_Date]))`",
          "`SUM(Fact_Sales[Ship_Date])`",
          "`ALL(Dim_Date)`",
          "`TOTALYTD([Total Revenue], Fact_Sales[Ship_Date])`"
        ],
        "correctIndex": 0,
        "explanation": "`USERELATIONSHIP()` temporarily activates a dotted inactive relationship for the duration of that `CALCULATE()` call — a classic PL-300 staple!"
      }
    }
  ]
};
  const MOD_RESOURCES = {
  "mod1": [
    {
      "type": "Official Path",
      "title": "Microsoft Learn PL-300: Get & Clean Data With Power Query",
      "description": "Free official Microsoft modules on connecting sources, Applied Steps, Trim/Clean, Unpivot, and Merge/Append.",
      "url": "https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/",
      "actionLabel": "Microsoft Learn"
    },
    {
      "type": "Free Video Course",
      "title": "Guy in a Cube: Power BI Beginner & Power Query Tips",
      "description": "Clear, real-world workplace Power BI walkthroughs by former Microsoft engineers.",
      "url": "https://www.youtube.com/@GuyInACube",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Dataset",
      "title": "Power BI Module 1 Raw Sales Dataset (.xlsx)",
      "description": "Load this messy real-world sales file into Power Query Desktop to practice ETL steps.",
      "downloadPath": "downloads/PowerBI_M1_Raw_Sales_Dataset.xlsx",
      "downloadName": "PowerBI_M1_Raw_Sales_Dataset.xlsx",
      "actionLabel": "Raw Data (.xlsx)"
    },
    {
      "type": "Official Docs",
      "title": "Microsoft Official Power Query M Reference",
      "description": "Authoritative guide to every Power Query transformation and connector.",
      "url": "https://learn.microsoft.com/en-us/power-query/",
      "actionLabel": "Power Query Docs"
    }
  ],
  "mod2": [
    {
      "type": "Official Guide",
      "title": "Microsoft Learn: Understand Star Schema & Data Modeling",
      "description": "The single most important official Microsoft guide on Fact vs Dimension tables and `1 -> *` relationships.",
      "url": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
      "actionLabel": "Read Star Schema Guide"
    },
    {
      "type": "Free Video Course",
      "title": "Guy in a Cube: Star Schema, Date Tables & Measures vs Columns",
      "description": "Visual whiteboard explanations proving why flat tables fail and Star Schemas fly.",
      "url": "https://www.youtube.com/@GuyInACube",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Dataset",
      "title": "Power BI Module 2 Star Schema Tables (.xlsx)",
      "description": "Clean `Fact_Sales`, `Dim_Product`, `Dim_Region`, and `Dim_Date` sheets ready for Model View.",
      "downloadPath": "downloads/PowerBI_M2_Star_Schema_Tables.xlsx",
      "downloadName": "PowerBI_M2_Star_Schema_Tables.xlsx",
      "actionLabel": "Star Schema (.xlsx)"
    },
    {
      "type": "Free Video Course",
      "title": "SQLBI: Free Data Modeling & Introducing DAX Course",
      "description": "Marco Russo & Alberto Ferrari's gold-standard free foundational BI course.",
      "url": "https://www.sqlbi.com/p/introducing-dax-video-course/",
      "actionLabel": "Open SQLBI"
    }
  ],
  "mod3": [
    {
      "type": "Official Reference",
      "title": "DAX Guide (SQLBI): Complete Interactive DAX Dictionary",
      "description": "The #1 global reference for `SUMX`, `CALCULATE`, `DIVIDE`, `ALL`, `ALLSELECTED`, and `KEEPFILTERS`.",
      "url": "https://dax.guide/",
      "actionLabel": "Open dax.guide"
    },
    {
      "type": "Free Video Course",
      "title": "SQLBI: Introducing DAX (Complete Free Video Course)",
      "description": "Master Row Context vs Filter Context directly from the world's top DAX authors.",
      "url": "https://www.sqlbi.com/p/introducing-dax-video-course/",
      "actionLabel": "Watch Free Course"
    },
    {
      "type": "DAX Script",
      "title": "Power BI Module 3 Core DAX Measures (.dax)",
      "description": "Copy-ready Explicit Measures, `DIVIDE`, `SUMX`, `CALCULATE`, and `% of Selected Total` script.",
      "downloadPath": "downloads/PowerBI_M3_Core_DAX_Measures.dax",
      "downloadName": "PowerBI_M3_Core_DAX_Measures.dax",
      "actionLabel": "Core DAX (.dax)"
    },
    {
      "type": "Free Video Course",
      "title": "Guy in a Cube: CALCULATE & Filter Context Demystified",
      "description": "Short, visual breakdowns of tricky DAX filter propagation scenarios.",
      "url": "https://www.youtube.com/@GuyInACube",
      "actionLabel": "Watch Videos"
    }
  ],
  "mod4": [
    {
      "type": "Pattern Library",
      "title": "SQLBI DAX Patterns: Time Intelligence & Semi-Additive Balances",
      "description": "Battle-tested production patterns for YTD, YoY %, Rolling 12M, and Closing Balances.",
      "url": "https://www.daxpatterns.com/",
      "actionLabel": "Browse DAX Patterns"
    },
    {
      "type": "Official Reference",
      "title": "DAX Guide: DATESYTD, SAMEPERIODLASTYEAR, DATESINPERIOD & RANKX",
      "description": "Exact syntax, notes, and pitfalls for every Time Intelligence and Ranking function.",
      "url": "https://dax.guide/",
      "actionLabel": "Open dax.guide"
    },
    {
      "type": "DAX Script",
      "title": "Power BI Module 4 Time Intelligence DAX (.dax)",
      "description": "Downloadable YTD, PY, YoY %, `VAR/RETURN`, Rolling Average, and `RANKX` script.",
      "downloadPath": "downloads/PowerBI_M4_Time_Intelligence_DAX.dax",
      "downloadName": "PowerBI_M4_Time_Intelligence_DAX.dax",
      "actionLabel": "Time DAX (.dax)"
    },
    {
      "type": "Official Path",
      "title": "Microsoft Learn: Advanced DAX Calculations Module",
      "description": "Structured official training exercises on variables, iterators, and time intelligence.",
      "url": "https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/",
      "actionLabel": "Microsoft Learn"
    }
  ],
  "mod5": [
    {
      "type": "Free Video Course",
      "title": "Guy in a Cube: Bookmarks, Drill-Through, Tooltips & Field Parameters",
      "description": "Hands-on walkthroughs for building clean app-like interactive Power BI dashboards.",
      "url": "https://www.youtube.com/@GuyInACube",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Theme Template",
      "title": "Greach Executive Power BI Theme (.json)",
      "description": "Import straight into `View -> Themes -> Browse for themes` for instant Greach Navy/Teal branding!",
      "downloadPath": "downloads/PowerBI_M5_Executive_Theme_Template.json",
      "downloadName": "PowerBI_M5_Executive_Theme_Template.json",
      "actionLabel": "Theme (.json)"
    },
    {
      "type": "Official Docs",
      "title": "Microsoft Learn: Design Effective Power BI Reports",
      "description": "Official design guidance on visual hierarchy, Edit Interactions, Sync Slicers, and Field Parameters.",
      "url": "https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/",
      "actionLabel": "Microsoft Learn"
    },
    {
      "type": "Pattern Library",
      "title": "SQLBI: Dynamic Format Strings & Calculation Groups",
      "description": "Clean enterprise patterns for dynamic currency/percentage formatting inside switchable visuals.",
      "url": "https://www.daxpatterns.com/",
      "actionLabel": "Explore Patterns"
    }
  ],
  "mod6": [
    {
      "type": "Certification Prep",
      "title": "Microsoft Learn: Official PL-300 Study Guide & Free Practice Exam",
      "description": "Take Microsoft's official free PL-300 Practice Assessment and review all 4 exam domains!",
      "url": "https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/",
      "actionLabel": "Launch PL-300 Prep"
    },
    {
      "type": "Capstone Pack",
      "title": "Power BI Module 6 Capstone BI Starter Pack (.xlsx)",
      "description": "Complete multi-sheet Capstone dataset ready to build your Star Schema + RLS `.pbix` portfolio.",
      "downloadPath": "downloads/PowerBI_M6_Capstone_BI_Starter_Pack.xlsx",
      "downloadName": "PowerBI_M6_Capstone_BI_Starter_Pack.xlsx",
      "actionLabel": "Capstone (.xlsx)"
    },
    {
      "type": "Free Video Course",
      "title": "Guy in a Cube: Row-Level Security, Gateways & Performance Analyzer",
      "description": "Step-by-step enterprise walkthroughs on Dynamic RLS, Incremental Refresh, and Deployment Pipelines.",
      "url": "https://www.youtube.com/@GuyInACube",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Official Reference",
      "title": "DAX Guide: USERELATIONSHIP & USERPRINCIPALNAME Reference",
      "description": "Review the exact DAX functions tested repeatedly on PL-300 and senior BI interviews.",
      "url": "https://dax.guide/",
      "actionLabel": "Open dax.guide"
    }
  ]
};
  CURRICULUM.forEach(function (mod) {
    const add = EXTRA_LESSONS[mod.modKey];
    if (add && add.length) {
      add.forEach(function (nl) {
        if (!mod.lessons.some(function (x) { return x.id === nl.id; })) {
          mod.lessons.push(nl);
        }
      });
    }
    const res = MOD_RESOURCES[mod.modKey] || [];
    mod.resources = res;
    if (MODULE_META[mod.modKey]) MODULE_META[mod.modKey].resources = res;
    const examQs = [];
    mod.lessons.forEach(function (l) {
      if (examQs.length >= 5) return;
      const ql = Array.isArray(l.quizzes) && l.quizzes.length ? l.quizzes : (l.quiz ? [l.quiz] : []);
      if (ql.length) examQs.push(ql[ql.length - 1]);
    });
    if (examQs.length < 5 && mod.lessons.length) {
      const ql0 = mod.lessons[0].quizzes || [];
      if (ql0.length >= 2) examQs.push(ql0[1]);
    }
    mod.moduleExam = examQs;
    if (MODULE_META[mod.modKey]) MODULE_META[mod.modKey].moduleExam = examQs;
  });


  // === ATTACH DOWNLOADABLE COURSE PDF CHEAT SHEET ===
  const COURSE_PDF_CARD = {"type": "PDF Cheat Sheet", "title": "Greach Power BI, DAX & PL-300 Cheat Sheet (.pdf)", "description": "Downloadable printable PDF covering Power Query, Star Schema, CALCULATE/SUMX/ALLSELECTED, Time Intelligence, Field Parameters & Dynamic RLS.", "downloadPath": "downloads/Greach_PowerBI_DAX_CheatSheet.pdf", "downloadName": "Greach_PowerBI_DAX_CheatSheet.pdf", "actionLabel": "PDF Cheat Sheet"};
  CURRICULUM.forEach(function (mod) {
    mod.resources = Array.isArray(mod.resources) ? mod.resources : [];
    if (!mod.resources.some(function (r) { return r.downloadName === COURSE_PDF_CARD.downloadName; })) {
      mod.resources.push(COURSE_PDF_CARD);
    }
  });

  // === SEQUENTIAL LESSON NUMBERING (1..28) ===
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

  window.GreachPowerBICurriculum = {
    MODULE_META: MODULE_META,
    MODULE_TOURS: MODULE_TOURS,
    CURRICULUM: CURRICULUM
  };
})();
