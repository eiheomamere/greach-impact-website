/**
 * Greach Impact Academy — Standardized Excel Beginners (24) & Advanced (24) Curriculum
 * 12 Modules x 4 Deeply Granular, Zero-Assumption, Humanized Lessons (48 Lessons, 192 Quiz Questions)
 */
(function () {
  'use strict';

  const MODULE_META = {
  "mod1": {
    "moduleNum": 1,
    "track": "beginners",
    "shortLabLabel": "Module 1 Grid & Cell Lab",
    "badge": "BEGINNERS MODULE 1 \u2022 Your First Day in Excel: Cells, Rows, Columns & Navigation",
    "name": "Beginners Practice Workbook (.xlsx)",
    "fileName": "Excel_Beginners_Practice_Workbook.xlsx",
    "filePath": "downloads/Excel_Beginners_Practice_Workbook.xlsx",
    "extLabel": "Excel (.xlsx)",
    "diagramKey": "excel_grid_basics",
    "starterFormula": "=B2*C2",
    "description": "Hands-on Beginners workbook with live formulas, target status IF rules, and a bar chart."
  },
  "mod2": {
    "moduleNum": 2,
    "track": "beginners",
    "shortLabLabel": "Module 2 Formatting & Numbers Lab",
    "badge": "BEGINNERS MODULE 2 \u2022 Formatting Currency (NGN), Dates, Percentages & Clean Tables",
    "name": "Beginners Practice Workbook (.xlsx)",
    "fileName": "Excel_Beginners_Practice_Workbook.xlsx",
    "filePath": "downloads/Excel_Beginners_Practice_Workbook.xlsx",
    "extLabel": "Excel (.xlsx)",
    "starterFormula": "=SUM(D2:D7)",
    "description": "Practice formatting Naira amounts, percentages, borders, and readable column widths."
  },
  "mod3": {
    "moduleNum": 3,
    "track": "beginners",
    "shortLabLabel": "Module 3 Core Formulas Lab",
    "badge": "BEGINNERS MODULE 3 \u2022 SUM, AVERAGE, MIN, MAX, COUNT & Locking Cells ($ F4)",
    "name": "Beginners Practice Workbook (.xlsx)",
    "fileName": "Excel_Beginners_Practice_Workbook.xlsx",
    "filePath": "downloads/Excel_Beginners_Practice_Workbook.xlsx",
    "extLabel": "Excel (.xlsx)",
    "diagramKey": "excel_grid_basics",
    "starterFormula": "=AVERAGE(D2:D7)",
    "description": "Live order table to practice SUM, AVERAGE, MIN, MAX, and absolute cell references."
  },
  "mod4": {
    "moduleNum": 4,
    "track": "beginners",
    "shortLabLabel": "Module 4 IF & Logic Lab",
    "badge": "BEGINNERS MODULE 4 \u2022 Teaching Excel to Decide: IF, AND, OR & Conditional Formatting",
    "name": "Beginners Practice Workbook (.xlsx)",
    "fileName": "Excel_Beginners_Practice_Workbook.xlsx",
    "filePath": "downloads/Excel_Beginners_Practice_Workbook.xlsx",
    "extLabel": "Excel (.xlsx)",
    "starterFormula": "=IF(D2>=250000,\"Above Target\",\"Standard\")",
    "description": "Practice automated target labels and color highlights on real shop transactions."
  },
  "mod5": {
    "moduleNum": 5,
    "track": "beginners",
    "shortLabLabel": "Module 5 Cleaning & Tables Lab",
    "badge": "BEGINNERS MODULE 5 \u2022 Cleaning Messy Text (TRIM/PROPER), Sorting, Filtering & Ctrl+T",
    "name": "Full 64-Lesson Exercise Workbook (.xlsx)",
    "fileName": "Master_Excel_Course_Exercises.xlsx",
    "filePath": "Master_Excel_Course_Exercises.xlsx",
    "extLabel": "Exercises (.xlsx)",
    "starterFormula": "=COUNTIF(E2:E7,\"Lagos\")",
    "description": "Clean real messy branch names, remove duplicates, and convert ranges into Excel Tables."
  },
  "mod6": {
    "moduleNum": 6,
    "track": "beginners",
    "shortLabLabel": "Module 6 Charts & Capstone Lab",
    "badge": "BEGINNERS MODULE 6 \u2022 Building Clean Business Charts, PDF Printing & Beginners Capstone",
    "name": "Beginners Practice Workbook (.xlsx)",
    "fileName": "Excel_Beginners_Practice_Workbook.xlsx",
    "filePath": "downloads/Excel_Beginners_Practice_Workbook.xlsx",
    "extLabel": "Excel (.xlsx)",
    "starterFormula": "=SUMIF(E2:E7,\"Lagos\",D2:D7)",
    "description": "Complete your Beginners Sales Tracker with live totals, IF status, and a clean Bar Chart."
  },
  "mod7": {
    "moduleNum": 7,
    "track": "advanced",
    "shortLabLabel": "Module 7 SUMIFS & COUNTIFS Lab",
    "badge": "ADVANCED MODULE 7 \u2022 Multi-Criteria Analytics: SUMIFS, COUNTIFS & AVERAGEIFS",
    "name": "Advanced Analytics Workbook (.xlsx)",
    "fileName": "Excel_Advanced_Analytics_Workbook.xlsx",
    "filePath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
    "extLabel": "Advanced (.xlsx)",
    "starterFormula": "=SUMIF(E2:E7,\"Lagos\",D2:D7)",
    "description": "Multi-branch regional analytics workbook with live SUMIFS, AVERAGEIF, and Margin % formulas."
  },
  "mod8": {
    "moduleNum": 8,
    "track": "advanced",
    "shortLabLabel": "Module 8 XLOOKUP & INDEX/MATCH Lab",
    "badge": "ADVANCED MODULE 8 \u2022 Master Lookups: VLOOKUP, INDEX/MATCH, XLOOKUP & IFERROR",
    "name": "Advanced Analytics Workbook (.xlsx)",
    "fileName": "Excel_Advanced_Analytics_Workbook.xlsx",
    "filePath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
    "extLabel": "Advanced (.xlsx)",
    "starterFormula": "=MAX(D2:D7)",
    "description": "Practice exact lookup matching across separate tables with clean IFERROR / XLOOKUP fallbacks."
  },
  "mod9": {
    "moduleNum": 9,
    "track": "advanced",
    "shortLabLabel": "Module 9 Dynamic Arrays Lab",
    "badge": "ADVANCED MODULE 9 \u2022 Modern Dynamic Arrays: FILTER, UNIQUE, SORT & LET",
    "name": "Advanced Analytics Workbook (.xlsx)",
    "fileName": "Excel_Advanced_Analytics_Workbook.xlsx",
    "filePath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
    "extLabel": "Advanced (.xlsx)",
    "starterFormula": "=COUNTIF(D2:D7,\">=250000\")",
    "description": "Modern spilling array formulas that automatically resize whenever new sales rows arrive."
  },
  "mod10": {
    "moduleNum": 10,
    "track": "advanced",
    "shortLabLabel": "Module 10 Power Query ETL Lab",
    "badge": "ADVANCED MODULE 10 \u2022 Power Query Automation: Folders, Unpivot, Merge & 1-Click Refresh",
    "name": "Advanced Analytics Workbook (.xlsx)",
    "fileName": "Excel_Advanced_Analytics_Workbook.xlsx",
    "filePath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
    "extLabel": "Advanced (.xlsx)",
    "starterFormula": "=SUM(D2:D7)",
    "description": "Automate repetitive monthly spreadsheet merging and cleaning without writing VBA."
  },
  "mod11": {
    "moduleNum": 11,
    "track": "advanced",
    "shortLabLabel": "Module 11 PivotTables & Modeling Lab",
    "badge": "ADVANCED MODULE 11 \u2022 Multi-Layer PivotTables, Calculated Fields, Slicers & Data Model",
    "name": "Advanced Analytics Workbook (.xlsx)",
    "fileName": "Excel_Advanced_Analytics_Workbook.xlsx",
    "filePath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
    "extLabel": "Advanced (.xlsx)",
    "starterFormula": "=SUM(D2:D7)/COUNT(D2:D7)",
    "description": "Summarize tens of thousands of rows in 30 seconds using PivotTables and Calculated Fields."
  },
  "mod12": {
    "moduleNum": 12,
    "track": "advanced",
    "shortLabLabel": "Module 12 What-If & Capstone Lab",
    "badge": "ADVANCED MODULE 12 \u2022 Goal Seek, Data Validation, Forecasting & Advanced Capstone",
    "name": "Advanced Analytics Workbook (.xlsx)",
    "fileName": "Excel_Advanced_Analytics_Workbook.xlsx",
    "filePath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
    "extLabel": "Advanced (.xlsx)",
    "starterFormula": "=SUM(D2:D7)*1.1",
    "description": "Model revenue targets, protect data entry with dropdowns, and deliver your Advanced Capstone."
  }
};

  const MODULE_TOURS = {
  "mod1": [
    {
      "id": "exm1_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm1_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod2": [
    {
      "id": "exm2_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm2_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod3": [
    {
      "id": "exm3_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm3_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod4": [
    {
      "id": "exm4_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm4_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod5": [
    {
      "id": "exm5_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm5_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod6": [
    {
      "id": "exm6_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm6_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod7": [
    {
      "id": "exm7_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm7_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod8": [
    {
      "id": "exm8_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm8_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod9": [
    {
      "id": "exm9_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm9_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod10": [
    {
      "id": "exm10_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm10_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod11": [
    {
      "id": "exm11_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm11_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ],
  "mod12": [
    {
      "id": "exm12_1",
      "badge": "1",
      "title": "Edit Live Cells & Watch Formulas Recalculate",
      "whatItIs": "A live mini Excel spreadsheet right inside your browser! Every row represents a real retail sale (Item, Units, Unit Price, Revenue, Branch).",
      "whatToTry": "Click any Units or Price cell in the grid below and change a number \u2014 watch Revenue and your active formula answer recalculate instantly.",
      "howYourself": "Download the matching .xlsx workbook and open it in Microsoft Excel Desktop or Excel for the Web."
    },
    {
      "id": "exm12_2",
      "badge": "2",
      "title": "Test Real Excel Formulas in the Formula Bar",
      "whatItIs": "The Formula Bar evaluates live Excel formulas (`=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=SUMIF(...)`, `=COUNTIF(...)`, `=MAX(...)`, `=MIN(...)`) against the live grid.",
      "whatToTry": "Type your own formula or click a preset button, then test yourself on the Graded Hands-On Excel Challenge right below!",
      "howYourself": "Always start every Excel formula with an equals sign `=` so Excel knows to calculate instead of showing plain text."
    }
  ]
};

  const CURRICULUM = [
  {
    "module": "Module 1: Your Very First Day in Excel",
    "tag": "BEGINNERS MODULE 1 \u2022 EXCEL FROM ZERO",
    "modKey": "mod1",
    "track": "beginners",
    "lessons": [
      {
        "id": "EXB_1",
        "title": "1. Meeting Excel for the First Time: Rows, Columns & Cells",
        "duration": "15 min self-paced",
        "zeroAssumption": "Never opened Microsoft Excel before \u2014 or opened it once and felt intimidated by all the tiny boxes? Breathe easy. Excel is simply a smart digital ledger book made of numbered horizontal lines (Rows) and lettered vertical lanes (Columns).",
        "concept": "When you open a blank Excel file, you are looking at a **Workbook** (like a whole notebook). Inside that notebook are tabs along the bottom called **Worksheets** (like individual pages \u2014 Sheet1, Sheet2).\n\nEvery single box on the page is called a **Cell**, and every cell has its own unique street address made by combining its **Column Letter** first and its **Row Number** second. So the box sitting in Column B and Row 4 is called cell `B4` \u2014 never `4B`!\n\nRight above the grid sits the **Formula Bar** (`fx`). Whenever you click a cell, the Formula Bar shows what is *truly* stored inside that box (whether it is plain typed text, a number, or a live formula calculating behind the scenes).",
        "whyItMatters": "Understanding cell addresses (`A1`, `B4`, `D12`) is the foundation of everything in Excel \u2014 every formula, chart, and report you will ever build points to these exact coordinates.",
        "workedExample": {
          "title": "Ngozi's First Morning at a Surulere Pharmacy",
          "scenario": "Ngozi just started working as an inventory clerk at a busy community pharmacy in Surulere, Lagos. Her supervisor hands her a paper notebook of 45 medicine prices and says, \"Please type this into Excel so we stop losing paper records.\" Ngozi opens Excel and freezes at the blank grid.",
          "walkthrough": "1. Ngozi clicks cell `A1` and types `Medicine Name`, presses `Tab` to hop right into `B1` and types `Packs in Stock`, presses `Tab` into `C1` and types `Price (NGN)`.\n2. She presses `Enter` to drop neatly to Row 2 (`A2`: Paracetamol, `B2`: 30, `C2`: 850).\n3. When her supervisor asks \"Where is Vitamin C's price?\", Ngozi glances at Column C, Row 5 and replies instantly: \"Cell `C5`!\"",
          "result": "In 15 minutes, Ngozi turns a messy paper notebook into a clean, searchable digital sheet \u2014 and feels completely at home on the Excel grid."
        },
        "glossary": [
          {
            "term": "Workbook vs. Worksheet",
            "meaning": "A Workbook is the entire `.xlsx` file; a Worksheet is a single tab/page inside that file."
          },
          {
            "term": "Cell Address (e.g., B4)",
            "meaning": "The unique location of one box: Column Letter first, Row Number second."
          },
          {
            "term": "Formula Bar (fx)",
            "meaning": "The long white strip above the grid that displays the exact text or formula stored in the selected cell."
          }
        ],
        "steps": [
          {
            "title": "Click cell A1 and look at the Name Box",
            "detail": "Open Microsoft Excel (or switch to our View How It Looks live grid) and click different boxes while watching the Name Box on the top-left change (`A1`, `B2`, `D5`).",
            "result": "You can locate any cell address in under 1 second."
          },
          {
            "title": "Practice moving with Tab and Enter",
            "detail": "Type a product name in `A2`, press `Tab` (moves right to `B2`), type a number, then press `Enter` (drops to the next row).",
            "result": "Fast, smooth keyboard entry without touching your mouse every second."
          },
          {
            "title": "Rename Sheet1 to something human",
            "detail": "Double-click the `Sheet1` tab at the bottom-left of Excel, type `Daily_Sales`, and press `Enter`.",
            "result": "Your workbook stays organized from day one."
          }
        ],
        "code": "// Reading Excel Cell Addresses:\nColumn Letter + Row Number\nA1  -> Column A, Row 1 (Top-left corner)\nC5  -> Column C, Row 5\nB2:D7 -> A rectangular \"Range\" from B2 down to D7",
        "breakdown": [
          "A colon `:` means \"through\" \u2014 so `B2:B7` means every cell from `B2` all the way down to `B7`.",
          "Text naturally aligns to the LEFT edge of a cell; real numbers naturally align to the RIGHT edge."
        ],
        "proTip": "Double-click the tiny border line between column letters `A` and `B` at the top \u2014 Excel automatically widens Column A to fit your longest word!",
        "commonMistake": "Typing numbers with letters mixed inside (like `NGN 5000` instead of typing `5000` and formatting as currency) \u2014 Excel treats `NGN 5000` as plain text and refuses to add it!",
        "practiceTask": "Open the View How It Looks live lab, click cell `B2`, change the Units from `14` to `20`, and watch Revenue in `D2` update immediately.",
        "quizzes": [
          {
            "q": "In Excel, what is the correct address for the cell sitting in Column D and Row 8?",
            "options": [
              "D8",
              "8D",
              "Row8-D",
              "ColD#8"
            ],
            "correctIndex": 0,
            "explanation": "Excel always writes the Column Letter first followed by the Row Number (`D8`)."
          },
          {
            "q": "What does the range `B2:B10` refer to?",
            "options": [
              "Every cell from B2 down through B10",
              "Only cell B2 and cell B10",
              "Column B multiplied by 10",
              "Row 2 across to Row 10"
            ],
            "correctIndex": 0,
            "explanation": "The colon `:` represents a continuous block of cells from the start cell through the end cell."
          },
          {
            "q": "Ngozi types `\"NGN 850\"` directly into a cell and notices it hugs the LEFT edge. What does that tell her?",
            "options": [
              "Excel stored it as text, so math formulas will ignore or error on it",
              "Excel automatically formatted it as currency",
              "Her keyboard is broken",
              "The cell is locked"
            ],
            "correctIndex": 0,
            "explanation": "Pure numbers right-align by default; left alignment signals Excel sees text instead of a calculable number."
          },
          {
            "q": "What is the difference between a Workbook and a Worksheet?",
            "options": [
              "A Workbook is the entire .xlsx file; Worksheets are the individual tabs inside it",
              "They are two words for a single cell",
              "A Worksheet holds multiple Workbooks",
              "A Workbook is only for charts"
            ],
            "correctIndex": 0,
            "explanation": "Think of a Workbook as a binder and Worksheets as the individual pages/tabs inside."
          }
        ],
        "quiz": {
          "q": "In Excel, what is the correct address for the cell sitting in Column D and Row 8?",
          "options": [
            "D8",
            "8D",
            "Row8-D",
            "ColD#8"
          ],
          "correctIndex": 0,
          "explanation": "Excel always writes the Column Letter first followed by the Row Number (`D8`)."
        }
      },
      {
        "id": "EXB_2",
        "title": "2. Entering, Editing & Fixing Data Without Panic",
        "duration": "14 min self-paced",
        "zeroAssumption": "Many beginners accidentally erase an entire sentence inside a cell because they start typing right on top of it. Learning the 3 simple ways to edit and undo removes that fear forever.",
        "concept": "In Excel, clicking a cell once and typing **replaces** everything inside it. If you only want to fix one typo inside a long title, either **double-click the cell**, press **`F2`** on your keyboard, or click inside the **Formula Bar** at the top.\n\nMade a mistake? Press **`Ctrl + Z` (Undo)** immediately \u2014 Excel remembers dozens of your recent actions so you can reverse mistakes calmly. And whenever you want to copy a pattern down a column (like Monday, Tuesday, Wednesday or Jan, Feb, Mar), grab the tiny green square at the bottom-right corner of the cell \u2014 called the **Fill Handle** \u2014 and drag it down!",
        "whyItMatters": "Smooth editing, Fill Handle auto-fill, and Undo turn slow, anxious typing into confident, effortless spreadsheet entry.",
        "workedExample": {
          "title": "Musa Typing a 12-Month Rent Schedule in Abuja",
          "scenario": "Musa manages a small co-working space in Wuse II, Abuja, and needs a clean 12-month rent tracker from January to December for 2026. He starts typing every month name manually and misspells \"February\".",
          "walkthrough": "1. Instead of retyping, Musa double-clicks the cell (or presses `F2`) and fixes just the missing `r` in `February`.\n2. Next, he types `January` in `A2`, drags the tiny green **Fill Handle** down to `A13`, and Excel fills February through December automatically in 2 seconds!\n3. When he accidentally deletes Row 5, he presses `Ctrl + Z` and brings it right back.",
          "result": "Musa finishes his entire 12-month tracker in 3 minutes flat with zero typos and zero stress."
        },
        "glossary": [
          {
            "term": "Fill Handle",
            "meaning": "The small green square at the bottom-right corner of a selected cell; dragging it copies formulas or auto-fills sequences like Jan\u2013Dec."
          },
          {
            "term": "F2 Key",
            "meaning": "Enters Edit Mode directly inside the selected cell so you can fix one letter without erasing the whole cell."
          },
          {
            "term": "Ctrl + Z / Ctrl + Y",
            "meaning": "Undo your last mistake (`Ctrl + Z`) or Redo an undone step (`Ctrl + Y`)."
          }
        ],
        "steps": [
          {
            "title": "Practice Single-Click vs Double-Click Editing",
            "detail": "Type `\"Lagos Branch\"` in a cell, click away, click it once and press `F2` to add `\" - Ikeja\"` without erasing `\"Lagos Branch\"`.",
            "result": "Your cursor blinks neatly at the end of the text."
          },
          {
            "title": "Test the Fill Handle on Months and Numbers",
            "detail": "Type `Jan` in `A2` and drag the bottom-right green square down 6 rows; next type `1` in `B2`, `2` in `B3`, select BOTH, and drag down.",
            "result": "Excel fills `Jan..Jun` and `1, 2, 3, 4, 5, 6` automatically."
          },
          {
            "title": "Save Early with Ctrl + S",
            "detail": "Press `Ctrl + S` every few minutes and turn on AutoSave if your file is on OneDrive.",
            "result": "Zero lost work even if power flickers."
          }
        ],
        "code": "// Essential Beginner Editing Shortcuts:\nF2        -> Edit inside the active cell\nEsc       -> Cancel your edit and restore original cell value\nCtrl + Z  -> Undo last action\nCtrl + S  -> Save workbook immediately",
        "breakdown": [
          "Pressing `Esc` while editing safely cancels your change without touching what was originally in the cell.",
          "To auto-fill `1, 2, 3...`, select BOTH `1` and `2` before dragging the Fill Handle so Excel sees the +1 step pattern."
        ],
        "proTip": "If you ever feel stuck halfway through typing inside a cell and Excel starts clicking weird cells, press the `Esc` key once \u2014 it safely exits edit mode!",
        "commonMistake": "Dragging the Fill Handle on just a single `1` and wondering why Excel filled `1, 1, 1, 1` instead of `1, 2, 3, 4` (Excel needs `1` and `2` selected together to spot a counting pattern!).",
        "practiceTask": "In your downloaded Beginners Workbook, test typing `Q1` in a blank cell and dragging the Fill Handle across 4 columns to watch Excel auto-generate `Q1, Q2, Q3, Q4`.",
        "quizzes": [
          {
            "q": "You clicked a cell with a long formula and accidentally started typing over it. Which key safely cancels your mistake before pressing Enter?",
            "options": [
              "Esc",
              "Delete",
              "Tab",
              "Shift"
            ],
            "correctIndex": 0,
            "explanation": "Pressing `Esc` aborts the current in-progress edit and restores the cell's previous value immediately."
          },
          {
            "q": "How do you edit a single typo inside cell B4 without erasing the rest of the text?",
            "options": [
              "Double-click B4 or press F2",
              "Click B4 once and start typing",
              "Press Delete",
              "Close and reopen Excel"
            ],
            "correctIndex": 0,
            "explanation": "Double-clicking, pressing F2, or clicking the Formula Bar puts you into Edit Mode without overwriting."
          },
          {
            "q": "What is the tiny green square at the bottom-right corner of a selected Excel cell called?",
            "options": [
              "The Fill Handle",
              "The Pivot Button",
              "The Undo Corner",
              "The Macro Dot"
            ],
            "correctIndex": 0,
            "explanation": "Dragging the Fill Handle copies formulas or auto-completes patterns like days, months, and number series."
          },
          {
            "q": "Musa typed `1` in cell A2 and dragged the Fill Handle down, getting `1, 1, 1, 1`. How does he get `1, 2, 3, 4` instead?",
            "options": [
              "Type 1 in A2 and 2 in A3, select both cells, then drag the Fill Handle",
              "Type 1 in bold font",
              "Press Ctrl+Z twice",
              "Widen Column A"
            ],
            "correctIndex": 0,
            "explanation": "Selecting both 1 and 2 gives Excel the step pattern (+1) to extend automatically."
          }
        ],
        "quiz": {
          "q": "You clicked a cell with a long formula and accidentally started typing over it. Which key safely cancels your mistake before pressing Enter?",
          "options": [
            "Esc",
            "Delete",
            "Tab",
            "Shift"
          ],
          "correctIndex": 0,
          "explanation": "Pressing `Esc` aborts the current in-progress edit and restores the cell's previous value immediately."
        }
      },
      {
        "id": "EXB_3",
        "title": "3. Moving Like a Pro: Selecting Ranges, Copying & Keyboard Shortcuts",
        "duration": "14 min self-paced",
        "zeroAssumption": "Scrolling down 5,000 rows with a mouse wheel takes forever and makes your hand ache. Four tiny keyboard shortcuts let even a first-week beginner jump across huge spreadsheets in a blink.",
        "concept": "Holding **`Ctrl` + an Arrow Key** (`Ctrl + Down`, `Ctrl + Right`) teleports your cursor straight to the very edge of your data block. Add **`Shift`** (`Ctrl + Shift + Down`) and Excel **highlights** that entire column from top to bottom in half a second!\n\nAlso learn the huge difference between **Paste (`Ctrl + V`)** (which pastes everything: formula + colors + borders) and **Paste Values (`Ctrl + Shift + V` or Right-click -> Values `123`)** (which pastes ONLY the final calculated number, leaving behind fragile formulas when emailing a summary to another department).",
        "whyItMatters": "Mastering `Ctrl + Shift + Arrow` and `Paste Values` literally saves analysts hours every single week and prevents broken `#REF!` paste errors.",
        "workedExample": {
          "title": "Ada Selecting 1,200 Payroll Rows in 2 Seconds",
          "scenario": "Ada is an HR assistant in Victoria Island verifying 1,200 staff salaries. Previously, she dragged her mouse down all 1,200 rows \u2014 and half the time she overshot to row 3,000 and had to start over.",
          "walkthrough": "1. Ada clicks cell `C2` (the first salary).\n2. She presses `Ctrl + Shift + Down Arrow` once.\n3. Excel highlights `C2:C1201` with pinpoint accuracy in less than half a second, and shows the instant Sum and Average in the bottom-right Status Bar!",
          "result": "Ada finishes checking all 1,200 rows before her tea even cools \u2014 without touching the scrollbar once."
        },
        "glossary": [
          {
            "term": "Ctrl + Arrow",
            "meaning": "Jumps instantly to the last filled cell in that direction."
          },
          {
            "term": "Ctrl + Shift + Arrow",
            "meaning": "Selects every cell from your current cell to the end of the data block."
          },
          {
            "term": "Paste Values (123)",
            "meaning": "Pastes only the final calculated result instead of the underlying formula or formatting."
          }
        ],
        "steps": [
          {
            "title": "Jump to the bottom of a column",
            "detail": "Click cell `A4` in your Beginners Workbook and press `Ctrl + Down Arrow`.",
            "result": "Cursor jumps straight to the last row of the table instantly."
          },
          {
            "title": "Select a whole column of numbers",
            "detail": "Click `F4` and press `Ctrl + Shift + Down Arrow`, then glance at the bottom-right gray Status Bar.",
            "result": "Excel immediately previews Average, Count, and Sum without even writing a formula!"
          },
          {
            "title": "Practice Copy + Paste Values",
            "detail": "Copy a formula cell (`Ctrl + C`), click an empty cell, right-click -> Paste Values (`123`).",
            "result": "The Formula Bar now shows a clean fixed number instead of a formula."
          }
        ],
        "code": "// 5 Daily Time-Saving Excel Shortcuts:\nCtrl + Arrow          -> Jump to edge of data\nCtrl + Shift + Arrow  -> Highlight to edge of data\nCtrl + C / Ctrl + V   -> Copy / Paste\nCtrl + Home           -> Jump back to cell A1 immediately\nAlt + =               -> Instant AutoSum!",
        "breakdown": [
          "Notice the Status Bar at the very bottom-right of Excel: highlight any group of numbers to preview Sum, Count, and Average for free!"
        ],
        "proTip": "Whenever you copy a clean summary table from a complex workbook into a separate email workbook, use **Paste Values** so the recipient never gets `#REF!` broken links!",
        "commonMistake": "Using `Ctrl + A` twice vs once: pressing `Ctrl + A` once selects only your current data table; pressing it twice selects all 1,048,576 empty rows on the entire sheet!",
        "practiceTask": "Open `Excel_Beginners_Practice_Workbook.xlsx`, click cell `F4`, press `Ctrl + Shift + Down`, and read the instant Sum in Excel's bottom-right Status Bar.",
        "quizzes": [
          {
            "q": "Which keyboard shortcut selects an entire column of data from the active cell down to the last filled row?",
            "options": [
              "Ctrl + Shift + Down Arrow",
              "Alt + Tab",
              "Ctrl + P",
              "Shift + Space"
            ],
            "correctIndex": 0,
            "explanation": "Holding Ctrl + Shift + Down Arrow jumps to the bottom edge while selecting every cell along the way."
          },
          {
            "q": "When should you choose \"Paste Values (123)\" instead of normal Paste (`Ctrl + V`)?",
            "options": [
              "When you want ONLY the final calculated numbers without copying formulas or colors",
              "When you want to delete a sheet",
              "When you want to create a chart",
              "When you want formulas to break"
            ],
            "correctIndex": 0,
            "explanation": "Paste Values locks in the displayed numbers so moving data to another file never causes #REF! formula errors."
          },
          {
            "q": "Where can you instantly see the Sum, Count, and Average of highlighted numbers WITHOUT writing any formula?",
            "options": [
              "The bottom-right Excel Status Bar",
              "The File menu",
              "The Print dialog",
              "The Sheet tab name"
            ],
            "correctIndex": 0,
            "explanation": "Excel automatically calculates live Sum, Count, and Average in the Status Bar whenever 2+ numeric cells are selected."
          },
          {
            "q": "Which shortcut teleports your cursor straight back to cell A1 from row 5,000?",
            "options": [
              "Ctrl + Home",
              "Ctrl + End",
              "Ctrl + Z",
              "F1"
            ],
            "correctIndex": 0,
            "explanation": "Ctrl + Home returns immediately to the top-left corner (`A1`) of your active worksheet."
          }
        ],
        "quiz": {
          "q": "Which keyboard shortcut selects an entire column of data from the active cell down to the last filled row?",
          "options": [
            "Ctrl + Shift + Down Arrow",
            "Alt + Tab",
            "Ctrl + P",
            "Shift + Space"
          ],
          "correctIndex": 0,
          "explanation": "Holding Ctrl + Shift + Down Arrow jumps to the bottom edge while selecting every cell along the way."
        }
      },
      {
        "id": "EXB_4",
        "title": "4. Managing Rows, Columns, Freezing Panes & Saving Files Safely",
        "duration": "14 min self-paced",
        "zeroAssumption": "Have you ever scrolled down a 100-row spreadsheet and completely forgotten which column was \"Revenue\" and which was \"Cost\"? Excel's **Freeze Top Row** solves that in 2 clicks!",
        "concept": "Organizing your sheet cleanly means knowing how to **insert or delete rows/columns** (right-click the row number or column letter -> Insert/Delete), **Freeze Top Row** (`View -> Freeze Panes -> Freeze Top Row`) so column titles stay pinned on screen while scrolling, and choosing the right file format when saving:\n\n- **`.xlsx` (Excel Workbook):** Always save your working files as `.xlsx` so formulas, colors, multiple sheets, and charts stay intact.\n- **`.csv` (Comma-Separated Values):** Plain raw text data with ONE sheet only \u2014 never save a finished multi-sheet report as `.csv`, or Excel will strip all your formulas, tabs, and colors!",
        "whyItMatters": "Freezing headers and never accidentally saving a polished workbook as `.csv` protects your work and makes every file effortless for colleagues to read.",
        "workedExample": {
          "title": "Kemi Losing Her Formulas by Saving as CSV",
          "scenario": "Kemi spent 2 hours formatting her Abuja clinic's expense sheet with bold headers, Naira formatting, and `=SUM()` formulas. When saving, she clicked `.csv` by mistake \u2014 the next morning all her colors and formulas were gone!",
          "walkthrough": "1. Kemi reopens her backup, clicks `File -> Save As`, and picks **`Excel Workbook (*.xlsx)`**.\n2. She clicks `View -> Freeze Panes -> Freeze Top Row` so her Row 1 headers stay visible even at Row 200.\n3. Now her file keeps every sheet, chart, formula, and color safely.",
          "result": "Kemi never loses formatting again and shares crisp, professional `.xlsx` files with the clinic director every Friday."
        },
        "glossary": [
          {
            "term": "Freeze Top Row",
            "meaning": "Locks Row 1 in place at the top of your screen so headers remain visible as you scroll down."
          },
          {
            "term": ".xlsx vs .csv",
            "meaning": "`.xlsx` preserves formulas, formatting, charts, and multiple tabs; `.csv` stores only raw unformatted text on a single sheet."
          },
          {
            "term": "Row/Column Insert",
            "meaning": "Right-clicking a row number or column letter adds space cleanly while automatically shifting existing formulas."
          }
        ],
        "steps": [
          {
            "title": "Freeze your header row in 2 clicks",
            "detail": "In Excel, go to the `View` tab -> click `Freeze Panes` -> choose `Freeze Top Row`.",
            "result": "Scroll down 50 rows \u2014 Row 1 stays pinned cleanly at the top!"
          },
          {
            "title": "Insert a missing column cleanly",
            "detail": "Right-click Column letter `D` -> click `Insert` to add a fresh column between C and D.",
            "result": "Excel automatically updates existing formulas to account for the shifted column."
          },
          {
            "title": "Always verify .xlsx extension before closing",
            "detail": "Click `File -> Save As` and confirm file type reads `Excel Workbook (*.xlsx)`.",
            "result": "All sheets, formulas, and charts remain permanently preserved."
          }
        ],
        "code": "// Safe File Format Guide:\n.xlsx  -> Standard Excel Workbook (Formulas + Charts + Multi-Sheet)\n.pdf   -> Read-only snapshot for emailing/WhatsApp sharing\n.csv   -> Raw data exchange ONLY (strips formulas & formatting!)",
        "breakdown": [
          "Use `.xlsx` for working files, `.pdf` when sending a clean uneditable report to executives, and `.csv` only when importing raw tables into SQL/Python."
        ],
        "proTip": "Need to freeze BOTH Row 1 AND Column A at the same time? Click cell `B2`, then click `View -> Freeze Panes -> Freeze Panes`!",
        "commonMistake": "Saving a formatted multi-tab workbook as `.csv` and closing Excel \u2014 all formulas convert to static numbers and extra sheets are lost.",
        "practiceTask": "Open `Excel_Beginners_Practice_Workbook.xlsx`, click cell `A4`, and turn on Freeze Panes so the title and column headers stay pinned while scrolling.",
        "quizzes": [
          {
            "q": "Why did Kemi lose all her colors, extra tabs, and SUM formulas after saving her report?",
            "options": [
              "She saved the file as .csv instead of .xlsx",
              "She turned on Freeze Top Row",
              "She pressed Ctrl+S too many times",
              "Her monitor brightness was low"
            ],
            "correctIndex": 0,
            "explanation": "CSV is plain single-sheet text; it strips all formulas, formatting, charts, and additional tabs."
          },
          {
            "q": "Where in Excel do you go to keep Row 1 headers visible while scrolling down 500 rows?",
            "options": [
              "View -> Freeze Panes -> Freeze Top Row",
              "Insert -> Pictures",
              "Data -> Remove Duplicates",
              "Review -> Spell Check"
            ],
            "correctIndex": 0,
            "explanation": "Freeze Top Row pins Row 1 cleanly at the top of the viewport."
          },
          {
            "q": "To freeze BOTH Row 1 AND Column A simultaneously, which single cell should you click before choosing View -> Freeze Panes?",
            "options": [
              "B2",
              "A1",
              "C3",
              "Z1"
            ],
            "correctIndex": 0,
            "explanation": "Freeze Panes freezes everything strictly ABOVE and to the LEFT of the selected cell (`B2` -> Row 1 + Column A)."
          },
          {
            "q": "Which file format is best for sending an uneditable executive snapshot over WhatsApp or email?",
            "options": [
              ".pdf",
              ".csv",
              ".txt",
              ".bat"
            ],
            "correctIndex": 0,
            "explanation": "Exporting to PDF locks layout, page breaks, and charts cleanly so recipients cannot accidentally break cells."
          }
        ],
        "quiz": {
          "q": "Why did Kemi lose all her colors, extra tabs, and SUM formulas after saving her report?",
          "options": [
            "She saved the file as .csv instead of .xlsx",
            "She turned on Freeze Top Row",
            "She pressed Ctrl+S too many times",
            "Her monitor brightness was low"
          ],
          "correctIndex": 0,
          "explanation": "CSV is plain single-sheet text; it strips all formulas, formatting, charts, and additional tabs."
        }
      }
    ]
  },
  {
    "module": "Module 2: Clean Formatting & Making Numbers Readable",
    "tag": "BEGINNERS MODULE 2 \u2022 FORMATTING & NUMBERS",
    "modKey": "mod2",
    "track": "beginners",
    "lessons": [
      {
        "id": "EXB_5",
        "title": "5. Number Formats: Currency (NGN), Commas, Percentages & Dates",
        "duration": "15 min self-paced",
        "zeroAssumption": "Never type commas (`1,500,000`) or currency letters (`NGN 1500000`) manually into numbers! In Excel, **what you store** (raw number `1500000`) and **how it looks** (`\u20a61,500,000`) are completely separate layers.",
        "concept": "On the **Home** tab inside the **Number** group, one click applies **Comma Style** (`1,500,000`), **Currency / Accounting** (`\u20a61,500,000`), **Percentage** (`42.5%`), or **Short Date** (`14-Mar-2026`).\n\nWatch out for one classic beginner surprise with Percentages: Excel stores `45%` internally as the decimal **`0.45`**. If you type `45` first and then click `%`, Excel multiplies by 100 and shows `4500%`! Either type `0.45` then click `%`, OR type `45%` directly with the percent sign.",
        "whyItMatters": "Clean number formatting lets managers read millions of Naira in 1 second without counting zeros \u2014 while keeping every cell 100% calculable.",
        "workedExample": {
          "title": "Tunde Fixing a Confusing `2500000` vs `250000` Proposal",
          "scenario": "Tunde prepares a catering quote in Ikeja. Because he left numbers unformatted (`2500000`), his client misreads \u20a62.5 million as \u20a6250,000 and is shocked when the invoice arrives!",
          "walkthrough": "1. Tunde selects the Price and Total columns (`E4:F12`).\n2. On the `Home` tab, he clicks the Currency dropdown (`\u20a6` / Comma Style) and clicks Decrease Decimal twice to hide unnecessary `.00` zeros.\n3. Suddenly `2500000` displays crisply as **`\u20a62,500,000`** \u2014 impossible to misread.",
          "result": "Zero billing misunderstandings, and Tunde's quotes look like they came from a top corporate firm."
        },
        "glossary": [
          {
            "term": "Underlying Value vs. Display Format",
            "meaning": "A cell can store `0.425` underneath while displaying `42.5%` on screen \u2014 formulas always use the true underlying number."
          },
          {
            "term": "##### Error",
            "meaning": "NOT a broken formula! It simply means the column is too narrow to show the formatted number \u2014 double-click the column edge to widen it."
          }
        ],
        "steps": [
          {
            "title": "Format raw numbers with Comma/Currency",
            "detail": "Highlight your Revenue column in Excel -> Home tab -> click Comma Style (`,`) or Accounting (`\u20a6`).",
            "result": "Every number gains crisp thousand separators while remaining 100% math-ready."
          },
          {
            "title": "Practice typing Percentages cleanly",
            "detail": "Type `0.15` in a blank cell and click `%` -> displays `15%`. Then type `7.5%` directly in another cell -> displays `7.5%`.",
            "result": "No more accidental `1500%` surprises!"
          },
          {
            "title": "Fix any ##### instantly",
            "detail": "Narrow a numeric column until `#####` appears, then double-click the right border of the column letter header.",
            "result": "The full formatted Naira amount pops right back into view."
          }
        ],
        "code": "// Behind the Scenes in Excel:\nTyped: 1500000  + Format: \u20a6#,##0    -> Displays: \u20a61,500,000\nTyped: 0.425    + Format: 0.0%      -> Displays: 42.5%\nTyped: 45       + Format: %         -> Displays: 4500% (Watch out!)",
        "breakdown": [
          "Use `Ctrl + 1` on any cell to open the full Format Cells dialog for Naira (`\u20a6`), custom dates (`dd-mmm-yyyy`), and decimals."
        ],
        "proTip": "Press `Ctrl + Shift + 1` for instant Comma formatting (`1,500.00`) or `Ctrl + Shift + 5` for instant Percentage formatting!",
        "commonMistake": "Seeing `#####` in a cell and deleting the formula thinking it broke \u2014 it ONLY means the column needs widening!",
        "practiceTask": "Open `Excel_Beginners_Practice_Workbook.xlsx`, format a test cell with `0.075` as `7.5%` (VAT), and check how multiplying Revenue by that cell gives exact VAT.",
        "quizzes": [
          {
            "q": "You see `#####` inside a Revenue cell after applying Currency formatting. What caused it and how do you fix it?",
            "options": [
              "The column is too narrow \u2014 double-click the column header border to widen it",
              "Your formula divided by zero",
              "Excel corrupted the file",
              "You must delete the row"
            ],
            "correctIndex": 0,
            "explanation": "##### is purely a display width warning; widening the column reveals the number immediately."
          },
          {
            "q": "You type `25` into a blank cell and then click the `%` button. What will Excel display?",
            "options": [
              "2500%",
              "25%",
              "0.25%",
              "2.5%"
            ],
            "correctIndex": 0,
            "explanation": "Excel multiplies plain numbers by 100 when applying % format; type `0.25` first or type `25%` directly."
          },
          {
            "q": "Which keyboard shortcut opens the full Format Cells window in Excel?",
            "options": [
              "Ctrl + 1",
              "Ctrl + 9",
              "Alt + F4",
              "F5"
            ],
            "correctIndex": 0,
            "explanation": "Ctrl + 1 is the universal shortcut for Format Cells (Numbers, Alignment, Font, Borders, Fill, Protection)."
          },
          {
            "q": "Why should you never manually type `\"NGN \"` in front of a number inside a cell?",
            "options": [
              "Excel treats it as text so SUM and AVERAGE cannot calculate with it",
              "Excel refuses to display the letters NGN",
              "It makes the file 100MB larger",
              "It deletes the row"
            ],
            "correctIndex": 0,
            "explanation": "Always enter pure numbers and apply Currency formatting so math works cleanly."
          }
        ],
        "quiz": {
          "q": "You see `#####` inside a Revenue cell after applying Currency formatting. What caused it and how do you fix it?",
          "options": [
            "The column is too narrow \u2014 double-click the column header border to widen it",
            "Your formula divided by zero",
            "Excel corrupted the file",
            "You must delete the row"
          ],
          "correctIndex": 0,
          "explanation": "##### is purely a display width warning; widening the column reveals the number immediately."
        }
      },
      {
        "id": "EXB_6",
        "title": "6. Alignment, Wrap Text, AutoFit & Why Merged Cells Break Things",
        "duration": "14 min self-paced",
        "zeroAssumption": "Long titles spilling awkwardly across neighboring cells make spreadsheets look messy \u2014 yet beginners often click **Merge & Center** everywhere, not realizing merged cells break Sorting, Filtering, and Formula Selection!",
        "concept": "Here is the clean professional toolkit:\n1. **AutoFit Width:** Double-click between column letters so columns hug their contents.\n2. **Wrap Text** (`Home -> Wrap Text`): Stacks long column headers cleanly onto 2 lines inside one cell (`Unit Price\n(NGN)`) without widening the whole column.\n3. **Center Across Selection** (`Ctrl + 1 -> Alignment -> Horizontal -> Center Across Selection`): Centers a banner title across Columns A\u2013G **WITHOUT merging a single cell**, keeping `Ctrl + Shift + Down` and Sorting 100% unbroken!",
        "whyItMatters": "Avoiding merged cells inside data tables is one of the fastest ways to signal to employers that you truly understand professional Excel.",
        "workedExample": {
          "title": "Bola's Broken Sort Button in Port Harcourt",
          "scenario": "Bola merged cells `A1:F1` and also merged repeated Branch names (`A4:A6` = \"Lagos\") to make her logistics report look neat. When her manager asked her to sort by Revenue Largest-to-Smallest, Excel popped up an error: *\"To do this, all the merged cells need to be the same size!\"*",
          "walkthrough": "1. Bola unmerges `A4:A6` and fills `\"Lagos\"` into every individual row (`A4`, `A5`, `A6`).\n2. For her top title banner, she selects `A1:F1`, presses `Ctrl + 1 -> Alignment -> Center Across Selection`.\n3. She clicks Sort Largest-to-Smallest \u2014 it works smoothly in 1 second!",
          "result": "Bola's logistics sheet looks just as polished, yet now sorts, filters, and feeds PivotTables without a single error."
        },
        "glossary": [
          {
            "term": "Wrap Text",
            "meaning": "Breaks long text neatly onto multiple lines inside the same cell instead of spilling over."
          },
          {
            "term": "Center Across Selection",
            "meaning": "Visually centers a headline across multiple columns WITHOUT merging cells \u2014 zero broken sorting!"
          },
          {
            "term": "Format Painter (Brush)",
            "meaning": "Copies a cell's exact font, color, border, and number format onto other cells in one click."
          }
        ],
        "steps": [
          {
            "title": "Turn on Wrap Text on Row 3 headers",
            "detail": "Select your header row -> `Home -> Wrap Text` -> set Vertical Alignment to Middle Align.",
            "result": "Tall, airy, easy-to-read headers that never cut off words."
          },
          {
            "title": "Use Format Painter to copy styling fast",
            "detail": "Click a nicely styled cell -> click the Paint Brush (`Format Painter`) -> drag across target cells (double-click the brush to paint multiple areas!).",
            "result": "Consistent design across your entire sheet in seconds."
          },
          {
            "title": "Unmerge any merged cells inside data rows",
            "detail": "Never merge repeated region or date cells inside a table \u2014 every row must be complete on its own.",
            "result": "Sorting, filtering, and SUMIFS will work reliably."
          }
        ],
        "code": "// Pro Alignment Checklist:\n- Text labels: Left-aligned\n- Numbers & Currency: Right-aligned\n- Short Codes / Status Badges: Center-aligned\n- Banner Titles: Center Across Selection (NOT Merge & Center!)",
        "breakdown": [
          "Left-aligning text and right-aligning numbers creates a natural clean white margin between columns automatically."
        ],
        "proTip": "Double-click the **Format Painter** icon to lock it ON while you click 5 different places; press `Esc` when done!",
        "commonMistake": "Using Merge & Center inside a table of sales rows \u2014 it breaks `Ctrl + Shift + Down`, Sorting, and PivotTables.",
        "practiceTask": "Practice centering a title across `A1:G1` using `Ctrl + 1 -> Alignment -> Center Across Selection` instead of Merge & Center.",
        "quizzes": [
          {
            "q": "Why do experienced Excel analysts avoid using \"Merge & Center\" inside data tables?",
            "options": [
              "Merged cells break Sorting, Filtering, PivotTables, and keyboard column selection",
              "Merged cells cannot hold text",
              "Excel charges extra for merged cells",
              "Merged cells turn numbers negative"
            ],
            "correctIndex": 0,
            "explanation": "Merged cells disrupt Excel's uniform grid structure, triggering errors whenever you sort or pivot."
          },
          {
            "q": "What is the safe alternative to Merge & Center for centering a report title across Columns A to F?",
            "options": [
              "Center Across Selection (inside Ctrl+1 -> Alignment)",
              "Adding 40 spaces manually before the title",
              "Wrap Text",
              "AutoSum"
            ],
            "correctIndex": 0,
            "explanation": "Center Across Selection achieves the exact same centered visual look while keeping every cell cleanly unmerged."
          },
          {
            "q": "What does \"Wrap Text\" do when a column header is wider than the column?",
            "options": [
              "Displays the text cleanly on multiple lines within the same cell",
              "Deletes the extra words",
              "Splits the text into 3 different columns",
              "Shrinks font size to 2pt"
            ],
            "correctIndex": 0,
            "explanation": "Wrap Text increases row height so long headers stack neatly onto 2+ lines inside one cell."
          },
          {
            "q": "How do you keep Format Painter active so you can style 4 separate cells in a row?",
            "options": [
              "Double-click the Format Painter icon, then press Esc when finished",
              "Hold Shift and shake the mouse",
              "Press Ctrl+Z",
              "Right-click the sheet tab"
            ],
            "correctIndex": 0,
            "explanation": "Single-clicking Format Painter applies once; double-clicking locks it on until you press Esc."
          }
        ],
        "quiz": {
          "q": "Why do experienced Excel analysts avoid using \"Merge & Center\" inside data tables?",
          "options": [
            "Merged cells break Sorting, Filtering, PivotTables, and keyboard column selection",
            "Merged cells cannot hold text",
            "Excel charges extra for merged cells",
            "Merged cells turn numbers negative"
          ],
          "correctIndex": 0,
          "explanation": "Merged cells disrupt Excel's uniform grid structure, triggering errors whenever you sort or pivot."
        }
      },
      {
        "id": "EXB_7",
        "title": "7. Designing Clean Headers, Borders & Visual Hierarchy",
        "duration": "13 min self-paced",
        "zeroAssumption": "A spreadsheet covered in thick black borders around every single box looks like a prison cage and exhausts the reader's eyes. Clean corporate spreadsheets use subtle styling so the *numbers* stand out, not the boxes.",
        "concept": "Follow the **3-Rule Visual Polish System**:\n1. **Header Row:** Solid dark brand fill (Navy `#0A0A5E`) with bold white text and slightly taller row height (24\u201328pt).\n2. **Data Rows:** Clean white background (or ultra-soft alternating shading) with thin light-gray horizontal borders ONLY \u2014 skip heavy vertical gridlines!\n3. **Total Row:** Soft gray fill (`#F1F5F9`), bold dark text, thin top border, and classic double bottom accounting border (`Home -> Borders -> Top and Double Bottom Border`).",
        "whyItMatters": "When your spreadsheet looks calm and executive-ready, managers trust your accuracy before they even check a single formula.",
        "workedExample": {
          "title": "Chuka Presenting a Clean Expense Sheet to Bank Auditors",
          "scenario": "Chuka submits his monthly branch expense sheet in Enugu. Previously, he used bright yellow headers, neon green totals, and thick black borders everywhere \u2014 his auditor asked him to reformat it before review.",
          "walkthrough": "1. Chuka selects his headers -> Dark Navy fill + Bold White font.\n2. He turns off harsh black borders and applies light gray horizontal lines.\n3. He finishes the bottom Total Row with a clean Top & Double Bottom Accounting Border and hides unused sheet gridlines (`View -> Gridlines OFF`).",
          "result": "The auditor compliments the clarity of the schedule and signs off on the first review."
        },
        "glossary": [
          {
            "term": "Accounting Double Bottom Border",
            "meaning": "The classic finance underline (thin line on top, double line underneath) signaling a final grand total."
          },
          {
            "term": "Gridlines OFF (View Tab)",
            "meaning": "Hides Excel's default faint gray boxes outside your table so your report sits on a crisp white page."
          }
        ],
        "steps": [
          {
            "title": "Style Row 3 Headers with Navy + White Bold",
            "detail": "Select header cells -> Fill Color Dark Navy -> Font Color White -> Bold -> Row Height 26.",
            "result": "Immediate visual anchor at the top of your table."
          },
          {
            "title": "Apply Top and Double Bottom Border to Totals",
            "detail": "Click your Total row -> Home -> Borders dropdown -> Top and Double Bottom Border.",
            "result": "Classic corporate finance polish."
          },
          {
            "title": "Hide Excess Gridlines",
            "detail": "Go to `View` tab -> uncheck `Gridlines`.",
            "result": "Your table looks like a published financial statement."
          }
        ],
        "code": "// 3-Rule Spreadsheet Styling Standard:\n1. Header Row : Dark Navy fill + Bold White text\n2. Body Rows  : White background + soft light-gray bottom border\n3. Total Row  : Bold text + soft gray fill + Top & Double Bottom Border",
        "breakdown": [
          "Limit every worksheet to 1 primary brand color plus neutral grays/white \u2014 reserve red/green strictly for good/bad performance signals."
        ],
        "proTip": "Press `Ctrl + B` (Bold), `Alt + H + B` (Borders menu), and always leave Row 1\u20132 for a clean Report Title + Date Updated stamp!",
        "commonMistake": "Using bright yellow fill with white text or dark red fill with black text \u2014 low contrast makes printed reports unreadable.",
        "practiceTask": "Apply the 3-Rule styling standard (Navy header, light body borders, Double Bottom total) to a table in your Beginners Workbook.",
        "quizzes": [
          {
            "q": "Which border style is the standard corporate finance convention for a Grand Total row?",
            "options": [
              "Top and Double Bottom Border",
              "Thick neon dashed border",
              "Diagonal cross border",
              "No border and invisible white text"
            ],
            "correctIndex": 0,
            "explanation": "A thin top line and double bottom line clearly separates grand totals from detail rows."
          },
          {
            "q": "Where do you hide Excel's default gray background gridlines to make a report look like a clean white page?",
            "options": [
              "View tab -> uncheck Gridlines",
              "Formulas tab -> Trace Precedents",
              "Data tab -> Sort",
              "Insert tab -> Header"
            ],
            "correctIndex": 0,
            "explanation": "Unchecking Gridlines on the View tab cleans up the canvas while keeping your table borders visible."
          },
          {
            "q": "Why should you limit a business spreadsheet to 1 primary brand color + neutral white/gray?",
            "options": [
              "So numbers and green/red alerts stand out immediately without visual fatigue",
              "Because Excel only supports 2 colors",
              "Colors slow down SUM formulas",
              "Printers cannot print blue"
            ],
            "correctIndex": 0,
            "explanation": "Restrained neutral styling keeps executive attention locked on the metrics that matter."
          },
          {
            "q": "What should sit in Rows 1\u20132 above your table headers?",
            "options": [
              "A clear Report Title and Date/Period subtitle",
              "Random scratch calculations",
              "Hidden duplicate rows",
              "Nothing \u2014 always leave 20 blank rows"
            ],
            "correctIndex": 0,
            "explanation": "A clean title and reporting period ensure anyone reading a printout or screenshot knows exactly what the table covers."
          }
        ],
        "quiz": {
          "q": "Which border style is the standard corporate finance convention for a Grand Total row?",
          "options": [
            "Top and Double Bottom Border",
            "Thick neon dashed border",
            "Diagonal cross border",
            "No border and invisible white text"
          ],
          "correctIndex": 0,
          "explanation": "A thin top line and double bottom line clearly separates grand totals from detail rows."
        }
      },
      {
        "id": "EXB_8",
        "title": "8. Print-Ready Spreadsheets & Clean 1-Page PDF Export",
        "duration": "13 min self-paced",
        "zeroAssumption": "Nothing ruins a great Excel analysis faster than clicking Print \u2014 and watching the last two columns spill awkwardly onto Page 2 all by themselves! Two clicks on the **Page Layout** tab fix this permanently.",
        "concept": "Before printing or saving as PDF (`File -> Export -> Create PDF`), open the **Page Layout** tab:\n1. **Orientation -> Landscape** (for wide tables with 6+ columns).\n2. **Scale to Fit -> Width: 1 page** (and Height: Automatic or 1 page) so Excel neatly shrinks all columns onto ONE wide page with zero cut-off columns!\n3. **Print Titles (`Rows to repeat at top: $1:$3`)** so if your table spans 4 pages long, your column headers automatically reprint at the top of Page 2, Page 3, and Page 4!",
        "whyItMatters": "Sending a crisp, 1-page-wide PDF where headers repeat on every page makes your work look genuinely senior-level.",
        "workedExample": {
          "title": "Halima Stopping Her 1-Page Report From Printing on 4 Broken Pages",
          "scenario": "Halima needs to hand out printed Q1 sales summaries at a 9:00 AM meeting in Kano. When she hits Print, Columns A\u2013E print on Page 1 and Column F (\"Total Profit\") prints all alone on Page 2!",
          "walkthrough": "1. Halima clicks `Page Layout -> Orientation -> Landscape`.\n2. Under `Scale to Fit`, she sets **`Width: 1 page`**.\n3. She presses `Ctrl + P` (Print Preview) \u2014 all 6 columns fit cleanly onto ONE crisp page, which she exports as a PDF too!",
          "result": "Everyone at the meeting receives an immaculate 1-page handout with zero awkward page breaks."
        },
        "glossary": [
          {
            "term": "Fit All Columns on One Page",
            "meaning": "Automatically scales wide spreadsheets horizontally so the rightmost columns never orphan onto Page 2."
          },
          {
            "term": "Print Titles (Rows to Repeat)",
            "meaning": "Reprints your header row automatically at the top of every printed page on long multi-page tables."
          }
        ],
        "steps": [
          {
            "title": "Switch wide reports to Landscape",
            "detail": "Go to `Page Layout -> Orientation -> Landscape`.",
            "result": "Instantly adds horizontal breathing room for 6\u201310 columns."
          },
          {
            "title": "Lock Width to 1 Page",
            "detail": "Under `Page Layout -> Scale to Fit`, set `Width` = `1 page` (leave `Height` = `Automatic` for long lists).",
            "result": "Zero orphaned columns on Print Preview (`Ctrl + P`)."
          },
          {
            "title": "Export a clean PDF snapshot",
            "detail": "Go to `File -> Export -> Create PDF/XPS` and preview the output PDF.",
            "result": "Clean, shareable report ready for email or WhatsApp."
          }
        ],
        "code": "// 3-Click Print-Ready Checklist:\n1. Page Layout -> Orientation -> Landscape\n2. Page Layout -> Width: 1 page\n3. Page Layout -> Print Titles -> Rows to repeat at top: $1:$3\n4. Press Ctrl + P to inspect Print Preview BEFORE printing!",
        "breakdown": [
          "Always check `Ctrl + P` (Print Preview) before exporting a PDF \u2014 it catches clipped text and orphan columns in 2 seconds."
        ],
        "proTip": "Turn on **Page Break Preview** (bottom-right icon next to the Zoom slider) to see and drag blue page-break lines visually!",
        "commonMistake": "Emailing a raw `.xlsx` workbook to a busy director on their phone when they only wanted to view a clean 1-page summary PDF.",
        "practiceTask": "Press `Ctrl + P` on `Excel_Beginners_Practice_Workbook.xlsx`, set Landscape + Fit Sheet on One Page, and inspect the Print Preview.",
        "quizzes": [
          {
            "q": "Your 7-column sales table spills Column G alone onto Page 2 when printing. What is the fastest fix?",
            "options": [
              "Set Page Layout -> Orientation: Landscape and Width: 1 page",
              "Delete Column G",
              "Change font size to 4pt manually",
              "Save as CSV"
            ],
            "correctIndex": 0,
            "explanation": "Landscape + Width: 1 page neatly scales all columns together onto one page wide."
          },
          {
            "q": "Your table is 200 rows long (4 pages). How do you make Row 1 headers automatically appear at the top of Pages 2, 3, and 4?",
            "options": [
              "Page Layout -> Print Titles -> set Rows to repeat at top",
              "Copy and paste Row 1 manually every 40 rows",
              "Turn on Wrap Text",
              "Use Merge & Center"
            ],
            "correctIndex": 0,
            "explanation": "Print Titles repeats your exact header row cleanly at the top of every printed page without duplicating rows inside your data."
          },
          {
            "q": "Which keyboard shortcut opens Print Preview immediately to inspect page breaks?",
            "options": [
              "Ctrl + P",
              "Ctrl + F",
              "Ctrl + H",
              "Ctrl + N"
            ],
            "correctIndex": 0,
            "explanation": "Ctrl + P opens Print Preview so you can verify margins and scaling before exporting or printing."
          },
          {
            "q": "When exporting a long 300-row table to PDF, what should you set Height to when Width is set to 1 page?",
            "options": [
              "Automatic (so rows flow cleanly across readable pages)",
              "1 page (squeezing 300 rows into microscopic text)",
              "0 pages",
              "Landscape only"
            ],
            "correctIndex": 0,
            "explanation": "Width = 1 page + Height = Automatic keeps all columns together while keeping text readable across pages."
          }
        ],
        "quiz": {
          "q": "Your 7-column sales table spills Column G alone onto Page 2 when printing. What is the fastest fix?",
          "options": [
            "Set Page Layout -> Orientation: Landscape and Width: 1 page",
            "Delete Column G",
            "Change font size to 4pt manually",
            "Save as CSV"
          ],
          "correctIndex": 0,
          "explanation": "Landscape + Width: 1 page neatly scales all columns together onto one page wide."
        }
      }
    ]
  },
  {
    "module": "Module 3: Your First Real Excel Formulas",
    "tag": "BEGINNERS MODULE 3 \u2022 CORE FORMULAS & $ F4",
    "modKey": "mod3",
    "track": "beginners",
    "lessons": [
      {
        "id": "EXB_9",
        "title": "9. How Every Excel Formula Works: `=`, `+`, `-`, `*`, `/` & Order of Math",
        "duration": "16 min self-paced",
        "zeroAssumption": "If you have ever used a phone calculator, you already know 80% of Excel formulas! The ONLY new rule is this: **every single Excel formula MUST begin with an equals sign (`=`)**, and instead of typing fixed numbers like `=14*12500`, you click the **cell addresses** (`=B2*C2`) so Excel recalculates automatically whenever prices change.",
        "concept": "Excel uses four everyday math operators: `+` (add), `-` (subtract), `*` (multiply \u2014 the asterisk above key 8, NOT the letter `x`!), and `/` (divide).\n\nJust like school math (BODMAS/PEMDAS), Excel multiplies and divides BEFORE adding and subtracting. That is why parentheses `(...)` are your best friend! For Profit Margin %, writing `=Revenue - Cost / Revenue` gives the WRONG answer because Excel divides `Cost / Revenue` first \u2014 wrapping subtraction in parentheses `=(Revenue - Cost) / Revenue` guarantees the exact right profit margin every time!",
        "whyItMatters": "Pointing formulas at cells (`=B2*C2`) instead of typing static calculator numbers is the moment Excel turns from a typewriter into a live financial engine.",
        "workedExample": {
          "title": "Chinedu Fixing a Shop Revenue Sheet in Ikeja Computer Village",
          "scenario": "Chinedu sells laptop bags and accessories. Yesterday he sold 14 laptop bags at \u20a612,500 each and typed `175000` manually. Today the supplier raises the price to \u20a613,500 \u2014 and Chinedu realizes he has to recalculate 40 products by hand unless he uses formulas!",
          "walkthrough": "1. Chinedu clicks cell `D2` (`Total Revenue`), types `=`, clicks `B2` (Units: 14), types `*`, clicks `C2` (Price: 12,500), and presses `Enter` -> `=B2*C2` displays `175,000`.\n2. He drags the Fill Handle down from `D2` to `D9` \u2014 all 8 products calculate instantly!\n3. When he updates `C2` to `13500`, `D2` jumps automatically to `189,000`!",
          "result": "Chinedu never touches a handheld calculator again \u2014 updating any supplier price refreshes his whole shop sheet in half a second."
        },
        "glossary": [
          {
            "term": "Equals Sign (=)",
            "meaning": "Tells Excel \"calculate what comes next!\" Without `=`, Excel treats `B2*C2` as plain text."
          },
          {
            "term": "BODMAS / Parentheses ()",
            "meaning": "Parentheses force Excel to compute the inside first \u2014 essential for `=(Revenue - Cost) / Revenue`."
          }
        ],
        "steps": [
          {
            "title": "Write your first live formula in View How It Looks",
            "detail": "Switch to View How It Looks (Module 3 Lab), type `=B2*C2` in the Formula Bar, and press Enter.",
            "result": "Displays `175,000` \u2014 then change `B2` in the live grid and watch it recalculate!"
          },
          {
            "title": "Test parentheses on Profit Margin %",
            "detail": "Compare `=100 - 60 / 100` (99.4 \u2014 WRONG!) vs `=(100 - 60) / 100` (0.40 = 40% \u2014 RIGHT!).",
            "result": "Locks in why parentheses save you from silent financial errors."
          },
          {
            "title": "Copy your formula down with the Fill Handle",
            "detail": "In Excel, double-click the bottom-right green Fill Handle on `D4` to auto-fill all rows down to the bottom of your table!",
            "result": "Every row gets its own automatic `=D5*E5`, `=D6*E6`, etc."
          }
        ],
        "code": "=B2 * C2                      // Units multiplied by Unit Price\n=(E2 - F2) / E2               // Exact Gross Profit Margin %\n=D2 * 1.075                   // Adding 7.5% Nigerian VAT",
        "breakdown": [
          "Use `*` (Shift + 8) for multiplication and `/` for division.",
          "Clicking cells while building a formula prevents typing typos like `B22` instead of `B2`."
        ],
        "proTip": "Double-click the green Fill Handle (instead of dragging!) to send a formula straight down 5,000 rows in one instant click!",
        "commonMistake": "Typing `=14*12500` (hardcoding numbers) instead of `=B2*C2` \u2014 if Units change tomorrow, your hardcoded formula stays frozen on the wrong answer!",
        "practiceTask": "Open the Module 3 Live Lab, test `=B2*C2` and `=(250000-145000)/250000`, and verify both exact outputs.",
        "quizzes": [
          {
            "q": "What symbol MUST start every Excel formula so Excel knows to calculate?",
            "options": [
              "=",
              "#",
              "@",
              "$"
            ],
            "correctIndex": 0,
            "explanation": "Every formula in Excel starts with an equals sign (`=`)."
          },
          {
            "q": "Which symbol does Excel use for multiplication?",
            "options": [
              "* (asterisk)",
              "x (letter x)",
              "\u00d7",
              "mult"
            ],
            "correctIndex": 0,
            "explanation": "Excel uses `*` for multiplication and `/` for division."
          },
          {
            "q": "Why does `=200 - 120 / 200` give the WRONG Profit Margin % compared to `=(200 - 120) / 200`?",
            "options": [
              "Without parentheses, Excel divides 120/200 BEFORE subtracting from 200",
              "Excel does not allow subtraction and division in one formula",
              "200 is too large for Excel",
              "Spaces break formulas"
            ],
            "correctIndex": 0,
            "explanation": "Following BODMAS, division runs before subtraction unless parentheses wrap `(200 - 120)` first."
          },
          {
            "q": "Why should Chinedu write `=B2*C2` instead of `=14*12500`?",
            "options": [
              "So Revenue automatically updates whenever Units or Price changes in B2 or C2",
              "Because Excel cannot multiply plain numbers",
              "Because letters make the file smaller",
              "Because 14*12500 is an error"
            ],
            "correctIndex": 0,
            "explanation": "Cell references create live, self-updating spreadsheets that never go stale when inputs change."
          }
        ],
        "quiz": {
          "q": "What symbol MUST start every Excel formula so Excel knows to calculate?",
          "options": [
            "=",
            "#",
            "@",
            "$"
          ],
          "correctIndex": 0,
          "explanation": "Every formula in Excel starts with an equals sign (`=`)."
        }
      },
      {
        "id": "EXB_10",
        "title": "10. Mastering `SUM()`, `AVERAGE()`, `MIN()`, `MAX()` & `COUNT()`",
        "duration": "16 min self-paced",
        "zeroAssumption": "Adding 50 cells with `=D2+D3+D4+D5...` is slow and easy to mess up. Excel gives you 5 built-in workhorse functions that summarize hundreds or millions of rows in one short word!",
        "concept": "Every Excel function follows the exact same friendly recipe: **`=FUNCTION_NAME(range)`**:\n- **`=SUM(D2:D100)`** \u2014 adds every number from `D2` through `D100` (shortcut: press **`Alt + =`**!).\n- **`=AVERAGE(D2:D100)`** \u2014 computes the arithmetic mean (automatically ignores blank cells, but DOES include `0`!).\n- **`=MAX(D2:D100)` / `=MIN(D2:D100)`** \u2014 finds the single highest and lowest number instantly.\n- **`=COUNT(D2:D100)` vs `=COUNTA(A2:A100)`** \u2014 `COUNT` counts ONLY cells with numbers, whereas `COUNTA` (\"Count All\") counts ANY non-empty cell including text names!",
        "whyItMatters": "These 5 functions answer 70% of daily manager questions in seconds \u2014 Total Sales, Average Order Size, Best Month, Worst Month, and Total Records.",
        "workedExample": {
          "title": "Zainab Summarizing 30 Days of Instagram Skincare Orders in Abuja",
          "scenario": "At month-end, Zainab has 180 order rows in Column D (`Order Amount`). She wants to know her Total Monthly Revenue, Average Order Value, Biggest Single Order, and how many customers ordered.",
          "walkthrough": "1. Total Revenue: `=SUM(D2:D181)` -> **\u20a62,840,000**.\n2. Average Order: `=AVERAGE(D2:D181)` -> **\u20a615,778**.\n3. Biggest Order: `=MAX(D2:D181)` -> **\u20a685,000** (a salon wholesale buyer!).\n4. Total Orders: `=COUNTA(A2:A181)` -> **180 customers** (she used `COUNTA` because Column A holds text customer names!).",
          "result": "In 4 short lines, Zainab has her entire monthly business scorecard \u2014 and discovers a wholesale salon customer worth following up with!"
        },
        "glossary": [
          {
            "term": "Alt + = (AutoSum)",
            "meaning": "Instant keyboard shortcut that writes `=SUM(...)` automatically below or beside your numbers."
          },
          {
            "term": "COUNT vs. COUNTA",
            "meaning": "`COUNT` counts ONLY numeric cells; `COUNTA` counts all non-blank cells (text, dates, and numbers)."
          }
        ],
        "steps": [
          {
            "title": "Test SUM and AVERAGE in the Live Excel Lab",
            "detail": "Switch to View How It Looks (Module 3 Lab), type `=SUM(D2:D7)` and then `=AVERAGE(D2:D7)` in the Formula Bar.",
            "result": "Both exact live calculations appear immediately."
          },
          {
            "title": "Compare COUNT vs COUNTA on Text Names",
            "detail": "Notice `=COUNT(A2:A7)` on product names returns `0` because names are text, while `=COUNTA(A2:A7)` returns `6`!",
            "result": "Prevents one of the most common Excel beginner mistakes."
          },
          {
            "title": "Use Alt + = in Microsoft Excel Desktop",
            "detail": "Click the empty cell right below your Revenue column in Excel and press `Alt + =` then `Enter`.",
            "result": "Excel writes the entire `=SUM(...)` range for you in 1 second."
          }
        ],
        "code": "=SUM(D2:D7)        // Total Revenue\n=AVERAGE(D2:D7)    // Mean Revenue per order\n=MAX(D2:D7)        // Highest single order\n=MIN(D2:D7)        // Lowest single order\n=COUNTA(A2:A7)     // Count of non-empty text/number rows",
        "breakdown": [
          "Blank cells are IGNORED by `AVERAGE`, whereas typing `0` DOES pull the average down \u2014 keep truly missing values blank!"
        ],
        "proTip": "Need to count how many blank missing cells exist in a column? Use `=COUNTBLANK(D2:D181)` \u2014 instant missing-data check!",
        "commonMistake": "Using `=COUNT(A2:A50)` on a column of customer names and panicking when Excel returns `0` \u2014 use `COUNTA` for text!",
        "practiceTask": "Open the Module 3 Live Lab, calculate `=SUM(D2:D7)` and `=MAX(D2:D7)`, then complete the Module 3 Graded Challenge.",
        "quizzes": [
          {
            "q": "Zainab writes `=COUNT(A2:A181)` on a column of customer names (\"Ada\", \"Bola\", \"Chidi\") and gets `0`. Which function should she use instead?",
            "options": [
              "COUNTA(A2:A181)",
              "SUM(A2:A181)",
              "MAX(A2:A181)",
              "MIN(A2:A181)"
            ],
            "correctIndex": 0,
            "explanation": "COUNT only counts numbers; COUNTA (\"Count All\") counts any non-empty cell including text names."
          },
          {
            "q": "What keyboard shortcut automatically inserts `=SUM(...)` below a column of numbers?",
            "options": [
              "Alt + =",
              "Ctrl + X",
              "Shift + F1",
              "Ctrl + Z"
            ],
            "correctIndex": 0,
            "explanation": "Alt + = triggers Excel AutoSum immediately."
          },
          {
            "q": "How does `AVERAGE(D2:D10)` treat a completely BLANK cell vs. a cell containing `0`?",
            "options": [
              "It ignores the blank cell, but includes the 0 (which lowers the average)",
              "It ignores both",
              "It treats blank as 100",
              "It returns an error on blanks"
            ],
            "correctIndex": 0,
            "explanation": "Blanks are excluded from the denominator, whereas explicit zeros are counted as observations."
          },
          {
            "q": "Which function quickly finds the single highest sales day inside range `F2:F365`?",
            "options": [
              "=MAX(F2:F365)",
              "=TOP(F2:F365)",
              "=HIGH(F2:F365)",
              "=SUM(F2:F365)"
            ],
            "correctIndex": 0,
            "explanation": "MAX() returns the largest numerical value in a range."
          }
        ],
        "quiz": {
          "q": "Zainab writes `=COUNT(A2:A181)` on a column of customer names (\"Ada\", \"Bola\", \"Chidi\") and gets `0`. Which function should she use instead?",
          "options": [
            "COUNTA(A2:A181)",
            "SUM(A2:A181)",
            "MAX(A2:A181)",
            "MIN(A2:A181)"
          ],
          "correctIndex": 0,
          "explanation": "COUNT only counts numbers; COUNTA (\"Count All\") counts any non-empty cell including text names."
        }
      },
      {
        "id": "EXB_11",
        "title": "11. Relative vs. Absolute References (`$B$2` & the Magic `F4` Key)",
        "duration": "17 min self-paced",
        "zeroAssumption": "This single lesson is the #1 \"lightbulb moment\" for every Excel beginner! Have you ever written a formula that worked perfectly in Row 2, dragged it down to Row 3, and suddenly got `#VALUE!` or `0`? That happens because Excel **shifts cell addresses automatically** when you drag formulas down!",
        "concept": "By default, references like `B2` are **Relative** \u2014 meaning when you copy `=B2*C2` down one row, Excel helpfully adjusts it to `=B3*C3`, `=B4*C4`.\n\n**BUT** what if every single row needs to multiply by ONE fixed cell at the top of the sheet \u2014 like a **7.5% VAT rate stored in cell `H1`**? If you write `=D2*H1` and drag down, Row 3 becomes `=D3*H2` (empty cell -> `\u20a60` VAT!).\n\nAdding dollar signs **`$H$1`** (just click `H1` inside your formula and press the **`F4`** key once!) **locks** both Column H and Row 1 permanently so dragging down gives `=D3*$H$1`, `=D4*$H$1`, `=D5*$H$1`!",
        "whyItMatters": "Mastering `$` cell locking (`F4`) eliminates 90% of broken dragged formulas in pricing models, commission sheets, and % of Total tables.",
        "workedExample": {
          "title": "Femi Calculating 7.5% VAT & % of Total Revenue in Ibadan",
          "scenario": "Femi puts the Nigerian VAT rate `7.5%` in cell `H1` so if tax ever changes he only edits ONE cell. He writes `=D2*H1` in Row 2 (works great: \u20a613,125!), drags down to Row 3, and gets `\u20a60` for every single remaining product!",
          "walkthrough": "1. Femi clicks Row 3 (`E3`) and checks the Formula Bar: it says `=D3*H2` \u2014 and `H2` is completely blank!\n2. He returns to `E2`, clicks on `H1` inside the formula, and presses **`F4`** once -> it turns into **`=D2*$H$1`**.\n3. He drags down again: `E3` becomes `=D3*$H$1`, `E4` becomes `=D4*$H$1` \u2014 every product shows exact 7.5% VAT!",
          "result": "Femi also uses `$` for `% of Total Revenue` (`=D2/$D$10`) \u2014 locking the Grand Total cell `$D$10` so every product's share adds cleanly to 100%!"
        },
        "glossary": [
          {
            "term": "Relative Reference (`B2`)",
            "meaning": "Moves automatically when copied down or across (`B2` -> `B3` -> `B4`)."
          },
          {
            "term": "Absolute Reference (`$H$1`)",
            "meaning": "Locked permanently with `$` signs so it NEVER moves when dragged \u2014 toggle quickly with `F4`!"
          },
          {
            "term": "Mixed Reference (`$A2` or `B$1`)",
            "meaning": "Locks ONLY the column (`$A2`) or ONLY the row (`B$1`) \u2014 great for multiplication/sensitivity tables."
          }
        ],
        "steps": [
          {
            "title": "Spot the unlocked-reference bug yourself",
            "detail": "In Excel, put `7.5%` in `H1`, write `=F4*H1`, drag down 3 rows, and inspect Row 2's Formula Bar (`H2`!).",
            "result": "Seeing the bug firsthand makes `$` click forever."
          },
          {
            "title": "Press F4 to lock `$H$1`",
            "detail": "Click `H1` in the Formula Bar and press `F4` (on some laptops `Fn + F4`) to see Excel cycle: `$H$1` -> `H$1` -> `$H1` -> `H1`.",
            "result": "Fast, typo-free cell locking."
          },
          {
            "title": "Build a % of Total Column with `$D$12`",
            "detail": "Write `=F4/$F$12`, format as `%`, and drag down all rows.",
            "result": "Every product displays its exact % share of total sales summing to 100%!"
          }
        ],
        "code": "=D2 * $H$1          // Locks VAT rate cell H1 while D2 shifts down\n=D2 / $D$10         // Exact % of Grand Total (locks total cell D10)",
        "breakdown": [
          "Think of the `$` sign like a padlock placed directly in front of whatever comes right after it: `$H` locks Column H; `$1` locks Row 1."
        ],
        "proTip": "When checking why a dragged formula returned `0` or `#DIV/0!`, click the broken cell and press `F2` \u2014 Excel highlights every referenced cell in color so you spot the shifted reference immediately!",
        "commonMistake": "Forgetting to lock the Grand Total cell (`=D2/D10` instead of `=D2/$D$10`) \u2014 Row 2 works, and Rows 3\u201310 all explode into `#DIV/0!`!",
        "practiceTask": "In `Excel_Beginners_Practice_Workbook.xlsx`, add a `% Share` column using `=F4/$F$12`, format as Percentage, and verify the sum equals 100%.",
        "quizzes": [
          {
            "q": "Femi writes `=D2/D10` (where D10 is Grand Total) and drags down to Row 3, getting `#DIV/0!`. Why?",
            "options": [
              "D10 shifted to blank cell D11 because it was not locked as $D$10",
              "Excel cannot divide by totals",
              "D2 is negative",
              "You must use SUM instead of /"
            ],
            "correctIndex": 0,
            "explanation": "Without `$` locks, relative reference `D10` shifts to empty `D11` (0), causing division by zero."
          },
          {
            "q": "Which keyboard key quickly adds `$` dollar locks around a cell reference in the Formula Bar?",
            "options": [
              "F4 (or Fn + F4 on some laptops)",
              "F1",
              "F12",
              "Ctrl + B"
            ],
            "correctIndex": 0,
            "explanation": "Pressing F4 cycles through `$H$1` -> `H$1` -> `$H1` -> `H1`."
          },
          {
            "q": "In the reference `B$1`, which part is locked when you copy the formula down and across?",
            "options": [
              "Only Row 1 is locked; Column B can shift across",
              "Only Column B is locked",
              "Both Column B and Row 1 are locked",
              "Neither is locked"
            ],
            "correctIndex": 0,
            "explanation": "The `$` padlock sits strictly in front of `1`, locking Row 1 while leaving Column B free to move."
          },
          {
            "q": "If cell `E2` contains `=D2*$H$1` and you copy it down to cell `E5`, what will `E5` contain?",
            "options": [
              "=D5*$H$1",
              "=D5*$H$4",
              "=D2*$H$4",
              "=D2*$H$1"
            ],
            "correctIndex": 0,
            "explanation": "Relative `D2` shifts 3 rows down to `D5`, while absolute `$H$1` stays locked on `H1`."
          }
        ],
        "quiz": {
          "q": "Femi writes `=D2/D10` (where D10 is Grand Total) and drags down to Row 3, getting `#DIV/0!`. Why?",
          "options": [
            "D10 shifted to blank cell D11 because it was not locked as $D$10",
            "Excel cannot divide by totals",
            "D2 is negative",
            "You must use SUM instead of /"
          ],
          "correctIndex": 0,
          "explanation": "Without `$` locks, relative reference `D10` shifts to empty `D11` (0), causing division by zero."
        }
      },
      {
        "id": "EXB_12",
        "title": "12. Reading & Fixing Common Excel Errors (`#DIV/0!`, `#VALUE!`, `#NAME?`, `#REF!`)",
        "duration": "14 min self-paced",
        "zeroAssumption": "Every Excel user \u2014 even a 20-year senior director \u2014 sees `#VALUE!` or `#NAME?` sometimes! Instead of panicking when an error pops up, learn what each 1-word clue is calmly trying to tell you.",
        "concept": "Excel error codes are helpful diagnostic messages:\n- **`#DIV/0!`**: You divided by `0` or an empty cell (e.g., `=Profit / 0`).\n- **`#NAME?`**: Excel doesn't recognize a word you typed \u2014 95% of the time it is a spelling typo (`=AVARAGE()` instead of `=AVERAGE()`) or forgetting quotes around text (`=IF(A2=Lagos,...)` instead of `\"Lagos\"`!).\n- **`#VALUE!`**: Wrong data type \u2014 like trying to multiply a text word `\"Pending\"` by a number (`=\"Pending\" * 5`).\n- **`#REF!`**: A cell or sheet your formula depended on was deleted!\n\nWrap risky ratios in **`=IFERROR(your_formula, 0)`** so temporary zero-sales items show a clean `0` or `\"-\"` instead of frightening error codes!",
        "whyItMatters": "Knowing how to diagnose and fix errors in 10 seconds builds unshakable confidence \u2014 you will never get stuck staring at a broken sheet.",
        "workedExample": {
          "title": "Seyi Debugging a `#NAME?` Error Before a 2:00 PM Deadline",
          "scenario": "Seyi is helping his supervisor finish a quarterly commission sheet in Lekki. Suddenly every cell in Column G screams `#NAME?`! His heart races \u2014 the meeting starts in 15 minutes.",
          "walkthrough": "1. Seyi calmly clicks `G2` and checks the Formula Bar: `=IF(F2>100000, Bonus, None)`.\n2. He remembers `#NAME?` means \"unrecognized word\" \u2014 Excel thinks `Bonus` and `None` are missing function names because he forgot quotes!\n3. He adds double quotes: `=IF(F2>100000, \"Bonus\", \"None\")` -> presses Enter -> every single row turns clean immediately!",
          "result": "Seyi delivers the spotless commission report 12 minutes early and becomes the go-to Excel troubleshooter on his team."
        },
        "glossary": [
          {
            "term": "#NAME?",
            "meaning": "Typo in a function name OR forgot `\"double quotes\"` around text inside a formula."
          },
          {
            "term": "#DIV/0!",
            "meaning": "Tried to divide by zero or an empty cell."
          },
          {
            "term": "#VALUE!",
            "meaning": "Mixed incompatible types (like adding text `\"N/A\"` to a number)."
          },
          {
            "term": "IFERROR(formula, fallback)",
            "meaning": "Catches any error cleanly and displays a safe fallback like `0` or `\"-\"`."
          }
        ],
        "steps": [
          {
            "title": "Identify the 4 classic errors on sight",
            "detail": "Memorize the 1-line trigger for `#NAME?`, `#DIV/0!`, `#VALUE!`, and `#REF!`.",
            "result": "You diagnose 95% of spreadsheet bugs in under 5 seconds."
          },
          {
            "title": "Wrap a ratio in IFERROR()",
            "detail": "Write `=IFERROR((E4-F4)/E4, 0)` so new products with \u20a60 revenue show `0.0%` instead of `#DIV/0!`.",
            "result": "Executive-clean sheets even with incomplete data."
          },
          {
            "title": "Use Ctrl + Z immediately if #REF! appears",
            "detail": "If deleting a column suddenly turns formulas into `#REF!`, hit `Ctrl + Z` right away to bring the column back!",
            "result": "Zero accidental spreadsheet destruction."
          }
        ],
        "code": "=IFERROR(B2 / C2, 0)                  // Clean 0 instead of #DIV/0!\n=IF(F2 >= 100000, \"Bonus\", \"None\")    // Quotes prevent #NAME?!",
        "breakdown": [
          "Always double-quote literal text inside formulas (`\"Lagos\"`, `\"Pass\"`), NEVER quote plain numbers (`100000`)."
        ],
        "proTip": "Do NOT wrap formulas in `IFERROR` blindly while first building \u2014 fix real typos (`#NAME?`, `#VALUE!`) first, and save `IFERROR` for expected edge cases like dividing by zero!",
        "commonMistake": "Leaving `#DIV/0!` scattered across a report because one new branch had zero sales \u2014 one `=SUM()` over a column containing a single `#DIV/0!` makes the ENTIRE Grand Total break into `#DIV/0!` too!",
        "practiceTask": "In your Excel workbook, deliberately type `=10/0`, watch `#DIV/0!`, then wrap it as `=IFERROR(10/0, 0)` to watch it turn into clean `0`.",
        "quizzes": [
          {
            "q": "Seyi sees `#NAME?` after writing `=IF(D2>50000, Pass, Fail)`. What caused it?",
            "options": [
              "Missing double quotes around the text words \"Pass\" and \"Fail\"",
              "Division by zero",
              "Column is too narrow",
              "Deleted worksheet"
            ],
            "correctIndex": 0,
            "explanation": "Without quotes, Excel searches for functions named Pass/Fail and throws #NAME?."
          },
          {
            "q": "Which error appears when you accidentally delete a column that another formula depends on?",
            "options": [
              "#REF!",
              "#DIV/0!",
              "#NAME?",
              "#####"
            ],
            "correctIndex": 0,
            "explanation": "#REF! stands for invalid cell reference \u2014 press Ctrl+Z right away if it happens unexpectedly."
          },
          {
            "q": "What happens if a column of 50 sales numbers contains just ONE `#DIV/0!` cell and you run `=SUM()` on that column?",
            "options": [
              "The entire SUM returns #DIV/0!",
              "SUM skips the error automatically",
              "SUM converts it to 100",
              "Excel deletes the row"
            ],
            "correctIndex": 0,
            "explanation": "Errors propagate into downstream SUM/AVERAGE formulas \u2014 clean them with IFERROR()!"
          },
          {
            "q": "What does `=IFERROR(B2/C2, 0)` return when `C2` equals `0`?",
            "options": [
              "0",
              "#DIV/0!",
              "#VALUE!",
              "Blank text"
            ],
            "correctIndex": 0,
            "explanation": "IFERROR catches the #DIV/0! and returns the clean fallback value `0`."
          }
        ],
        "quiz": {
          "q": "Seyi sees `#NAME?` after writing `=IF(D2>50000, Pass, Fail)`. What caused it?",
          "options": [
            "Missing double quotes around the text words \"Pass\" and \"Fail\"",
            "Division by zero",
            "Column is too narrow",
            "Deleted worksheet"
          ],
          "correctIndex": 0,
          "explanation": "Without quotes, Excel searches for functions named Pass/Fail and throws #NAME?."
        }
      }
    ]
  },
  {
    "module": "Module 4: Teaching Excel to Make Decisions (`IF`, `AND`, `OR`)",
    "tag": "BEGINNERS MODULE 4 \u2022 LOGIC & CONDITIONAL FORMATTING",
    "modKey": "mod4",
    "track": "beginners",
    "lessons": [
      {
        "id": "EXB_13",
        "title": "13. Your First Logical Formula: `IF(test, value_if_true, value_if_false)`",
        "duration": "16 min self-paced",
        "zeroAssumption": "Imagine checking 300 student exam scores one by one and typing \"Pass\" or \"Fail\" by hand. With Excel's `IF()` function, you teach Excel the rule ONCE \u2014 and it grades all 300 rows in 1 second with zero mistakes!",
        "concept": "Read an `IF()` formula out loud like an everyday sentence with 3 comma-separated parts:\n**`=IF( Logical_Test , What_If_YES , What_If_NO )`**\n\nFor example: `=IF(D2 >= 250000, \"Above Target\", \"Standard\")` reads literally as: *\"Check whether `D2` is greater than or equal to 250,000. If YES, write `\"Above Target\"`. If NO, write `\"Standard\"`.\"* You can also return numbers or formulas instead of text \u2014 like calculating a 10% bonus only when a rep beats target: `=IF(D2 >= 250000, D2 * 0.10, 0)`!",
        "whyItMatters": "Automated `IF()` rules power grading sheets, sales commission calculators, overdue invoice flags, and reorder alerts in every industry.",
        "workedExample": {
          "title": "Amaka Automating Sales Commissions for 12 Reps in Yaba",
          "scenario": "Amaka runs a tech accessories distributor in Yaba. Reps who sell at least \u20a6250,000 earn a 10% bonus; anyone under \u20a6250,000 earns \u20a60. Doing it manually every month caused arguments over human calculation slips.",
          "walkthrough": "1. In `E2` (`Status`), Amaka writes: `=IF(D2>=250000, \"Above Target\", \"Standard\")`.\n2. In `F2` (`Bonus`), she writes: `=IF(D2>=250000, D2*0.10, 0)`.\n3. For Laptop Bag (`\u20a6175,000`), Excel returns `\"Standard\"` and `\u20a60`. For USB-C Hub (`\u20a6375,000`), Excel returns `\"Above Target\"` and **`\u20a637,500`**!",
          "result": "Commission disputes drop to zero \u2014 every rep sees the transparent rule calculating fairly in real time."
        },
        "glossary": [
          {
            "term": "Logical Test",
            "meaning": "A True/False comparison using `=`, `>`, `<`, `>=`, `<=`, or `<>` (not equal)."
          },
          {
            "term": "3 Arguments of IF",
            "meaning": "1) Condition to test, 2) Output if TRUE, 3) Output if FALSE \u2014 always separated by commas."
          }
        ],
        "steps": [
          {
            "title": "Test a live IF formula in Module 4 Lab",
            "detail": "Switch to View How It Looks (Module 4 Lab) and run `=IF(D2>=250000,\"Above Target\",\"Standard\")`.",
            "result": "Evaluates Row 2 live \u2014 change `B2` to 25 so `D2` crosses 250,000 and watch it flip to \"Above Target\"!"
          },
          {
            "title": "Build a numeric IF bonus formula",
            "detail": "Try `=IF(D2>=250000, D2*0.1, 0)` to return a calculated Naira bonus.",
            "result": "Remember: do NOT put quotes around numbers like `0` or formulas like `D2*0.1`."
          },
          {
            "title": "Double-check your commas & quotes",
            "detail": "Count exactly 2 commas inside `IF(...)`, and wrap words (`\"Pass\"`) in double quotes.",
            "result": "Zero syntax errors."
          }
        ],
        "code": "=IF(D2 >= 250000, \"Above Target\", \"Standard\")\n=IF(D2 >= 250000, D2 * 0.10, 0)       // Returns 10% bonus or 0",
        "breakdown": [
          "`<>` means \"is NOT equal to\" in Excel (e.g., `=IF(E2<>\"Paid\", \"Follow Up\", \"Done\")`)."
        ],
        "proTip": "Want to flag blank cells cleanly? Test `=IF(D2=\"\", \"Missing\", \"OK\")` \u2014 two double quotes `\"\"` right next to each other mean \"blank\"!",
        "commonMistake": "Putting quotes around `\"0\"` (`=IF(D2>=250000, 25000, \"0\")`) \u2014 `\"0\"` becomes text instead of a number!",
        "practiceTask": "Open Module 4 Live Lab, test `=IF(D2>=250000,\"Above Target\",\"Standard\")`, and verify it flips dynamically when you edit Units in `B2`.",
        "quizzes": [
          {
            "q": "In `=IF(C2>=60, \"Pass\", \"Review\")`, what does Excel return when `C2` equals `60`?",
            "options": [
              "Pass",
              "Review",
              "#VALUE!",
              "60"
            ],
            "correctIndex": 0,
            "explanation": "`>=` means greater than OR equal to \u2014 so 60 satisfies the condition and returns \"Pass\"."
          },
          {
            "q": "Which symbol means \"NOT equal to\" inside an Excel IF formula?",
            "options": [
              "<>",
              "!=",
              "=/=",
              "NOT="
            ],
            "correctIndex": 0,
            "explanation": "Excel uses `<>` (less-than followed by greater-than) to test inequality."
          },
          {
            "q": "Why is `=IF(D2>100, 50, \"0\")` a subtle mistake if you plan to SUM that column later?",
            "options": [
              "\"0\" in quotes is text rather than a number",
              "IF cannot return 50",
              "D2 cannot be compared to 100",
              "Commas are not allowed"
            ],
            "correctIndex": 0,
            "explanation": "Never wrap numbers in quotes when you want real numeric values."
          },
          {
            "q": "How do you test whether cell `B2` is empty inside an IF formula?",
            "options": [
              "=IF(B2=\"\", \"Missing\", \"OK\")",
              "=IF(B2=EMPTY, \"Missing\", \"OK\")",
              "=IF(B2=0, \"Missing\", \"OK\")",
              "=IF(B2=NULL, \"Missing\", \"OK\")"
            ],
            "correctIndex": 0,
            "explanation": "Empty double quotes `\"\"` represent a blank text cell in Excel formulas."
          }
        ],
        "quiz": {
          "q": "In `=IF(C2>=60, \"Pass\", \"Review\")`, what does Excel return when `C2` equals `60`?",
          "options": [
            "Pass",
            "Review",
            "#VALUE!",
            "60"
          ],
          "correctIndex": 0,
          "explanation": "`>=` means greater than OR equal to \u2014 so 60 satisfies the condition and returns \"Pass\"."
        }
      },
      {
        "id": "EXB_14",
        "title": "14. Multi-Tier Grading with Nested `IF()` & Modern `IFS()`",
        "duration": "15 min self-paced",
        "zeroAssumption": "Real life rarely has only 2 outcomes (\"Pass\" or \"Fail\") \u2014 universities grade `A / B / C / D / F`, and businesses classify customers as `VIP / Gold / Standard`. That is where **Nested `IF()`** and modern **`IFS()`** shine!",
        "concept": "Modern Excel (2019 / 365) gives you the super-clean **`IFS()`** function where you simply list pairs of `(condition, result)` top-to-bottom without stacking confusing parentheses:\n`=IFS(D2>=500000, \"VIP\", D2>=250000, \"Gold\", TRUE, \"Standard\")`\n\nNotice two crucial rules: (1) Excel stops at the **FIRST** condition that is `TRUE`, so always order thresholds strictly from **highest to lowest** (`>=500k`, then `>=250k`, then default!), and (2) ending `IFS()` with `TRUE, \"Standard\"` acts as a safe catch-all `ELSE` so nothing ever turns into `#N/A`!",
        "whyItMatters": "Clean multi-tier `IFS()` formulas automate university grading, tax brackets, shipping zones, and customer loyalty segments cleanly.",
        "workedExample": {
          "title": "Dr. Obi Grading 240 University Students in Nsukka in 10 Seconds",
          "scenario": "Dr. Obi needs to convert 240 final exam percentages into A (70+), B (60\u201369), C (50\u201359), D (45\u201349), and F (<45) before the Senate deadline.",
          "walkthrough": "1. In `C2`, Dr. Obi writes: `=IFS(B2>=70,\"A\", B2>=60,\"B\", B2>=50,\"C\", B2>=45,\"D\", TRUE,\"F\")`.\n2. For a student with `64`, Excel checks `>=70` (False) -> checks `>=60` (True!) -> stops immediately and assigns **`B`**.\n3. He double-clicks the Fill Handle \u2014 all 240 grades populate cleanly in 1 second!",
          "result": "Zero manual mis-grading, and if the department adjusts a boundary later, one edit updates all 240 rows."
        },
        "glossary": [
          {
            "term": "IFS() Function",
            "meaning": "Evaluates multiple condition-result pairs in order without nested parentheses; end with `TRUE, \"Fallback\"`."
          },
          {
            "term": "Nested IF()",
            "meaning": "Placing a second `IF()` inside the false branch of the first \u2014 works on every Excel version back to 2007."
          }
        ],
        "steps": [
          {
            "title": "Always sort thresholds Highest -> Lowest",
            "detail": "Check `>=70` before `>=60` before `>=50` \u2014 otherwise a score of 85 matches `>=50` first and wrongly gets a C!",
            "result": "Exact tier classification every time."
          },
          {
            "title": "Add a catch-all fallback (`TRUE, \"Standard\"`)",
            "detail": "Never end `IFS()` without a final `TRUE` fallback, or low values throw `#N/A`.",
            "result": "Bulletproof tiering."
          },
          {
            "title": "Know the Nested IF equivalent for older Excel",
            "detail": "`=IF(B2>=70,\"A\",IF(B2>=60,\"B\",IF(B2>=50,\"C\",\"F\")))` works on every legacy Excel PC.",
            "result": "100% compatibility anywhere you work."
          }
        ],
        "code": "=IFS(B2>=70, \"A\", B2>=60, \"B\", B2>=50, \"C\", B2>=45, \"D\", TRUE, \"F\")\n\n// Classic Nested IF equivalent:\n=IF(B2>=70, \"A\", IF(B2>=60, \"B\", IF(B2>=50, \"C\", \"F\")))",
        "breakdown": [
          "Excel exits `IFS()` the exact moment it hits the first `TRUE` test."
        ],
        "proTip": "If you have 6+ pricing or commission tiers, skip giant nested IFs altogether and use a clean Lookup Table (`XLOOKUP` / `VLOOKUP` approximate match \u2014 covered in Module 8)!",
        "commonMistake": "Ordering thresholds backwards (`>=50` first, then `>=70`) \u2014 every student who scored 85 matches `>=50` and gets a `C`!",
        "practiceTask": "Write an `IFS()` formula grading `[82, 64, 53, 41]` into `A, B, C, F` and verify each boundary score (`70`, `60`, `50`).",
        "quizzes": [
          {
            "q": "Why does `=IFS(B2>=50,\"C\", B2>=70,\"A\", TRUE,\"F\")` wrongly give a score of `88` a grade of `\"C\"`?",
            "options": [
              "IFS stops at the FIRST True condition (88 >= 50 is True!), so highest thresholds must come first",
              "IFS cannot check 70",
              "88 is too high for A",
              "Quotes are wrong"
            ],
            "correctIndex": 0,
            "explanation": "Always order numeric thresholds strictly highest-to-lowest (or lowest-to-highest) because IFS exits on the first match."
          },
          {
            "q": "Why should every `IFS()` formula finish with `TRUE, \"DefaultLabel\"`?",
            "options": [
              "It serves as a catch-all fallback so unmatched values never produce #N/A",
              "It doubles the output",
              "Excel requires TRUE at the start",
              "It turns text bold"
            ],
            "correctIndex": 0,
            "explanation": "Without a final TRUE catch-all, any row failing all earlier tests returns #N/A."
          },
          {
            "q": "Which version of multi-tier logic works even on older Excel 2013/2016 office computers?",
            "options": [
              "Nested IF()",
              "IFS()",
              "XLOOKUP()",
              "FILTER()"
            ],
            "correctIndex": 0,
            "explanation": "Classic Nested IF() works on every Excel version ever released."
          },
          {
            "q": "In `=IF(D2>=500000,\"VIP\",IF(D2>=250000,\"Gold\",\"Standard\"))`, what does `300000` return?",
            "options": [
              "Gold",
              "VIP",
              "Standard",
              "#N/A"
            ],
            "correctIndex": 0,
            "explanation": "300,000 fails >=500,000, enters the second IF, passes >=250,000, and returns \"Gold\"."
          }
        ],
        "quiz": {
          "q": "Why does `=IFS(B2>=50,\"C\", B2>=70,\"A\", TRUE,\"F\")` wrongly give a score of `88` a grade of `\"C\"`?",
          "options": [
            "IFS stops at the FIRST True condition (88 >= 50 is True!), so highest thresholds must come first",
            "IFS cannot check 70",
            "88 is too high for A",
            "Quotes are wrong"
          ],
          "correctIndex": 0,
          "explanation": "Always order numeric thresholds strictly highest-to-lowest (or lowest-to-highest) because IFS exits on the first match."
        }
      },
      {
        "id": "EXB_15",
        "title": "15. Combining Multiple Rules with `AND()` & `OR()`",
        "duration": "15 min self-paced",
        "zeroAssumption": "In real jobs, decisions rarely depend on just ONE condition! *\"Give a shipping discount ONLY if the customer is in Lagos **AND** spent at least \u20a650,000.\"* Or *\"Flag the order for review if payment is Pending **OR** amount exceeds \u20a61,000,000.\"*",
        "concept": "Inside Excel, `AND()` and `OR()` go INSIDE the first argument of `IF()`:\n- **`AND(rule1, rule2)`** returns `TRUE` ONLY when **EVERY** rule is true (strict!).\n- **`OR(rule1, rule2)`** returns `TRUE` when **AT LEAST ONE** rule is true (flexible!).\n\nNotice the syntax difference from spoken English: we write `AND(E2=\"Lagos\", D2>=50000)` \u2014 NOT `E2=\"Lagos\" AND D2>=50000`!",
        "whyItMatters": "Combining `IF` with `AND`/`OR` automates HR eligibility, loan approvals, fraud flags, and promo discounts accurately.",
        "workedExample": {
          "title": "Efe Checking Loan Eligibility at a Microfinance Bank in Benin City",
          "scenario": "A customer qualifies for an instant business loan ONLY if their monthly revenue is \u2265 \u20a6200,000 AND they have 0 missed repayments.",
          "walkthrough": "1. Efe writes: `=IF(AND(B2>=200000, C2=0), \"Approved\", \"Manual Review\")`.\n2. Applicant 1 (Rev \u20a6320k, Missed 0): BOTH rules are True -> **`Approved`**.\n3. Applicant 2 (Rev \u20a6450k, Missed 1): Second rule is False -> **`Manual Review`**.",
          "result": "Every loan officer applies the exact same risk policy consistently across hundreds of applications."
        },
        "glossary": [
          {
            "term": "AND(cond1, cond2)",
            "meaning": "Returns TRUE only if ALL listed conditions pass."
          },
          {
            "term": "OR(cond1, cond2)",
            "meaning": "Returns TRUE if ANY ONE of the listed conditions passes."
          }
        ],
        "steps": [
          {
            "title": "Build an IF + AND rule",
            "detail": "Write `=IF(AND(E2=\"Lagos\", D2>=250000), \"Free Delivery\", \"Standard Fee\")` in Excel.",
            "result": "Only Lagos orders >= \u20a6250k earn Free Delivery."
          },
          {
            "title": "Build an IF + OR alert",
            "detail": "Write `=IF(OR(C2=\"Pending\", D2>=500000), \"Check Now\", \"Clear\")`.",
            "result": "Flags any order that is EITHER Pending OR huge."
          },
          {
            "title": "Watch your parentheses carefully",
            "detail": "Notice `AND(...)` closes its own `)` BEFORE the first comma of `IF(...)`!",
            "result": "Zero mismatched parenthesis errors."
          }
        ],
        "code": "=IF(AND(E2=\"Lagos\", D2>=250000), \"Free Delivery\", \"Standard\")\n=IF(OR(C2=\"Pending\", D2>=500000), \"Review\", \"OK\")",
        "breakdown": [
          "Close the `)` of `AND(...)` or `OR(...)` right before the comma leading to your `value_if_true`!"
        ],
        "proTip": "Remember: Excel highlights matching pairs of parentheses in matching colors as you type \u2014 watch for the final black `)` at the very end!",
        "commonMistake": "Writing `=IF(E2=\"Lagos\" AND D2>=250000, ...)` like SQL \u2014 in Excel, `AND` is a function that wraps both rules: `AND(rule1, rule2)`!",
        "practiceTask": "Test writing an `=IF(AND(...))` rule in Excel flagging rows where Branch is `\"Lagos\"` AND Revenue >= `250000`.",
        "quizzes": [
          {
            "q": "When does `AND(A2>100, B2=\"Paid\")` return TRUE?",
            "options": [
              "Only when BOTH A2>100 and B2=\"Paid\" are true",
              "Whenever at least one is true",
              "Only when both are false",
              "Never"
            ],
            "correctIndex": 0,
            "explanation": "AND requires every single condition inside it to evaluate to TRUE."
          },
          {
            "q": "When does `OR(A2>100, B2=\"VIP\")` return TRUE?",
            "options": [
              "Whenever A2>100 OR B2=\"VIP\" (or both) is true",
              "Only when both are true",
              "Only when both are false",
              "Only on text cells"
            ],
            "correctIndex": 0,
            "explanation": "OR succeeds if at least one listed condition passes."
          },
          {
            "q": "Which formula has valid Excel syntax for testing two conditions inside IF?",
            "options": [
              "=IF(AND(E2=\"Lagos\", D2>=50000), \"Yes\", \"No\")",
              "=IF(E2=\"Lagos\" AND D2>=50000, \"Yes\", \"No\")",
              "=IF(E2=\"Lagos\" && D2>=50000, \"Yes\", \"No\")",
              "=AND(IF(E2=\"Lagos\"))"
            ],
            "correctIndex": 0,
            "explanation": "In Excel, AND() is a function with comma-separated conditions closed before IF's comma."
          },
          {
            "q": "Applicant B has Revenue = \u20a6500,000 and Missed Payments = 2. What does `=IF(AND(B2>=200000, C2=0), \"Approved\", \"Review\")` return?",
            "options": [
              "Review",
              "Approved",
              "500000",
              "#VALUE!"
            ],
            "correctIndex": 0,
            "explanation": "Because C2=0 is False, AND returns False and IF outputs \"Review\"."
          }
        ],
        "quiz": {
          "q": "When does `AND(A2>100, B2=\"Paid\")` return TRUE?",
          "options": [
            "Only when BOTH A2>100 and B2=\"Paid\" are true",
            "Whenever at least one is true",
            "Only when both are false",
            "Never"
          ],
          "correctIndex": 0,
          "explanation": "AND requires every single condition inside it to evaluate to TRUE."
        }
      },
      {
        "id": "EXB_16",
        "title": "16. Conditional Formatting: Making Risks & Winners Glow Automatically",
        "duration": "14 min self-paced",
        "zeroAssumption": "Numbers hidden inside a 50-row table blend together \u2014 until **Conditional Formatting** automatically paints overdue bills soft red, top targets soft green, and adds horizontal **Data Bars** right inside cells!",
        "concept": "Select your numeric or status column -> go to **`Home -> Conditional Formatting`**:\n- **Highlight Cells Rules:** Turn cells Greater Than `250000` Green, or Text That Contains `\"Overdue\"` Light Red.\n- **Data Bars:** Draws clean horizontal progress bars right inside each cell proportional to its value.\n- **Manage Rules:** Always check `Conditional Formatting -> Manage Rules` to edit or clean up duplicate rules cleanly without clutter!",
        "whyItMatters": "Visual traffic-light alerts let managers spot bottlenecks in 2 seconds without reading every single row.",
        "workedExample": {
          "title": "Grace Spotting Expiring Medicine Batches in Surulere",
          "scenario": "Grace tracks 80 pharmacy stock lines with a `\"Days Until Expiry\"` column. Previously, expired stock went unnoticed until a customer pointed it out.",
          "walkthrough": "1. Grace selects the `Days Left` column -> `Home -> Conditional Formatting -> Highlight Cells Rules -> Less Than -> 30` -> Light Red Fill with Dark Red Text.\n2. She adds a second rule: `Between 31 and 60` -> Yellow Fill.\n3. Instantly, 4 urgent batches glow red at the top of her screen so she discounts or returns them immediately!",
          "result": "Expired stock write-offs fall by 85% in the very first quarter."
        },
        "glossary": [
          {
            "term": "Conditional Formatting",
            "meaning": "Dynamic cell styling (fill colors, fonts, data bars, icons) that updates automatically whenever cell values change."
          },
          {
            "term": "Data Bars",
            "meaning": "In-cell mini horizontal bars comparing numeric magnitudes visually right inside a table column."
          }
        ],
        "steps": [
          {
            "title": "Highlight Above-Target Sales in Green",
            "detail": "Select `F4:F11` in your Beginners Workbook -> `Home -> Conditional Formatting -> Highlight Cells Rules -> Greater Than -> 250000` -> Green Fill.",
            "result": "All high-performing orders glow soft green automatically."
          },
          {
            "title": "Add In-Cell Data Bars",
            "detail": "Select Revenue cells -> `Conditional Formatting -> Data Bars -> Solid Fill Blue`.",
            "result": "Instant visual bar chart right inside your numbers column."
          },
          {
            "title": "Clean Up Rules via Manage Rules",
            "detail": "Open `Conditional Formatting -> Manage Rules` to inspect, edit, or delete rules cleanly.",
            "result": "Prevents overlapping rainbow messes."
          }
        ],
        "code": "// Quick Conditional Formatting Paths (Home Tab):\n- Highlight Cells Rules -> Greater Than / Less Than / Text That Contains\n- Top/Bottom Rules      -> Top 10 Items / Above Average\n- Data Bars             -> Instant in-cell progress bars\n- Manage Rules          -> Inspect & clean up active rules",
        "breakdown": [
          "Conditional Formatting is 100% live: change a cell from `200,000` to `300,000` and the green highlight turns on automatically!"
        ],
        "proTip": "Always prefer soft pastel fills (Light Red fill + Dark Red text) over harsh neon red backgrounds so printed pages stay crisp and readable.",
        "commonMistake": "Stacking 6 conflicting rules on the same column without opening `Manage Rules` to clear old tests.",
        "practiceTask": "Apply a Green Greater-Than-250,000 rule and Blue Data Bars to `Excel_Beginners_Practice_Workbook.xlsx`, then change one number to watch the color flip live.",
        "quizzes": [
          {
            "q": "What makes Conditional Formatting better than manually painting cells red or green?",
            "options": [
              "Colors update automatically whenever cell numbers change",
              "It deletes negative numbers",
              "It speeds up internet Wi-Fi",
              "It prevents saving as xlsx"
            ],
            "correctIndex": 0,
            "explanation": "Conditional Formatting reacts dynamically to live values so alerts never go stale."
          },
          {
            "q": "Grace wants any cell in Column E with fewer than 30 days left to glow soft red. Which menu path does she use?",
            "options": [
              "Home -> Conditional Formatting -> Highlight Cells Rules -> Less Than -> 30",
              "Insert -> SmartArt",
              "View -> Freeze Panes",
              "Data -> Text to Columns"
            ],
            "correctIndex": 0,
            "explanation": "Highlight Cells Rules -> Less Than applies automatic threshold highlighting in 3 clicks."
          },
          {
            "q": "Where do you go to inspect, edit, or remove overlapping Conditional Formatting rules cleanly?",
            "options": [
              "Conditional Formatting -> Manage Rules",
              "File -> Info",
              "Insert -> PivotTable",
              "Ctrl + Z only"
            ],
            "correctIndex": 0,
            "explanation": "Manage Rules displays every rule on the selection or worksheet so you can adjust or delete cleanly."
          },
          {
            "q": "What do Data Bars add to a column of revenue numbers?",
            "options": [
              "Horizontal in-cell bars scaled proportionally to each cell's value",
              "A brand-new worksheet",
              "Currency symbols",
              "Password protection"
            ],
            "correctIndex": 0,
            "explanation": "Data Bars provide instant visual magnitude comparison right inside the numbers column."
          }
        ],
        "quiz": {
          "q": "What makes Conditional Formatting better than manually painting cells red or green?",
          "options": [
            "Colors update automatically whenever cell numbers change",
            "It deletes negative numbers",
            "It speeds up internet Wi-Fi",
            "It prevents saving as xlsx"
          ],
          "correctIndex": 0,
          "explanation": "Conditional Formatting reacts dynamically to live values so alerts never go stale."
        }
      }
    ]
  },
  {
    "module": "Module 5: Cleaning Messy Text & Organizing Data Tables",
    "tag": "BEGINNERS MODULE 5 \u2022 DATA CLEANING & CTRL+T",
    "modKey": "mod5",
    "track": "beginners",
    "lessons": [
      {
        "id": "EXB_17",
        "title": "17. Fixing Messy Text: `TRIM()`, `PROPER()`, `UPPER()` & `LOWER()`",
        "duration": "15 min self-paced",
        "zeroAssumption": "Real workplace spreadsheets almost never arrive clean \u2014 customer names come from web forms typed as `\"   chinedu   OKAFOR \"` or `\"amaka@GMAIL.COM \"`. Those invisible extra spaces break formulas and duplicate customers!",
        "concept": "Four friendly text functions fix thousands of messy rows in 5 seconds:\n- **`=TRIM(A2)`** \u2014 strips extra spaces at the beginning, end, and double spaces in the middle (leaving clean single spaces between words!).\n- **`=PROPER(A2)`** \u2014 capitalizes the first letter of every word (`\"Chinedu Okafor\"`).\n- **`=UPPER(A2)` / `=LOWER(A2)`** \u2014 turns text ALL CAPS (great for invoice codes like `\"LAG-01\"`) or all lowercase (essential for email addresses!).\n- Best of all, **nest them together**: `=PROPER(TRIM(A2))` trims AND fixes casing in ONE single formula!",
        "whyItMatters": "Clean text is the secret weapon behind accurate `COUNTIF`, `SUMIFS`, `XLOOKUP`, and PivotTables \u2014 without `TRIM()`, `\"Lagos\"` and `\"Lagos \"` split into two separate rows!",
        "workedExample": {
          "title": "Tolu Cleaning 600 Messy Event Registration Names in Lagos",
          "scenario": "Tolu exports 600 conference attendees from a Google Form to print name badges. Half the names are ALL CAPS, some are lowercase, and many have accidental spaces in front.",
          "walkthrough": "1. In blank Column B, Tolu writes: `=PROPER(TRIM(A2))`.\n2. `\"   chinedu   OKAFOR \"` transforms immediately into **`Chinedu Okafor`**!\n3. She double-clicks the Fill Handle down all 600 rows, then Copies Column B -> **Paste Values** over Column A, and deletes the helper column!",
          "result": "All 600 conference name badges print cleanly with uniform capitalization in under 2 minutes."
        },
        "glossary": [
          {
            "term": "TRIM()",
            "meaning": "Removes leading, trailing, and duplicate internal spaces while keeping single spaces between words."
          },
          {
            "term": "PROPER()",
            "meaning": "Capitalizes the First Letter Of Each Word \u2014 ideal for people's names and city names."
          },
          {
            "term": "Helper Column + Paste Values",
            "meaning": "Clean data in a temporary adjacent column, then Copy -> Paste Values (123) back over the original."
          }
        ],
        "steps": [
          {
            "title": "Combine PROPER + TRIM in one cell",
            "detail": "Type `\"  amaka   okafor \"` in `A2`, then write `=PROPER(TRIM(A2))` in `B2`.",
            "result": "Outputs spotless `\"Amaka Okafor\"`!"
          },
          {
            "title": "Standardize emails with LOWER + TRIM",
            "detail": "Write `=LOWER(TRIM(C2))` on email columns so matching never fails.",
            "result": "Uniform lowercase emails ready for CRM import."
          },
          {
            "title": "Lock in clean text with Paste Values",
            "detail": "Copy your cleaned helper column -> right-click original -> Paste Values (`123`) -> delete helper column.",
            "result": "Clean permanent data with zero lingering helper clutter."
          }
        ],
        "code": "=PROPER(TRIM(A2))         // \"  chinedu   OKAFOR \" -> \"Chinedu Okafor\"\n=LOWER(TRIM(B2))          // \"  Ada@GMAIL.com \" -> \"ada@gmail.com\"\n=UPPER(TRIM(C2))          // \" lag-01 \" -> \"LAG-01\"",
        "breakdown": [
          "When nesting `=PROPER(TRIM(A2))`, Excel runs the INNER function (`TRIM`) first, then feeds the trimmed result into `PROPER`."
        ],
        "proTip": "Remember: you cannot write `=TRIM(A2)` inside cell `A2` itself (that causes a Circular Reference!) \u2014 always clean in a neighboring helper column, then Paste Values back!",
        "commonMistake": "Forgetting to run `TRIM()` before `COUNTIF` or `XLOOKUP` \u2014 one invisible trailing space makes `\"Lagos \"` fail to match `\"Lagos\"`!",
        "practiceTask": "Clean 5 messy names and emails in Excel using `=PROPER(TRIM(...))` and `=LOWER(TRIM(...))`, then replace originals with Paste Values.",
        "quizzes": [
          {
            "q": "What does `=PROPER(TRIM(\"  abUJa   CENTRAL  \"))` return?",
            "options": [
              "Abuja Central",
              "ABUJA CENTRAL",
              "abuja central",
              "  Abuja Central  "
            ],
            "correctIndex": 0,
            "explanation": "TRIM removes leading/trailing/extra internal spaces, and PROPER capitalizes the first letter of each word."
          },
          {
            "q": "Why does `=COUNTIF(E2:E50, \"Lagos\")` sometimes miss rows that clearly look like \"Lagos\" on screen?",
            "options": [
              "Invisible trailing spaces (\"Lagos \") make Excel see a different string until cleaned with TRIM()",
              "COUNTIF ignores Lagos",
              "Lagos must be lowercase",
              "Excel stops counting after 10 rows"
            ],
            "correctIndex": 0,
            "explanation": "Hidden trailing spaces are the #1 silent cause of missed text matches in Excel."
          },
          {
            "q": "Which combination is best for cleaning messy customer email addresses?",
            "options": [
              "=LOWER(TRIM(B2))",
              "=PROPER(B2)",
              "=SUM(B2)",
              "=MAX(B2)"
            ],
            "correctIndex": 0,
            "explanation": "Emails are standardized lowercase with zero leading/trailing spaces via LOWER(TRIM(...))."
          },
          {
            "q": "Why must you write `=TRIM(A2)` in a helper column (`B2`) rather than inside `A2` itself?",
            "options": [
              "Referencing A2 inside A2 creates a Circular Reference error",
              "Column A cannot hold formulas",
              "TRIM only works in Column B",
              "It deletes the workbook"
            ],
            "correctIndex": 0,
            "explanation": "Always clean in a helper column and then Copy -> Paste Values back over Column A."
          }
        ],
        "quiz": {
          "q": "What does `=PROPER(TRIM(\"  abUJa   CENTRAL  \"))` return?",
          "options": [
            "Abuja Central",
            "ABUJA CENTRAL",
            "abuja central",
            "  Abuja Central  "
          ],
          "correctIndex": 0,
          "explanation": "TRIM removes leading/trailing/extra internal spaces, and PROPER capitalizes the first letter of each word."
        }
      },
      {
        "id": "EXB_18",
        "title": "18. Splitting & Joining Text: `LEFT`, `RIGHT`, `MID`, `&`, `Flash Fill`",
        "duration": "15 min self-paced",
        "zeroAssumption": "Need to split `\"Amaka Okafor\"` into separate First Name and Last Name columns, pull `\"LAG\"` out of Order Code `\"LAG-2026-084\"`, or join First + Last names back together? Excel gives you both formulas AND a magical zero-formula shortcut called **Flash Fill (`Ctrl + E`)**!",
        "concept": "- **Joining Text (`&` or `TEXTJOIN`):** `=A2 & \" \" & B2` glues First Name + a Space + Last Name cleanly.\n- **Extracting Pieces:** `=LEFT(A2, 3)` grabs the first 3 characters (`\"LAG\"`); `=RIGHT(A2, 3)` grabs the last 3 characters (`\"084\"`); `=MID(A2, 5, 4)` starts at position 5 and grabs 4 characters (`\"2026\"`).\n- **Flash Fill (`Ctrl + E`):** Type just 1 or 2 examples of what you want in the next column (like typing `\"Amaka\"` next to `\"Amaka Okafor\"`), press **`Ctrl + E`**, and Excel guesses the pattern and fills all 500 rows instantly!",
        "whyItMatters": "Splitting codes, extracting phone prefixes, and joining clean full names come up almost daily in HR, banking, and operations spreadsheets.",
        "workedExample": {
          "title": "Yusuf Extracting Branch Codes from 400 Waybill Numbers in Kano",
          "scenario": "Yusuf's courier waybills look like `KAN-2026-0412`, `LAG-2026-0985`, `ABJ-2026-0114`. He needs the 3-letter branch code in Column B so he can group deliveries by city.",
          "walkthrough": "1. In `B2`, Yusuf writes: `=LEFT(A2, 3)` -> returns **`KAN`**.\n2. He double-clicks the Fill Handle -> all 400 waybills immediately show `KAN`, `LAG`, `ABJ`!\n3. For a quick one-off split of customer full names, he types `\"Amaka\"` in `D2`, presses **`Ctrl + E` (Flash Fill)**, and all 400 first names appear in 1 second!",
          "result": "Yusuf finishes preparing his nationwide delivery breakdown 45 minutes ahead of schedule."
        },
        "glossary": [
          {
            "term": "LEFT / RIGHT / MID",
            "meaning": "Slice exact character counts from the start (`LEFT`), end (`RIGHT`), or middle (`MID`) of text."
          },
          {
            "term": "Concatenation (`&`)",
            "meaning": "Glues text and cell values together \u2014 remember to include `\" \"` for spaces!"
          },
          {
            "term": "Flash Fill (`Ctrl + E`)",
            "meaning": "Pattern-recognition tool that auto-splits or reformats a column after you type 1\u20132 examples."
          }
        ],
        "steps": [
          {
            "title": "Extract a 3-letter prefix with LEFT()",
            "detail": "Type `LAG-2026-084` in `A2`, then write `=LEFT(A2, 3)` in `B2` and `=MID(A2, 5, 4)` in `C2`.",
            "result": "Outputs `LAG` and `2026` cleanly."
          },
          {
            "title": "Join First & Last Names with `&`",
            "detail": "Write `=A2 & \" \" & B2` to combine separate name columns cleanly.",
            "result": "No squashed `\"AmakaOkafor\"` text!"
          },
          {
            "title": "Try Flash Fill (`Ctrl + E`) in Desktop Excel",
            "detail": "Type 1 example output next to a messy column and press `Ctrl + E`.",
            "result": "Excel fills the whole column automatically \u2014 always scan a few rows to verify its pattern."
          }
        ],
        "code": "=LEFT(A2, 3)              // \"LAG-2026-084\" -> \"LAG\"\n=RIGHT(A2, 3)             // \"LAG-2026-084\" -> \"084\"\n=MID(A2, 5, 4)            // \"LAG-2026-084\" -> \"2026\"\n=A2 & \" \" & B2            // Joins First + Space + Last",
        "breakdown": [
          "Use formulas (`LEFT`, `&`) when data updates weekly; use Flash Fill (`Ctrl + E`) for fast one-time cleanups (Flash Fill outputs static text, not live formulas!)."
        ],
        "proTip": "Need to split comma- or hyphen-separated text into multiple columns at once? Select the column -> `Data -> Text to Columns -> Delimited`!",
        "commonMistake": "Forgetting the space `\" \"` when joining names (`=A2&B2` -> `\"AmakaOkafor\"`) or forgetting that Flash Fill does NOT auto-update if source cells change later!",
        "practiceTask": "Extract the 3-letter city code from `ABJ-2026-109` using `=LEFT(...)` and the year `2026` using `=MID(...)`.",
        "quizzes": [
          {
            "q": "What does `=LEFT(\"LAG-2026-084\", 3)` return?",
            "options": [
              "LAG",
              "084",
              "2026",
              "LAG-"
            ],
            "correctIndex": 0,
            "explanation": "LEFT(text, 3) extracts the first 3 characters from the left edge."
          },
          {
            "q": "What does `=MID(\"LAG-2026-084\", 5, 4)` return?",
            "options": [
              "2026",
              "LAG-",
              "-084",
              "202"
            ],
            "correctIndex": 0,
            "explanation": "Starting at character #5 (`2`), MID extracts 4 characters -> `2026`."
          },
          {
            "q": "Which keyboard shortcut triggers Excel Flash Fill after typing 1\u20132 examples?",
            "options": [
              "Ctrl + E",
              "Ctrl + F",
              "Ctrl + P",
              "Alt + ="
            ],
            "correctIndex": 0,
            "explanation": "Ctrl + E runs Flash Fill to replicate your text splitting or formatting pattern down the column."
          },
          {
            "q": "What is the key limitation of Flash Fill compared to a `=LEFT()` formula?",
            "options": [
              "Flash Fill creates static text that does NOT auto-update if the original cell changes later",
              "Flash Fill only works on numbers",
              "Flash Fill deletes your original column",
              "Flash Fill cannot handle spaces"
            ],
            "correctIndex": 0,
            "explanation": "Use formulas for living templates that refresh monthly; use Flash Fill for quick one-off cleanups."
          }
        ],
        "quiz": {
          "q": "What does `=LEFT(\"LAG-2026-084\", 3)` return?",
          "options": [
            "LAG",
            "084",
            "2026",
            "LAG-"
          ],
          "correctIndex": 0,
          "explanation": "LEFT(text, 3) extracts the first 3 characters from the left edge."
        }
      },
      {
        "id": "EXB_19",
        "title": "19. Sorting, Filtering & Removing Duplicate Records Safely",
        "duration": "14 min self-paced",
        "zeroAssumption": "Before you trust any total in Excel, ask one crucial question: **\"Are there duplicate rows hiding inside this list?\"** One duplicated \u20a6500,000 invoice can throw off your entire monthly profit report!",
        "concept": "- **AutoFilter (`Ctrl + Shift + L`):** Adds clean dropdown arrows to every column header so you can isolate strictly `\"Lagos\"` or `\"Revenue > 200,000\"` in 2 clicks without deleting a single row.\n- **Custom Multi-Level Sort (`Data -> Sort`):** Sort by `Branch (A to Z)` FIRST, then add a level to sort by `Revenue (Largest to Smallest)` inside each branch!\n- **Remove Duplicates (`Data -> Remove Duplicates`):** Always tick ONLY your unique ID column (like `Order_ID`) \u2014 NEVER tick only `Branch` or Excel will delete every order except 1 per city!",
        "whyItMatters": "Filtering, multi-level sorting, and safe deduplication are core daily analyst habits across banking, retail, and operations.",
        "workedExample": {
          "title": "Uche Catching 3 Double-Entered Bank Transfers in Owerri",
          "scenario": "Uche's sales sheet shows \u20a61,450,000 for the week, yet the company bank alert only shows \u20a61,120,000 \u2014 a \u20a6330,000 gap!",
          "walkthrough": "1. Uche selects his table and turns on `Home -> Conditional Formatting -> Highlight Cells Rules -> Duplicate Values` on the `Order_ID` column.\n2. Three duplicate transfer IDs immediately glow red!\n3. He clicks `Data -> Remove Duplicates`, unchecks all columns EXCEPT `Order_ID`, and clicks OK \u2014 3 exact duplicate rows vanish, and his sheet now matches the bank balance to the exact kobo!",
          "result": "Uche reconciles the \u20a6330,000 discrepancy in 2 minutes instead of spending an afternoon checking paper receipts."
        },
        "glossary": [
          {
            "term": "Ctrl + Shift + L",
            "meaning": "Toggles AutoFilter dropdown arrows on/off across your header row instantly."
          },
          {
            "term": "SUBTOTAL(9, range)",
            "meaning": "Smart sum function that sums ONLY visible filtered rows (whereas plain `SUM()` keeps adding hidden rows!)."
          },
          {
            "term": "Remove Duplicates",
            "meaning": "Deletes repeated rows based on the exact unique key column(s) you check."
          }
        ],
        "steps": [
          {
            "title": "Toggle Filters with Ctrl + Shift + L",
            "detail": "Click anywhere inside your table and press `Ctrl + Shift + L`, then filter Branch = `\"Lagos\"`.",
            "result": "Only Lagos rows display; blue row numbers on the left remind you a filter is active!"
          },
          {
            "title": "Watch SUM vs SUBTOTAL When Filtered",
            "detail": "Notice plain `=SUM(F4:F11)` stays unchanged when filtered, while `=SUBTOTAL(9, F4:F11)` updates to show strictly the visible Lagos total!",
            "result": "Huge real-world insight that prevents wrong filtered totals."
          },
          {
            "title": "Safely Remove Duplicates on Order_ID",
            "detail": "Copy your sheet as a backup first, then `Data -> Remove Duplicates` -> tick ONLY `Order_ID` -> OK.",
            "result": "Exact duplicate orders removed safely."
          }
        ],
        "code": "// Filtered-Aware Total Formula:\n=SUBTOTAL(9, F4:F11)    // 9 = SUM visible rows ONLY!\n=SUBTOTAL(1, F4:F11)    // 1 = AVERAGE visible rows ONLY!",
        "breakdown": [
          "Notice blue row numbers (like 4, 7, 10) on the far left of Excel \u2014 that is Excel's visual clue that a Filter is hiding some rows!"
        ],
        "proTip": "Before clicking `Remove Duplicates`, highlight duplicates first with Conditional Formatting -> Duplicate Values so you visually inspect what is about to be deleted!",
        "commonMistake": "Selecting ONLY one column before clicking Sort (`Expand the selection` warning!) \u2014 sorting one column without the others scrambles customer names onto the wrong amounts!",
        "practiceTask": "Filter `Excel_Beginners_Practice_Workbook.xlsx` to strictly `\"Lagos\"` (`Ctrl + Shift + L`) and compare `=SUM(F4:F11)` against `=SUBTOTAL(9, F4:F11)`.",
        "quizzes": [
          {
            "q": "Why did Uche's `=SUM(F4:F50)` still show the full nationwide total even after he filtered the table to show only \"Lagos\"?",
            "options": [
              "Plain SUM() always includes hidden filtered rows \u2014 use SUBTOTAL(9, range) to sum strictly visible rows",
              "His computer froze",
              "Filter deletes rows permanently",
              "Lagos has no sales"
            ],
            "correctIndex": 0,
            "explanation": "Use SUBTOTAL(9, ...) or an official Excel Table Total Row when you want totals to react dynamically to AutoFilter."
          },
          {
            "q": "When clicking Data -> Remove Duplicates on a sales table, which column should you check to remove duplicate orders safely?",
            "options": [
              "Order_ID (the unique transaction key)",
              "Branch only",
              "Product only",
              "Units only"
            ],
            "correctIndex": 0,
            "explanation": "Checking only Branch would delete all sales except 1 row per branch! Always deduplicate on the unique ID."
          },
          {
            "q": "What shortcut turns AutoFilter dropdown arrows on or off across your table headers?",
            "options": [
              "Ctrl + Shift + L",
              "Ctrl + S",
              "Alt + =",
              "F2"
            ],
            "correctIndex": 0,
            "explanation": "Ctrl + Shift + L instantly toggles AutoFilter arrows."
          },
          {
            "q": "What happens if you sort ONLY the Revenue column without expanding the selection to the rest of the table?",
            "options": [
              "Revenue numbers reorder while Customer Names stay put, corrupting every row",
              "Excel automatically fixes it",
              "Nothing happens",
              "Only headers sort"
            ],
            "correctIndex": 0,
            "explanation": "Always keep your entire contiguous table selected (or format as an Excel Table with Ctrl+T) when sorting."
          }
        ],
        "quiz": {
          "q": "Why did Uche's `=SUM(F4:F50)` still show the full nationwide total even after he filtered the table to show only \"Lagos\"?",
          "options": [
            "Plain SUM() always includes hidden filtered rows \u2014 use SUBTOTAL(9, range) to sum strictly visible rows",
            "His computer froze",
            "Filter deletes rows permanently",
            "Lagos has no sales"
          ],
          "correctIndex": 0,
          "explanation": "Use SUBTOTAL(9, ...) or an official Excel Table Total Row when you want totals to react dynamically to AutoFilter."
        }
      },
      {
        "id": "EXB_20",
        "title": "20. The Best Habit in Excel: Converting Ranges into Tables (`Ctrl + T`)",
        "duration": "15 min self-paced",
        "zeroAssumption": "If you learn ONLY ONE power habit from the entire Beginners course, make it **`Ctrl + T` (Insert -> Table)**! Turning a plain range into an official **Excel Table** gives you 6 superpowers automatically in 2 seconds.",
        "concept": "Click anywhere inside your clean dataset -> press **`Ctrl + T`** -> verify `\"My table has headers\"` is checked -> click **OK**, then name it cleanly in the top-left Table Design box (e.g., `tbl_Sales`):\n1. **Auto-Expanding Formulas:** Paste new rows at the bottom and every formula, chart, and PivotTable expands automatically!\n2. **Auto-Fill Columns:** Write `=D4*E4` in Row 1 of a new column and Excel copies it down ALL rows instantly!\n3. **Sticky Headers:** Column letters (`A, B, C`) automatically turn into your header names (`Branch, Product, Revenue`) when you scroll down!\n4. **1-Click Total Row:** Tick `Table Design -> Total Row` for filtered-aware `SUBTOTAL` sums, averages, and counts!",
        "whyItMatters": "Official Excel Tables (`Ctrl + T`) are the bridge from beginner spreadsheets to rock-solid dashboards, Power Query, and Power BI.",
        "workedExample": {
          "title": "Ngozi's Pharmacy Sheet That Updates Itself Every Month",
          "scenario": "Previously, every time Ngozi pasted 20 new medicine rows at the bottom of her sheet, she forgot to edit `=SUM(F4:F45)` to `=SUM(F4:F65)` \u2014 under-reporting stock value by \u20a6420,000!",
          "walkthrough": "1. Ngozi clicks inside her data, presses **`Ctrl + T`**, clicks OK, and names the table `tbl_Stock`.\n2. She turns on `Table Design -> Total Row` (and writes `=SUM(tbl_Stock[Total_Value])` on her summary card).\n3. Next month she pastes 20 new rows below \u2014 the table border expands automatically and every formula & chart includes the new rows immediately!",
          "result": "Ngozi eliminates silent missed-row errors permanently."
        },
        "glossary": [
          {
            "term": "Excel Table (`Ctrl + T`)",
            "meaning": "A structured, auto-expanding data container with built-in filters, banded rows, sticky headers, and Structured References."
          },
          {
            "term": "Structured Reference",
            "meaning": "Readable table formula syntax like `=SUM(tbl_Sales[Revenue])` that automatically grows as new rows are added."
          }
        ],
        "steps": [
          {
            "title": "Convert a range with Ctrl + T",
            "detail": "Click inside `A3:G11` in `Excel_Beginners_Practice_Workbook.xlsx` -> press `Ctrl + T` -> OK.",
            "result": "Instant banded styling, filter dropdowns, and structured table container!"
          },
          {
            "title": "Give your table a clean name",
            "detail": "On the `Table Design` tab (far left), rename `Table1` to `tbl_Sales` (no spaces!).",
            "result": "Now `=SUM(tbl_Sales[Total_Revenue])` works cleanly anywhere in the workbook."
          },
          {
            "title": "Enable the 1-Click Total Row",
            "detail": "Tick `Table Design -> Total Row`, then click the dropdown arrow on any column total to switch between Sum, Average, Count, and Max.",
            "result": "Dynamic filtered totals with zero manual formulas!"
          }
        ],
        "code": "=SUM(tbl_Sales[Total_Revenue])       // Auto-expands whenever new rows arrive!\n=AVERAGE(tbl_Sales[Unit_Price_NGN])  // Self-documenting readable formula",
        "breakdown": [
          "Table names cannot contain spaces \u2014 use underscores (`tbl_Sales`, `tbl_Payroll`)."
        ],
        "proTip": "Click inside an Excel Table and click `Table Design -> Insert Slicer` for instant clickable button filters right on a normal worksheet!",
        "commonMistake": "Leaving a completely blank empty row in the middle of your data before pressing `Ctrl + T` \u2014 Excel stops the table at the blank row!",
        "practiceTask": "Convert `Beginners_Sales_Practice` in your downloaded workbook into `tbl_Sales` (`Ctrl + T`), add 1 new row at the bottom, and watch the Total Row and Chart auto-expand.",
        "quizzes": [
          {
            "q": "What keyboard shortcut converts a plain data range into an official auto-expanding Excel Table?",
            "options": [
              "Ctrl + T",
              "Ctrl + Z",
              "Alt + F4",
              "Ctrl + P"
            ],
            "correctIndex": 0,
            "explanation": "Ctrl + T opens Create Table immediately."
          },
          {
            "q": "What is the biggest advantage of `=SUM(tbl_Sales[Revenue])` over `=SUM(F2:F50)`?",
            "options": [
              "It automatically includes new rows pasted at the bottom of the table",
              "It makes numbers larger",
              "It works without an equals sign",
              "It prints in color"
            ],
            "correctIndex": 0,
            "explanation": "Structured Table references grow dynamically so newly added rows are never silently skipped."
          },
          {
            "q": "Which Table Design checkbox adds a smart filtered-aware bottom summary row in 1 click?",
            "options": [
              "Total Row",
              "Banded Columns",
              "First Column",
              "Gridlines"
            ],
            "correctIndex": 0,
            "explanation": "Total Row inserts dynamic SUBTOTAL dropdowns at the bottom of your table."
          },
          {
            "q": "Which table name is VALID in Excel Table Design?",
            "options": [
              "tbl_Sales_2026",
              "tbl Sales 2026",
              "2026 Sales!",
              "A1"
            ],
            "correctIndex": 0,
            "explanation": "Excel Table names must start with a letter/underscore and cannot contain spaces or look like a cell address (`A1`)."
          }
        ],
        "quiz": {
          "q": "What keyboard shortcut converts a plain data range into an official auto-expanding Excel Table?",
          "options": [
            "Ctrl + T",
            "Ctrl + Z",
            "Alt + F4",
            "Ctrl + P"
          ],
          "correctIndex": 0,
          "explanation": "Ctrl + T opens Create Table immediately."
        }
      }
    ]
  },
  {
    "module": "Module 6: First Business Charts & Beginners Capstone",
    "tag": "BEGINNERS MODULE 6 \u2022 CHARTS & CAPSTONE",
    "modKey": "mod6",
    "track": "beginners",
    "lessons": [
      {
        "id": "EXB_21",
        "title": "21. Choosing the Right Chart: Column, Bar, Line & When to Skip Pie",
        "duration": "15 min self-paced",
        "zeroAssumption": "A clean chart communicates in 2 seconds what a 20-row table takes 2 minutes to explain \u2014 **as long as you pick the right chart type** for your question!",
        "concept": "Use this simple 3-choice rule that works in every boardroom on earth:\n1. **Comparing Categories** (Lagos vs. Abuja vs. Enugu, or 5 Products): Use a **2D Clustered Column Chart** (short labels) or **Horizontal Bar Chart** (long product names so labels stay horizontal and readable!).\n2. **Tracking Trends Over Time** (Jan -> Dec sales): ALWAYS use a **Line Chart** so your eye follows the upward/downward trajectory naturally.\n3. **Part-of-a-Whole (2\u20133 items max)**: A Donut/Pie chart is okay ONLY for 2 or 3 slices (like Online 68% vs. In-Store 32%) \u2014 NEVER put 8 slices in a pie chart!",
        "whyItMatters": "Picking the right chart immediately makes your presentations clearer and more persuasive than 90% of default Excel slides.",
        "workedExample": {
          "title": "Damilola Turning Monthly Sales into a 3-Second Story",
          "scenario": "Damilola's boss asks: \"Are our monthly sales growing over the last 6 months, and which branch sells the most?\" Damilola originally tried a 6-slice Pie Chart for months \u2014 nobody could tell if sales were going up or down!",
          "walkthrough": "1. For Jan\u2013Jun monthly sales, Damilola selects Month + Revenue -> `Insert -> 2D Line Chart` -> upward growth jumps off the page immediately!\n2. For the 4 branches, she inserts a **2D Clustered Bar Chart** sorted Largest-to-Smallest.\n3. She clicks both charts to replace generic `\"Chart Title\"` with clear insights: `\"Lagos Leads Q1 Revenue (\u20a6910k)\"`.",
          "result": "Her boss immediately sees growth accelerating in May\u2013June and approves extra stock for Lagos."
        },
        "glossary": [
          {
            "term": "Line Chart",
            "meaning": "Best chart for continuous time trends (Days, Weeks, Months, Years)."
          },
          {
            "term": "Clustered Bar / Column Chart",
            "meaning": "Best chart for ranking and comparing categories side-by-side."
          }
        ],
        "steps": [
          {
            "title": "Select clean labels + numbers ONLY (skip Total row!)",
            "detail": "Highlight `Product` and `Revenue` rows \u2014 NEVER include the bottom Grand Total row inside a bar chart, or the Total bar dwarfs every product!",
            "result": "Balanced, readable chart bars."
          },
          {
            "title": "Insert a 2D Clustered Bar or Line Chart",
            "detail": "Click `Insert` tab -> pick 2D Clustered Bar (for categories) or 2D Line (for months).",
            "result": "Clean 2D chart appears instantly."
          },
          {
            "title": "Write an Action-Oriented Chart Title",
            "detail": "Click `\"Chart Title\"` and rewrite it to tell the takeaway (e.g., `\"Monthly Revenue Grew +34% from Jan to Jun\"`).",
            "result": "Executives understand the insight before even reading the axis."
          }
        ],
        "code": "// Golden Chart Selection Map:\n- Over Time (Jan -> Dec)      -> 2D Line Chart\n- Compare Categories (Cities) -> 2D Horizontal Bar / Vertical Column\n- 2\u20133 Parts of 100%           -> 2D Donut Chart\n- NEVER include the Grand Total row in a category chart!",
        "breakdown": [
          "Never use 3D charts \u2014 3D tilt distorts bar heights and slices, making numbers harder to judge accurately."
        ],
        "proTip": "Click any chart and press `Alt + F1` on Windows to drop a quick instant chart right on your worksheet!",
        "commonMistake": "Accidentally highlighting the `TOTAL` row along with your 4 cities \u2014 creating one giant `TOTAL` bar that squashes Lagos, Abuja, and Enugu flat!",
        "practiceTask": "In `Excel_Beginners_Practice_Workbook.xlsx`, inspect the native Bar Chart and practice rewriting its title to state the highest-earning order.",
        "quizzes": [
          {
            "q": "Which chart type should Damilola use to show monthly sales growth from January through December?",
            "options": [
              "2D Line Chart",
              "3D Pie Chart",
              "8-slice Donut Chart",
              "Radar Chart"
            ],
            "correctIndex": 0,
            "explanation": "Line charts naturally connect sequential time periods so upward/downward trends are unmistakable."
          },
          {
            "q": "Why should you NEVER include the bottom \"Grand Total\" row when highlighting data for a branch bar chart?",
            "options": [
              "The giant Total bar dwarfs all individual branches and ruins visual comparison",
              "Excel crashes",
              "Totals cannot be graphed",
              "It removes chart colors"
            ],
            "correctIndex": 0,
            "explanation": "Including the Grand Total doubles the scale and makes individual categories look tiny."
          },
          {
            "q": "When is a Horizontal Clustered Bar Chart better than a Vertical Column Chart?",
            "options": [
              "When category names are long (e.g., full product or department names) so text reads horizontally without tilting",
              "When showing dates",
              "When showing 2 percentages",
              "Never"
            ],
            "correctIndex": 0,
            "explanation": "Horizontal bars keep long text labels easy to read left-to-right."
          },
          {
            "q": "Why do professional analysts avoid 3D charts in executive reports?",
            "options": [
              "3D perspective distorts bar heights and pie angles, making accurate comparison harder",
              "3D charts cannot be saved in .xlsx",
              "3D charts require Python",
              "3D charts erase formulas"
            ],
            "correctIndex": 0,
            "explanation": "Clean 2D visuals represent exact proportions honestly with zero distortion."
          }
        ],
        "quiz": {
          "q": "Which chart type should Damilola use to show monthly sales growth from January through December?",
          "options": [
            "2D Line Chart",
            "3D Pie Chart",
            "8-slice Donut Chart",
            "Radar Chart"
          ],
          "correctIndex": 0,
          "explanation": "Line charts naturally connect sequential time periods so upward/downward trends are unmistakable."
        }
      },
      {
        "id": "EXB_22",
        "title": "22. Decluttering Charts: Data Labels, Sorting & Highlighting One Story",
        "duration": "14 min self-paced",
        "zeroAssumption": "Default Excel charts come packed with visual clutter: faint horizontal gridlines, a redundant Y-axis AND data labels showing the exact same numbers twice, and boring default colors. Spending 60 seconds decluttering makes your chart look like it came from The Economist!",
        "concept": "Click the green **`+` (Chart Elements)** button next to your chart:\n1. **Sort your source data Largest-to-Smallest** so bars descend cleanly like a neat staircase.\n2. Turn **ON Data Labels** (exact Naira amount right at the tip of each bar) and turn **OFF** redundant Gridlines and Axis numbers.\n3. Double-click just ONE bar (for example, your #1 city or an underperforming product) and color it brand Navy/Teal while muting the rest to soft gray \u2014 guiding the reader's eye straight to your point!",
        "whyItMatters": "Clean, decluttered charts make managers say \"Wow, who built this?\" \u2014 even on simple beginner datasets.",
        "workedExample": {
          "title": "Sadiq Turning a Cluttered Default Chart into a Boardroom Slide",
          "scenario": "Sadiq inserts a default bar chart of 6 products. The bars are jumbled in random order, the numbers on the bottom axis overlap (`\u20a6100,000 \u20a6200,000...`), and the viewer has to squint to estimate each bar's value.",
          "walkthrough": "1. Sadiq sorts his table Largest-to-Smallest.\n2. He clicks the `+` icon -> checks **Data Labels**, unchecks **Gridlines** and **Horizontal Axis**.\n3. He changes all bars to clean Slate Gray, clicks ONLY the #1 product (`USB-C Hub`) twice, and colors it deep Navy `#0A0A5E`.",
          "result": "In 60 seconds, a cramped default chart transforms into a clean, publication-ready visual."
        },
        "glossary": [
          {
            "term": "Direct Data Labels",
            "meaning": "Places exact values directly on each bar so viewers never trace across gridlines."
          },
          {
            "term": "Spotlight Coloring",
            "meaning": "Keeping supporting bars muted gray while highlighting the 1 key category in bold brand color."
          }
        ],
        "steps": [
          {
            "title": "Sort before charting",
            "detail": "Sort your summary table Largest-to-Smallest so bars form an effortless visual ranking.",
            "result": "Instant top-to-bottom clarity."
          },
          {
            "title": "Add Data Labels & Delete Redundant Gridlines",
            "detail": "Click chart -> click `+` -> check `Data Labels` -> uncheck `Gridlines`.",
            "result": "Clean white space with exact numbers on every bar."
          },
          {
            "title": "Widen bars cleanly with Gap Width",
            "detail": "Right-click any bar -> Format Data Series -> lower `Gap Width` from 219% down to ~80%.",
            "result": "Fuller, more balanced bars."
          }
        ],
        "code": "// 60-Second Chart Makeover:\n1. Sort source rows Largest -> Smallest\n2. + Data Labels ON  |  Gridlines OFF  |  Redundant Axis OFF\n3. Gap Width -> 75%\u201390%\n4. Spotlight ONLY the key bar in brand Navy/Teal!",
        "breakdown": [
          "Click a bar ONCE to select all bars; pause and click ONE bar a SECOND time to recolor strictly that single bar!"
        ],
        "proTip": "Need to remove the tiny box legend when you only have 1 data series (\"Total Revenue\")? Click the Legend and press `Delete` \u2014 your chart title already says it!",
        "commonMistake": "Keeping BOTH Axis numbers AND Data Labels AND Gridlines all turned on simultaneously \u2014 triple redundancy!",
        "practiceTask": "Give the Bar Chart in `Excel_Beginners_Practice_Workbook.xlsx` the 60-second makeover (Data Labels ON, Gridlines OFF, Gap Width 80%).",
        "quizzes": [
          {
            "q": "Once you turn ON exact Data Labels directly on every bar, which two cluttered elements can you usually turn OFF?",
            "options": [
              "Redundant Axis numbers and Gridlines",
              "The Chart Title and bars",
              "The entire worksheet",
              "Currency symbols"
            ],
            "correctIndex": 0,
            "explanation": "Direct Data Labels give exact figures, making axis ticks and gridlines unnecessary clutter."
          },
          {
            "q": "How do you recolor ONLY ONE bar in an Excel bar chart to spotlight your #1 region?",
            "options": [
              "Click the bars once to select the series, then click that single bar a second time and change its Fill color",
              "Delete all other bars",
              "Create 5 separate charts",
              "Turn on Wrap Text"
            ],
            "correctIndex": 0,
            "explanation": "A second slow click isolates one individual data point for spotlight coloring."
          },
          {
            "q": "Lowering \"Gap Width\" from 219% down to 80% in Format Data Series does what?",
            "options": [
              "Makes the bars wider and visually stronger with cleaner spacing",
              "Deletes gaps in your table",
              "Turns a bar chart into a pie chart",
              "Shrinks the chart title"
            ],
            "correctIndex": 0,
            "explanation": "Gap Width controls the white space between bars; 75%\u201390% produces balanced modern bars."
          },
          {
            "q": "Why should you sort category tables Largest-to-Smallest before building a bar chart?",
            "options": [
              "So bars rank naturally like a staircase, letting viewers spot #1 and last place immediately",
              "Excel cannot chart unsorted rows",
              "Sorting turns on Data Labels",
              "It adds currency symbols"
            ],
            "correctIndex": 0,
            "explanation": "Sorted bars eliminate visual hunting and immediately communicate rank order."
          }
        ],
        "quiz": {
          "q": "Once you turn ON exact Data Labels directly on every bar, which two cluttered elements can you usually turn OFF?",
          "options": [
            "Redundant Axis numbers and Gridlines",
            "The Chart Title and bars",
            "The entire worksheet",
            "Currency symbols"
          ],
          "correctIndex": 0,
          "explanation": "Direct Data Labels give exact figures, making axis ticks and gridlines unnecessary clutter."
        }
      },
      {
        "id": "EXB_23",
        "title": "23. Quick Intro to `SUMIF()` & `COUNTIF()` (Single-Condition Summaries)",
        "duration": "16 min self-paced",
        "zeroAssumption": "Ready for your first bridge into real data analytics? Suppose your table mixes Lagos, Abuja, Enugu, and Port Harcourt all together, and your boss asks: **\"How much did ONLY Lagos sell, and how many orders came from Lagos?\"** You do NOT need to filter and copy-paste \u2014 `SUMIF` and `COUNTIF` answer that automatically in one formula!",
        "concept": "Read both formulas like simple instructions:\n- **`=COUNTIF(where_to_look, what_to_match)`**: Counts matching rows! E.g. `=COUNTIF(E2:E50, \"Lagos\")` counts strictly Lagos orders.\n- **`=SUMIF(where_to_look, what_to_match, what_to_sum)`**: Adds numbers ONLY for matching rows! E.g. `=SUMIF(E2:E50, \"Lagos\", D2:D50)` adds strictly Lagos revenue!\n\nEven better: instead of typing `\"Lagos\"` inside the formula, point to a summary cell like `I5` (which holds `\"Lagos\"`) so you can drag the formula down for Abuja, Enugu, and Port Harcourt cleanly!",
        "whyItMatters": "`SUMIF` and `COUNTIF` let you build automatic branch and product summary tables that update live whenever new orders arrive.",
        "workedExample": {
          "title": "Funke Building a 4-Branch Summary Card in 60 Seconds",
          "scenario": "Funke has 200 sales rows mixing Lagos, Abuja, Enugu, and Port Harcourt in `Branch` (Column B) and `Revenue` (Column F). Every Friday she used to filter each city one by one and write the number on paper.",
          "walkthrough": "1. Funke lists the 4 cities in `I5:I8` (`Lagos`, `Abuja`, `Enugu`, `Port Harcourt`).\n2. In `J5` (`Orders`), she writes: `=COUNTIF($B$4:$B$203, I5)`.\n3. In `K5` (`Revenue`), she writes: `=SUMIF($B$4:$B$203, I5, $F$4:$F$203)` and drags both down to Row 8!",
          "result": "All 4 cities calculate automatically \u2014 and Funke's bar chart linked to `I5:K8` updates live every single day!"
        },
        "glossary": [
          {
            "term": "COUNTIF(range, criteria)",
            "meaning": "Counts how many cells inside `range` match your rule (`\"Lagos\"` or `\">=250000\"`)."
          },
          {
            "term": "SUMIF(criteria_range, criteria, sum_range)",
            "meaning": "Sums cells in `sum_range` strictly where `criteria_range` matches `criteria`."
          }
        ],
        "steps": [
          {
            "title": "Test COUNTIF and SUMIF in the Live Excel Lab",
            "detail": "Switch to View How It Looks (Module 6 Lab) and test `=COUNTIF(E2:E7,\"Lagos\")` and `=SUMIF(E2:E7,\"Lagos\",D2:D7)`!",
            "result": "Returns exact Lagos order count and exact Lagos Naira revenue immediately."
          },
          {
            "title": "Lock ranges with $ F4 before dragging down",
            "detail": "Use `$B$4:$B$11` and `$F$4:$F$11` while leaving the city cell `I5` unlocked so dragging works for all 4 cities.",
            "result": "Zero shifted-range bugs!"
          },
          {
            "title": "Test numeric criteria with quotes (`\">=250000\"`)",
            "detail": "Run `=COUNTIF(D2:D7, \">=250000\")` \u2014 remember comparison operators inside COUNTIF always go inside quotes!",
            "result": "Instant count of high-value orders."
          }
        ],
        "code": "=COUNTIF($E$2:$E$7, \"Lagos\")               // Count Lagos orders\n=SUMIF($E$2:$E$7, \"Lagos\", $D$2:$D$7)      // Sum Lagos revenue\n=COUNTIF($D$2:$D$7, \">=250000\")            // Count orders >= 250k",
        "breakdown": [
          "In `SUMIF`, the column to SUM goes LAST (3rd argument) \u2014 note that in Advanced `SUMIFS`, the sum column moves FIRST!"
        ],
        "proTip": "Remember the rule: whenever you use `>`, `<`, `>=`, or `<>` inside `COUNTIF` or `SUMIF`, wrap the operator and number in quotes: `\">=250000\"`!",
        "commonMistake": "Forgetting to lock `$E$2:$E$7` and `$D$2:$D$7` with `$` before dragging your city summary down \u2014 Abuja and Enugu end up missing the top rows!",
        "practiceTask": "Open the Module 6 Live Lab and run `=SUMIF(E2:E7,\"Lagos\",D2:D7)` to calculate Lagos's live revenue.",
        "quizzes": [
          {
            "q": "In `=SUMIF(B4:B50, \"Lagos\", F4:F50)`, what is Column F (`F4:F50`)?",
            "options": [
              "The numeric column whose values get added up whenever Column B equals \"Lagos\"",
              "The column where \"Lagos\" is searched",
              "The font size",
              "The number of rows to delete"
            ],
            "correctIndex": 0,
            "explanation": "SUMIF checks the 1st range for the 2nd criteria, then sums matching rows from the 3rd range."
          },
          {
            "q": "Which formula correctly counts how many orders in `D2:D50` are at least \u20a6250,000?",
            "options": [
              "=COUNTIF(D2:D50, \">=250000\")",
              "=COUNTIF(D2:D50, >=250000)",
              "=SUM(D2:D50, \">=250000\")",
              "=IF(D2:D50>=250000)"
            ],
            "correctIndex": 0,
            "explanation": "Comparison criteria inside COUNTIF must be wrapped in double quotes (`\">=250000\"`)."
          },
          {
            "q": "Why does Funke write `=SUMIF($B$4:$B$203, I5, $F$4:$F$203)` instead of typing `\"Lagos\"` directly?",
            "options": [
              "So she can drag the formula down for Abuja, Enugu, and Port Harcourt without editing each cell",
              "Because quotes are illegal in SUMIF",
              "Because I5 makes revenue bigger",
              "To delete Lagos rows"
            ],
            "correctIndex": 0,
            "explanation": "Pointing criteria to a label cell (`I5`) with locked lookup/sum ranges makes dragging effortless."
          },
          {
            "q": "What is the difference between `COUNTIF` and `SUMIF`?",
            "options": [
              "COUNTIF counts how many matching rows exist; SUMIF adds up a numeric column for those matching rows",
              "They return identical results",
              "COUNTIF only works on numbers",
              "SUMIF only works on text"
            ],
            "correctIndex": 0,
            "explanation": "COUNTIF counts occurrences; SUMIF sums values."
          }
        ],
        "quiz": {
          "q": "In `=SUMIF(B4:B50, \"Lagos\", F4:F50)`, what is Column F (`F4:F50`)?",
          "options": [
            "The numeric column whose values get added up whenever Column B equals \"Lagos\"",
            "The column where \"Lagos\" is searched",
            "The font size",
            "The number of rows to delete"
          ],
          "correctIndex": 0,
          "explanation": "SUMIF checks the 1st range for the 2nd criteria, then sums matching rows from the 3rd range."
        }
      },
      {
        "id": "EXB_24",
        "title": "24. Beginners Capstone: Complete Retail Sales Tracker & Ready-to-Share Report",
        "duration": "25 min capstone project",
        "zeroAssumption": "Look how far you have come! Starting from absolute zero, you now navigate Excel fluently with keyboard shortcuts, format Naira currency & percentages cleanly, write live formulas with `$` locks, automate decisions with `IF`/`IFS`/`AND`, clean messy text with `PROPER(TRIM(...))`, structure auto-expanding Excel Tables (`Ctrl+T`), summarize by city with `SUMIF`/`COUNTIF`, and build decluttered charts & 1-page PDFs!",
        "concept": "Your **Excel Beginners Capstone** brings all 6 modules together into ONE spotless, real-world workbook (`Excel_Beginners_Practice_Workbook.xlsx`) that you can confidently show in any administrative, operations, or junior analyst interview:\n1. Clean `Ctrl+T` Excel Table with formatted Naira amounts and zero errors.\n2. Live `=Units * Price`, `IF()` Target Status, and locked `% of Total` formulas.\n3. Branch summary block (`COUNTIF` + `SUMIF`) + decluttered Bar Chart + 1-page Landscape Print Preview.",
        "whyItMatters": "Finishing a real, working Excel file from scratch proves to employers (and yourself!) that you genuinely know Excel \u2014 not just theory.",
        "workedExample": {
          "title": "Your Monday Morning Portfolio Deliverable",
          "scenario": "Imagine an interviewer slides a laptop across the desk and says: \"Here are 8 shop orders \u2014 show me Total Revenue, flag orders \u2265 \u20a6250k, summarize by Branch, and make it print-ready.\"",
          "walkthrough": "1. Convert data to `tbl_Sales` (`Ctrl+T`), format currency (`\u20a6#,##0`), compute `=D4*E4` and `=IF(F4>=250000,\"Above Target\",\"Standard\")`.\n2. Build a 4-branch summary using `COUNTIF` and `SUMIF`, add a clean sorted Bar Chart with Data Labels ON and Gridlines OFF.\n3. Set Landscape + Fit to 1 Page Width -> verify zero errors in `Ctrl+P` Print Preview.",
          "result": "You finish calmly in 10 minutes \u2014 ready to advance directly into **Excel Advanced & Analytics (Modules 7\u201312)** or claim your verified Beginners Certificate!"
        },
        "glossary": [
          {
            "term": "Beginners Capstone Workbook",
            "meaning": "A complete, error-free `.xlsx` file combining formatting, formulas, IF logic, Excel Tables, SUMIF summaries, and a decluttered chart."
          }
        ],
        "steps": [
          {
            "title": "Download `Excel_Beginners_Practice_Workbook.xlsx`",
            "detail": "Open the workbook in Microsoft Excel Desktop (or Excel for the Web) and inspect all formulas.",
            "result": "Verified clean starter template ready to customize and extend."
          },
          {
            "title": "Complete the Branch Summary & Chart Polish",
            "detail": "Add a 4-branch `COUNTIF` + `SUMIF` block, turn Gridlines OFF on the chart, and verify Landscape 1-Page Print Preview.",
            "result": "Boardroom-clean beginner deliverable."
          },
          {
            "title": "Pass the 4-Question Check & Review Capstone Rubric",
            "detail": "Complete all 4 Knowledge Check questions below, click Capstone Rubric in the top bar, and claim your verified credential or continue straight into Module 7 (Excel Advanced)!",
            "result": "Excel Beginners Mastery unlocked!"
          }
        ],
        "code": "// Complete Beginners Capstone Formula Set:\nRevenue     = D4 * E4\nStatus      = IF(F4>=250000, \"Above Target\", \"Standard\")\n% Share     = F4 / $F$12\nBranch Rev  = SUMIF($B$4:$B$11, I5, $F$4:$F$11)",
        "breakdown": [
          "Check every cell with `Ctrl + ~` (Show Formulas) once before submitting to confirm zero hardcoded numbers!"
        ],
        "proTip": "Press `Ctrl + ~` (the tilde key left of `1`) to reveal every formula on the whole sheet at once \u2014 press it again to switch back!",
        "commonMistake": "Leaving raw unformatted numbers, `#DIV/0!` cells, or cluttered default chart gridlines on your final submission.",
        "practiceTask": "Pass the Module 6 Graded Lab Challenge, complete the 4 Knowledge Check questions below, and check Capstone Rubric in the top bar.",
        "quizzes": [
          {
            "q": "Which keyboard shortcut temporarily displays ALL formulas across your entire worksheet at once for auditing?",
            "options": [
              "Ctrl + ~ (tilde)",
              "Ctrl + B",
              "Ctrl + P",
              "Alt + F4"
            ],
            "correctIndex": 0,
            "explanation": "Ctrl + ~ toggles Show Formulas on/off so you can spot hardcoded cells immediately."
          },
          {
            "q": "Before submitting your Beginners Capstone workbook, which 3 checks guarantee executive quality?",
            "options": [
              "Live formulas (no hardcoded totals), clean Naira formatting/0 errors, and Landscape 1-Page Print Preview",
              "Bright rainbow cells and merged rows",
              "Saving as .csv only",
              "Adding 3D pie charts"
            ],
            "correctIndex": 0,
            "explanation": "Dynamic formulas, error-free formatting, and clean print scaling define professional Excel work."
          },
          {
            "q": "If a boss adds 5 new rows to your `tbl_Sales` (`Ctrl+T`) table next week, what happens to `=SUM(tbl_Sales[Total_Revenue])`?",
            "options": [
              "It expands automatically to include all 5 new rows",
              "It throws #REF!",
              "It ignores the new rows until edited",
              "It deletes Row 1"
            ],
            "correctIndex": 0,
            "explanation": "Structured Table references grow automatically with new rows."
          },
          {
            "q": "Which pair of functions creates a dynamic per-branch Order Count and Revenue summary table?",
            "options": [
              "COUNTIF() and SUMIF()",
              "LEFT() and RIGHT()",
              "TRIM() and PROPER()",
              "MAX() and MIN()"
            ],
            "correctIndex": 0,
            "explanation": "COUNTIF counts branch orders and SUMIF sums branch revenue automatically."
          }
        ],
        "quiz": {
          "q": "Which keyboard shortcut temporarily displays ALL formulas across your entire worksheet at once for auditing?",
          "options": [
            "Ctrl + ~ (tilde)",
            "Ctrl + B",
            "Ctrl + P",
            "Alt + F4"
          ],
          "correctIndex": 0,
          "explanation": "Ctrl + ~ toggles Show Formulas on/off so you can spot hardcoded cells immediately."
        }
      }
    ]
  },
  {
    "module": "Module 7: Multi-Criteria Analytics (`SUMIFS`, `COUNTIFS`, `AVERAGEIFS`)",
    "tag": "ADVANCED MODULE 7 \u2022 MULTI-CRITERIA SUMMARIES",
    "modKey": "mod7",
    "track": "advanced",
    "lessons": [
      {
        "id": "EXA_1",
        "title": "25. Deep Dive into `SUMIFS()`: Summing by 2, 3, or 5 Conditions at Once",
        "duration": "17 min self-paced",
        "zeroAssumption": "In Beginners Module 6 you used `SUMIF` for ONE condition (Branch = \"Lagos\"). In real corporate analytics, bosses almost always ask multi-layered questions: *\"What was Lagos revenue in Q3 strictly for Enterprise clients?\"* That is **`SUMIFS()`** (plural!).",
        "concept": "Pay close attention to ONE critical argument flip between `SUMIF` and `SUMIFS`: in **`SUMIFS()`**, the column you want to **SUM moves to the VERY FIRST position**, followed by pairs of `(criteria_range, criteria)` \u2014 up to 127 pairs!\n\nFormula anatomy:\n**`=SUMIFS( sum_range , range1 , criteria1 , range2 , criteria2 , ... )`**\n\nEvery range MUST have the exact same height (e.g., `$E$4:$E$500` and `$B$4:$B$500` \u2014 never `$E$4:$E$500` paired with `$B$4:$B$499`, or Excel throws `#VALUE!`!). Because `SUMIFS` is so much cleaner and consistent, senior analysts use **`SUMIFS` even when there is only 1 condition!**",
        "whyItMatters": "`SUMIFS()` is the backbone of financial P&L statements, regional budget-vs-actual trackers, and management KPI scorecards worldwide.",
        "workedExample": {
          "title": "Oluwaseun Building a Branch \u00d7 Quarter Revenue Matrix at a Lagos Bank",
          "scenario": "Oluwaseun has 1,400 transaction rows with `Branch` (Col B), `Quarter` (Col C), and `Revenue` (Col E). Management wants a crisp 4\u00d74 matrix showing Lagos, Abuja, Enugu, and Port Harcourt across Q1, Q2, Q3, and Q4.",
          "walkthrough": "1. Rows `I5:I8` list the 4 Branches; Columns `J4:M4` list `Q1, Q2, Q3, Q4`.\n2. In cell `J5` (Lagos \u00d7 Q1), Oluwaseun writes ONE master formula with mixed `$` locks:\n`=SUMIFS($E$4:$E$1403, $B$4:$B$1403, $I5, $C$4:$C$1403, J$4)`.\n3. He drags that SINGLE formula across `J5:M8` \u2014 all 16 Branch \u00d7 Quarter cells populate accurately in 2 seconds!",
          "result": "With ONE formula dragged across 16 cells, Oluwaseun builds a live executive matrix that reconciles 100% to the bank's general ledger."
        },
        "glossary": [
          {
            "term": "SUMIFS() Syntax",
            "meaning": "`=SUMIFS(sum_range, crit_range1, crit1, crit_range2, crit2)` \u2014 sum range ALWAYS comes first!"
          },
          {
            "term": "Mixed Lock Matrix (`$I5` & `J$4`)",
            "meaning": "Locks Column I for row headers and Row 4 for column headers so one single formula fills an entire 2D grid!"
          }
        ],
        "steps": [
          {
            "title": "Remember Sum Range Comes FIRST in SUMIFS",
            "detail": "Write `=SUMIFS(Revenue, Branch, \"Lagos\", Quarter, \"Q1\")` \u2014 always put the numbers to sum in slot #1.",
            "result": "Never mix up SUMIF and SUMIFS argument order again."
          },
          {
            "title": "Match Exact Range Heights (or use Excel Table Columns!)",
            "detail": "Best practice: write `=SUMIFS(tbl_Sales[Revenue], tbl_Sales[Branch], $I5, tbl_Sales[Quarter], J$4)` so ranges NEVER mismatch!",
            "result": "Eliminates `#VALUE!` range-length bugs forever."
          },
          {
            "title": "Inspect `Excel_Advanced_Analytics_Workbook.xlsx`",
            "detail": "Download the Advanced Analytics Workbook above and inspect the live `SUMIFS` Branch Summary block.",
            "result": "Real multi-branch model ready to inspect and expand."
          }
        ],
        "code": "=SUMIFS($E$4:$E$11, $B$4:$B$11, $I5, $C$4:$C$11, J$4)\n\n// Even cleaner with an Excel Table (Ctrl+T):\n=SUMIFS(tbl_Sales[Revenue_NGN], tbl_Sales[Branch], $I5, tbl_Sales[Quarter], J$4)",
        "breakdown": [
          "`$I5` locks Column I while allowing Row 5 -> 6 -> 7 -> 8 to move down.",
          "`J$4` locks Row 4 while allowing Column J -> K -> L -> M to move right."
        ],
        "proTip": "Stop using singular `SUMIF` completely! Always use `SUMIFS` (even for 1 condition) so `sum_range` is ALWAYS argument #1 in your muscle memory.",
        "commonMistake": "Pairing mismatched range lengths like `$E$4:$E$100` with `$B$4:$B$99` \u2014 Excel immediately returns `#VALUE!`!",
        "practiceTask": "Download `Excel_Advanced_Analytics_Workbook.xlsx` and expand the Branch Summary table into a 2D Branch \u00d7 Quarter `SUMIFS` matrix.",
        "quizzes": [
          {
            "q": "What is the #1 structural difference between `SUMIF` and `SUMIFS`?",
            "options": [
              "In SUMIFS, the sum_range moves to the VERY FIRST argument so unlimited criteria pairs can follow",
              "SUMIFS only works on dates",
              "SUMIFS cannot use cell references",
              "SUMIF supports more conditions"
            ],
            "correctIndex": 0,
            "explanation": "SUMIFS puts sum_range first, followed by `(criteria_range, criteria)` pairs."
          },
          {
            "q": "Why does `=SUMIFS(E4:E100, B4:B95, \"Lagos\")` return `#VALUE!`?",
            "options": [
              "The sum_range (97 rows) and criteria_range (92 rows) have different sizes",
              "Lagos is misspelled",
              "SUMIFS needs at least 2 conditions",
              "E4 is formatted as currency"
            ],
            "correctIndex": 0,
            "explanation": "Every range inside SUMIFS must span the exact same number of rows/columns."
          },
          {
            "q": "In Oluwaseun's 2D matrix formula `=SUMIFS(..., $I5, ..., J$4)`, why does `$I5` lock the column while `J$4` locks the row?",
            "options": [
              "So dragging across keeps looking at Branch names in Column I, and dragging down keeps looking at Quarters in Row 4",
              "To make both cells bold",
              "Because Excel bans `$I$5`",
              "To divide by 4"
            ],
            "correctIndex": 0,
            "explanation": "Mixed references (`$I5` and `J$4`) let a single formula fill an entire 2D summary table cleanly."
          },
          {
            "q": "What logic connects multiple criteria inside a single `SUMIFS()` formula?",
            "options": [
              "AND logic \u2014 a row must satisfy EVERY listed condition to be summed",
              "OR logic",
              "Random selection",
              "Subtraction"
            ],
            "correctIndex": 0,
            "explanation": "SUMIFS uses strict AND logic across all criteria pairs."
          }
        ],
        "quiz": {
          "q": "What is the #1 structural difference between `SUMIF` and `SUMIFS`?",
          "options": [
            "In SUMIFS, the sum_range moves to the VERY FIRST argument so unlimited criteria pairs can follow",
            "SUMIFS only works on dates",
            "SUMIFS cannot use cell references",
            "SUMIF supports more conditions"
          ],
          "correctIndex": 0,
          "explanation": "SUMIFS puts sum_range first, followed by `(criteria_range, criteria)` pairs."
        }
      },
      {
        "id": "EXA_2",
        "title": "26. `COUNTIFS()` & `AVERAGEIFS()` + Date Range Filtering (`>=` & `<=`)",
        "duration": "16 min self-paced",
        "zeroAssumption": "Once you know `SUMIFS`, you already know **`COUNTIFS()`** and **`AVERAGEIFS()`**! Even more powerful: you can filter transactions strictly between two dynamic dates (like Jan 1 to Mar 31) using `\">=\" & $G$1` and `\"<=\" & $G$2`!",
        "concept": "Look closely at how Excel combines comparison operators with a date cell: write **`\">=\" & $G$1`** (quotes around the operator, `&` ampersand, then the cell holding the date \u2014 NEVER `\">=$G$1\"`, because putting `$G$1` inside quotes tells Excel to search for the literal letters `\"$G$1\"`!).\n\nAlso remember **`AVERAGEIFS()`** throws `#DIV/0!` if ZERO rows match your criteria (for example, Enugu had 0 orders in Q1), so always wrap `AVERAGEIFS` in `IFERROR(AVERAGEIFS(...), 0)`!",
        "whyItMatters": "Dynamic date-window `SUMIFS`/`COUNTIFS`/`AVERAGEIFS` power rolling 30-day dashboards, SLA tracking, and quarterly audit schedules.",
        "workedExample": {
          "title": "Chiamaka Tracking On-Time Delivery Rates Across Regions & Months",
          "scenario": "Chiamaka runs logistics analytics in Abuja. Her director wants to know: *\"How many Lagos deliveries between March 1 and March 31 took more than 48 hours, and what was the average delivery fee?\"*",
          "walkthrough": "1. Start Date (`2026-03-01`) sits in `H1`, End Date (`2026-03-31`) sits in `H2`.\n2. Late Lagos Count: `=COUNTIFS(Branch, \"Lagos\", DeliveryDate, \">=\"&$H$1, DeliveryDate, \"<=\"&$H$2, Hours, \">48\")` -> **14 late orders**.\n3. Avg Fee: `=IFERROR(AVERAGEIFS(Fee, Branch, \"Lagos\", DeliveryDate, \">=\"&$H$1, DeliveryDate, \"<=\"&$H$2), 0)` -> **\u20a64,850**.",
          "result": "Whenever her director types a brand-new April date window into `H1:H2`, the entire SLA dashboard recalculates in 1 second!"
        },
        "glossary": [
          {
            "term": "Dynamic Operator Concatenation (`\">=\"&$H$1`)",
            "meaning": "Joins a comparison symbol in quotes with a live cell reference via `&`."
          },
          {
            "term": "COUNTIFS()",
            "meaning": "Counts rows meeting ALL listed conditions simultaneously (no sum_range needed!)."
          }
        ],
        "steps": [
          {
            "title": "Write a dynamic date-window COUNTIFS",
            "detail": "Put Start Date in `H1`, End Date in `H2`, and write `\">=\"&$H$1` and `\"<=\"&$H$2` as two separate criteria pairs on the same Date column!",
            "result": "Filters strictly inside any date range dynamically."
          },
          {
            "title": "Always wrap AVERAGEIFS in IFERROR(..., 0)",
            "detail": "Write `=IFERROR(AVERAGEIFS(Margin, Branch, $I5, Quarter, J$4), 0)` so zero-sale quarters show `0.0%` instead of `#DIV/0!`.",
            "result": "Zero dashboard errors on empty slices."
          },
          {
            "title": "Count High-Margin Deals per Branch",
            "detail": "Write `=COUNTIFS(Branch, \"Lagos\", Margin, \">=0.40\")` to count strictly deals earning 40%+ profit margin.",
            "result": "Instant quality audit."
          }
        ],
        "code": "=COUNTIFS(DateCol, \">=\"&$H$1, DateCol, \"<=\"&$H$2, Branch, \"Lagos\")\n=IFERROR(AVERAGEIFS(RevCol, Branch, $I5, QtrCol, J$4), 0)",
        "breakdown": [
          "Notice you can reference the EXACT SAME `DateCol` TWICE inside `COUNTIFS`/`SUMIFS` \u2014 once for `>= StartDate` and once for `<= EndDate`!"
        ],
        "proTip": "Double-check your date cells are true Excel dates (right-aligned) and not text strings (`\"03/01/2026\"` left-aligned) \u2014 `>=` date comparisons fail on text dates!",
        "commonMistake": "Writing `\">=$H$1\"` instead of `\">=\"&$H$1` \u2014 putting `$H$1` inside quotes returns `0` silently with no error message!",
        "practiceTask": "In `Excel_Advanced_Analytics_Workbook.xlsx`, write an `=IFERROR(AVERAGEIFS(...), 0)` formula computing average margin for Lagos deals exceeding \u20a61,500,000.",
        "quizzes": [
          {
            "q": "Why does `=COUNTIFS(A2:A50, \">=$H$1\")` return `0` even when 20 dates are after cell `H1`?",
            "options": [
              "Putting $H$1 inside quotes searches for literal text \"$H$1\" \u2014 it must be written \">=\"&$H$1",
              "COUNTIFS cannot check dates",
              "$H$1 is locked",
              "You must use SUMIF"
            ],
            "correctIndex": 0,
            "explanation": "Operators go inside quotes (`\">=\"`), joined via `&` to the unquoted cell reference (`$H$1`)."
          },
          {
            "q": "What error does `AVERAGEIFS()` return when ZERO rows match your criteria?",
            "options": [
              "#DIV/0!",
              "#NAME?",
              "#REF!",
              "0"
            ],
            "correctIndex": 0,
            "explanation": "Average divides by count (0), producing #DIV/0! unless safely wrapped in `IFERROR(..., 0)`."
          },
          {
            "q": "Can you use the SAME Date column twice inside one `SUMIFS()` formula (for Start Date and End Date)?",
            "options": [
              "Yes \u2014 once with \">=\"&StartDate and a second time with \"<=\"&EndDate",
              "No, each column can only appear once",
              "Only in Power BI",
              "Only with VBA"
            ],
            "correctIndex": 0,
            "explanation": "Repeating a date or numeric column creates clean inclusive `BETWEEN` bounds."
          },
          {
            "q": "Unlike `SUMIFS()` and `AVERAGEIFS()`, how does `COUNTIFS()` start?",
            "options": [
              "Directly with `criteria_range1, criteria1` (there is no sum/average range)",
              "With `sum_range` first",
              "With `IFERROR` inside",
              "With a table name only"
            ],
            "correctIndex": 0,
            "explanation": "COUNTIFS counts matching rows, so it takes purely `(criteria_range, criteria)` pairs."
          }
        ],
        "quiz": {
          "q": "Why does `=COUNTIFS(A2:A50, \">=$H$1\")` return `0` even when 20 dates are after cell `H1`?",
          "options": [
            "Putting $H$1 inside quotes searches for literal text \"$H$1\" \u2014 it must be written \">=\"&$H$1",
            "COUNTIFS cannot check dates",
            "$H$1 is locked",
            "You must use SUMIF"
          ],
          "correctIndex": 0,
          "explanation": "Operators go inside quotes (`\">=\"`), joined via `&` to the unquoted cell reference (`$H$1`)."
        }
      },
      {
        "id": "EXA_3",
        "title": "27. Wildcard Filtering (`*`, `?`, `~`) & `SUMIFS` OR-Logic Patterns",
        "duration": "15 min self-paced",
        "zeroAssumption": "What if your product column contains `\"Excel Beginners\"`, `\"Excel Advanced\"`, and `\"Excel Dashboard\"` and you want ONE total for ALL Excel products? Or what if you need **Lagos OR Abuja** combined inside `SUMIFS`?",
        "concept": "- **Wildcard `*` (asterisk):** Matches ANY number of characters! `=SUMIFS(Rev, Product, \"*Excel*\")` sums every track containing the word `\"Excel\"` anywhere in its name.\n- **Wildcard `?` (question mark):** Matches exactly ONE single character (e.g., `\"Q?\"` matches `Q1, Q2, Q3, Q4`).\n- **OR-Logic inside `SUMIFS`:** Pass an array constant `{\"Lagos\",\"Abuja\"}` inside `SUMIFS` and wrap it in **`SUM()`**: `=SUM(SUMIFS(Rev, Branch, {\"Lagos\",\"Abuja\"}))` \u2014 sums Lagos and Abuja together in one sleek formula!",
        "whyItMatters": "Wildcards and `SUM(SUMIFS(...))` OR-arrays let you build clean regional groupings (\"South-West + FCT\") without messy helper columns.",
        "workedExample": {
          "title": "Tobi Grouping All \"Excel\" Products & Top-2 Hubs in One Cell",
          "scenario": "Tobi's catalog has 3 separate Excel courses and 2 SQL courses. His CEO asks: \"What is our combined revenue from ALL Excel tracks across Lagos and Abuja?\"",
          "walkthrough": "1. Wildcard match for all Excel tracks: `\"*Excel*\"`.\n2. OR-array for Lagos + Abuja: `{\"Lagos\",\"Abuja\"}`.\n3. Formula: `=SUM(SUMIFS(Rev, Product, \"*Excel*\", Branch, {\"Lagos\",\"Abuja\"}))` -> returns exact combined total immediately!",
          "result": "Tobi answers an ad-hoc executive grouping question in 15 seconds with one single clean formula."
        },
        "glossary": [
          {
            "term": "Wildcard `*`",
            "meaning": "Matches zero or more characters of any length (`\"*Excel*\"` catches any cell containing Excel)."
          },
          {
            "term": "SUM(SUMIFS(..., {\"A\",\"B\"}))",
            "meaning": "Computes SUMIFS for `\"A\"` and `\"B\"` separately, then outer `SUM()` adds both totals cleanly!"
          }
        ],
        "steps": [
          {
            "title": "Test `\"*Excel*\"` wildcard matching",
            "detail": "Use `=COUNTIFS(Product, \"*Excel*\")` to count every Excel variant at once.",
            "result": "Catches Beginners, Advanced, and Dashboard in one shot."
          },
          {
            "title": "Combine two cities using `SUM(SUMIFS(...))`",
            "detail": "Write `=SUM(SUMIFS($E$4:$E$11, $B$4:$B$11, {\"Lagos\",\"Abuja\"}))` in `Excel_Advanced_Analytics_Workbook.xlsx`.",
            "result": "Returns exact combined Lagos + Abuja total."
          },
          {
            "title": "Remember `~*` searches for a literal asterisk",
            "detail": "If a product code literally contains `*`, write `\"~*\"` so Excel treats it as a real character.",
            "result": "Edge-case mastery."
          }
        ],
        "code": "=SUMIFS(Rev, Product, \"*Excel*\")                       // Any product containing Excel\n=SUM(SUMIFS(Rev, Branch, {\"Lagos\",\"Abuja\"}))           // Lagos OR Abuja combined!",
        "breakdown": [
          "Without the outer `SUM(...)`, `SUMIFS(..., {\"Lagos\",\"Abuja\"})` spills 2 separate numbers (one for Lagos, one for Abuja); wrapping in `SUM()` combines them into 1 grand total!"
        ],
        "proTip": "Combining wildcards with a cell reference? Write `\"*\" & $I$2 & \"*\"` so typing `\"Python\"` in `I2` dynamically searches all Python tracks!",
        "commonMistake": "Forgetting the outer `SUM()` around `SUMIFS(..., {\"Lagos\",\"Abuja\"})` and wondering why two numbers spilled onto the sheet!",
        "practiceTask": "In `Excel_Advanced_Analytics_Workbook.xlsx`, calculate combined Lagos + Port Harcourt revenue using `=SUM(SUMIFS(...))`.",
        "quizzes": [
          {
            "q": "What does the wildcard criteria `\"*Excel*\"` match inside `SUMIFS`?",
            "options": [
              "Any text containing the word \"Excel\" anywhere inside the cell",
              "Only cells that start with an asterisk",
              "Only exact text \"Excel\"",
              "Numbers only"
            ],
            "correctIndex": 0,
            "explanation": "Leading and trailing `*` wildcards match any characters before or after \"Excel\"."
          },
          {
            "q": "How do you sum rows where Branch is EITHER \"Lagos\" OR \"Abuja\" in one formula?",
            "options": [
              "=SUM(SUMIFS(Rev, Branch, {\"Lagos\",\"Abuja\"}))",
              "=SUMIFS(Rev, Branch, \"Lagos\", Branch, \"Abuja\")",
              "=SUMIF(Rev, \"Lagos OR Abuja\")",
              "=COUNTIF(Branch, \"Lagos\")"
            ],
            "correctIndex": 0,
            "explanation": "Putting Branch twice requires a row to be BOTH Lagos AND Abuja (impossible -> 0!); wrapping an array constant in SUM() gives true OR logic."
          },
          {
            "q": "What does `=SUMIFS(Rev, Branch, \"Lagos\", Branch, \"Abuja\")` return?",
            "options": [
              "0 (because no single row can be simultaneously both Lagos and Abuja)",
              "Lagos + Abuja combined",
              "Only Lagos",
              "#NAME?"
            ],
            "correctIndex": 0,
            "explanation": "Separate criteria pairs inside SUMIFS use strict AND logic \u2014 a single cell cannot equal two different cities at once."
          },
          {
            "q": "Which wildcard matches strictly ONE single character (like matching `Q1` through `Q4` via `\"Q?\"`)?",
            "options": [
              "? (question mark)",
              "* (asterisk)",
              "# (hash)",
              "$ (dollar)"
            ],
            "correctIndex": 0,
            "explanation": "`?` matches exactly one single character while `*` matches any number of characters."
          }
        ],
        "quiz": {
          "q": "What does the wildcard criteria `\"*Excel*\"` match inside `SUMIFS`?",
          "options": [
            "Any text containing the word \"Excel\" anywhere inside the cell",
            "Only cells that start with an asterisk",
            "Only exact text \"Excel\"",
            "Numbers only"
          ],
          "correctIndex": 0,
          "explanation": "Leading and trailing `*` wildcards match any characters before or after \"Excel\"."
        }
      },
      {
        "id": "EXA_4",
        "title": "28. Weighted Averages with `SUMPRODUCT()` (The Finance Pro Secret)",
        "duration": "16 min self-paced",
        "zeroAssumption": "Suppose you sell 100 cheap pens at \u20a6200 each and 2 laptops at \u20a6800,000 each. What is your true average price per item sold? Plain `=AVERAGE(200, 800000)` says **\u20a6400,100** \u2014 wildly wrong because you sold 100 pens and only 2 laptops! **`SUMPRODUCT()`** solves weighted averages and line-by-line revenue in ONE formula without helper columns!",
        "concept": "`=SUMPRODUCT(array1, array2)` multiplies each pair of cells row-by-row (`Units1*Price1 + Units2*Price2 + ...`) and adds all products together automatically!\n\nTherefore:\n- **Total Revenue (zero helper column!):** `=SUMPRODUCT(Units, UnitPrice)`\n- **True Weighted Average Price:** `=SUMPRODUCT(Units, UnitPrice) / SUM(Units)`\n- **Conditional `SUMPRODUCT` (pro trick!):** `=SUMPRODUCT((Branch=\"Lagos\") * Units * UnitPrice)` \u2014 works even on closed external workbooks where `SUMIFS` returns `#VALUE!`!",
        "whyItMatters": "`SUMPRODUCT` is a favorite interview test for financial analysts, supply-chain planners, and pricing strategists worldwide.",
        "workedExample": {
          "title": "Nadia Computing True Portfolio Interest Rate & Weighted Price",
          "scenario": "Nadia manages two loans at a Lagos treasury desk: Loan A is \u20a6100,000,000 at 18% interest; Loan B is \u20a610,000,000 at 26% interest. Plain `AVERAGE(18%, 26%)` reports 22.0% \u2014 overstating the company's real cost of debt by \u20a63.6M/year!",
          "walkthrough": "1. Nadia writes: `=SUMPRODUCT(B2:B3, C2:C3) / SUM(B2:B3)`.\n2. Numerator: `(100M * 18%) + (10M * 26%) = 18M + 2.6M = 20.6M`.\n3. Divided by total debt `110M` = **`18.73%`** \u2014 the exact true weighted borrowing cost!",
          "result": "Nadia's CFO immediately trusts her treasury model because it weights every Naira accurately."
        },
        "glossary": [
          {
            "term": "SUMPRODUCT(arr1, arr2)",
            "meaning": "Multiplies matching elements row-by-row across arrays and sums the results in one step."
          },
          {
            "term": "Weighted Average",
            "meaning": "`SUMPRODUCT(Values, Weights) / SUM(Weights)` \u2014 accounts for volume/size instead of treating tiny and huge items equally."
          }
        ],
        "steps": [
          {
            "title": "Calculate Total Revenue without a helper column",
            "detail": "Write `=SUMPRODUCT(D4:D11, E4:E11)` on Units and Unit Price.",
            "result": "Exact match to `SUM(Revenue)` with zero extra columns!"
          },
          {
            "title": "Compute True Weighted Average Price",
            "detail": "Divide `=SUMPRODUCT(Units, Price) / SUM(Units)` and compare against plain `=AVERAGE(Price)`.",
            "result": "See clearly how high-volume items properly anchor the true average."
          },
          {
            "title": "Check equal array dimensions",
            "detail": "Just like `SUMIFS`, every range inside `SUMPRODUCT` must have identical row counts.",
            "result": "Zero `#VALUE!` errors."
          }
        ],
        "code": "=SUMPRODUCT(B2:B10, C2:C10)                    // Total Revenue (Units * Price)\n=SUMPRODUCT(B2:B10, C2:C10) / SUM(B2:B10)      // True Weighted Average\n=SUMPRODUCT((A2:A10=\"Lagos\") * B2:B10 * C2:C10) // Conditional SUMPRODUCT",
        "breakdown": [
          "In `(A2:A10=\"Lagos\") * B2:B10`, Excel converts `TRUE` to `1` and `FALSE` to `0` automatically when multiplied!"
        ],
        "proTip": "Need to sum revenue for Lagos right from raw Units & Price without adding a Revenue column? `=SUMPRODUCT((Branch=\"Lagos\") * Units * Price)` does it in ONE cell!",
        "commonMistake": "Including text header cells (`B1:B10`) inside `SUMPRODUCT` with `*` multiplication \u2014 multiplying text throws `#VALUE!`!",
        "practiceTask": "Compute the true weighted average Unit Price across all 8 orders in `Excel_Beginners_Practice_Workbook.xlsx` using `SUMPRODUCT`.",
        "quizzes": [
          {
            "q": "Why is plain `=AVERAGE(18%, 26%)` wrong when Loan A is \u20a6100M (18%) and Loan B is \u20a610M (26%)?",
            "options": [
              "It treats both loans equally instead of weighting by loan size \u2014 use SUMPRODUCT(Loan, Rate)/SUM(Loan)",
              "AVERAGE cannot handle percentages",
              "18% is too low",
              "Excel rounds to 20%"
            ],
            "correctIndex": 0,
            "explanation": "Weighted averages reflect true portfolio size via SUMPRODUCT / SUM."
          },
          {
            "q": "What does `=SUMPRODUCT({10, 5}, {1000, 2000})` evaluate to?",
            "options": [
              "20,000",
              "15,000",
              "3,015",
              "30,000"
            ],
            "correctIndex": 0,
            "explanation": "(10 \u00d7 1,000) + (5 \u00d7 2,000) = 10,000 + 10,000 = 20,000."
          },
          {
            "q": "How does Excel evaluate `(Branch=\"Lagos\") * Revenue` inside `SUMPRODUCT`?",
            "options": [
              "TRUE becomes 1 (keeps Revenue) and FALSE becomes 0 (drops Revenue)",
              "It returns text",
              "It throws #NAME?",
              "It sorts alphabetically"
            ],
            "correctIndex": 0,
            "explanation": "Multiplying a boolean array converts TRUE/FALSE into 1/0 for clean conditional aggregation."
          },
          {
            "q": "What error appears if the two arrays inside `SUMPRODUCT(B2:B10, C2:C12)` have different heights?",
            "options": [
              "#VALUE!",
              "#DIV/0!",
              "#NAME?",
              "#REF!"
            ],
            "correctIndex": 0,
            "explanation": "All ranges inside SUMPRODUCT must share identical dimensions."
          }
        ],
        "quiz": {
          "q": "Why is plain `=AVERAGE(18%, 26%)` wrong when Loan A is \u20a6100M (18%) and Loan B is \u20a610M (26%)?",
          "options": [
            "It treats both loans equally instead of weighting by loan size \u2014 use SUMPRODUCT(Loan, Rate)/SUM(Loan)",
            "AVERAGE cannot handle percentages",
            "18% is too low",
            "Excel rounds to 20%"
          ],
          "correctIndex": 0,
          "explanation": "Weighted averages reflect true portfolio size via SUMPRODUCT / SUM."
        }
      }
    ]
  },
  {
    "module": "Module 8: Master Lookups (`VLOOKUP`, `INDEX/MATCH`, `XLOOKUP`)",
    "tag": "ADVANCED MODULE 8 \u2022 MASTER LOOKUPS",
    "modKey": "mod8",
    "track": "advanced",
    "lessons": [
      {
        "id": "EXA_5",
        "title": "29. Understanding `VLOOKUP()` \u2014 And the 3 Classic Traps That Break It",
        "duration": "16 min self-paced",
        "zeroAssumption": "You will still see **`VLOOKUP()`** in millions of legacy corporate spreadsheets around the world \u2014 so you MUST know both how to read/write it AND why its 3 hidden traps trip people up!",
        "concept": "Formula: **`=VLOOKUP( lookup_value , table_array , col_index_num , FALSE )`**\n1. `lookup_value`: What ID you are looking up (e.g., `Product_ID` `\"P-04\"`).\n2. `table_array`: The lookup table (`$A$2:$D$50`) \u2014 **Trap #1:** the lookup column MUST be the **far-left column** (VLOOKUP can NEVER look to the left!).\n3. `col_index_num`: Hardcoded column number (`3` for 3rd column) \u2014 **Trap #2:** if anyone inserts a new column in the middle later, column `3` silently pulls the WRONG data!\n4. `FALSE` (Exact Match) \u2014 **Trap #3:** forgetting `, FALSE` makes VLOOKUP default to `TRUE` (Approximate Match), returning completely wrong random rows on unsorted tables!",
        "whyItMatters": "Knowing VLOOKUP lets you maintain any legacy bank/corporate workbook on earth \u2014 while understanding its flaws explains why `INDEX/MATCH` and `XLOOKUP` are superior.",
        "workedExample": {
          "title": "Segun Fixing a Silent Wrong-Price VLOOKUP Bug in Ikeja",
          "scenario": "Segun inherited an inventory sheet with `=VLOOKUP(A2, PriceList!$A$2:$C$50, 3)` \u2014 notice the missing `, FALSE`! Because Product IDs were unsorted, VLOOKUP returned \u20a612,000 instead of \u20a645,000 for 12 items!",
          "walkthrough": "1. Segun opens `B2` and immediately spots the missing 4th argument.\n2. He changes it to `=VLOOKUP(A2, PriceList!$A$2:$C$50, 3, FALSE)` (or `0`) to enforce strict Exact Match.\n3. Instantly all 12 prices snap to exact catalogue values \u2014 saving the store from selling laptops at mouse prices!",
          "result": "Segun catches a \u20a6396,000 pricing mistake before a single invoice goes out."
        },
        "glossary": [
          {
            "term": "FALSE (or 0) in VLOOKUP",
            "meaning": "Forces Exact Match \u2014 if the ID is missing, returns `#N/A` honestly instead of guessing a nearby row!"
          },
          {
            "term": "Left-to-Right Limitation",
            "meaning": "VLOOKUP can ONLY search Column 1 of `table_array` and return columns to its right."
          }
        ],
        "steps": [
          {
            "title": "ALWAYS include `, FALSE` (or `, 0`)",
            "detail": "Never leave VLOOKUP's 4th argument blank unless building a sorted tax-bracket tier lookup.",
            "result": "Prevents silent wrong-row matches."
          },
          {
            "title": "Lock `table_array` with `$` F4",
            "detail": "Always lock `$A$2:$D$50` before dragging VLOOKUP down so the reference table never slides downward!",
            "result": "Prevents false `#N/A` errors on bottom rows."
          },
          {
            "title": "Recognize when to upgrade to XLOOKUP / INDEX-MATCH",
            "detail": "Whenever you need to look LEFT or expect columns to be inserted later, skip VLOOKUP!",
            "result": "Future-proof workbooks."
          }
        ],
        "code": "=VLOOKUP(A2, PriceList!$A$2:$D$50, 3, FALSE)\n// Tip: 0 works identically to FALSE (Exact Match)!",
        "breakdown": [
          "`#N/A` from VLOOKUP means \"Not Available\" \u2014 either the ID truly isn't in the table, OR one side has a trailing space (fix with `TRIM`) or text-vs-number mismatch (`\"101\"` vs `101`)!"
        ],
        "proTip": "Getting `#N/A` even though you can clearly SEE `\"101\"` in both sheets? One is stored as Text (`\"101\"`) and the other as a Number (`101`) \u2014 check left vs. right alignment!",
        "commonMistake": "Leaving out `, FALSE` in VLOOKUP \u2014 the single most dangerous silent bug in legacy Excel spreadsheets.",
        "practiceTask": "Audit a sample VLOOKUP formula and identify all 4 arguments (`lookup_value`, locked `table_array`, `col_index`, `FALSE`).",
        "quizzes": [
          {
            "q": "What happens if you omit the 4th argument in `=VLOOKUP(A2, $E$2:$G$50, 3)` on an unsorted table?",
            "options": [
              "Excel defaults to Approximate Match (TRUE) and can silently return the WRONG row!",
              "Excel defaults to Exact Match",
              "Excel shows #NAME?",
              "It automatically sorts the table"
            ],
            "correctIndex": 0,
            "explanation": "Always specify FALSE (or 0) for Exact Match lookups."
          },
          {
            "q": "Why can VLOOKUP fail silently if someone inserts a new column inside `table_array` later?",
            "options": [
              "Because `col_index_num` (like `3`) is hardcoded and does not shift to `4`",
              "Because VLOOKUP deletes inserted columns",
              "Because FALSE stops working",
              "Because Excel bans column inserts"
            ],
            "correctIndex": 0,
            "explanation": "Hardcoded column numbers make VLOOKUP fragile \u2014 XLOOKUP and INDEX/MATCH fix this permanently."
          },
          {
            "q": "Can VLOOKUP search Column D and return a matching value sitting to its LEFT in Column A?",
            "options": [
              "No \u2014 VLOOKUP can ONLY look from the far-left column rightward",
              "Yes, using -3",
              "Yes, using TRUE",
              "Yes, with Wrap Text"
            ],
            "correctIndex": 0,
            "explanation": "VLOOKUP strictly searches Column 1 of its table_array; use XLOOKUP or INDEX/MATCH to look left."
          },
          {
            "q": "Both sheets visibly contain Order ID `1042`, yet VLOOKUP returns `#N/A`. What are the 2 most common causes?",
            "options": [
              "Hidden trailing spaces OR one cell is stored as Text (\"1042\") while the other is a Number (1042)",
              "Column width is too narrow",
              "The font color is different",
              "Row 1 is frozen"
            ],
            "correctIndex": 0,
            "explanation": "Type mismatches (text vs number) and trailing spaces are the top two causes of mystery #N/A lookups."
          }
        ],
        "quiz": {
          "q": "What happens if you omit the 4th argument in `=VLOOKUP(A2, $E$2:$G$50, 3)` on an unsorted table?",
          "options": [
            "Excel defaults to Approximate Match (TRUE) and can silently return the WRONG row!",
            "Excel defaults to Exact Match",
            "Excel shows #NAME?",
            "It automatically sorts the table"
          ],
          "correctIndex": 0,
          "explanation": "Always specify FALSE (or 0) for Exact Match lookups."
        }
      },
      {
        "id": "EXA_6",
        "title": "30. `INDEX()` + `MATCH()` \u2014 Looking Left, Right & Two-Way Grids",
        "duration": "17 min self-paced",
        "zeroAssumption": "Before `XLOOKUP` arrived in Microsoft 365, **`INDEX() + MATCH()`** ruled enterprise finance \u2014 and it STILL works on 100% of Excel versions (even 2013/2016 office laptops!) AND powers dynamic **2D Row + Column lookups**!",
        "concept": "Break it down into two crystal-clear pieces:\n1. **`MATCH(\"Abuja\", B2:B10, 0)`** asks: *\"Which row number is `\"Abuja\"` sitting in?\"* -> returns a simple position number like **`4`** (`0` = Exact Match!).\n2. **`INDEX(E2:E10, 4)`** asks: *\"Hand me whatever is sitting in row #4 of Column E!\"*\n\nSnap them together: **`=INDEX(Return_Column, MATCH(Lookup_Value, Lookup_Column, 0))`**! It looks LEFT, looks RIGHT, never breaks when you insert columns, and runs faster than VLOOKUP on 100,000-row sheets!",
        "whyItMatters": "Knowing `INDEX/MATCH` guarantees your workbooks run cleanly on EVERY client or corporate computer worldwide \u2014 regardless of Office version.",
        "workedExample": {
          "title": "Emeka Pulling a Manager's Name Sitting to the LEFT of Staff ID",
          "scenario": "In HR's payroll export, `Staff_Name` sits in Column A while `Staff_ID` sits in Column D \u2014 VLOOKUP literally cannot look left from D to A!",
          "walkthrough": "1. Emeka finds which row `STF-088` sits on: `MATCH(G2, $D$2:$D$500, 0)` -> returns row `37`.\n2. He wraps it in `INDEX` pointing at Column A: `=INDEX($A$2:$A$500, MATCH(G2, $D$2:$D$500, 0))`.\n3. Excel hands back `\"Chinyere Okonkwo\"` cleanly \u2014 and inserting Columns B or C later NEVER breaks it!",
          "result": "Emeka never rearranges HR's source columns again \u2014 his lookup works cleanly from any column to any column."
        },
        "glossary": [
          {
            "term": "MATCH(val, range, 0)",
            "meaning": "Returns the integer position (1, 2, 3...) where `val` is found (`0` = Exact Match)."
          },
          {
            "term": "INDEX(range, row_num)",
            "meaning": "Retrieves the exact cell value sitting at `row_num` inside `range`."
          },
          {
            "term": "2-Way INDEX/MATCH/MATCH",
            "meaning": "`=INDEX(Grid, MATCH(RowVal, Rows, 0), MATCH(ColVal, Cols, 0))` looks up both Row AND Column dynamically!"
          }
        ],
        "steps": [
          {
            "title": "Test MATCH by itself first",
            "detail": "Run `=MATCH(\"Abuja\", $B$4:$B$11, 0)` in Excel \u2014 watch it return a plain row number (e.g., `2`).",
            "result": "Removes all mystery from INDEX/MATCH!"
          },
          {
            "title": "Wrap MATCH inside INDEX",
            "detail": "Write `=INDEX($E$4:$E$11, MATCH(\"Abuja\", $B$4:$B$11, 0))` to fetch Abuja's Revenue cleanly.",
            "result": "Notice you select ONLY 2 columns instead of an entire 20-column table!"
          },
          {
            "title": "Keep both ranges aligned start-to-end",
            "detail": "If `INDEX` starts on Row 4 (`$E$4:$E$11`), `MATCH` MUST also start on Row 4 (`$B$4:$B$11`)!",
            "result": "Exact row-to-row alignment guaranteed."
          }
        ],
        "code": "=INDEX($A$2:$A$500, MATCH(G2, $D$2:$D$500, 0))        // Look LEFT cleanly!\n=INDEX($B$2:$E$10, MATCH(H2,$A$2:$A$10,0), MATCH(I2,$B$1:$E$1,0)) // 2D Lookup!",
        "breakdown": [
          "Always pass `0` as the 3rd argument of `MATCH(..., ..., 0)` for Exact Match!"
        ],
        "proTip": "Read `INDEX/MATCH` like GPS coordinates: `INDEX` is the map, `MATCH` finds the exact row number on that map!",
        "commonMistake": "Starting `INDEX` at Row 1 (`A1:A50`) while starting `MATCH` at Row 2 (`D2:D50`) \u2014 off-by-one shift returns every neighbor's salary!",
        "practiceTask": "Build an `INDEX/MATCH` formula in `Excel_Advanced_Analytics_Workbook.xlsx` looking up `REP-06` in Column A and returning its Revenue from Column E.",
        "quizzes": [
          {
            "q": "What does `=MATCH(\"Enugu\", {\"Lagos\",\"Abuja\",\"Enugu\",\"Kano\"}, 0)` return?",
            "options": [
              "3 (its position number)",
              "\"Enugu\"",
              "TRUE",
              "0"
            ],
            "correctIndex": 0,
            "explanation": "MATCH returns the exact 1-based position index of the found value."
          },
          {
            "q": "Why does `INDEX/MATCH` NOT break when someone inserts a new column between the lookup column and return column?",
            "options": [
              "Because you reference the exact Return Column directly instead of counting a hardcoded column number",
              "Because it locks the worksheet",
              "Because Excel disables inserts",
              "Because MATCH ignores columns"
            ],
            "correctIndex": 0,
            "explanation": "Excel automatically adjusts column letters when columns are inserted, whereas VLOOKUP's hardcoded `3` stays stuck on `3`."
          },
          {
            "q": "What happens if `INDEX` spans `A1:A100` while `MATCH` spans `D2:D100`?",
            "options": [
              "Every result shifts off by 1 row, silently returning the wrong person's data!",
              "Excel auto-fixes the mismatch",
              "It returns #DIV/0!",
              "Nothing changes"
            ],
            "correctIndex": 0,
            "explanation": "Both ranges must start and end on the exact same row numbers."
          },
          {
            "q": "What does the `0` at the end of `MATCH(G2, D2:D50, 0)` specify?",
            "options": [
              "Exact Match",
              "Return 0 on error",
              "Sort descending",
              "Look up row 0"
            ],
            "correctIndex": 0,
            "explanation": "`0` enforces strict Exact Match inside MATCH()."
          }
        ],
        "quiz": {
          "q": "What does `=MATCH(\"Enugu\", {\"Lagos\",\"Abuja\",\"Enugu\",\"Kano\"}, 0)` return?",
          "options": [
            "3 (its position number)",
            "\"Enugu\"",
            "TRUE",
            "0"
          ],
          "correctIndex": 0,
          "explanation": "MATCH returns the exact 1-based position index of the found value."
        }
      },
      {
        "id": "EXA_7",
        "title": "31. Modern `XLOOKUP()`: Clean, Safe, Built-In Fallback & Last-Match Search",
        "duration": "16 min self-paced",
        "zeroAssumption": "Microsoft listened to 30 years of VLOOKUP complaints and created **`XLOOKUP()`** (available in Microsoft 365, Excel 2021+, and free Excel for the Web) \u2014 it replaces VLOOKUP, HLOOKUP, INDEX/MATCH, AND IFERROR in one crystal-clear formula!",
        "concept": "Basic syntax (only 3 required arguments, Exact Match by default!):\n**`=XLOOKUP( lookup_value , lookup_array , return_array , [if_not_found] , [match_mode] , [search_mode] )`**\n\nLook at why modern analysts love it:\n1. **Exact Match is the DEFAULT** (zero silent wrong matches!).\n2. **Looks Left, Right, Up, or Down** effortlessly.\n3. **Built-in `[if_not_found]`** (4th argument: `\"Not Found\"` or `0`) \u2014 no need to wrap in `IFERROR`!\n4. **Search Bottom-to-Top (`search_mode = -1`):** Instantly pulls a customer's **MOST RECENT** order or latest salary revision without sorting the table!",
        "whyItMatters": "Mastering `XLOOKUP` lets you build cleaner, shorter, self-documenting models that impress modern Excel teams worldwide.",
        "workedExample": {
          "title": "Kola Finding Each Customer's MOST RECENT Purchase Price",
          "scenario": "Kola's price-history log has 500 rows ordered chronologically from Jan 2024 to Dec 2026 \u2014 each product appears multiple times as prices changed. VLOOKUP always grabs the OLDEST price at the top!",
          "walkthrough": "1. Kola writes: `=XLOOKUP(G2, $B$2:$B$500, $D$2:$D$500, \"New Item\", 0, -1)`.\n2. Setting `search_mode = -1` tells Excel to search from the **BOTTOM UP**.\n3. Instantly, Excel grabs the **latest Dec 2026 price** for every product \u2014 and prints `\"New Item\"` cleanly if a code isn't listed yet!",
          "result": "One clean formula solves reverse-chronological pricing lookups that used to require messy array hacks."
        },
        "glossary": [
          {
            "term": "XLOOKUP Default Match",
            "meaning": "Exact Match (`0`) by default \u2014 no more forgetting `, FALSE`!"
          },
          {
            "term": "if_not_found (4th arg)",
            "meaning": "Built-in clean fallback value (`\"Not Found\"` or `0`) replacing `IFERROR()`."
          },
          {
            "term": "search_mode = -1",
            "meaning": "Searches from the LAST row upward to grab the most recent transaction."
          }
        ],
        "steps": [
          {
            "title": "Write a 4-argument XLOOKUP with fallback",
            "detail": "Try `=XLOOKUP(G2, $A$4:$A$11, $E$4:$E$11, 0)` in Excel 365/2021 or Excel for the Web.",
            "result": "Returns exact match or clean `0` if missing."
          },
          {
            "title": "Return MULTIPLE columns at once!",
            "detail": "Point `return_array` to `$B$4:$E$11` (4 columns wide) \u2014 ONE `XLOOKUP` spills Branch, Quarter, Deals, AND Revenue side-by-side automatically!",
            "result": "4 lookups accomplished with 1 single formula!"
          },
          {
            "title": "Use `-1` to find Latest Order",
            "detail": "Pass `0, -1` as arguments 5 & 6 to grab the most recent entry from bottom-to-top.",
            "result": "Instant latest-price / latest-status lookup."
          }
        ],
        "code": "=XLOOKUP(G2, $A$4:$A$11, $E$4:$E$11, \"Not Found\")\n=XLOOKUP(G2, $A$4:$A$11, $E$4:$E$11, 0, 0, -1)    // Search bottom-to-top (Latest!)\n=XLOOKUP(G2, $A$4:$A$11, $B$4:$E$11)              // Spills 4 columns at once!",
        "breakdown": [
          "Notice you can even do **Multi-Criteria XLOOKUP**: `=XLOOKUP(I5&J4, Branch&Quarter, Revenue, 0)` concatenating two keys with `&`!"
        ],
        "proTip": "Remember: if you share a file with colleagues still on Excel 2016 desktop, use `INDEX/MATCH` \u2014 otherwise `XLOOKUP` is the modern gold standard!",
        "commonMistake": "Returning a multi-column spill from `XLOOKUP` when another cell right next to it already has text \u2014 Excel displays `#SPILL!` until you clear the blocking cell!",
        "practiceTask": "Write an `XLOOKUP` formula returning both Branch and Revenue for `REP-08` with `\"Unknown Rep\"` as the 4th-argument fallback.",
        "quizzes": [
          {
            "q": "What match mode does `XLOOKUP()` use by default when you write only 3 arguments?",
            "options": [
              "Exact Match",
              "Approximate Match",
              "Wildcard Match",
              "Random Match"
            ],
            "correctIndex": 0,
            "explanation": "Unlike VLOOKUP, XLOOKUP defaults safely to Exact Match."
          },
          {
            "q": "What does the 4th argument `\"Not Found\"` do inside `=XLOOKUP(G2, A2:A50, E2:E50, \"Not Found\")`?",
            "options": [
              "Displays \"Not Found\" cleanly instead of #N/A whenever G2 is missing",
              "Deletes missing rows",
              "Searches bottom to top",
              "Looks up the word Not Found"
            ],
            "correctIndex": 0,
            "explanation": "XLOOKUP has built-in error fallback right inside its 4th argument."
          },
          {
            "q": "How do you make `XLOOKUP` return the LAST (most recent) matching entry in a chronological table?",
            "options": [
              "Set the 6th argument (`search_mode`) to `-1`",
              "Type \"LAST\" as argument 4",
              "Sort the sheet randomly",
              "Use VLOOKUP instead"
            ],
            "correctIndex": 0,
            "explanation": "search_mode = -1 searches from the bottom of the array upward."
          },
          {
            "q": "What causes a `#SPILL!` error when using a multi-column `XLOOKUP`?",
            "options": [
              "Another cell already contains data blocking the area where XLOOKUP wants to spill its columns",
              "Division by zero",
              "A typo in XLOOKUP",
              "The lookup value is missing"
            ],
            "correctIndex": 0,
            "explanation": "Clear any non-empty cells in the spill path and the `#SPILL!` error resolves immediately."
          }
        ],
        "quiz": {
          "q": "What match mode does `XLOOKUP()` use by default when you write only 3 arguments?",
          "options": [
            "Exact Match",
            "Approximate Match",
            "Wildcard Match",
            "Random Match"
          ],
          "correctIndex": 0,
          "explanation": "Unlike VLOOKUP, XLOOKUP defaults safely to Exact Match."
        }
      },
      {
        "id": "EXA_8",
        "title": "32. Multi-Criteria Lookups & Bulletproofing Models Against Silent Errors",
        "duration": "15 min self-paced",
        "zeroAssumption": "What happens when `\"Amaka Okafor\"` works in BOTH Lagos and Abuja \u2014 or when you need to look up a price based on **Product AND Region** simultaneously? Plain single-key lookups always stop at the FIRST match and miss the second condition!",
        "concept": "Two rock-solid ways to perform **Multi-Criteria Lookups**:\n1. **Modern `XLOOKUP` Concatenation:** `=XLOOKUP(G2 & \"|\" & H2, $A$2:$A$500 & \"|\" & $B$2:$B$500, $E$2:$E$500, 0)` \u2014 placing a separator `\"|\"` between keys prevents accidental false collisions (like `\"AB\"+\"C\"` colliding with `\"A\"+\"BC\"`!).\n2. **Classic Helper Key Column:** Add a column `Key = A2 & \"|\" & B2` inside your Excel Table so even Excel 2016 `INDEX/MATCH` runs blazingly fast on 100,000 rows!",
        "whyItMatters": "Multi-criteria lookups with pipe (`|`) separators are an unmistakable sign of an experienced data modeler.",
        "workedExample": {
          "title": "Lola Matching Shipping Rates by Zone AND Weight Bracket",
          "scenario": "Lola's logistics rate card depends on BOTH `Zone` (`South-West`, `North-Central`) AND `Weight_Class` (`Light`, `Heavy`). Looking up `Zone` alone always returns the Light rate even for Heavy crates!",
          "walkthrough": "1. Lola writes: `=XLOOKUP(B2 & \"|\" & C2, Rates!$A$2:$A$20 & \"|\" & Rates!$B$2:$B$20, Rates!$C$2:$C$20, \"Check Rate\")`.\n2. For `\"North-Central\"` + `\"Heavy\"`, Excel searches `\"North-Central|Heavy\"` and returns the exact **\u20a618,500** heavy rate.\n3. Missing combinations display `\"Check Rate\"` cleanly for manual quoting.",
          "result": "Shipping quote errors drop to zero across all 6 Nigerian geopolitical zones."
        },
        "glossary": [
          {
            "term": "Composite Key (`A2 & \"|\" & B2`)",
            "meaning": "Joins two columns with a pipe delimiter (`|`) to create one guaranteed-unique lookup key."
          },
          {
            "term": "Delimiter Safety (`|`)",
            "meaning": "Prevents `\"1\" & \"23\"` from colliding with `\"12\" & \"3\"` inside concatenated keys."
          }
        ],
        "steps": [
          {
            "title": "Build a safe composite key with `|`",
            "detail": "Write `=B4 & \"|\" & C4` to join Branch and Quarter cleanly (`Lagos|Q1`).",
            "result": "Unique, collision-free lookup keys."
          },
          {
            "title": "Run Multi-Criteria XLOOKUP",
            "detail": "Write `=XLOOKUP(I5&\"|\"&J4, Branch&\"|\"&Quarter, Revenue, 0)`.",
            "result": "Instant 2-condition exact lookup!"
          },
          {
            "title": "Audit unmatched rows quickly",
            "detail": "Filter your output column for `\"Check Rate\"` or `0` to immediately catch any unmapped products or typos.",
            "result": "Complete model integrity check."
          }
        ],
        "code": "=XLOOKUP(G2 & \"|\" & H2, $A$2:$A$50 & \"|\" & $B$2:$B$50, $E$2:$E$50, \"Check Rate\")",
        "breakdown": [
          "Using `\"|\"` between concatenated fields guarantees `\"A|BC\"` never accidentally matches `\"AB|C\"`."
        ],
        "proTip": "Remember: if MULTIPLE rows match both criteria and you want their TOTAL (not just the first row), use `SUMIFS` \u2014 use `XLOOKUP` when looking up a unique record or rate!",
        "commonMistake": "Using `XLOOKUP` when a customer placed 5 orders in Lagos \u2014 `XLOOKUP` only returns 1 order instead of summing all 5 (use `SUMIFS` for totals!).",
        "practiceTask": "Combine Branch + Quarter in `Excel_Advanced_Analytics_Workbook.xlsx` with `\"|\"` and verify how each `Branch|Quarter` key uniquely identifies every row.",
        "quizzes": [
          {
            "q": "Why is `A2 & \"|\" & B2` safer than `A2 & B2` for a multi-criteria lookup key?",
            "options": [
              "The \"|\" separator prevents accidental collisions like \"1\"+\"23\" matching \"12\"+\"3\"",
              "Excel bans joining cells without \"|\"",
              "It makes the lookup run backward",
              "It converts text to currency"
            ],
            "correctIndex": 0,
            "explanation": "A delimiter guarantees distinct column boundaries inside composite keys."
          },
          {
            "q": "When should you choose `SUMIFS()` instead of multi-criteria `XLOOKUP()`?",
            "options": [
              "When multiple rows match your criteria and you want the TOTAL sum across all of them",
              "When returning a text name",
              "When looking up a single rate card price",
              "Never"
            ],
            "correctIndex": 0,
            "explanation": "XLOOKUP returns ONE matching row; SUMIFS aggregates across ALL matching rows."
          },
          {
            "q": "What does `=XLOOKUP(\"Lagos|Q3\", Branch&\"|\"&Quarter, Revenue, 0)` return if no Lagos Q3 row exists?",
            "options": [
              "0",
              "#N/A",
              "#VALUE!",
              "All of Q3"
            ],
            "correctIndex": 0,
            "explanation": "The 4th argument `0` cleanly handles missing keys."
          },
          {
            "q": "On older Excel 2016 machines without XLOOKUP, how can you perform a blazing-fast multi-criteria lookup?",
            "options": [
              "Create a helper Composite Key column (`=A2&\"|\"&B2`) and run `INDEX/MATCH` against it",
              "Use plain SUM()",
              "Merge the two columns",
              "Use Print Preview"
            ],
            "correctIndex": 0,
            "explanation": "A helper composite key column makes classic INDEX/MATCH both fast and 100% compatible across every Excel version."
          }
        ],
        "quiz": {
          "q": "Why is `A2 & \"|\" & B2` safer than `A2 & B2` for a multi-criteria lookup key?",
          "options": [
            "The \"|\" separator prevents accidental collisions like \"1\"+\"23\" matching \"12\"+\"3\"",
            "Excel bans joining cells without \"|\"",
            "It makes the lookup run backward",
            "It converts text to currency"
          ],
          "correctIndex": 0,
          "explanation": "A delimiter guarantees distinct column boundaries inside composite keys."
        }
      }
    ]
  },
  {
    "module": "Module 9: Modern Dynamic Arrays (`FILTER`, `UNIQUE`, `SORT`, `LET`)",
    "tag": "ADVANCED MODULE 9 \u2022 DYNAMIC ARRAYS",
    "modKey": "mod9",
    "track": "advanced",
    "lessons": [
      {
        "id": "EXA_9",
        "title": "33. `UNIQUE()` & `SORT()`: Self-Updating Dropdown & Summary Lists",
        "duration": "15 min self-paced",
        "zeroAssumption": "Remember earlier when you had to type Lagos, Abuja, Enugu, and Port Harcourt manually into a summary table? What happens next month when your company opens a **Kano** branch? Static summary lists miss Kano silently \u2014 **`=SORT(UNIQUE(tbl_Sales[Branch]))`** updates itself automatically!",
        "concept": "In modern Excel (365 / 2021+ / Excel Web), **Dynamic Array** formulas live in ONE single cell (top-left) and **spill** their full results down cleanly into neighboring rows (shown with a crisp blue outline).\n- **`=UNIQUE(tbl_Sales[Branch])`** extracts every distinct branch automatically.\n- Wrap it in **`=SORT(UNIQUE(tbl_Sales[Branch]))`** to keep the list neatly alphabetized!\n- Refer to the entire spilled list anywhere else using the **Spill Range Operator `#`**: `=SUMIFS(tbl_Sales[Revenue], tbl_Sales[Branch], I5#)` \u2014 ONE formula automatically calculates totals for EVERY branch, even new ones added next year!",
        "whyItMatters": "Dynamic Arrays turn rigid manual spreadsheets into living, zero-maintenance reporting engines.",
        "workedExample": {
          "title": "Kelechi's Self-Updating Nationwide Branch Summary",
          "scenario": "Kelechi's retail chain expands from 4 Nigerian states to 9 states over the year. Previously, every time a new state opened, somebody forgot to add it to the executive summary tab.",
          "walkthrough": "1. In `I5`, Kelechi writes: `=SORT(UNIQUE(tbl_Sales[Branch]))` -> automatically spills all active branches alphabetically.\n2. In `J5`, he writes ONE formula using `#`: `=SUMIFS(tbl_Sales[Revenue], tbl_Sales[Branch], I5#)`.\n3. When the first Kaduna sale hits `tbl_Sales`, Kaduna automatically appears in `I5#` AND its exact revenue spills in `J5#` with ZERO human clicks!",
          "result": "Kelechi's summary tab never misses a newly launched branch or product again."
        },
        "glossary": [
          {
            "term": "Dynamic Array Spill",
            "meaning": "A single formula that automatically outputs results across multiple cells with a blue spill border."
          },
          {
            "term": "Spill Operator (`I5#`)",
            "meaning": "References the ENTIRE dynamically resizing range spilled from cell `I5`."
          }
        ],
        "steps": [
          {
            "title": "Generate an alphabetized unique list",
            "detail": "Write `=SORT(UNIQUE(B4:B11))` in an empty column with blank cells underneath.",
            "result": "All distinct branches appear neatly A\u2013Z from one cell!"
          },
          {
            "title": "Link SUMIFS with the `#` Spill Operator",
            "detail": "Next to `I5`, write `=SUMIFS($E$4:$E$11, $B$4:$B$11, I5#)` \u2014 do NOT drag it down, watch it spill by itself!",
            "result": "Your summary table now grows and shrinks automatically!"
          },
          {
            "title": "Keep the spill zone empty",
            "detail": "Never type notes below a dynamic array formula or you will trigger `#SPILL!`.",
            "result": "Clean, unobstructed dynamic tables."
          }
        ],
        "code": "=SORT(UNIQUE(tbl_Sales[Branch]))\n=SUMIFS(tbl_Sales[Revenue_NGN], tbl_Sales[Branch], I5#)",
        "breakdown": [
          "Notice you ONLY edit cell `I5` \u2014 the spilled cells below show grayed-out ghost formulas in the Formula Bar."
        ],
        "proTip": "You can even point a Data Validation Dropdown list directly to `=$I$5#` so your dropdown menus automatically include new branches too!",
        "commonMistake": "Trying to put a Dynamic Array formula INSIDE an official Excel Table (`Ctrl+T`) \u2014 Excel Tables don't allow spilling formulas inside table cells; place them cleanly next to the table!",
        "practiceTask": "Write `=SORT(UNIQUE(...))` on the Branch column of `Excel_Advanced_Analytics_Workbook.xlsx` and connect `=SUMIFS(..., I5#)` right beside it.",
        "quizzes": [
          {
            "q": "What does `=SORT(UNIQUE(tbl_Sales[Branch]))` output?",
            "options": [
              "An alphabetized, deduplicated list of every branch that auto-updates when new branches are added",
              "The count of branches",
              "Only the first branch",
              "Total revenue"
            ],
            "correctIndex": 0,
            "explanation": "UNIQUE removes duplicates and SORT orders them cleanly A\u2013Z as a dynamic array."
          },
          {
            "q": "What does the `#` symbol mean in `I5#`?",
            "options": [
              "Reference the entire dynamically spilled range starting in cell I5",
              "A syntax error",
              "Format as currency",
              "Lock row 5 only"
            ],
            "correctIndex": 0,
            "explanation": "The `#` spill operator dynamically tracks the exact size of the array spilled from `I5`."
          },
          {
            "q": "Why does a Dynamic Array formula display `#SPILL!`?",
            "options": [
              "One or more cells in its output path already contain text/data blocking the spill",
              "It divided by zero",
              "The table has no duplicates",
              "SORT cannot work on text"
            ],
            "correctIndex": 0,
            "explanation": "Clearing blocking cells underneath immediately resolves `#SPILL!`."
          },
          {
            "q": "Can you place a spilling Dynamic Array formula INSIDE an Excel Table (`Ctrl+T`)?",
            "options": [
              "No \u2014 Excel Tables do not support spilled arrays inside table cells; place them outside the table",
              "Yes, always",
              "Only in Row 1",
              "Only with VLOOKUP"
            ],
            "correctIndex": 0,
            "explanation": "Store raw data inside an Excel Table, and place spilling `UNIQUE`/`FILTER` reports on a clean summary area beside it."
          }
        ],
        "quiz": {
          "q": "What does `=SORT(UNIQUE(tbl_Sales[Branch]))` output?",
          "options": [
            "An alphabetized, deduplicated list of every branch that auto-updates when new branches are added",
            "The count of branches",
            "Only the first branch",
            "Total revenue"
          ],
          "correctIndex": 0,
          "explanation": "UNIQUE removes duplicates and SORT orders them cleanly A\u2013Z as a dynamic array."
        }
      },
      {
        "id": "EXA_10",
        "title": "34. `FILTER()`: Live Formula-Driven Search & Exception Reports",
        "duration": "16 min self-paced",
        "zeroAssumption": "Previously, pulling ALL rows matching `\"Lagos\"` AND `\"Revenue >= \u20a61,500,000\"` into a separate report tab required manually clicking AutoFilter and copy-pasting every Friday. Modern Excel's **`FILTER()`** does it LIVE in ONE formula!",
        "concept": "Syntax: **`=FILTER( array , include_condition , [if_empty] )`**\n- Single rule: `=FILTER(tbl_Sales, tbl_Sales[Branch]=\"Lagos\", \"No Matches\")`\n- Multiple **AND** rules (multiply with `*`): `=FILTER(tbl_Sales, (tbl_Sales[Branch]=\"Lagos\") * (tbl_Sales[Revenue]>=1500000), \"None\")`\n- Multiple **OR** rules (add with `+`): `=FILTER(tbl_Sales, (tbl_Sales[Branch]=\"Lagos\") + (tbl_Sales[Branch]=\"Abuja\"), \"None\")`\n\nWrap it inside **`SORT(..., 5, -1)`** to automatically sort your filtered exception report by Column 5 (Revenue) Largest-to-Smallest!",
        "whyItMatters": "Live `FILTER()` views let managers type any city or rep name into a search box and watch an entire filtered table appear instantaneously.",
        "workedExample": {
          "title": "Amina Building an Instant Live Search Box for Her CFO",
          "scenario": "Amina's CFO wants to pick any Branch from a dropdown in cell `B2` and immediately see ONLY that branch's deals ranked from largest to smallest on the Executive Review tab.",
          "walkthrough": "1. Amina puts a Branch dropdown in `B2`.\n2. In cell `A5`, she writes ONE formula:\n`=SORT(FILTER(tbl_Sales, tbl_Sales[Branch]=B2, \"No Deals Found\"), 5, -1)`.\n3. The CFO selects `\"Lagos\"` -> all 4 Lagos deals appear ranked \u20a62.42M down to \u20a61.45M! Selects `\"Enugu\"` -> cleanly shrinks to Enugu's rows!",
          "result": "The CFO thinks Amina built a custom web app \u2014 all inside a single clean Excel formula!"
        },
        "glossary": [
          {
            "term": "FILTER(data, rule, if_empty)",
            "meaning": "Extracts ALL matching rows dynamically \u2014 returning your clean `if_empty` message instead of `#CALC!` if zero rows match."
          },
          {
            "term": "`*` vs `+` inside FILTER",
            "meaning": "Multiply `(cond1)*(cond2)` for AND logic; add `(cond1)+(cond2)` for OR logic!"
          }
        ],
        "steps": [
          {
            "title": "Always provide the 3rd `if_empty` argument",
            "detail": "Write `\"No Matching Records\"` as arg 3 so empty searches never show an ugly `#CALC!` error.",
            "result": "Clean UX for every dropdown choice."
          },
          {
            "title": "Combine 2 conditions with `*` (AND)",
            "detail": "Wrap each test in parentheses: `(Branch=\"Lagos\")*(Revenue>=1500000)`.",
            "result": "Do NOT use `AND()` inside `FILTER()` \u2014 `AND()` collapses arrays into one single True/False!"
          },
          {
            "title": "Nest inside SORT(..., col, -1)",
            "detail": "Sort Column 5 Descending (`-1`) so biggest deals always sit at Row 1.",
            "result": "Instant ranked executive exception table."
          }
        ],
        "code": "=SORT(\n  FILTER(tbl_Sales, (tbl_Sales[Branch]=\"Lagos\")*(tbl_Sales[Revenue_NGN]>=1500000), \"None\"),\n  5, -1\n)",
        "breakdown": [
          "Why not `AND()` inside `FILTER()`? Because `AND()` evaluates the whole column to a single TRUE/FALSE, breaking row-by-row filtering \u2014 always multiply `(cond1)*(cond2)`!"
        ],
        "proTip": "Use `TAKE(SORT(FILTER(...), 5, -1), 3)` in Excel 365 to build an automatic **Live Top-3 Deals** table that updates on every edit!",
        "commonMistake": "Using `AND(cond1, cond2)` inside `FILTER()` instead of `(cond1)*(cond2)` \u2014 returns `#VALUE!` or empty results!",
        "practiceTask": "Write a `FILTER()` formula extracting all rows with `Revenue >= 1,500,000` sorted Descending by Revenue.",
        "quizzes": [
          {
            "q": "Why should you ALWAYS include the 3rd argument (`\"No Matches\"`) in `=FILTER(tbl, cond, \"No Matches\")`?",
            "options": [
              "So an empty filter result displays a clean message instead of a `#CALC!` error",
              "To speed up sorting",
              "Excel bans 2-argument FILTER",
              "To lock columns"
            ],
            "correctIndex": 0,
            "explanation": "Without `if_empty`, zero matching rows return `#CALC!`."
          },
          {
            "q": "How do you write TWO \"AND\" conditions inside `FILTER()`?",
            "options": [
              "Multiply them in parentheses: `(Branch=\"Lagos\") * (Revenue>=1500000)`",
              "Use `AND(Branch=\"Lagos\", Revenue>=1500000)`",
              "Separate them with commas",
              "Use `SUMIF()`"
            ],
            "correctIndex": 0,
            "explanation": "Multiplying boolean arrays preserves row-by-row AND evaluation inside FILTER()."
          },
          {
            "q": "How do you write TWO \"OR\" conditions (`Lagos` OR `Abuja`) inside `FILTER()`?",
            "options": [
              "Add them in parentheses: `(Branch=\"Lagos\") + (Branch=\"Abuja\")`",
              "Subtract them with `-`",
              "Use `OR()`",
              "Divide them with `/`"
            ],
            "correctIndex": 0,
            "explanation": "Adding boolean arrays produces 1 or 2 (truthy) whenever either condition holds."
          },
          {
            "q": "What does the `-1` mean in `=SORT(FILTER(...), 5, -1)`?",
            "options": [
              "Sort Column 5 in Descending (Largest-to-Smallest) order",
              "Delete the last row",
              "Search bottom to top",
              "Multiply Column 5 by -1"
            ],
            "correctIndex": 0,
            "explanation": "In SORT(), `1` = Ascending and `-1` = Descending."
          }
        ],
        "quiz": {
          "q": "Why should you ALWAYS include the 3rd argument (`\"No Matches\"`) in `=FILTER(tbl, cond, \"No Matches\")`?",
          "options": [
            "So an empty filter result displays a clean message instead of a `#CALC!` error",
            "To speed up sorting",
            "Excel bans 2-argument FILTER",
            "To lock columns"
          ],
          "correctIndex": 0,
          "explanation": "Without `if_empty`, zero matching rows return `#CALC!`."
        }
      },
      {
        "id": "EXA_11",
        "title": "35. `LET()` & `TEXTJOIN()`: Writing Self-Documenting Enterprise Formulas",
        "duration": "15 min self-paced",
        "zeroAssumption": "Have you ever opened someone else's monster 5-line Excel formula repeating the exact same `XLOOKUP(...)` three times \u2014 and had NO idea what it was doing? Modern Excel's **`LET()`** lets you name each intermediate step cleanly (just like variables in Python or `VAR` in Power BI DAX!), making long formulas easy to read AND up to 3\u00d7 faster!",
        "concept": "Syntax: **`=LET( name1, calc1, name2, calc2, final_calculation )`**\nLook how readable a Net Profit Margin formula becomes:\n`=LET( rev, SUMIFS(...), cost, SUMIFS(...), margin, (rev - cost) / rev, IF(margin >= 0.4, \"Strong\", \"Watch\") )`\n\nAnd pair it with **`TEXTJOIN(\", \", TRUE, FILTER(...))`** to neatly combine a list of matching customer names or branch cities into one clean comma-separated sentence inside a single executive summary cell!",
        "whyItMatters": "Readable `LET()` formulas earn instant respect during financial model audits and code reviews anywhere in the world.",
        "workedExample": {
          "title": "Babatunde Cleaning Up a Slow 4-Line Commission Formula",
          "scenario": "Babatunde's pricing model repeated a heavy `SUMIFS` three times inside one nested `IF` across 8,000 rows, making the workbook lag every time he pressed Enter.",
          "walkthrough": "1. Babatunde refactors it using `LET()`:\n`=LET( sales, SUMIFS(...), IFS(sales>=2000000, sales*0.12, sales>=1000000, sales*0.08, TRUE, 0) )`.\n2. Now Excel calculates `sales` strictly ONCE per row instead of 4 times!\n3. Any colleague opening the cell immediately reads `sales` and understands the business rule in 3 seconds.",
          "result": "Workbook recalculation speed triples, and auditing errors vanish."
        },
        "glossary": [
          {
            "term": "LET(name, value, ..., result)",
            "meaning": "Assigns clean variable names to intermediate calculations inside an Excel formula so each piece computes once."
          },
          {
            "term": "TEXTJOIN(delim, ignore_empty, range)",
            "meaning": "Joins a range of text cells using a clean separator like `\", \"` while automatically skipping blanks (`TRUE`)."
          }
        ],
        "steps": [
          {
            "title": "Refactor a repeated formula with LET()",
            "detail": "Store a repeated calculation in a clear name like `rev` or `margin`, then compute your final `IF()` using that name.",
            "result": "Shorter, faster, readable formulas."
          },
          {
            "title": "Combine filtered items into one summary line with TEXTJOIN()",
            "detail": "Try `=TEXTJOIN(\", \", TRUE, FILTER(RepCol, MarginCol>=0.45, \"None\"))`.",
            "result": "Outputs `\"REP-03, REP-06, REP-08\"` neatly in one executive note cell!"
          },
          {
            "title": "Format long LET formulas onto multiple lines",
            "detail": "Press `Alt + Enter` inside the Excel Formula Bar to indent each `LET` variable on its own clean line!",
            "result": "Reads just like professional code."
          }
        ],
        "code": "=LET(\n  rev, SUMIFS(tbl_Sales[Revenue_NGN], tbl_Sales[Branch], I5),\n  cost, SUMIFS(tbl_Sales[Cost_NGN], tbl_Sales[Branch], I5),\n  IFERROR((rev - cost) / rev, 0)\n)",
        "breakdown": [
          "Press `Alt + Enter` inside the Formula Bar to add clean line breaks without submitting the formula!"
        ],
        "proTip": "Remember: `LET()` variable names cannot look like cell addresses (never name a variable `Q1` or `R2` \u2014 use `q1_rev` or `rev_total` instead!).",
        "commonMistake": "Naming a `LET` variable `C1` or `FY26` (which is a real Excel column/cell address!) \u2014 Excel throws an error until you pick a clear descriptive name like `total_rev`.",
        "practiceTask": "Write a `LET()` formula computing `profit = rev - cost` and returning `profit / rev`, formatted onto clean lines using `Alt + Enter`.",
        "quizzes": [
          {
            "q": "What are the two major advantages of `LET()` in complex Excel formulas?",
            "options": [
              "Clearer readability via named steps AND faster performance by calculating repeated expressions only once",
              "It adds charts automatically",
              "It converts .xlsx to .sql",
              "It removes password locks"
            ],
            "correctIndex": 0,
            "explanation": "LET eliminates redundant recalculations and makes complex formulas self-documenting."
          },
          {
            "q": "Which keyboard shortcut inserts a clean new line inside the Excel Formula Bar while writing a multi-line `LET()`?",
            "options": [
              "Alt + Enter",
              "Ctrl + P",
              "Shift + Delete",
              "F1"
            ],
            "correctIndex": 0,
            "explanation": "Alt + Enter adds a line break cleanly inside the Formula Bar."
          },
          {
            "q": "What does `=TEXTJOIN(\", \", TRUE, A2:A5)` do when cell `A4` is blank?",
            "options": [
              "Joins the non-empty cells with \", \" and cleanly skips blank A4 (no ugly double commas!)",
              "Inserts \", , \" for A4",
              "Returns #VALUE!",
              "Deletes A4"
            ],
            "correctIndex": 0,
            "explanation": "Setting `ignore_empty = TRUE` cleanly skips blank cells when joining text."
          },
          {
            "q": "Why will `=LET(Q1, 50000, Q1*2)` fail in Excel?",
            "options": [
              "`Q1` is a valid Excel cell address (Column Q, Row 1) \u2014 choose a name like `q1_sales` instead",
              "50000 is too big",
              "LET cannot multiply",
              "Numbers cannot follow letters"
            ],
            "correctIndex": 0,
            "explanation": "LET variable names must not conflict with existing cell references like Q1 or A1."
          }
        ],
        "quiz": {
          "q": "What are the two major advantages of `LET()` in complex Excel formulas?",
          "options": [
            "Clearer readability via named steps AND faster performance by calculating repeated expressions only once",
            "It adds charts automatically",
            "It converts .xlsx to .sql",
            "It removes password locks"
          ],
          "correctIndex": 0,
          "explanation": "LET eliminates redundant recalculations and makes complex formulas self-documenting."
        }
      },
      {
        "id": "EXA_12",
        "title": "36. Dynamic Top-N & Live Executive KPI Summaries (`LARGE`, `RANK.EQ`, `TAKE`)",
        "duration": "15 min self-paced",
        "zeroAssumption": "Executives rarely read 50 rows \u2014 they immediately ask: **\"Who are our Top 3 branches and Bottom 2 performers right now?\"** Pairing `RANK.EQ()`, `LARGE()`, and modern `TAKE()` creates live leaderboards that re-rank themselves the instant numbers change!",
        "concept": "- **`=RANK.EQ(E4, $E$4:$E$11, 0)`**: Ranks cell `E4` from largest (`0` = Descending) to smallest (`1` = Ascending).\n- **`=LARGE($E$4:$E$11, 1)`** (and `2`, `3`) pulls the 1st, 2nd, and 3rd highest numbers cleanly \u2014 pair with `XLOOKUP(LARGE(...), ...)` to pull the matching Rep Name!\n- **Modern 365 `=TAKE(SORT(tbl_Sales, 5, -1), 3)`**: Pulls the entire Top 3 rows cleanly in ONE dynamic array formula (and `-3` pulls the Bottom 3!).",
        "whyItMatters": "Live Top-N / Bottom-N leaderboards immediately highlight your biggest revenue winners and highest-risk bottlenecks.",
        "workedExample": {
          "title": "Ibrahim Building a Live Top-3 Rep Leaderboard for Weekly Sales Standups",
          "scenario": "Every Monday morning, Ibrahim posts the Top 3 sales reps across Lagos, Abuja, Enugu, and Port Harcourt without manually re-sorting the master ledger.",
          "walkthrough": "1. Using Excel 365: `=TAKE(SORT(tbl_Sales, 5, -1), 3)` pulls the #1, #2, and #3 deals automatically.\n2. Using classic Excel compatibility: `=RANK.EQ(E4, $E$4:$E$11, 0)` assigns live ranks `1..8` right inside the master table.\n3. When REP-06 closes a new \u20a62.6M deal on Friday, REP-06 jumps straight to #1 automatically!",
          "result": "Weekly standups start immediately with live, indisputable rankings."
        },
        "glossary": [
          {
            "term": "RANK.EQ(num, ref, 0)",
            "meaning": "Assigns live rank (`0` = largest is #1; `1` = smallest is #1)."
          },
          {
            "term": "TAKE(array, 3 / -3)",
            "meaning": "Slices strictly the top `3` rows (positive) or bottom `3` rows (negative `-3`) of any sorted array!"
          }
        ],
        "steps": [
          {
            "title": "Add a live Rank column with RANK.EQ",
            "detail": "Write `=RANK.EQ(E4, $E$4:$E$11, 0)` in `Excel_Advanced_Analytics_Workbook.xlsx` and lock `$E$4:$E$11`.",
            "result": "Reps automatically rank 1 through 8."
          },
          {
            "title": "Pull the #1 and #2 deals with LARGE()",
            "detail": "Test `=LARGE($E$4:$E$11, 1)` and `=LARGE($E$4:$E$11, 2)` (and `=SMALL(..., 1)` for lowest).",
            "result": "Exact leaderboard figures without touching Sort."
          },
          {
            "title": "Build a 1-Formula Top-3 Table with TAKE()",
            "detail": "In Excel 365 write `=TAKE(SORT(A4:G11, 5, -1), 3)` to spill the complete Top 3 rows.",
            "result": "Auto-updating executive Top-3 card!"
          }
        ],
        "code": "=RANK.EQ(E4, $E$4:$E$11, 0)              // Live rank (largest = 1)\n=LARGE($E$4:$E$11, 1)                    // #1 Highest Revenue\n=TAKE(SORT(A4:G11, 5, -1), 3)            // Live Top-3 Rows (Excel 365)",
        "breakdown": [
          "Notice in `TAKE(array, -3)`, a NEGATIVE row count neatly grabs the **Bottom 3** underperforming rows!"
        ],
        "proTip": "When ranking speed/delivery time (where FASTER/LOWER minutes is better!), set `RANK.EQ`'s 3rd argument to `1` (Ascending) so the lowest delivery time gets Rank #1!",
        "commonMistake": "Forgetting `$` locks on `$E$4:$E$11` inside `RANK.EQ` \u2014 lower rows compare against shrinking ranges and give completely wrong #1 ranks!",
        "practiceTask": "Add a live `RANK.EQ` column to `Excel_Advanced_Analytics_Workbook.xlsx` and confirm REP-08 (`\u20a62,420,000`) ranks #1.",
        "quizzes": [
          {
            "q": "In `=RANK.EQ(E4, $E$4:$E$20, 1)`, which value receives Rank #1?",
            "options": [
              "The SMALLEST number (Ascending \u2014 ideal for fastest delivery time or lowest cost!)",
              "The largest number",
              "The average",
              "Row 1 always"
            ],
            "correctIndex": 0,
            "explanation": "Order `0` ranks largest as #1; Order `1` ranks smallest as #1."
          },
          {
            "q": "What does `=TAKE(SORT(tbl_Sales, 5, -1), -3)` return?",
            "options": [
              "The Bottom 3 lowest-revenue rows",
              "The Top 3 highest-revenue rows",
              "3 blank rows",
              "Negative revenue"
            ],
            "correctIndex": 0,
            "explanation": "Positive `3` takes the first 3 rows; negative `-3` takes the last 3 rows of the sorted table."
          },
          {
            "q": "Why is `=LARGE($E$4:$E$50, 2)` more versatile than `=MAX($E$4:$E$50)`?",
            "options": [
              "LARGE can pull the 1st, 2nd, 3rd, or Nth largest value dynamically",
              "MAX only works on 10 rows",
              "LARGE ignores numbers",
              "MAX returns text"
            ],
            "correctIndex": 0,
            "explanation": "MAX only returns the #1 value, while LARGE(range, k) retrieves any top-k rank."
          },
          {
            "q": "Why must `$E$4:$E$11` be locked with `$` inside `=RANK.EQ(E4, $E$4:$E$11, 0)`?",
            "options": [
              "So every row compares itself against the exact same full list of values",
              "Excel rejects unlocked ranges in RANK.EQ",
              "To sort the sheet",
              "To hide ties"
            ],
            "correctIndex": 0,
            "explanation": "Unlocking the reference list causes lower rows to compare against fewer competitors, corrupting ranks."
          }
        ],
        "quiz": {
          "q": "In `=RANK.EQ(E4, $E$4:$E$20, 1)`, which value receives Rank #1?",
          "options": [
            "The SMALLEST number (Ascending \u2014 ideal for fastest delivery time or lowest cost!)",
            "The largest number",
            "The average",
            "Row 1 always"
          ],
          "correctIndex": 0,
          "explanation": "Order `0` ranks largest as #1; Order `1` ranks smallest as #1."
        }
      }
    ]
  },
  {
    "module": "Module 10: Power Query Automation (Get & Transform)",
    "tag": "ADVANCED MODULE 10 \u2022 POWER QUERY ETL",
    "modKey": "mod10",
    "track": "advanced",
    "lessons": [
      {
        "id": "EXA_13",
        "title": "37. Automating Weekly Cleanup with Excel's Built-In Power Query",
        "duration": "16 min self-paced",
        "zeroAssumption": "Did you know Microsoft Excel Desktop already has the **exact same Power Query automation engine** used inside Power BI? Look under **`Data -> Get & Transform Data`**! Instead of repeating the exact same 20 manual cleaning clicks every Monday morning, you record them ONCE in Power Query \u2014 and every Monday after that, you just click **`Data -> Refresh All`**!",
        "concept": "Every step you perform inside Power Query (Trimming spaces, Removing Duplicates, Changing Text to Currency, Filtering out canceled orders) is saved inside **Applied Steps** as reusable M code \u2014 without ever modifying your raw source CSV file!\n\nThink of it as a clean factory conveyor belt: messy raw files go in one end, Power Query washes and shapes them automatically, and a spotless green Excel Table drops out onto your worksheet ready for PivotTables and charts.",
        "whyItMatters": "Power Query is the single highest-leverage Excel skill for turning 4-hour weekly reporting chores into 5-second refreshes.",
        "workedExample": {
          "title": "Blessing Cutting a 3-Hour Monday Morning Bank Reconciliation to 8 Seconds",
          "scenario": "Every Monday, Blessing downloads a messy 4,000-row POS CSV export with 6 useless header rows, trailing spaces, and duplicate reversal lines. It used to eat her entire Monday morning.",
          "walkthrough": "1. Blessing goes to `Data -> Get Data -> From File -> From Text/CSV` -> clicks **Transform Data**.\n2. Once and for all, she clicks: Remove Top 6 Rows -> Use First Row as Headers -> Trim City -> Remove Duplicates -> Filter out Canceled -> **Close & Load**.\n3. Next Monday, she simply overwrites the CSV file in the folder and presses **`Ctrl + Alt + F5` (Refresh All)** \u2014 all 4,000 new rows clean themselves in 8 seconds!",
          "result": "Blessing gets 150 hours of her year back and gets promoted to Senior Operations Analyst."
        },
        "glossary": [
          {
            "term": "Power Query (Get & Transform)",
            "meaning": "Excel's built-in ETL automation engine (`Data` tab) that records repeatable cleaning recipes with zero coding."
          },
          {
            "term": "Close & Load To...",
            "meaning": "Lets you load cleaned data as an Excel Table, straight to a PivotTable, or \"Only Create Connection\" to keep files tiny!"
          }
        ],
        "steps": [
          {
            "title": "Open Power Query from an existing table",
            "detail": "Click inside any Excel Table -> `Data -> From Table/Range` -> Power Query Editor opens!",
            "result": "Safe sandbox \u2014 original data is never overwritten."
          },
          {
            "title": "Record 3 cleaning steps cleanly",
            "detail": "In Power Query: Trim text -> Remove Duplicates on ID -> verify numeric Currency types.",
            "result": "Watch every action appear neatly in Applied Steps on the right."
          },
          {
            "title": "Click Close & Load and test Refresh All",
            "detail": "Load the clean table, add 1 messy row to your raw sheet, and press `Ctrl + Alt + F5`.",
            "result": "The new row cleans itself automatically!"
          }
        ],
        "code": "// Excel Power Query Entry Points (Data Tab):\nData -> Get Data -> From File -> From Excel / CSV / Folder\nData -> From Table/Range  (Clean an existing Excel Table)\nCtrl + Alt + F5           (Refresh All queries & PivotTables!)",
        "breakdown": [
          "Power Query does NOT have `Ctrl + Z` \u2014 to undo any transformation, simply click the tiny `X` next to that step in Applied Steps!"
        ],
        "proTip": "When importing a 200,000-row CSV solely to feed a PivotTable, choose **Close & Load To -> Only Create Connection + Add this data to the Data Model** \u2014 your workbook stays 10\u00d7 smaller and blazingly fast!",
        "commonMistake": "Manually editing cells inside a green Power Query output table \u2014 the moment you hit Refresh All, Power Query wipes out manual edits (always add logic as a Power Query step instead!).",
        "practiceTask": "Load `Excel_Advanced_Analytics_Workbook.xlsx` into Excel Power Query (`Data -> From Table/Range`) and explore the Applied Steps pane.",
        "quizzes": [
          {
            "q": "Where in Microsoft Excel Desktop do you launch Power Query?",
            "options": [
              "Data tab -> Get & Transform Data (Get Data / From Table/Range)",
              "Insert tab -> Icons",
              "View tab -> Freeze Panes",
              "Review tab -> Protect Sheet"
            ],
            "correctIndex": 0,
            "explanation": "Power Query lives natively under Excel's Data tab."
          },
          {
            "q": "How do you undo a mistake made inside Power Query Editor?",
            "options": [
              "Click the X icon next to that step in the Applied Steps pane",
              "Press Ctrl + Z",
              "Delete the CSV file",
              "Restart Windows"
            ],
            "correctIndex": 0,
            "explanation": "Every transformation is an editable/removable step in the Applied Steps list."
          },
          {
            "q": "What happens if you manually type edits directly inside a Power Query green output table and then click Refresh All?",
            "options": [
              "Power Query overwrites your manual edits with fresh output from the query steps",
              "Excel saves your manual edits forever",
              "Refresh All stops working",
              "It converts to PDF"
            ],
            "correctIndex": 0,
            "explanation": "Always encode cleaning rules inside Power Query steps rather than manually typing over its output."
          },
          {
            "q": "Which keyboard shortcut refreshes ALL Power Query connections and PivotTables across a workbook at once?",
            "options": [
              "Ctrl + Alt + F5",
              "Ctrl + P",
              "Alt + =",
              "F2"
            ],
            "correctIndex": 0,
            "explanation": "Ctrl + Alt + F5 triggers Data -> Refresh All across the whole workbook."
          }
        ],
        "quiz": {
          "q": "Where in Microsoft Excel Desktop do you launch Power Query?",
          "options": [
            "Data tab -> Get & Transform Data (Get Data / From Table/Range)",
            "Insert tab -> Icons",
            "View tab -> Freeze Panes",
            "Review tab -> Protect Sheet"
          ],
          "correctIndex": 0,
          "explanation": "Power Query lives natively under Excel's Data tab."
        }
      },
      {
        "id": "EXA_14",
        "title": "38. Combining an Entire Folder of Monthly CSVs Automatically",
        "duration": "16 min self-paced",
        "zeroAssumption": "Imagine receiving 12 separate monthly CSV files (`Jan_Sales.csv`, `Feb_Sales.csv`, ... `Dec_Sales.csv`). Beginners open all 12 files one by one and copy-paste them together \u2014 risking missed rows and wasted hours. Excel Power Query combines an **ENTIRE FOLDER** in 3 clicks!",
        "concept": "Go to **`Data -> Get Data -> From File -> From Folder`** -> point to your `Monthly_Sales` folder -> click **Combine & Transform Data**! Excel stacks every file vertically AND automatically includes a `Source.Name` column telling you which file each row came from.\n\nThe best part? Next month, when `Jan_2027.csv` arrives in your email, you literally **drop it into that folder** and click **Refresh All** \u2014 Excel ingests it automatically without touching a single formula!",
        "whyItMatters": "Folder-combine pipelines are the #1 real-world automation workflow for monthly retail, payroll, and multi-branch reporting.",
        "workedExample": {
          "title": "Obinna Merging 36 Branch Files Across Nigeria in One Click",
          "scenario": "Obinna receives 12 regional CSV exports every month from branch managers in Lagos, Abuja, Kano, and Port Harcourt. Copy-pasting 12 files took him 90 minutes and always introduced at least 1 copy-paste slip.",
          "walkthrough": "1. Obinna creates one clean folder `C:\\Reports\\Branch_Exports` and drops all 12 CSVs inside.\n2. In Excel: `Data -> Get Data -> From File -> From Folder` -> selects that folder -> **Combine & Transform Data**.\n3. He filters `Source.Name` to keep strictly `.csv` files, clicks **Close & Load** \u2014 all 12 branches stack cleanly into 1 master table!",
          "result": "Next month, Obinna drops 12 new files in the folder, hits Refresh All, and finishes in 6 seconds."
        },
        "glossary": [
          {
            "term": "From Folder Connector",
            "meaning": "Automatically combines every file inside a folder into one unified table and auto-ingests future files placed there."
          },
          {
            "term": "Source.Name Column",
            "meaning": "Auto-generated filename column letting you extract Month or Branch right from filenames!"
          }
        ],
        "steps": [
          {
            "title": "Standardize column headers across files",
            "detail": "Ensure every monthly CSV uses the exact same header spelling (`Revenue_NGN`, not `Rev` in Jan and `Revenue` in Feb).",
            "result": "Clean vertical stacking with zero stray null columns!"
          },
          {
            "title": "Connect via Data -> From Folder -> Combine & Transform",
            "detail": "Always pick Combine & Transform (not Combine & Load) so you can audit types and filter out temporary `~$` lock files.",
            "result": "Prevents refresh crashes when a file is open."
          },
          {
            "title": "Drop a new file in & hit Ctrl + Alt + F5",
            "detail": "Test adding a new CSV into your folder and refreshing.",
            "result": "Automatic zero-touch ingestion!"
          }
        ],
        "code": "// Folder Combine Guardrails:\n1. Keep identical column names across all CSVs in the folder\n2. Filter Extension = \".csv\" (excludes accidental PDFs or notes!)\n3. Drop new monthly file in folder -> Ctrl + Alt + F5 (Refresh All)",
        "breakdown": [
          "Filtering `Extension = \".csv\"` inside Power Query prevents crashes if someone accidentally drops a Word document into the folder!"
        ],
        "proTip": "Extract the Month or Branch straight from `Source.Name` (`Jan_2026_Lagos.csv`) using `Transform -> Split Column -> By Delimiter (_)`!",
        "commonMistake": "Renaming a column header slightly in March (`\"Sales\"` instead of `\"Revenue\"`) \u2014 Power Query creates a separate misaligned column full of `null`s!",
        "practiceTask": "Create a test folder with 2 small CSV copies on your PC and test `Data -> Get Data -> From File -> From Folder` in Excel Desktop.",
        "quizzes": [
          {
            "q": "What happens when you drop a brand-new `April_2026.csv` file into a Power Query Folder-Combine folder and press Refresh All?",
            "options": [
              "Excel automatically stacks April's rows into your master table and updates all connected PivotTables/charts",
              "Nothing \u2014 you must rebuild the query from scratch",
              "Excel deletes January\u2013March",
              "It throws #NAME?"
            ],
            "correctIndex": 0,
            "explanation": "The Folder connector dynamically scans and combines every matching file inside the folder on refresh."
          },
          {
            "q": "Why is filtering `Extension = \".csv\"` inside a Folder query a smart best practice?",
            "options": [
              "It ignores unrelated files (like PDFs or temp files) dropped into the folder so refresh never crashes",
              "It converts PDFs to CSV",
              "It doubles row speed",
              "It deletes the folder"
            ],
            "correctIndex": 0,
            "explanation": "Explicitly filtering by extension protects your automated refresh pipeline from unexpected file types."
          },
          {
            "q": "What breaks if `Feb.csv` names a column `Rev` while `Jan.csv` named it `Revenue`?",
            "options": [
              "Power Query aligns columns strictly by exact header name, leaving misaligned `null` columns",
              "Power Query guesses they are identical",
              "Excel merges them automatically",
              "Both columns sum to 0"
            ],
            "correctIndex": 0,
            "explanation": "Consistent column headers across files ensure clean vertical stacking."
          },
          {
            "q": "What helpful metadata column does the Folder connector automatically include so you know where every row originated?",
            "options": [
              "Source.Name (the exact filename)",
              "Author.Email",
              "Printer.Name",
              "Row.Color"
            ],
            "correctIndex": 0,
            "explanation": "Source.Name preserves each file's name so you can track or extract dates/branches directly."
          }
        ],
        "quiz": {
          "q": "What happens when you drop a brand-new `April_2026.csv` file into a Power Query Folder-Combine folder and press Refresh All?",
          "options": [
            "Excel automatically stacks April's rows into your master table and updates all connected PivotTables/charts",
            "Nothing \u2014 you must rebuild the query from scratch",
            "Excel deletes January\u2013March",
            "It throws #NAME?"
          ],
          "correctIndex": 0,
          "explanation": "The Folder connector dynamically scans and combines every matching file inside the folder on refresh."
        }
      },
      {
        "id": "EXA_15",
        "title": "39. Unpivoting Wide Budgets & Merging Tables Without VLOOKUP",
        "duration": "16 min self-paced",
        "zeroAssumption": "Two Power Query transformations save analysts from writing thousands of heavy spreadsheet formulas: **Unpivot Other Columns** (fixing wide Jan\u2013Dec spreadsheets into Pivot-ready tall tables) and **Merge Queries** (joining two tables just like SQL `LEFT JOIN` or `XLOOKUP`, without slowing your workbook with 50,000 lookup formulas!).",
        "concept": "- **Unpivot Other Columns:** Select your fixed ID columns (`Branch`, `Category`) -> `Transform -> Unpivot Columns -> Unpivot Other Columns`. Instantly flips 12 horizontal month columns into 2 clean vertical columns: `Month` and `Amount`!\n- **Merge Queries (`Home -> Merge Queries`):** Connects `Sales[Product_ID]` to `Products[Product_ID]` using a **Left Outer Join** (keeps all sales, brings in Product Category & Unit Cost) \u2014 calculated ONCE during refresh instead of recalculating 50,000 `VLOOKUP` cells on every keystroke!",
        "whyItMatters": "Unpivoting and Merging inside Power Query turns messy human-formatted Excel files into clean, lightning-fast analytical tables.",
        "workedExample": {
          "title": "Nkem Unpivoting a 12-Month Budget & Merging Branch Managers",
          "scenario": "Finance sends Nkem a wide budget sheet (`Branch | Jan | Feb | Mar | ... | Dec`) plus a separate `Managers` table. She cannot put a wide 12-column sheet into a single PivotTable Month Slicer!",
          "walkthrough": "1. Nkem loads the budget into Power Query, clicks `Branch` -> `Transform -> Unpivot Other Columns` -> renames `Attribute` to `Month` and `Value` to `Budget_NGN`.\n2. She clicks `Home -> Merge Queries` -> joins `Branch` to `Managers[Branch]` (Left Outer Join) -> expands `Manager_Name`.\n3. Close & Load -> one spotless tall table ready for PivotTables & Slicers!",
          "result": "What used to require 400 manual copy-pastes and VLOOKUPs now refreshes cleanly in 2 seconds."
        },
        "glossary": [
          {
            "term": "Unpivot Other Columns",
            "meaning": "Turns wide horizontal period columns (Jan, Feb, Mar) into vertical tall rows (`Month | Amount`) ideal for PivotTables."
          },
          {
            "term": "Merge Queries (Left Outer)",
            "meaning": "Power Query's fast, formula-free equivalent to `XLOOKUP` / SQL `LEFT JOIN`."
          }
        ],
        "steps": [
          {
            "title": "Select anchor column(s) before Unpivot Other Columns",
            "detail": "Click `Branch` (do NOT select Jan\u2013Dec!) -> `Transform -> Unpivot Other Columns`.",
            "result": "Future months added later auto-unpivot automatically."
          },
          {
            "title": "Merge two tables via Left Outer Join",
            "detail": "In Power Query click `Home -> Merge Queries`, select matching key columns, choose `Left Outer`, then click the Expand (`<->`) icon.",
            "result": "Brings in lookup columns cleanly without slow workbook formulas!"
          },
          {
            "title": "Uncheck \"Use original column name as prefix\"",
            "detail": "When expanding merged columns, uncheck the prefix box so you get clean `Manager_Name` instead of `Managers.Manager_Name`.",
            "result": "Crisp, readable headers."
          }
        ],
        "code": "// Power Query Unpivot & Merge:\n1. Select fixed ID cols -> Transform -> Unpivot Other Columns\n2. Home -> Merge Queries -> Left Outer Join -> Expand desired cols\n3. Close & Load -> Zero volatile VLOOKUP formulas needed!",
        "breakdown": [
          "Notice Power Query's Merge Queries even offers **Fuzzy Matching** (matching `\"Lagos \"` to `\"Lagos\"` or slight spelling typos!) \u2014 though clean `TRIM` is always better first!"
        ],
        "proTip": "Remember: **Wide format** (`Jan | Feb | Mar` across columns) is great for human reading; **Tall format** (`Month` in 1 column, `Amount` in 1 column) is REQUIRED for PivotTables, Power BI, and SQL!",
        "commonMistake": "Using \"Unpivot Selected Columns\" on Jan\u2013Dec instead of \"Unpivot Other Columns\" on Branch \u2014 when `Jan_2027` arrives later, it fails to unpivot!",
        "practiceTask": "Take any 4-row \u00d7 6-month budget sheet, run `Transform -> Unpivot Other Columns` in Excel Power Query, and verify it cleanly produces 24 vertical rows.",
        "quizzes": [
          {
            "q": "Why must wide monthly sheets (`Branch | Jan | Feb | Mar...`) be Unpivoted before feeding a PivotTable?",
            "options": [
              "So all months sit in ONE `Month` column and all values sit in ONE `Amount` column for effortless slicing and trending",
              "PivotTables cannot read numbers",
              "Unpivoting makes text uppercase",
              "It adds borders"
            ],
            "correctIndex": 0,
            "explanation": "Tall normalized tables let PivotTables slice, group, and chart every month seamlessly."
          },
          {
            "q": "Why is \"Unpivot Other Columns\" (with Branch selected) safer than \"Unpivot Selected Columns\" (with Jan\u2013Dec selected)?",
            "options": [
              "Any brand-new future month column added later will unpivot automatically without breaking the query",
              "It deletes Branch",
              "It runs only on Macs",
              "It creates pie charts"
            ],
            "correctIndex": 0,
            "explanation": "Anchoring on fixed ID columns future-proofs your ETL recipe."
          },
          {
            "q": "Which Power Query feature replaces 50,000 heavy VLOOKUP formulas by joining tables at Refresh time?",
            "options": [
              "Merge Queries (Left Outer Join)",
              "Append Queries",
              "Transpose",
              "Freeze Panes"
            ],
            "correctIndex": 0,
            "explanation": "Merge Queries performs horizontal joins cleanly during refresh."
          },
          {
            "q": "What is the difference between Merge Queries and Append Queries in Power Query?",
            "options": [
              "Merge joins columns side-by-side on a key (like SQL JOIN); Append stacks tables vertically (like SQL UNION)",
              "They are identical",
              "Append deletes rows",
              "Merge only works on numbers"
            ],
            "correctIndex": 0,
            "explanation": "Merge adds columns horizontally; Append adds rows vertically."
          }
        ],
        "quiz": {
          "q": "Why must wide monthly sheets (`Branch | Jan | Feb | Mar...`) be Unpivoted before feeding a PivotTable?",
          "options": [
            "So all months sit in ONE `Month` column and all values sit in ONE `Amount` column for effortless slicing and trending",
            "PivotTables cannot read numbers",
            "Unpivoting makes text uppercase",
            "It adds borders"
          ],
          "correctIndex": 0,
          "explanation": "Tall normalized tables let PivotTables slice, group, and chart every month seamlessly."
        }
      },
      {
        "id": "EXA_16",
        "title": "40. Conditional Columns, Grouping & Load-to-Data-Model Speed",
        "duration": "15 min self-paced",
        "zeroAssumption": "Power Query can also build `IF` tiers (`Add Column -> Conditional Column`), pre-aggregate millions of raw rows (`Transform -> Group By`), and load directly into Excel's compressed **Data Model (Power Pivot)** \u2014 letting Excel handle **2,000,000+ rows** effortlessly (way past the 1,048,576 worksheet row limit!).",
        "concept": "- **Conditional Column (`Add Column -> Conditional Column`):** Point-and-click menu that builds multi-tier `if ... else if ... else` tags with zero syntax errors!\n- **Group By (`Transform -> Group By`):** Collapses 500,000 daily receipts into a crisp 200-row Monthly Branch summary right inside Power Query.\n- **Load to Data Model (`Only Create Connection` + `Add this data to the Data Model`):** Compresses huge files 10\u00d7 smaller using the exact same VertiPaq engine inside Power BI!",
        "whyItMatters": "Knowing how to push large datasets past Excel's 1-million-row sheet limit using Power Query + Data Model puts you in the top 5% of Excel professionals globally.",
        "workedExample": {
          "title": "Chidi Analyzing 1.8 Million Telecom Recharge Rows in Excel",
          "scenario": "Chidi receives a 1.8 million-row CSV file. When he tries opening it directly in Excel, Excel truncates it at Row 1,048,576 \u2014 losing 750,000 transactions!",
          "walkthrough": "1. Chidi opens a blank workbook -> `Data -> Get Data -> From Text/CSV` -> **Transform Data**.\n2. He adds a `Tier` Conditional Column (`>= 5000` -> High Value), clicks **Close & Load To... -> Only Create Connection + Add this data to the Data Model**.\n3. He inserts a PivotTable directly from the Data Model \u2014 analyzing all **1,800,000 rows** smoothly in a tiny 18 MB `.xlsx` file!",
          "result": "Zero truncated rows, zero frozen laptop, and instant PivotTable slicing over 1.8 million records."
        },
        "glossary": [
          {
            "term": "Excel Data Model (Power Pivot)",
            "meaning": "Compressed in-memory engine inside Excel capable of holding tens of millions of rows beyond the 1,048,576 sheet limit."
          },
          {
            "term": "Only Create Connection",
            "meaning": "Keeps raw rows out of worksheet tabs while feeding PivotTables or downstream queries cleanly."
          }
        ],
        "steps": [
          {
            "title": "Build a point-and-click Conditional Column",
            "detail": "In Power Query -> `Add Column -> Conditional Column` -> classify Revenue >= 2,000,000 as `\"Enterprise\"`, else `\"Standard\"`.",
            "result": "Clean `if / else` column with zero parenthesis typos."
          },
          {
            "title": "Test Close & Load To -> Connection Only + Data Model",
            "detail": "When closing Power Query on big CSVs, load strictly to the Data Model instead of dumping 500k rows onto a worksheet.",
            "result": "10\u00d7 smaller file and instant saves."
          },
          {
            "title": "Build a PivotTable directly from Data Model",
            "detail": "Click `Insert -> PivotTable -> From Data Model`.",
            "result": "Unlocks `Distinct Count` inside PivotTables automatically!"
          }
        ],
        "code": "// Breaking Excel's 1,048,576-Row Limit:\nData -> Get Data -> From CSV -> Transform Data\n-> Close & Load To -> [x] Only Create Connection\n                   -> [x] Add this data to the Data Model\n-> Insert -> PivotTable -> From Data Model!",
        "breakdown": [
          "Loading to the Data Model ALSO unlocks **Distinct Count** right inside standard Excel PivotTables (counting unique customers accurately!)."
        ],
        "proTip": "Whenever an interviewer asks *\"How do you handle a 2-million-row CSV in Excel?\"*, answering *\"Power Query -> Only Create Connection + Add to Data Model -> PivotTable\"* wins the room every time!",
        "commonMistake": "Trying to double-click a 1.5-million-row CSV directly \u2014 Excel silently cuts off every row past 1,048,576!",
        "practiceTask": "Practice clicking `Close & Load To...` in Excel Power Query to see the Table vs. PivotTable vs. Connection Only + Data Model options.",
        "quizzes": [
          {
            "q": "What happens if you double-click a 1.5-million-row CSV file directly in Excel without Power Query?",
            "options": [
              "Excel cuts off everything after Row 1,048,576, silently losing over 450,000 rows!",
              "Excel expands to 10 million rows",
              "Excel emails you a warning and fixes it",
              "It splits across 2 tabs automatically"
            ],
            "correctIndex": 0,
            "explanation": "A single Excel worksheet tops out at 1,048,576 rows; Power Query + Data Model holds tens of millions safely."
          },
          {
            "q": "Which \"Close & Load To...\" setting lets you analyze 2 million CSV rows in a PivotTable without dumping them onto a worksheet?",
            "options": [
              "Only Create Connection + Add this data to the Data Model",
              "Load to Table on Sheet1",
              "Save as CSV",
              "Merge & Center"
            ],
            "correctIndex": 0,
            "explanation": "Connection Only + Data Model compresses data in memory cleanly without hitting sheet row limits."
          },
          {
            "q": "What bonus aggregation does loading a PivotTable to the Excel Data Model automatically unlock?",
            "options": [
              "Distinct Count (exact unique customer/order counts)",
              "AutoSum",
              "Wrap Text",
              "Spell Check"
            ],
            "correctIndex": 0,
            "explanation": "Standard PivotTables only offer Count; Data Model PivotTables unlock exact Distinct Count."
          },
          {
            "q": "How do you build an `IF / ELSE` classification column inside Power Query without writing code?",
            "options": [
              "Add Column -> Conditional Column",
              "Home -> Bold",
              "View -> Gridlines",
              "Page Layout -> Landscape"
            ],
            "correctIndex": 0,
            "explanation": "Conditional Column provides a clean visual rule builder that writes M code automatically."
          }
        ],
        "quiz": {
          "q": "What happens if you double-click a 1.5-million-row CSV file directly in Excel without Power Query?",
          "options": [
            "Excel cuts off everything after Row 1,048,576, silently losing over 450,000 rows!",
            "Excel expands to 10 million rows",
            "Excel emails you a warning and fixes it",
            "It splits across 2 tabs automatically"
          ],
          "correctIndex": 0,
          "explanation": "A single Excel worksheet tops out at 1,048,576 rows; Power Query + Data Model holds tens of millions safely."
        }
      }
    ]
  },
  {
    "module": "Module 11: PivotTables, Calculated Fields & Data Modeling",
    "tag": "ADVANCED MODULE 11 \u2022 PIVOTTABLES & MODELING",
    "modKey": "mod11",
    "track": "advanced",
    "lessons": [
      {
        "id": "EXA_17",
        "title": "41. Mastering PivotTables: Rows, Columns, Values & Clean Tabular Layout",
        "duration": "16 min self-paced",
        "zeroAssumption": "A **PivotTable** is Excel's most famous analytical superpower \u2014 summarizing 50,000 raw sales rows by Branch, Quarter, and Product in **15 seconds with zero formulas**! Yet most people leave PivotTables in their clunky default \"Compact Layout\" where Row Labels mash two fields together.",
        "concept": "Click inside your `tbl_Sales` Excel Table -> **`Insert -> PivotTable -> New Worksheet`** -> drag fields into the 4 bottom-right boxes:\n- **Rows:** Categories down the left (`Branch`, `Product`).\n- **Columns:** Categories across the top (`Quarter`).\n- **Values:** Numbers to aggregate (`Sum of Revenue`, `Count of Order_ID`).\n- **Filters:** High-level page filters (or upgrade to clickable Slicers!).\n\n**Senior Pro Upgrade (3 clicks):** Click the `Design` tab -> **`Report Layout -> Show in Tabular Form`** + **`Repeat All Item Labels`** + turn off distracting Subtotals if needed \u2014 now your PivotTable has crisp separate columns just like a real database table!",
        "whyItMatters": "PivotTables let you slice, cross-tabulate, and answer 10 executive follow-up questions live during a meeting in real time.",
        "workedExample": {
          "title": "Tayo Answering 5 Live Questions in a 10-Minute Board Review",
          "scenario": "Tayo's managing director asks rapid-fire questions in Abuja: \"Show me Revenue by Branch. Now split it by Quarter. Now show Average Deal Size instead of Total. Now filter out Q1.\"",
          "walkthrough": "1. Tayo drops `Branch` in Rows and `Revenue_NGN` in Values -> instant Branch totals.\n2. Drags `Quarter` into Columns -> instant 2D Branch \u00d7 Quarter grid.\n3. Right-clicks Values -> `Summarize Values By -> Average` -> instant Average Deal Size!",
          "result": "Tayo answers all 5 executive questions live on screen in under 2 minutes without writing a single new formula."
        },
        "glossary": [
          {
            "term": "4 PivotTable Areas",
            "meaning": "Rows (down), Columns (across), Values (numbers summed/averaged/counted), and Filters."
          },
          {
            "term": "Show in Tabular Form",
            "meaning": "Separates nested Row fields cleanly into distinct columns with real field headers instead of generic `\"Row Labels\"`."
          }
        ],
        "steps": [
          {
            "title": "Always build PivotTables from an Excel Table (`Ctrl+T`)",
            "detail": "Source = `tbl_Sales` so new rows refresh automatically with `Ctrl + Alt + F5`.",
            "result": "Never have to resize PivotTable ranges manually."
          },
          {
            "title": "Format Numbers via Value Field Settings",
            "detail": "Right-click any number inside the PivotTable -> **`Number Format`** (NOT Home ribbon!) so currency formatting sticks even when you rearrange fields!",
            "result": "Permanent formatting that survives pivoting."
          },
          {
            "title": "Switch Design -> Report Layout -> Show in Tabular Form",
            "detail": "Immediately replaces vague `\"Row Labels\"` with clear `Branch` and `Quarter` headers.",
            "result": "Clean, presentation-ready layout."
          }
        ],
        "code": "// 3-Click Pro PivotTable Polish:\n1. Design -> Report Layout -> Show in Tabular Form\n2. Right-click Value -> Number Format -> \u20a6#,##0 (sticks permanently!)\n3. PivotTable Analyze -> Options -> Uncheck \"Autofit column widths on update\"",
        "breakdown": [
          "Unchecking \"Autofit column widths on update\" stops Excel from weirdly resizing your carefully designed columns every time you click a Slicer!"
        ],
        "proTip": "Double-click ANY number inside a PivotTable (for example, Lagos Q3 = \u20a62,150,000) and Excel immediately opens a brand-new sheet listing the exact underlying transactions that made up that number!",
        "commonMistake": "Forgetting that PivotTables do NOT auto-refresh the instant you edit raw data \u2014 always press `Ctrl + Alt + F5` (Refresh All) after changing raw rows!",
        "practiceTask": "Insert a PivotTable from `Excel_Advanced_Analytics_Workbook.xlsx` showing Branch (Rows), Quarter (Columns), and Sum of Revenue (Values) in Tabular Form.",
        "quizzes": [
          {
            "q": "Why should you format PivotTable numbers using Right-Click -> Number Format (Value Field Settings) instead of just selecting cells on the Home ribbon?",
            "options": [
              "Value Field Number Format stays attached permanently even when the PivotTable resizes or rearranges",
              "Home ribbon cannot format Naira",
              "It makes formulas run faster",
              "It deletes zeros"
            ],
            "correctIndex": 0,
            "explanation": "Cell-level formatting breaks when a PivotTable expands; Field-level Number Format persists forever."
          },
          {
            "q": "What happens when you double-click a summary total inside a PivotTable (e.g., Lagos Q3 = \u20a62.15M)?",
            "options": [
              "Excel creates a new drill-down sheet showing every exact raw transaction behind that total",
              "Excel deletes the row",
              "It locks the sheet",
              "It prints a PDF"
            ],
            "correctIndex": 0,
            "explanation": "Double-clicking any Pivot value triggers instant drill-down auditing."
          },
          {
            "q": "Do Excel PivotTables automatically recalculate the millisecond you change a number on Raw_Data?",
            "options": [
              "No \u2014 you must click Refresh (or press Ctrl + Alt + F5) to pull updated raw data into the PivotCache",
              "Yes, always instantly",
              "Only on Tuesdays",
              "Only if you save as CSV"
            ],
            "correctIndex": 0,
            "explanation": "PivotTables read from an in-memory PivotCache until refreshed via Ctrl+Alt+F5."
          },
          {
            "q": "Which Design setting replaces the generic `\"Row Labels\"` header with proper separate column names?",
            "options": [
              "Design -> Report Layout -> Show in Tabular Form",
              "View -> Gridlines",
              "Insert -> Slicer",
              "Home -> Wrap Text"
            ],
            "correctIndex": 0,
            "explanation": "Tabular Form puts every row field in its own cleanly titled column."
          }
        ],
        "quiz": {
          "q": "Why should you format PivotTable numbers using Right-Click -> Number Format (Value Field Settings) instead of just selecting cells on the Home ribbon?",
          "options": [
            "Value Field Number Format stays attached permanently even when the PivotTable resizes or rearranges",
            "Home ribbon cannot format Naira",
            "It makes formulas run faster",
            "It deletes zeros"
          ],
          "correctIndex": 0,
          "explanation": "Cell-level formatting breaks when a PivotTable expands; Field-level Number Format persists forever."
        }
      },
      {
        "id": "EXA_18",
        "title": "42. Show Values As: `% of Grand Total`, Running Totals & YoY Growth (Zero Formulas!)",
        "duration": "15 min self-paced",
        "zeroAssumption": "Did you know you can drag `Revenue_NGN` into the **Values** box **TWICE** \u2014 showing exact Naira Revenue in Column B and **`% of Grand Total`**, **`Rank Largest to Smallest`**, or **`% Difference From Previous Quarter`** right next to it in Column C with ZERO formulas?!",
        "concept": "Right-click the second `Revenue` column inside your PivotTable -> **`Show Values As`**:\n- **`% of Grand Total`:** Instantly reveals Lagos = 58.6%, Abuja = 18.2%, etc.\n- **`% Difference From (Previous)`:** Instant Quarter-over-Quarter or Year-over-Year growth % (`+18.4%`, `-6.2%`)!\n- **`Running Total In (Month)`:** Instant Year-to-Date cumulative curve!\n- **`Rank Largest to Smallest`:** Instant dynamic branch rank!",
        "whyItMatters": "`Show Values As` creates CFO-grade growth, share, and cumulative columns in 3 clicks with zero risk of formula errors.",
        "workedExample": {
          "title": "Ngozi Building a Revenue + Market Share + QoQ Growth Table in 30 Seconds",
          "scenario": "Ngozi needs to show Quarterly Revenue, % Share of Year, and Quarter-over-Quarter Growth % side-by-side for a 10:00 AM leadership briefing.",
          "walkthrough": "1. She drags `Revenue_NGN` into Values **3 separate times**.\n2. Column 1 stays Sum of Revenue (`\u20a6`). Column 2: Right-click -> `Show Values As -> % of Column Total`. Column 3: Right-click -> `Show Values As -> % Difference From -> Quarter -> (previous)`.\n3. She renames the headers cleanly to `Revenue`, `Share %`, and `QoQ Growth %`!",
          "result": "A 3-column executive growth table finished in 30 seconds flat with zero formulas to debug."
        },
        "glossary": [
          {
            "term": "Show Values As",
            "meaning": "Built-in PivotTable display layer calculating % of Total, Running Total, Rank, and % Growth automatically."
          },
          {
            "term": "Grouping Dates",
            "meaning": "Right-click any Date row in a PivotTable -> `Group` -> tick `Years`, `Quarters`, and `Months` to roll up daily rows instantly!"
          }
        ],
        "steps": [
          {
            "title": "Drag Revenue into Values twice",
            "detail": "Keep the first as `\u20a6` Sum; right-click the second -> `Show Values As -> % of Grand Total`.",
            "result": "Instant Naira + % Share side by side!"
          },
          {
            "title": "Rename Pivot Column Headers Cleanly",
            "detail": "Click `\"Sum of Revenue_NGN2\"` and type `\"Share % \"` (tip: add a trailing space if a name matches a source column!).",
            "result": "Clean executive headers."
          },
          {
            "title": "Group Daily Dates into Months & Quarters",
            "detail": "Right-click a Date cell inside a PivotTable -> `Group` -> select `Months` + `Years`.",
            "result": "365 daily rows collapse into 12 clean monthly totals!"
          }
        ],
        "code": "// 4 Power \"Show Values As\" Settings (Right-Click Value):\n1. % of Grand Total     -> Market / regional share\n2. % Difference From    -> MoM, QoQ, or YoY Growth %\n3. Running Total In     -> Year-to-Date (YTD) cumulative sales\n4. Rank Largest to Smallest -> Instant leaderboard",
        "breakdown": [
          "If Excel says `\"PivotTable field name already exists\"` when renaming `\"Sum of Revenue\"` to `\"Revenue\"`, just type `\"Revenue \"` with one trailing space!"
        ],
        "proTip": "Pair `Show Values As -> % of Grand Total` with Conditional Formatting Data Bars right inside the PivotTable for instant visual impact!",
        "commonMistake": "Leaving ugly default headers like `\"Sum of Revenue_NGN2\"` on a presentation sent to executives \u2014 always rename them cleanly!",
        "practiceTask": "In your PivotTable, drag `Revenue_NGN` into Values twice and set the second column to `Show Values As -> % of Grand Total`.",
        "quizzes": [
          {
            "q": "How do you display BOTH Naira Revenue AND `% of Grand Total` side-by-side in one PivotTable?",
            "options": [
              "Drag Revenue into the Values box TWICE, then right-click the 2nd column -> Show Values As -> % of Grand Total",
              "Write a manual formula outside the sheet",
              "Create two separate workbooks",
              "Turn on Wrap Text"
            ],
            "correctIndex": 0,
            "explanation": "You can drop the exact same numeric field into Values multiple times with different Show Values As calculations."
          },
          {
            "q": "Which \"Show Values As\" option calculates automatic Quarter-over-Quarter or Month-over-Month Growth %?",
            "options": [
              "% Difference From -> (previous)",
              "Running Total In",
              "Index",
              "Count"
            ],
            "correctIndex": 0,
            "explanation": "`% Difference From (previous)` automatically computes `(Current - Prior) / Prior`."
          },
          {
            "q": "How do you rename `\"Sum of Revenue\"` to `\"Revenue\"` if Excel warns the source field name already exists?",
            "options": [
              "Type `\"Revenue \"` with a trailing space (or `\"Total Revenue\"`)",
              "Delete the source column",
              "Save as CSV",
              "You cannot rename Pivot headers"
            ],
            "correctIndex": 0,
            "explanation": "Adding a trailing space or a clear label like `Total Revenue` satisfies Excel's unique-name rule cleanly."
          },
          {
            "q": "How do you roll up 365 daily dates inside a PivotTable into clean Months and Quarters?",
            "options": [
              "Right-click any date row in the PivotTable -> Group -> select Months and Quarters",
              "Write 365 IF formulas",
              "Sort alphabetically",
              "Use Text to Columns"
            ],
            "correctIndex": 0,
            "explanation": "PivotTable Date Grouping automatically aggregates daily dates into Years, Quarters, and Months."
          }
        ],
        "quiz": {
          "q": "How do you display BOTH Naira Revenue AND `% of Grand Total` side-by-side in one PivotTable?",
          "options": [
            "Drag Revenue into the Values box TWICE, then right-click the 2nd column -> Show Values As -> % of Grand Total",
            "Write a manual formula outside the sheet",
            "Create two separate workbooks",
            "Turn on Wrap Text"
          ],
          "correctIndex": 0,
          "explanation": "You can drop the exact same numeric field into Values multiple times with different Show Values As calculations."
        }
      },
      {
        "id": "EXA_19",
        "title": "43. PivotTable Calculated Fields & True Weighted Margin Ratios",
        "duration": "15 min self-paced",
        "zeroAssumption": "Remember why averaging row-level `Margin %` gives the **WRONG** company profit margin? Inside a PivotTable, a **Calculated Field** solves that cleanly: it sums `Total Profit` and `Total Revenue` FIRST under whatever filters are active, and THEN divides them accurately!",
        "concept": "Click inside your PivotTable -> **`PivotTable Analyze -> Fields, Items, & Sets -> Calculated Field`**:\n1. Name: `Gross_Margin_%`\n2. Formula: **`=(Revenue_NGN - Cost_NGN) / Revenue_NGN`** (or `=Profit / Revenue`)\n3. Click **Add -> OK**, then format as `0.0%` via Value Field Settings!\n\nWhenever you group by Branch, Quarter, or Grand Total, Excel computes the **exact true weighted profit margin** automatically \u2014 never a distorted simple average of percentages!",
        "whyItMatters": "True weighted Calculated Fields prevent the #1 margin-reporting error made by junior spreadsheet users.",
        "workedExample": {
          "title": "Dayo Fixing a 4.8% Profit Margin Error on His Regional Summary",
          "scenario": "Dayo dragged his raw `Margin_%` column into a PivotTable as `Average of Margin_%` \u2014 showing 44.2%, while Finance's P&L showed 41.9%. Why? Because small high-margin orders skewed the simple average!",
          "walkthrough": "1. Dayo removes `Average of Margin_%` from Values.\n2. He clicks `PivotTable Analyze -> Fields, Items, & Sets -> Calculated Field`.\n3. Name: `True_Margin_%`, Formula: `=(Revenue_NGN - Cost_NGN) / Revenue_NGN` -> OK -> Format as `0.0%`.\n4. Now his PivotTable matches Finance's **41.9%** down to the exact tenth of a percent!",
          "result": "Dayo's regional PivotTable reconciles 100% with the audited P&L statement."
        },
        "glossary": [
          {
            "term": "Calculated Field",
            "meaning": "A dynamic PivotTable formula that aggregates (`SUM`) each referenced column FIRST before performing division or subtraction."
          }
        ],
        "steps": [
          {
            "title": "Create a Calculated Field for Profit",
            "detail": "PivotTable Analyze -> Fields, Items, & Sets -> Calculated Field -> Name: `Gross_Profit`, Formula: `=Revenue_NGN - Cost_NGN`.",
            "result": "Live Profit column added without touching Raw_Data!"
          },
          {
            "title": "Create True Weighted Margin %",
            "detail": "Add Calculated Field `True_Margin_%` = `=(Revenue_NGN - Cost_NGN) / Revenue_NGN` -> format as `0.0%`.",
            "result": "Reconciles 100% with Finance across every row and Grand Total."
          },
          {
            "title": "Know when to move to Power Pivot DAX",
            "detail": "Calculated Fields always SUM inputs first \u2014 if you need `DISTINCTCOUNT` or complex `CALCULATE` logic, step up to Power Pivot DAX / Power BI!",
            "result": "Clear awareness of tool boundaries."
          }
        ],
        "code": "// PivotTable Calculated Field Formula:\nName   : True_Margin_%\nFormula: =(Revenue_NGN - Cost_NGN) / Revenue_NGN",
        "breakdown": [
          "In a Calculated Field, `Revenue_NGN` automatically means `SUM(Revenue_NGN)` for the current Pivot row/total!"
        ],
        "proTip": "Double-click field names in the Calculated Field dialog list instead of typing them \u2014 prevents spelling errors with spaces or underscores!",
        "commonMistake": "Dragging a row-level percentage column into Pivot Values and setting it to `Average` \u2014 mathematically invalid whenever order sizes vary!",
        "practiceTask": "Add a `True_Margin_%` Calculated Field to your PivotTable on `Excel_Advanced_Analytics_Workbook.xlsx` and verify it matches `(Total Rev - Total Cost) / Total Rev`.",
        "quizzes": [
          {
            "q": "Why is a PivotTable Calculated Field `=(Revenue-Cost)/Revenue` superior to dragging a raw `Margin_%` column as Average?",
            "options": [
              "A Calculated Field sums all Revenue and Cost first before dividing, giving the exact weighted margin",
              "Average cannot display % signs",
              "Calculated Fields delete low-margin rows",
              "They give identical answers"
            ],
            "correctIndex": 0,
            "explanation": "Calculated Fields perform true ratio-of-sums math instead of distorted averages of percentages."
          },
          {
            "q": "Where do you create a Calculated Field inside Excel?",
            "options": [
              "PivotTable Analyze -> Fields, Items, & Sets -> Calculated Field",
              "View -> Freeze Panes",
              "Home -> Format Painter",
              "Page Layout -> Margins"
            ],
            "correctIndex": 0,
            "explanation": "Calculated Fields live under the PivotTable Analyze contextual tab."
          },
          {
            "q": "Does adding a Calculated Field modify or add extra columns to your original Raw_Data sheet?",
            "options": [
              "No \u2014 it lives purely inside the PivotTable calculation layer",
              "Yes, it overwrites Column Z",
              "Yes, it deletes Raw_Data",
              "It saves a new CSV"
            ],
            "correctIndex": 0,
            "explanation": "Raw data stays clean and untouched while the PivotTable calculates derived metrics dynamically."
          },
          {
            "q": "What happens inside a Calculated Field if a branch has \u20a60 Revenue?",
            "options": [
              "It can display #DIV/0! \u2014 set PivotTable Options -> \"For error values show: 0.0%\" to keep it spotless",
              "Excel crashes",
              "It returns 100%",
              "It deletes the branch"
            ],
            "correctIndex": 0,
            "explanation": "Setting \"For error values show\" in PivotTable Options neatly formats zero-denominator edge cases."
          }
        ],
        "quiz": {
          "q": "Why is a PivotTable Calculated Field `=(Revenue-Cost)/Revenue` superior to dragging a raw `Margin_%` column as Average?",
          "options": [
            "A Calculated Field sums all Revenue and Cost first before dividing, giving the exact weighted margin",
            "Average cannot display % signs",
            "Calculated Fields delete low-margin rows",
            "They give identical answers"
          ],
          "correctIndex": 0,
          "explanation": "Calculated Fields perform true ratio-of-sums math instead of distorted averages of percentages."
        }
      },
      {
        "id": "EXA_20",
        "title": "44. Multi-Table Data Modeling & Relationships Inside Excel (Power Pivot)",
        "duration": "16 min self-paced",
        "zeroAssumption": "What if your Sales sit in `tbl_Sales` (`Order_ID, Branch_ID, Revenue`) and your Branch Managers sit in a separate table `tbl_Branches` (`Branch_ID, City, Manager`)? Instead of writing 50,000 `XLOOKUP` formulas to glue them together, Excel's built-in **Data Model Relationships** links them directly \u2014 just like SQL JOINs and Power BI Star Schemas!",
        "concept": "Go to **`Data -> Relationships -> New`**:\n1. Table (Many `*` side): `tbl_Sales` -> Column (Foreign Key): `Branch_ID`.\n2. Related Table (One `1` side): `tbl_Branches` -> Related Column (Primary Key): `Branch_ID`.\n3. Insert a PivotTable **From Data Model** -> now you can drag `Manager` from `tbl_Branches` onto Rows and `Revenue` from `tbl_Sales` onto Values \u2014 **ZERO VLOOKUPs, ZERO XLOOKUPs, ZERO duplicated columns!**",
        "whyItMatters": "Multi-table Excel Data Models bridge seamlessly into Microsoft Power BI \u2014 every concept transfers 1-to-1!",
        "workedExample": {
          "title": "Kemi Combining Sales, Budgets & Branch Managers in One PivotTable",
          "scenario": "Kemi needs a single PivotTable showing each Regional Manager's Actual Revenue (from `tbl_Sales`) side-by-side against their Annual Budget (from `tbl_Budgets`). Plain PivotTables only accept ONE table!",
          "walkthrough": "1. Kemi converts all 3 tabs to Tables (`tbl_Sales`, `tbl_Budgets`, `tbl_Managers`) and links both `tbl_Sales[Branch_ID]` and `tbl_Budgets[Branch_ID]` to `tbl_Managers[Branch_ID]` via `Data -> Relationships`.\n2. She inserts ONE PivotTable from the Data Model.\n3. Dragging `Manager` (Rows), `Actual Revenue` (Values), and `Budget` (Values) produces a live Budget-vs-Actual Variance table across 3 separate tables!",
          "result": "Kemi solves a classic multi-fact Actual-vs-Budget reporting challenge cleanly without messy helper lookups."
        },
        "glossary": [
          {
            "term": "Excel Data Model Relationships",
            "meaning": "Links separate Excel Tables on matching ID columns (`1:*`) so one PivotTable can slice across multiple tables at once."
          },
          {
            "term": "Power Pivot / DAX in Excel",
            "meaning": "Enables writing Power BI DAX measures directly inside Excel Desktop for enterprise models."
          }
        ],
        "steps": [
          {
            "title": "Convert every table cleanly with Ctrl + T",
            "detail": "Ensure lookup tables (`tbl_Managers`) have unique Primary Keys (no duplicate Branch_IDs!).",
            "result": "Clean `1:*` relationship ready."
          },
          {
            "title": "Wire Relationship via Data -> Relationships",
            "detail": "Connect Foreign Key (`tbl_Sales[Branch_ID]`) to Primary Key (`tbl_Managers[Branch_ID]`).",
            "result": "Multi-table querying unlocked with zero formulas."
          },
          {
            "title": "Insert PivotTable -> From Data Model",
            "detail": "Drag fields from BOTH tables into the exact same PivotTable!",
            "result": "Seamless cross-table analysis + Distinct Count unlocked!"
          }
        ],
        "code": "// Multi-Table Excel Model Flow:\ntbl_Managers[Branch_ID] (1) ---> (*) tbl_Sales[Branch_ID]\ntbl_Managers[Branch_ID] (1) ---> (*) tbl_Budgets[Branch_ID]\n-> Insert -> PivotTable -> From Data Model!",
        "breakdown": [
          "Notice this is the EXACT Star Schema pattern used in Power BI \u2014 mastering it here makes Power BI feel effortless!"
        ],
        "proTip": "Remember: always drag your Row/Slicer labels from the **\"1\" side Lookup Table** (`tbl_Managers[Manager]`), NOT from the `\"*\"` Fact table!",
        "commonMistake": "Trying to wire a Relationship when `tbl_Managers` has a duplicate `Branch_ID` \u2014 Excel requires the Related (\"1\") side to be strictly unique!",
        "practiceTask": "Review `Data -> Relationships` in Excel Desktop and map how `Fact_Sales` relates to `Dim_Region` and `Dim_Product`.",
        "quizzes": [
          {
            "q": "How does Excel's Data Model let ONE PivotTable show Actual Sales from `tbl_Sales` beside Budget from `tbl_Budgets`?",
            "options": [
              "By linking both tables to a shared unique lookup table (`tbl_Branches`) via Data -> Relationships",
              "By merging cells",
              "By saving as CSV",
              "By turning on Wrap Text"
            ],
            "correctIndex": 0,
            "explanation": "Relationships connect multiple Fact tables through shared Dimension lookup tables cleanly."
          },
          {
            "q": "What must be true about the Related (\"1\" side) Primary Key column when creating a Relationship?",
            "options": [
              "Every key value must be unique (zero duplicates and zero blanks)",
              "It must contain text only",
              "It must be sorted Z\u2013A",
              "It must be formatted in bold"
            ],
            "correctIndex": 0,
            "explanation": "One-to-Many relationships require strictly unique keys on the \"1\" side table."
          },
          {
            "q": "Which table should you drag Slicers and Row Labels from in a multi-table Data Model PivotTable?",
            "options": [
              "The unique Lookup (\"1\" side) table so it filters ALL connected Fact tables cleanly",
              "Only one Fact table",
              "A blank sheet",
              "Row 100"
            ],
            "correctIndex": 0,
            "explanation": "Slicing from the shared Dimension table filters both Sales and Budgets simultaneously."
          },
          {
            "q": "Which other Microsoft analytics tool uses this exact same Star Schema + Data Model engine?",
            "options": [
              "Microsoft Power BI",
              "Microsoft Paint",
              "Notepad",
              "WordPad"
            ],
            "correctIndex": 0,
            "explanation": "Excel Power Pivot and Power BI share the exact same VertiPaq Data Model and DAX engine."
          }
        ],
        "quiz": {
          "q": "How does Excel's Data Model let ONE PivotTable show Actual Sales from `tbl_Sales` beside Budget from `tbl_Budgets`?",
          "options": [
            "By linking both tables to a shared unique lookup table (`tbl_Branches`) via Data -> Relationships",
            "By merging cells",
            "By saving as CSV",
            "By turning on Wrap Text"
          ],
          "correctIndex": 0,
          "explanation": "Relationships connect multiple Fact tables through shared Dimension lookup tables cleanly."
        }
      }
    ]
  },
  {
    "module": "Module 12: What-If Analysis, Controls, Forecasting & Advanced Capstone",
    "tag": "ADVANCED MODULE 12 \u2022 MODELING & CAPSTONE",
    "modKey": "mod12",
    "track": "advanced",
    "lessons": [
      {
        "id": "EXA_21",
        "title": "45. Goal Seek & 2-Way Data Tables (Boardroom Scenario Modeling)",
        "duration": "16 min self-paced",
        "zeroAssumption": "In board meetings, executives constantly ask backward questions: *\"How many units must we sell to hit \u20a610,000,000 net profit?\"* or *\"What happens to our profit if Price shifts \u00b110% AND Cost rises 5%\u201315%?\"* Excel's **`Data -> What-If Analysis`** answers both in 5 seconds!",
        "concept": "- **Goal Seek (`Data -> What-If Analysis -> Goal Seek`):** Tell Excel: *Set Cell `Profit` (`E10`) -> To Value `10000000` -> By Changing Cell `Units_Sold` (`B5`)* -> Excel solves the exact break-even or target volume automatically!\n- **2-Way Data Table (`Data -> What-If Analysis -> Data Table`):** Put Price scenarios across the top row and Cost scenarios down the left column, link the top-left corner cell to `=Profit`, and Excel fills a complete 25-scenario sensitivity grid instantaneously!",
        "whyItMatters": "Goal Seek and Sensitivity Data Tables are standard tools in investment banking, pricing strategy, and startup financial modeling worldwide.",
        "workedExample": {
          "title": "Tunde Finding Exact Break-Even Enrollment for a New Training Hub",
          "scenario": "Tunde is launching a physical training room in Lekki costing \u20a61,800,000/month in rent & instructors. Each student pays \u20a645,000 with \u20a69,000 variable workbook costs. How many students does he need just to break even (`Profit = \u20a60`)?",
          "walkthrough": "1. Tunde builds a 4-cell model: `Units` (`B2`), `Revenue = B2*45000`, `Cost = 1800000 + B2*9000`, `Profit = Revenue - Cost` (`B5`).\n2. He opens `Data -> What-If Analysis -> Goal Seek`: Set cell `B5` -> To value `0` -> By changing cell `B2` -> OK.\n3. In 0.2 seconds Excel finds **`50 students`** exact break-even \u2014 and changing To Value to `900000` finds **`75 students`** for \u20a6900k net profit!",
          "result": "Tunde walks into his investor pitch with exact break-even numbers and a 2-way Pricing \u00d7 Volume sensitivity table."
        },
        "glossary": [
          {
            "term": "Goal Seek",
            "meaning": "Backward solver that adjusts one input cell automatically until a formula cell reaches your exact target value."
          },
          {
            "term": "2-Way Data Table",
            "meaning": "Tests every combination of two changing assumptions (e.g., Price \u00d7 Volume) simultaneously across a sensitivity grid."
          }
        ],
        "steps": [
          {
            "title": "Build a clean formula-driven Profit cell",
            "detail": "Confirm your target cell (`B5`) is a live FORMULA linked to your input cell (`B2`) \u2014 Goal Seek requires a formula!",
            "result": "Ready for backward solving."
          },
          {
            "title": "Run Goal Seek under Data -> What-If Analysis",
            "detail": "Set `B5` to `0` (break-even) by changing `B2` -> click OK.",
            "result": "Exact break-even input calculated immediately."
          },
          {
            "title": "Test a 2-Way Sensitivity Grid",
            "detail": "List 5 prices across top, 5 unit volumes down left, link corner to `=B5`, select the grid -> `Data -> What-If Analysis -> Data Table`.",
            "result": "25 live financial scenarios calculated at once!"
          }
        ],
        "code": "// Goal Seek Setup (Data -> What-If Analysis -> Goal Seek):\nSet cell         : $B$5  (Net Profit formula)\nTo value         : 0     (Break-even target)\nBy changing cell : $B$2  (Units / Students input)",
        "breakdown": [
          "Remember: `Set cell` MUST contain a formula, while `By changing cell` MUST be a plain raw input number (NOT a formula!)."
        ],
        "proTip": "Apply a Red-Yellow-Green Color Scale Conditional Formatting across your 2-Way Data Table so profitable zones glow green and loss zones glow red at a glance!",
        "commonMistake": "Putting a hardcoded number in `Set cell` or a formula in `By changing cell` \u2014 Goal Seek immediately alerts you that `Set cell` must contain a formula.",
        "practiceTask": "Build Tunde's 4-cell break-even model in Excel and use Goal Seek to verify 50 students = \u20a60 profit and 75 students = \u20a6900k profit.",
        "quizzes": [
          {
            "q": "In Excel Goal Seek, what MUST the \"Set cell\" contain?",
            "options": [
              "A live formula that depends on the changing input cell",
              "A plain typed text label",
              "A hardcoded number",
              "A blank cell"
            ],
            "correctIndex": 0,
            "explanation": "Goal Seek iterates the input cell while watching the formula inside Set cell converge on your target."
          },
          {
            "q": "What MUST the \"By changing cell\" contain in Goal Seek?",
            "options": [
              "A plain raw input value (NOT a formula)",
              "Another Goal Seek",
              "A chart title",
              "A merged cell"
            ],
            "correctIndex": 0,
            "explanation": "Excel modifies the raw input cell directly to achieve the target formula output."
          },
          {
            "q": "Which What-If tool lets you test 25 combinations of Price AND Volume simultaneously in one table?",
            "options": [
              "2-Way Data Table",
              "Freeze Panes",
              "Remove Duplicates",
              "Text to Columns"
            ],
            "correctIndex": 0,
            "explanation": "A 2-Way Data Table evaluates every Row \u00d7 Column assumption pair dynamically."
          },
          {
            "q": "In Tunde's model (Fixed Cost \u20a61.8M, Price \u20a645k, Variable Cost \u20a69k -> Contribution \u20a636k/student), how many students break even?",
            "options": [
              "50 students",
              "20 students",
              "100 students",
              "10 students"
            ],
            "correctIndex": 0,
            "explanation": "\u20a61,800,000 / (\u20a645,000 \u2212 \u20a69,000) = \u20a61,800,000 / \u20a636,000 = 50 students."
          }
        ],
        "quiz": {
          "q": "In Excel Goal Seek, what MUST the \"Set cell\" contain?",
          "options": [
            "A live formula that depends on the changing input cell",
            "A plain typed text label",
            "A hardcoded number",
            "A blank cell"
          ],
          "correctIndex": 0,
          "explanation": "Goal Seek iterates the input cell while watching the formula inside Set cell converge on your target."
        }
      },
      {
        "id": "EXA_22",
        "title": "46. Bulletproof Data Entry: Data Validation Dropdowns & Input Rules",
        "duration": "15 min self-paced",
        "zeroAssumption": "Why spend hours cleaning `\"Lagoss\"`, `\"ABUJA \"`, and `\"N/A\"` AFTER people submit messy sheets when you can **prevent dirty data at the front door** using **Data Validation**?!",
        "concept": "Select your data entry cells -> **`Data -> Data Validation`**:\n- **Dropdown List:** Allow `List` -> Source `=$I$5:$I$8` (or `=$I$5#` from a `UNIQUE` list!) -> users pick strictly `\"Lagos\"`, `\"Abuja\"`, `\"Enugu\"`, or `\"Port Harcourt\"` from a clean dropdown menu \u2014 zero typos ever again!\n- **Numeric Guardrails:** Allow `Decimal` -> `greater than 0` so nobody can accidentally enter a negative `-50000` price!\n- **Custom Formula Rules:** Allow `Custom` -> `=COUNTIF($A$2:$A$500, A2)=1` blocks duplicate Order IDs the exact second someone tries to type one!",
        "whyItMatters": "Preventing typos before they enter a spreadsheet saves teams hours of cleanup and protects downstream SQL/Power BI pipelines.",
        "workedExample": {
          "title": "Halima Stopping Branch Typos Across 15 Regional Clerks",
          "scenario": "Fifteen store clerks submit weekly inventory Excel sheets. Every week Halima found 10 different spellings of `\"Port Harcourt\"` (`PH`, `P/H`, `Portharcourt`, `Port-Harcourt`).",
          "walkthrough": "1. Halima puts the 4 official branch names on a `Lists` tab (`A2:A5`).\n2. On the entry sheet, she selects the `Branch` column -> `Data -> Data Validation -> Allow: List -> Source: =Lists!$A$2:$A$5`.\n3. On the `Error Alert` tab, she writes: `\"Please choose an official branch from the dropdown menu.\"`",
          "result": "Spelling typos drop from 10+ per week to **ZERO** overnight \u2014 every sheet merges cleanly on the first try!"
        },
        "glossary": [
          {
            "term": "Data Validation Dropdown",
            "meaning": "Restricts a cell to a controlled list of valid choices so typos cannot enter the workbook."
          },
          {
            "term": "Duplicate-Blocking Validation",
            "meaning": "Custom validation rule `=COUNTIF($A$2:$A$500, A2)=1` rejects duplicate IDs immediately upon entry."
          }
        ],
        "steps": [
          {
            "title": "Create a Branch Dropdown List",
            "detail": "Select target cells -> `Data -> Data Validation -> Allow: List` -> point Source to your clean list range.",
            "result": "Clean dropdown arrow appears on every entry cell!"
          },
          {
            "title": "Block Negative Prices & Future Typo Dates",
            "detail": "Add Decimal `> 0` validation on Price/Units columns with a friendly custom Error Alert message.",
            "result": "Catches human slip-ups the instant they happen."
          },
          {
            "title": "Prevent Duplicate Order IDs Live",
            "detail": "Select `A2:A500` -> Data Validation -> `Custom` -> `=COUNTIF($A$2:$A$500, A2)=1`.",
            "result": "Blocks double-entered invoices immediately!"
          }
        ],
        "code": "// Custom Data Validation Formulas:\nBlock Duplicates : =COUNTIF($A$2:$A$500, A2)=1\nPositive Only    : Allow Whole Number / Decimal > 0\nClean Dropdown   : Allow List -> Source: =Lists!$A$2:$A$5",
        "breakdown": [
          "Remember: Data Validation stops bad TYPING, though pasting over a cell can bypass it \u2014 run `Data Validation -> Circle Invalid Data` to audit pasted sheets instantly!"
        ],
        "proTip": "Point your Dropdown Source to `=Lists!$A$2#` (a `SORT(UNIQUE(...))` range) so dropdown lists auto-expand automatically!",
        "commonMistake": "Typing dropdown options manually with commas inside Data Validation when you have 15 items \u2014 store them on a clean `Lists` tab so editing is effortless!",
        "practiceTask": "Add a Branch Dropdown (`Lagos, Abuja, Enugu, Port Harcourt`) and a `> 0` Revenue guardrail to a copy of `Excel_Advanced_Analytics_Workbook.xlsx`.",
        "quizzes": [
          {
            "q": "How does Data Validation prevent 10 different misspellings of \"Port Harcourt\" in a shared template?",
            "options": [
              "By restricting the Branch column to an official Dropdown List (`Allow: List`)",
              "By running TRIM automatically on save",
              "By turning on Dark Mode",
              "By deleting Column B"
            ],
            "correctIndex": 0,
            "explanation": "Dropdown lists ensure uniform spelling from the moment a clerk enters a record."
          },
          {
            "q": "Which Custom Data Validation formula blocks someone from typing a duplicate Order ID in `A2:A500`?",
            "options": [
              "=COUNTIF($A$2:$A$500, A2)=1",
              "=SUM($A$2:$A$500)=1",
              "=MAX(A2)=1",
              "=TRIM(A2)"
            ],
            "correctIndex": 0,
            "explanation": "If an ID already exists, COUNTIF becomes 2 (fails `=1`) and Excel rejects the duplicate entry."
          },
          {
            "q": "A colleague pasted messy text directly over your validated cells, bypassing the dropdown alert. How do you spot every bad cell in 2 clicks?",
            "options": [
              "Data -> Data Validation dropdown -> Circle Invalid Data",
              "Ctrl + P",
              "View -> Gridlines",
              "Home -> Bold"
            ],
            "correctIndex": 0,
            "explanation": "Circle Invalid Data draws bright red ovals around every cell violating your validation rules."
          },
          {
            "q": "Where is the cleanest place to store a 20-item dropdown list source?",
            "options": [
              "On a dedicated `Lists` tab referenced as `=Lists!$A$2:$A$21`",
              "Typed manually inside the tiny Source box",
              "Hidden inside a chart title",
              "On Row 1,000,000"
            ],
            "correctIndex": 0,
            "explanation": "A dedicated Lists tab is easy to inspect, sort, and update cleanly."
          }
        ],
        "quiz": {
          "q": "How does Data Validation prevent 10 different misspellings of \"Port Harcourt\" in a shared template?",
          "options": [
            "By restricting the Branch column to an official Dropdown List (`Allow: List`)",
            "By running TRIM automatically on save",
            "By turning on Dark Mode",
            "By deleting Column B"
          ],
          "correctIndex": 0,
          "explanation": "Dropdown lists ensure uniform spelling from the moment a clerk enters a record."
        }
      },
      {
        "id": "EXA_23",
        "title": "47. Financial & Forecasting Functions (`PMT`, `NPV`, `FORECAST.LINEAR`)",
        "duration": "16 min self-paced",
        "zeroAssumption": "Excel was born in corporate finance \u2014 knowing 3 executive functions (**`PMT`** for loan repayments, **`NPV`** for project investment value, and **`FORECAST.LINEAR`** for trend projection) makes you valuable in finance, banking, consulting, and operations!",
        "concept": "- **Monthly Loan Repayment (`PMT`):** `=PMT(annual_rate / 12, years * 12, -loan_amount)` \u2014 ALWAYS match rate and periods to the exact same time unit (monthly rate `/12` with monthly payments `*12`!).\n- **Net Present Value (`NPV`):** `=NPV(discount_rate, cash_flows_yr1_to_yrN) - initial_investment` \u2014 if NPV > 0, the project creates positive financial value!\n- **Linear Trend Forecast (`FORECAST.LINEAR`):** `=FORECAST.LINEAR(next_month_num, known_revenues, known_month_nums)` \u2014 projects next quarter's revenue using exact Ordinary Least Squares regression!",
        "whyItMatters": "Whether evaluating a \u20a650M equipment loan or projecting Q1 revenue, these 3 functions deliver CFO-trusted numbers.",
        "workedExample": {
          "title": "Olu Checking a \u20a612,000,000 Delivery Van Loan Before Signing",
          "scenario": "A bank offers Olu a \u20a612,000,000 van loan at **24% annual interest** over **3 years (36 months)**. Can his monthly cash flow afford the repayment?",
          "walkthrough": "1. Monthly rate = `24% / 12` (`2%` per month); Periods = `3 * 12` (`36` months).\n2. Olu writes: `=PMT(0.24/12, 36, -12000000)` (negative `-12000000` makes the monthly output display as a clean positive Naira figure!).\n3. Excel returns **`\u20a6470,794 / month`** \u2014 Olu compares it against his \u20a6850k monthly delivery profit and confirms he can repay comfortably!",
          "result": "Olu makes a \u20a612M borrowing decision backed by exact amortization math instead of rough guesses."
        },
        "glossary": [
          {
            "term": "PMT(rate, nper, pv)",
            "meaning": "Calculates fixed periodic loan repayment; always align rate and periods (e.g. monthly `/12` & `*12`)."
          },
          {
            "term": "NPV(rate, values) - Cost",
            "meaning": "Discounts future project cash flows back to today's Naira value \u2014 subtract Year-0 initial cost OUTSIDE `NPV()`!"
          },
          {
            "term": "FORECAST.LINEAR(x, known_y, known_x)",
            "meaning": "Projects future values along the best-fit straight regression line."
          }
        ],
        "steps": [
          {
            "title": "Verify monthly rate/period alignment in PMT",
            "detail": "Write `=PMT(0.24/12, 36, -12000000)` \u2014 notice passing annual `0.24` with `36` months would calculate 24% PER MONTH (wrong!).",
            "result": "Exact \u20a6470,794/month repayment."
          },
          {
            "title": "Compute Project NPV Properly",
            "detail": "Put Year 1\u20133 cash flows inside `NPV(0.15, C3:C5)` and subtract Year 0 initial investment (`- C2`) OUTSIDE `NPV()`.",
            "result": "Passes every finance analyst technical test!"
          },
          {
            "title": "Project Month 13 Revenue with FORECAST.LINEAR",
            "detail": "Run `=FORECAST.LINEAR(13, B2:B13, A2:A13)` on 12 months of sales.",
            "result": "Instant data-backed next-month budget baseline."
          }
        ],
        "code": "=PMT(0.24/12, 3*12, -12000000)                  // Monthly loan payment (\u20a6470,794)\n=NPV(0.15, C3:C5) - C2                          // True NPV (Year-0 cost outside!)\n=FORECAST.LINEAR(13, B2:B13, A2:A13)            // Month 13 trend projection",
        "breakdown": [
          "Classic finance interview trap: Excel's `NPV()` assumes the 1st cash flow happens at the END of Year 1 \u2014 so NEVER put Year-0 Initial Cost inside `NPV()`; subtract it outside!"
        ],
        "proTip": "Want to check the Internal Rate of Return (percentage return on an investment)? Use `=IRR(C2:C5)` where `C2` is negative `-initial_cost` and `C3:C5` are positive cash inflows!",
        "commonMistake": "Passing an annual interest rate (`24%`) directly into `PMT(0.24, 36, -12000000)` without dividing by `12` \u2014 overstates the monthly payment by 6\u00d7!",
        "practiceTask": "Calculate monthly payments for a \u20a65,000,000 loan at 18% annual rate over 24 months using `=PMT(0.18/12, 24, -5000000)`.",
        "quizzes": [
          {
            "q": "When calculating a MONTHLY loan payment on a 3-year loan at 24% annual interest, what must you enter for `rate` and `nper` in `PMT()`?",
            "options": [
              "rate = 24%/12 (2%) and nper = 3*12 (36)",
              "rate = 24% and nper = 36",
              "rate = 24% and nper = 3",
              "rate = 24%*12 and nper = 3"
            ],
            "correctIndex": 0,
            "explanation": "Rate and number of periods must always use the exact same time unit (monthly)."
          },
          {
            "q": "Why should Year-0 Initial Investment be subtracted OUTSIDE Excel's `NPV(rate, yr1:yrN)` function?",
            "options": [
              "Because Excel's NPV() automatically discounts its very first argument by 1 full period (Year 1)",
              "Excel bans negative numbers in NPV",
              "NPV adds initial cost twice",
              "Year 0 has no Naira value"
            ],
            "correctIndex": 0,
            "explanation": "Excel NPV starts discounting from Period 1, so Year 0 cash outflow belongs outside NPV()."
          },
          {
            "q": "Why did Olu pass `-12000000` (negative) as the `pv` argument inside `PMT()`?",
            "options": [
              "So the monthly repayment outputs as a clean positive number instead of negative red text",
              "To reduce interest to zero",
              "Because loans cannot be positive",
              "Excel requires all 3 arguments negative"
            ],
            "correctIndex": 0,
            "explanation": "Cash-flow sign convention: opposite signs on pv and payment return a readable positive installment."
          },
          {
            "q": "What does `FORECAST.LINEAR(13, B2:B13, A2:A13)` compute?",
            "options": [
              "The predicted Month 13 value along the best-fitting linear regression line of Months 1\u201312",
              "The average of Months 1\u201313",
              "The maximum of B2:B13",
              "A random number"
            ],
            "correctIndex": 0,
            "explanation": "FORECAST.LINEAR uses Ordinary Least Squares regression to project future points."
          }
        ],
        "quiz": {
          "q": "When calculating a MONTHLY loan payment on a 3-year loan at 24% annual interest, what must you enter for `rate` and `nper` in `PMT()`?",
          "options": [
            "rate = 24%/12 (2%) and nper = 3*12 (36)",
            "rate = 24% and nper = 36",
            "rate = 24% and nper = 3",
            "rate = 24%*12 and nper = 3"
          ],
          "correctIndex": 0,
          "explanation": "Rate and number of periods must always use the exact same time unit (monthly)."
        }
      },
      {
        "id": "EXA_24",
        "title": "48. Advanced Capstone: Executive Financial & Multi-Branch Analytics Model",
        "duration": "30 min capstone project",
        "zeroAssumption": "Congratulations on reaching Lesson 48 \u2014 the finish line of **Excel Advanced & Analytics**! You now command the complete global analyst toolkit: `SUMIFS`/`COUNTIFS`/`SUMPRODUCT`, `VLOOKUP` debugging, `INDEX/MATCH`, modern `XLOOKUP`, Dynamic Arrays (`SORT`, `UNIQUE`, `FILTER`, `LET`, `TAKE`), **Power Query** Folder/Unpivot/Merge ETL, **Data Model PivotTables** with true Calculated Fields, **Goal Seek**, **Data Validation**, and **Financial Modeling**!",
        "concept": "Your **Advanced Capstone Deliverable** brings Modules 7\u201312 together inside `Excel_Advanced_Analytics_Workbook.xlsx` into an interview-ready corporate workbook:\n1. Clean structured Excel Table (`tbl_Sales`) protected with Data Validation dropdowns.\n2. 2D Branch \u00d7 Quarter `SUMIFS` Matrix + `XLOOKUP`/`INDEX-MATCH` Lookup Card + `SORT(UNIQUE(...))` / `FILTER` live exception block.\n3. Tabular PivotTable with a `True_Margin_%` Calculated Field + Goal Seek target scenario + 3 crisp executive takeaways!",
        "whyItMatters": "Walking into any data analyst, business intelligence, or finance interview globally with this clean multi-layered Excel model proves you can hold your own anywhere in the world.",
        "workedExample": {
          "title": "Your Global Interview Case-Study Deliverable",
          "scenario": "Top firms (KPMG, PwC, Paystack, Flutterwave, UK/US remote analytics teams) routinely send a 45-minute Excel case study before final interviews: \"Clean this multi-branch sales dataset, build a dynamic Branch \u00d7 Quarter model, calculate true weighted margins, and give 3 actionable recommendations.\"",
          "walkthrough": "1. Audit & clean via Power Query / `Ctrl+T` (`tbl_Sales`), verify zero duplicates & clean Margin % (`IFERROR`).\n2. Build Branch \u00d7 Quarter `SUMIFS` summary, `XLOOKUP` Rep Lookup card, and a Tabular PivotTable with `True_Margin_%` Calculated Field.\n3. Run `Ctrl + ~` (Formula Audit) and `Ctrl + P` (1-Page Landscape Print Preview), then write 3 concise executive insight bullets!",
          "result": "You deliver a spotless, dynamic model ready for Capstone Rubric review and your verified Excel Advanced & Analytics Certificate!"
        },
        "glossary": [
          {
            "term": "Advanced Capstone Model",
            "meaning": "A multi-layer corporate `.xlsx` workbook showcasing SUMIFS, XLOOKUP/INDEX-MATCH, Dynamic Arrays/Power Query, PivotTables, and executive insights."
          }
        ],
        "steps": [
          {
            "title": "Download `Excel_Advanced_Analytics_Workbook.xlsx`",
            "detail": "Inspect the starter regional sales data, live `SUMIFS` summary, and native bar chart.",
            "result": "Ready-to-extend Capstone foundation."
          },
          {
            "title": "Add Your Lookup Card, PivotTable & Calculated Field",
            "detail": "Build an `XLOOKUP` Rep lookup card + Tabular PivotTable with `True_Margin_%` Calculated Field and Data Validation dropdown.",
            "result": "Complete Advanced skill demonstration."
          },
          {
            "title": "Complete Knowledge Checks & Submit via Capstone Rubric",
            "detail": "Pass all 4 Knowledge Check questions below, review the 100-point Capstone Rubric in the top bar, and submit via Claim Certificate!",
            "result": "Your verified Excel Advanced & Analytics credential is ready!"
          }
        ],
        "code": "// Advanced Capstone Quality Audit:\n1. Zero hardcoded totals (verify with Ctrl + ~)\n2. Zero #REF!, #DIV/0!, #N/A, or #SPILL! errors anywhere\n3. True Weighted Margin % via Calculated Field or SUM(Profit)/SUM(Rev)\n4. Clean 1-Page Landscape PDF Preview (Ctrl + P) + 3 Executive Takeaways",
        "breakdown": [
          "Review the 100-point rubric via \"Capstone Rubric\" in the top bar before submitting!"
        ],
        "proTip": "Save a short 3-bullet \"Executive Insights\" summary box right at the top of your summary tab \u2014 hiring managers read your business judgment first, then inspect your formulas!",
        "commonMistake": "Averaging row-level Margin % instead of true weighted margin, or leaving broken `#DIV/0!` errors on empty quarters.",
        "practiceTask": "Complete the 4 Knowledge Check questions below, verify your Advanced Capstone workbook, and click Capstone Rubric in the top toolbar.",
        "quizzes": [
          {
            "q": "In a global Excel technical case study, what is the #1 way to prove your model has zero hardcoded numbers?",
            "options": [
              "Audit with Ctrl + ~ (Show Formulas) and verify every KPI updates live when raw inputs change",
              "Turn all cells yellow",
              "Save as .csv",
              "Delete the formulas"
            ],
            "correctIndex": 0,
            "explanation": "Reviewers routinely change 1 input cell to test whether every KPI and chart recalculates dynamically."
          },
          {
            "q": "When summarizing 1.5 million raw CSV rows for an executive PivotTable, what is the cleanest Excel architecture?",
            "options": [
              "Power Query -> Close & Load To: Only Create Connection + Add to Data Model -> PivotTable",
              "Double-click the CSV directly on Sheet1",
              "Copy-paste 500k rows manually across 3 sheets",
              "Use 1.5 million VLOOKUP formulas"
            ],
            "correctIndex": 0,
            "explanation": "Power Query + Data Model compresses millions of rows cleanly without hitting the 1,048,576 sheet limit."
          },
          {
            "q": "Which formula cleanly computes Lagos Q3 Revenue across an Excel Table `tbl_Sales`?",
            "options": [
              "=SUMIFS(tbl_Sales[Revenue_NGN], tbl_Sales[Branch], \"Lagos\", tbl_Sales[Quarter], \"Q3\")",
              "=VLOOKUP(\"Lagos\", tbl_Sales, 5, TRUE)",
              "=AVERAGE(\"Lagos\")",
              "=LEFT(tbl_Sales, 3)"
            ],
            "correctIndex": 0,
            "explanation": "SUMIFS with Structured Table references is clean, readable, and auto-expands with new rows."
          },
          {
            "q": "How should you calculate Overall Company Profit Margin % on your Capstone Summary?",
            "options": [
              "SUM(Profit) / SUM(Revenue) (or a PivotTable Calculated Field), NEVER an average of row percentages",
              "AVERAGE(Margin_% column)",
              "MAX(Margin_% column)",
              "COUNT(Profit)"
            ],
            "correctIndex": 0,
            "explanation": "Always compute true weighted ratio-of-sums for accurate corporate profit margins."
          }
        ],
        "quiz": {
          "q": "In a global Excel technical case study, what is the #1 way to prove your model has zero hardcoded numbers?",
          "options": [
            "Audit with Ctrl + ~ (Show Formulas) and verify every KPI updates live when raw inputs change",
            "Turn all cells yellow",
            "Save as .csv",
            "Delete the formulas"
          ],
          "correctIndex": 0,
          "explanation": "Reviewers routinely change 1 input cell to test whether every KPI and chart recalculates dynamically."
        }
      }
    ]
  }
];





  // === GRANULAR DEPTH CONCEPT EXPANSION (ALL 48 LESSONS) ===
  const BEG_DEPTH = {
  "mod1": "Take a quiet minute to picture how Excel actually thinks under the hood. Every single white rectangle on your screen has a permanent street address (like B4 or D12), and Excel remembers what sits inside that address at all times. When you type a plain number like 3200, Excel stores a static value. The second you start with an equals sign (=), Excel switches into live calculator mode: it watches the referenced cells continuously and recalculates your answer automatically whenever prices, quantities, or customer orders change — which is why real businesses rely on live spreadsheets instead of pocket calculators.",
  "mod2": "One of the biggest secrets that separates calm, confident Excel users from frustrated beginners is understanding the wall between a cell's raw stored value and its visual costume (formatting). Underneath the surface, ₦45,000 is simply the clean number 45000, 25% is the decimal 0.25, and 14-Mar-2026 is a sequential calendar count. Applying clean number formatting makes your workbook look sharp for managers and investors while leaving the real math 100% pure so SUM, AVERAGE, and charts never break with mysterious #VALUE! errors.",
  "mod3": "Think of formulas as tiny permanent assistants working inside your sheet around the clock. When you combine range functions (like SUM, AVERAGE, MIN, MAX, and COUNT) with deliberate cell locking ($A$1 via the F4 key), you write ONE clean formula at the top of a column and drag it across 500 or 5,000 rows in two seconds flat. Always double-click a copied formula near the bottom of your sheet to confirm its colored highlight boxes still point to the exact right cells — that 3-second habit catches 95% of spreadsheet errors before anyone else ever sees them.",
  "mod4": "Adding decision rules (IF, AND, OR, and Conditional Formatting) is the exact moment a spreadsheet stops being a passive ledger and starts acting like smart business software. Instead of manually scanning 400 invoice rows with tired eyes trying to spot overdue accounts or target-beating sales reps, you teach Excel the exact business threshold once. From that moment on, every new row evaluates itself in milliseconds, painting urgent exceptions red and celebrating wins green automatically without human bias or fatigue — and letting you build clear, consistent audit flags anyone on your team can trust.",
  "mod5": "Real workplace spreadsheets almost never arrive clean — they come straight from messy POS exports, web forms, and hurried teammates who leave trailing spaces, mixed capitalization, and duplicate orders everywhere. Cleaning text systematically with TRIM, PROPER, Remove Duplicates, and wrapping your raw range into an official Ctrl+T Excel Table transforms chaotic data into a structured database. Once your table is clean, sorting, filtering, and downstream PivotTables work reliably every single month with zero manual range adjustments.",
  "mod6": "Numbers sitting quietly inside rows rarely persuade busy decision-makers on their own — a clear visual chart turns an entire table of figures into an instant 3-second takeaway. By choosing the right 2D chart type for each business question (horizontal bars for rankings, smooth lines for monthly trends), stripping out noisy gridlines, writing an active headline title, and setting Landscape Fit-to-1-Page print scaling, your Beginners Excel work already looks polished enough for any executive meeting anywhere in the world."
};
  const ADV_DEPTH = {
  "mod7": "In real corporate analytics, stakeholders almost never ask for a single plain total — they ask layered, multi-condition questions like 'What was Paid revenue in Lagos for Q3 excluding refunded items?' Mastering multi-criteria aggregation (SUMIFS, COUNTIFS, AVERAGEIFS) along with wildcard patterns and date range boundaries lets you build fast, audit-ready summary tables directly on top of raw transaction tables. Always lock your criteria ranges cleanly and verify every pair of ranges has identical row counts so Excel never returns #VALUE! errors, even as new transactions arrive every week.",
  "mod8": "Every growing business splits information across multiple tables — orders live on one sheet, product unit costs on another, and regional manager targets on a third. Modern lookup engineering (XLOOKUP, INDEX/MATCH, and defensive IFERROR wrappers) connects those separate sheets dynamically without fragile column-counting or manual copy-paste. Always check for trailing spaces or text-vs-number ID mismatches whenever a lookup returns #N/A, and build explicit not-found messages so missing master-data records surface immediately for ops teams to fix.",
  "mod9": "PivotTables are the single highest-leverage productivity engine inside desktop Microsoft Excel, collapsing 100,000 raw sales transactions into executive cross-tabulations, Month-over-Month % growth, and weighted Calculated Fields in under 30 seconds. Understanding how Pivot Caches share memory, why ratios like Profit Margin % must be built as Calculated Fields rather than averaged row percentages, and how Slicers synchronize across multiple PivotTables equips you to deliver interactive analysis rivaling dedicated BI suites while keeping workbooks light, fast, and refreshable — giving you real analytical leverage in any corporate finance or operations role.",
  "mod10": "Power Query inside Excel is a genuine career game-changer: instead of repeating the same 25-minute manual CSV cleanup every Monday morning, you record your transformation steps once (Unpivot wide months, Trim/Clean text, Merge reference tables, enforce strict data types) into a self-replaying Applied Steps recipe. The moment next month's raw file lands in the folder, clicking Refresh All replays the entire pipeline deterministically with zero copy-paste mistakes, zero broken formulas, and full step-by-step auditability.",
  "mod11": "Modern Excel 365 Dynamic Arrays (FILTER, SORT, UNIQUE, SEQUENCE) plus LET and LAMBDA elevate your spreadsheet engineering from cell-by-cell dragging to clean, spill-aware functional programming. One single formula in cell A2 dynamically generates a live sorted Top-N table or distinct customer list that grows and shrinks automatically as underlying data changes — while LET caches intermediate calculations once for dramatic speed gains and crystal-clear readability on complex financial models, operational trackers, automated KPI sheets, and multi-region executive dashboards without ever duplicating helper columns.",
  "mod12": "Senior analysts are trusted with major financial and operational decisions not because they memorize obscure tricks, but because their models are transparent, stress-tested, and audit-proof. Combining Scenario/Sensitivity Analysis (Data Tables, Goal Seek), strict 3-Layer separation (Inputs -> Engine -> Executive Summary), Ctrl+~ formula audits, and clean visual storytelling ensures any hiring manager or CFO anywhere in the world can change one assumption cell and watch your entire model respond accurately with zero hardcoded shortcuts, zero hidden errors, and total executive clarity."
};
  CURRICULUM.forEach(function (mod) {
    const extra = mod.track === 'advanced' ? ADV_DEPTH[mod.modKey] : BEG_DEPTH[mod.modKey];
    (mod.lessons || []).forEach(function (l) {
      if (extra && String(l.concept || '').indexOf(extra.slice(0, 40)) === -1) {
        l.concept = String(l.concept || '') + '\n\n' + extra;
      }
    });
  });


  // === MODULE EXPANSION, ONLINE RESOURCES & END-OF-MODULE EXAMS ===
  const EXCEL_EXTRA_LESSONS = {
  "mod2": [
    {
      "id": "EXB_25",
      "title": "25. Mastering Dates & Time Calculations (DATEDIF, NETWORKDAYS & EOMONTH)",
      "duration": "18 min self-paced",
      "zeroAssumption": "Never done date math in Excel before? Here is the secret: Excel stores every date as a simple whole number counting days since January 1, 1900 (so subtracting two dates instantly tells you how many days passed between an invoice date and payment date!).",
      "concept": "Every HR, finance, and operations team constantly answers calendar questions: How many working days passed before a shipment arrived? When is the exact last day of next month for payroll cutoff? How many years has an employee worked at the company? If you count calendar days by hand on your desk calendar, one leap year or weekend throws your entire schedule off.\n\nExcel's three workhorse date functions make calendar math effortless: `=NETWORKDAYS(start_date, end_date, holidays)` counts strictly Monday-to-Friday business days while automatically skipping weekends and public holidays; `=EOMONTH(start_date, 0)` jumps cleanly to the exact final day of any month (handling 28, 29, 30, and 31 automatically!); and `=DATEDIF(start_date, TODAY(), \"Y\")` computes exact completed years of service or age cleanly.\n\nAlways verify that dates sit right-aligned in your cells — if a date hugs the left edge, Excel thinks it is plain text and date subtraction will throw `#VALUE!` until you fix it with Data -> Text to Columns!",
      "workedExample": {
        "title": "Kemi Automates Supplier Delivery SLA Tracking With NETWORKDAYS",
        "scenario": "Kemi managed warehouse receiving in Apapa. Suppliers promised delivery within 5 working days, but subtracting `Delivered - Ordered` counted Saturdays and Sundays and falsely penalized reliable vendors.",
        "walkthrough": "Kemi replaced `=D2-C2` with `=NETWORKDAYS(C2, D2, Holidays!$A$2:$A$12)` and added `=EOMONTH(C2, 0)` to group every shipment into its exact accounting month-end.",
        "result": "Vendor scorecards became 100% fair and accurate overnight, ending monthly SLA disputes with three major logistics partners."
      },
      "glossary": [
        {
          "term": "Serial Date Number",
          "meaning": "Excel's hidden integer count of days since Jan 1, 1900 (e.g., `46095`), which allows instant subtraction and sorting."
        },
        {
          "term": "NETWORKDAYS",
          "meaning": "Counts strictly Monday–Friday working days between two dates, optionally excluding a custom list of public holidays."
        },
        {
          "term": "EOMONTH(date, months)",
          "meaning": "Returns the exact last calendar day of the month `months` ahead (use `0` for current month-end, `1` for next month-end)."
        }
      ],
      "steps": [
        {
          "title": "Enter two true Excel dates in ISO format",
          "detail": "Type `2026-03-02` in `A2` (Order Date) and `2026-03-11` in `B2` (Delivery Date). Confirm both align to the right.",
          "result": "Excel recognizes both cells as true numeric dates."
        },
        {
          "title": "Calculate business working days with NETWORKDAYS",
          "detail": "In `C2`, type `=NETWORKDAYS(A2, B2)` and press Enter.",
          "result": "Excel returns `8` working days (automatically excluding Saturday and Sunday!)."
        },
        {
          "title": "Find exact month-end cutoff with EOMONTH",
          "detail": "In `D2`, type `=EOMONTH(A2, 0)` and format as Short Date.",
          "result": "Excel displays `2026-03-31` automatically without guessing 30 vs 31 days."
        }
      ],
      "excelSteps": [
        {
          "title": "Enter two true Excel dates in ISO format",
          "detail": "Type `2026-03-02` in `A2` (Order Date) and `2026-03-11` in `B2` (Delivery Date). Confirm both align to the right.",
          "result": "Excel recognizes both cells as true numeric dates."
        },
        {
          "title": "Calculate business working days with NETWORKDAYS",
          "detail": "In `C2`, type `=NETWORKDAYS(A2, B2)` and press Enter.",
          "result": "Excel returns `8` working days (automatically excluding Saturday and Sunday!)."
        },
        {
          "title": "Find exact month-end cutoff with EOMONTH",
          "detail": "In `D2`, type `=EOMONTH(A2, 0)` and format as Short Date.",
          "result": "Excel displays `2026-03-31` automatically without guessing 30 vs 31 days."
        }
      ],
      "formula": "=NETWORKDAYS(A2, B2, Holidays!$A$2:$A$10)\n=EOMONTH(A2, 0)\n=DATEDIF(A2, TODAY(), \"Y\")",
      "code": "=NETWORKDAYS(A2, B2, Holidays!$A$2:$A$10)\n=EOMONTH(A2, 0)\n=DATEDIF(A2, TODAY(), \"Y\")",
      "breakdown": [
        "`NETWORKDAYS(start, end, [holidays])` counts Monday–Friday business days and skips listed public holidays.",
        "`EOMONTH(date, 0)` snaps cleanly to the final day of that exact month — essential for monthly payroll & accounting close.",
        "`DATEDIF(start, end, \"Y\")` returns full completed years (use `\"M\"` for months or `\"D\"` for days)."
      ],
      "formulaBreakdown": [
        "`NETWORKDAYS(start, end, [holidays])` counts Monday–Friday business days and skips listed public holidays.",
        "`EOMONTH(date, 0)` snaps cleanly to the final day of that exact month — essential for monthly payroll & accounting close.",
        "`DATEDIF(start, end, \"Y\")` returns full completed years (use `\"M\"` for months or `\"D\"` for days)."
      ],
      "proTip": "Store your country's public holidays in a clean named Excel Table `tbl_Holidays` once and pass it as the 3rd argument of `NETWORKDAYS` across every HR and ops tracker.",
      "commonMistake": "Typing dates as `'14.03.2026'` with dots instead of slashes or hyphens — Excel stores dotted dates as plain text strings, causing `#VALUE!` in every date formula.",
      "practiceTask": "Enter your birthday in cell `A2` of Excel and write `=DATEDIF(A2, TODAY(), \"Y\")` and `=EOMONTH(TODAY(), 1)` to see your exact age and the last day of next month.",
      "quizzes": [
        {
          "q": "Which Excel function counts strictly Monday–Friday working days between two dates while skipping weekends and listed public holidays?",
          "options": [
            "`=NETWORKDAYS(start_date, end_date, holidays)`",
            "`=SUM(start_date, end_date)`",
            "`=COUNT(start_date:end_date)`",
            "`=LEFT(start_date, 5)`"
          ],
          "correctIndex": 0,
          "explanation": "`NETWORKDAYS` excludes Saturdays, Sundays, and any holiday range you supply."
        },
        {
          "q": "What does `=EOMONTH(DATE(2026,2,10), 0)` return?",
          "options": [
            "`2026-02-28` (exact last day of February 2026)",
            "`2026-02-01`",
            "`2026-03-10`",
            "`28` as plain text"
          ],
          "correctIndex": 0,
          "explanation": "`EOMONTH(date, 0)` always lands cleanly on the final day of the same month, automatically handling leap years too."
        },
        {
          "q": "You subtract `=B2-A2` on two dates and Excel displays `1900-01-09` instead of the number `9`! What simple fix displays `9`?",
          "options": [
            "Change the formula cell's Number Format from Date back to **General** or **Number**",
            "Delete both dates",
            "Multiply by 365",
            "Rewrite the formula with `SUM`"
          ],
          "correctIndex": 0,
          "explanation": "Excel often copies the Date format from `A2`/`B2` onto your answer cell — switching the result cell to General reveals `9` days immediately!"
        },
        {
          "q": "What does it usually mean if a date you typed sits aligned to the **LEFT** edge of an unformatted Excel cell?",
          "options": [
            "Excel stored it as plain TEXT instead of a true numeric date, so date math and sorting will break",
            "The date is in the future",
            "It is a leap year",
            "Excel locked the cell"
          ],
          "correctIndex": 0,
          "explanation": "True Excel dates are numbers under the hood and align right by default; left-aligned dates are text traps!"
        }
      ],
      "quiz": {
        "q": "Which Excel function counts strictly Monday–Friday working days between two dates while skipping weekends and listed public holidays?",
        "options": [
          "`=NETWORKDAYS(start_date, end_date, holidays)`",
          "`=SUM(start_date, end_date)`",
          "`=COUNT(start_date:end_date)`",
          "`=LEFT(start_date, 5)`"
        ],
        "correctIndex": 0,
        "explanation": "`NETWORKDAYS` excludes Saturdays, Sundays, and any holiday range you supply."
      }
    }
  ],
  "mod5": [
    {
      "id": "EXB_26",
      "title": "26. Preventing Messy Data Entry With Data Validation Dropdowns & Error Alerts",
      "duration": "16 min self-paced",
      "zeroAssumption": "Why spend hours cleaning typos like `'Lagoss'`, `'ABUJA '`, or negative prices AFTER people type them? **Data Validation** puts neat clickable dropdown menus and strict numeric guardrails directly onto input cells so dirty data can NEVER enter your sheet in the first place!",
      "concept": "Think about every shared company tracker you have ever seen: five teammates type `'Lagos'`, `'lagos'`, `'LAGOS State'`, `'Lags'`, and `'LG'` into the exact same Branch column — instantly breaking every `SUMIF`, `COUNTIF`, and PivotTable downstream! Cleaning messy entries after the fact is exhausting.\n\nExcel's built-in **Data Validation** (`Data -> Data Validation`) solves dirty data at the source in 15 seconds. You can restrict a Branch column strictly to a clean List (`Lagos, Abuja, Port Harcourt, Enugu` — or better yet, linked to a clean reference sheet range `=Lists!$A$2:$A$10`), restrict a Price column to `Decimal > 0`, and write a friendly **Error Alert** message that stops invalid typing with a clear helpful instruction.\n\nPair Data Validation with an official `Ctrl + T` Excel Table, and every brand-new row automatically inherits the exact same dropdown menus and safety guardrails forever!\n\nWhenever you share a workbook with teammates across branches, combining Data Validation dropdowns with a clear Input Message ('Pick an official branch from the list') removes all guesswork so even a brand-new intern enters spotless records on Day 1.",
      "workedExample": {
        "title": "Sadiq Cuts Branch Report Cleanup From 2 Hours to Zero Using Dropdown Validation",
        "scenario": "Eight store cashiers typed product categories by hand every evening, producing 19 different spellings for just 4 real categories.",
        "walkthrough": "Sadiq created a clean `Lists` tab holding the 4 official categories, applied Data -> Data Validation -> Allow: List pointing to `=Lists!$A$2:$A$5` on the entry table, and enabled a strict Stop alert.",
        "result": "Misspelled categories dropped to literally zero overnight, and PivotTables reconciled cleanly on the very first click every morning."
      },
      "glossary": [
        {
          "term": "Data Validation",
          "meaning": "Excel rules (`Data -> Data Validation`) that restrict what values or dropdown choices a user is legally allowed to enter into a cell."
        },
        {
          "term": "Stop Error Alert",
          "meaning": "The strictest alert mode — blocks invalid entries completely until the user picks a valid option or fixes the number."
        },
        {
          "term": "Input Message",
          "meaning": "A small floating helper tooltip that pops up gently when a teammate clicks inside an input cell."
        }
      ],
      "steps": [
        {
          "title": "Create a clean lookup list for your dropdown",
          "detail": "In cells `G2:G5`, type `Lagos`, `Abuja`, `Port Harcourt`, `Enugu` (one per cell).",
          "result": "A centralized, easy-to-edit master list of valid branches."
        },
        {
          "title": "Apply Data Validation List to Column E",
          "detail": "Select `E2:E20` -> click the `Data` tab -> `Data Validation` -> Allow: `List` -> Source: `=$G$2:$G$5` -> OK.",
          "result": "Clicking any cell in `E2:E20` now shows a crisp dropdown arrow with the 4 clean branch names!"
        },
        {
          "title": "Add a friendly Stop Error Alert",
          "detail": "Reopen Data Validation -> click the `Error Alert` tab -> Style: `Stop` -> Title: `Invalid Branch` -> Message: `Please pick an official branch from the dropdown menu.`",
          "result": "Typing `'Lagoss'` triggers a clear block popup instead of corrupting your dataset."
        }
      ],
      "excelSteps": [
        {
          "title": "Create a clean lookup list for your dropdown",
          "detail": "In cells `G2:G5`, type `Lagos`, `Abuja`, `Port Harcourt`, `Enugu` (one per cell).",
          "result": "A centralized, easy-to-edit master list of valid branches."
        },
        {
          "title": "Apply Data Validation List to Column E",
          "detail": "Select `E2:E20` -> click the `Data` tab -> `Data Validation` -> Allow: `List` -> Source: `=$G$2:$G$5` -> OK.",
          "result": "Clicking any cell in `E2:E20` now shows a crisp dropdown arrow with the 4 clean branch names!"
        },
        {
          "title": "Add a friendly Stop Error Alert",
          "detail": "Reopen Data Validation -> click the `Error Alert` tab -> Style: `Stop` -> Title: `Invalid Branch` -> Message: `Please pick an official branch from the dropdown menu.`",
          "result": "Typing `'Lagoss'` triggers a clear block popup instead of corrupting your dataset."
        }
      ],
      "formula": "Data -> Data Validation -> Allow: List -> Source: =Lists!$A$2:$A$5\nData -> Data Validation -> Allow: Decimal -> Data: greater than -> Minimum: 0",
      "code": "Data -> Data Validation -> Allow: List -> Source: =Lists!$A$2:$A$5\nData -> Data Validation -> Allow: Decimal -> Data: greater than -> Minimum: 0",
      "breakdown": [
        "Linking Source to a dedicated cell range (`=Lists!$A$2:$A$5`) lets you update dropdown options in one spot without re-editing validation rules.",
        "Adding a `Decimal > 0` guardrail on Unit Price makes accidental negative prices impossible.",
        "Using `Ctrl + T` makes new table rows inherit your Data Validation rules automatically."
      ],
      "formulaBreakdown": [
        "Linking Source to a dedicated cell range (`=Lists!$A$2:$A$5`) lets you update dropdown options in one spot without re-editing validation rules.",
        "Adding a `Decimal > 0` guardrail on Unit Price makes accidental negative prices impossible.",
        "Using `Ctrl + T` makes new table rows inherit your Data Validation rules automatically."
      ],
      "proTip": "For huge shared workbooks, point your Data Validation List to a Named Range referencing a `Ctrl + T` Table column so adding a brand-new branch updates every dropdown automatically!",
      "commonMistake": "Typing comma-separated lists directly inside the Source box for long 30-item lists — maintain them in a clean `Lists` sheet instead so they are easy to sort and audit.",
      "practiceTask": "Open your Beginners Practice Workbook, add a Branch dropdown validation on Column E, and test typing an invalid city name to see your Stop alert block it cleanly.",
      "quizzes": [
        {
          "q": "What is the main workplace benefit of applying **Data Validation dropdowns** to shared Excel entry sheets?",
          "options": [
            "It blocks typos and inconsistent spellings BEFORE dirty data ever enters the sheet, keeping SUMIFS and PivotTables 100% accurate",
            "It automatically emails the workbook every morning",
            "It hides formulas with passwords",
            "It converts numbers into pie charts"
          ],
          "correctIndex": 0,
          "explanation": "Preventing dirty data at entry is 10× faster and safer than cleaning typos later."
        },
        {
          "q": "Which Data Validation **Error Alert Style** strictly PREVENTS the user from entering an invalid value?",
          "options": [
            "`Stop` (blocks invalid entry completely)",
            "`Information` (allows invalid entry after clicking OK)",
            "`Warning` (allows invalid entry if user clicks Yes)",
            "No alert"
          ],
          "correctIndex": 0,
          "explanation": "Only `Stop` enforces strict data integrity; `Warning` and `Information` still permit overrides."
        },
        {
          "q": "Why is referencing a cell range like `=Lists!$A$2:$A$6` better than typing `Lagos,Abuja,Kano` manually inside Data Validation Source?",
          "options": [
            "You can easily add, sort, or edit approved choices on the `Lists` tab in one spot without hunting through Data Validation popups",
            "Excel forbids typing commas",
            "Cell ranges turn text bold automatically",
            "Manual lists only hold 2 items"
          ],
          "correctIndex": 0,
          "explanation": "Range-backed lists are cleaner, maintainable, and scalable across large teams."
        },
        {
          "q": "Does adding a new Data Validation rule automatically delete bad values that were ALREADY typed into the sheet earlier?",
          "options": [
            "No — click `Data -> Data Validation -> Circle Invalid Data` to visually flag pre-existing bad cells so you can fix them!",
            "Yes, Excel erases them immediately",
            "Excel turns the whole sheet red",
            "Yes, Excel replaces them with zero"
          ],
          "correctIndex": 0,
          "explanation": "'Circle Invalid Data' instantly draws red ovals around pre-existing rule violations so you can audit legacy sheets fast."
        }
      ],
      "quiz": {
        "q": "What is the main workplace benefit of applying **Data Validation dropdowns** to shared Excel entry sheets?",
        "options": [
          "It blocks typos and inconsistent spellings BEFORE dirty data ever enters the sheet, keeping SUMIFS and PivotTables 100% accurate",
          "It automatically emails the workbook every morning",
          "It hides formulas with passwords",
          "It converts numbers into pie charts"
        ],
        "correctIndex": 0,
        "explanation": "Preventing dirty data at entry is 10× faster and safer than cleaning typos later."
      }
    }
  ],
  "mod6": [
    {
      "id": "EXB_27",
      "title": "27. Workplace Keyboard Speed Drills & Pro Navigation Shortcuts",
      "duration": "14 min self-paced",
      "zeroAssumption": "Ever watched a senior analyst fly across a 10,000-row Excel sheet in 5 seconds without touching their mouse? They aren't wizards — they just use **8 everyday keyboard shortcuts** that literally double your speed at work!",
      "concept": "Clicking and dragging a scrollbar down 8,000 rows wastes hours every single week and causes tired wrists and selection mistakes. Building muscle memory for Excel's core 8 shortcuts immediately makes you faster, calmer, and noticeably senior during live interviews or screen-shares.\n\nMemorize these 8 high-leverage moves in pairs: `Ctrl + Arrow` jumps cleanly to the edge of a data block; add `Shift` (`Ctrl + Shift + Arrow`) to SELECT the entire column instantly! `Ctrl + Shift + L` toggles Filter arrows on and off in half a second; `Alt + =` writes an instant `=SUM()` formula automatically; `Ctrl + ;` stamps today's fixed date; `Ctrl + ~` reveals every hidden formula across the whole worksheet for instant auditing; `F4` locks `$A$1` references (or repeats your last formatting action!); and `Ctrl + T` converts any range into a smart Excel Table.\n\nPractice just two shortcuts per day for four days — within one week, reaching for the mouse for basic navigation will feel slow!",
      "workedExample": {
        "title": "Dapo Cuts a 40-Minute Formatting & Audit Task to 6 Minutes Using 8 Shortcuts",
        "scenario": "During a live Excel skills test for an operations analyst role, candidates had 15 minutes to clean, sum, filter, and format a 4,500-row table.",
        "walkthrough": "Dapo used `Ctrl + Shift + Down` to select 4,500 rows instantly, `Ctrl + T` to build a table, `Alt + =` for instant totals, `Ctrl + Shift + 1` for comma number formatting, and `Ctrl + ~` for a 5-second formula audit.",
        "result": "He finished 4 minutes ahead of the clock with zero errors — the hiring manager specifically complimented his calm keyboard command."
      },
      "glossary": [
        {
          "term": "Ctrl + Shift + Arrow",
          "meaning": "Highlights from your active cell all the way to the last filled cell in that direction — selects 10,000 rows in 0.2 seconds."
        },
        {
          "term": "Alt + =",
          "meaning": "AutoSum shortcut — instantly writes `=SUM(...)` for the column or row right beside your cell."
        },
        {
          "term": "Ctrl + ~ (Tilde)",
          "meaning": "Toggles Show Formulas mode so every cell displays its underlying formula instead of the result for instant auditing."
        }
      ],
      "steps": [
        {
          "title": "Practice instant block jumping & selecting",
          "detail": "Click cell `A1` in your practice workbook. Press `Ctrl + Down Arrow` to jump to the bottom row, then `Ctrl + Up Arrow` to jump back. Now press `Ctrl + Shift + Down`.",
          "result": "The entire column highlights cleanly in a fraction of a second with zero mouse dragging."
        },
        {
          "title": "Drop an instant AutoSum with Alt + =",
          "detail": "Click the empty cell directly beneath your Revenue column and press `Alt + =`, then `Enter`.",
          "result": "Excel writes the exact `=SUM(D2:D...)` formula automatically!"
        },
        {
          "title": "Audit every formula with Ctrl + ~",
          "detail": "Press `Ctrl + ~` (the key just left of `1`). Inspect every formula across the sheet, then press `Ctrl + ~` again to return to normal view.",
          "result": "You can immediately spot any sneaky hardcoded number pretending to be a formula."
        }
      ],
      "excelSteps": [
        {
          "title": "Practice instant block jumping & selecting",
          "detail": "Click cell `A1` in your practice workbook. Press `Ctrl + Down Arrow` to jump to the bottom row, then `Ctrl + Up Arrow` to jump back. Now press `Ctrl + Shift + Down`.",
          "result": "The entire column highlights cleanly in a fraction of a second with zero mouse dragging."
        },
        {
          "title": "Drop an instant AutoSum with Alt + =",
          "detail": "Click the empty cell directly beneath your Revenue column and press `Alt + =`, then `Enter`.",
          "result": "Excel writes the exact `=SUM(D2:D...)` formula automatically!"
        },
        {
          "title": "Audit every formula with Ctrl + ~",
          "detail": "Press `Ctrl + ~` (the key just left of `1`). Inspect every formula across the sheet, then press `Ctrl + ~` again to return to normal view.",
          "result": "You can immediately spot any sneaky hardcoded number pretending to be a formula."
        }
      ],
      "formula": "Ctrl + Shift + Arrow  -> Select entire column/row block\nAlt + =               -> Instant AutoSum (=SUM)\nCtrl + T              -> Create Official Excel Table\nCtrl + Shift + L      -> Toggle Filter Dropdowns\nCtrl + ~              -> Show / Hide All Formulas (Audit Mode)",
      "code": "Ctrl + Shift + Arrow  -> Select entire column/row block\nAlt + =               -> Instant AutoSum (=SUM)\nCtrl + T              -> Create Official Excel Table\nCtrl + Shift + L      -> Toggle Filter Dropdowns\nCtrl + ~              -> Show / Hide All Formulas (Audit Mode)",
      "breakdown": [
        "`Ctrl + Shift + Down` eliminates slow mouse scrolling on large tables.",
        "`F4` works two ways: inside a formula it cycles `$A$1` locks; outside a formula it repeats your last formatting action!",
        "`Ctrl + ;` stamps today's static date (unlike `=TODAY()`, it will NOT change tomorrow!)."
      ],
      "formulaBreakdown": [
        "`Ctrl + Shift + Down` eliminates slow mouse scrolling on large tables.",
        "`F4` works two ways: inside a formula it cycles `$A$1` locks; outside a formula it repeats your last formatting action!",
        "`Ctrl + ;` stamps today's static date (unlike `=TODAY()`, it will NOT change tomorrow!)."
      ],
      "proTip": "Keep a printed 1-page shortcut card next to your keyboard for 7 days — forcing yourself to use `Ctrl + Shift + Arrow` instead of dragging builds permanent speed.",
      "commonMistake": "Using `Ctrl + A` when there is a completely blank row inside your table — `Ctrl + A` stops at the blank gap! Always inspect for blank separator rows first.",
      "practiceTask": "Open your Beginners Practice Workbook and complete one full revenue total + filter + format pass without touching your mouse once!",
      "quizzes": [
        {
          "q": "Which shortcut instantly highlights from your current cell down to the last filled row of a 5,000-row column?",
          "options": [
            "`Ctrl + Shift + Down Arrow`",
            "`Alt + F4`",
            "`Ctrl + P`",
            "`Ctrl + Z`"
          ],
          "correctIndex": 0,
          "explanation": "Holding `Ctrl + Shift` with any Arrow key selects cleanly to the data boundary in milliseconds."
        },
        {
          "q": "What does pressing `Alt + =` inside the empty cell right below a column of numbers do?",
          "options": [
            "Automatically inserts an exact `=SUM(...)` formula covering the numbers directly above",
            "Deletes the column",
            "Closes Excel",
            "Inserts a Pie Chart"
          ],
          "correctIndex": 0,
          "explanation": "`Alt + =` is Excel's fastest AutoSum shortcut."
        },
        {
          "q": "What is the difference between typing `=TODAY()` vs pressing `Ctrl + ;` (semicolon) in a cell?",
          "options": [
            "`=TODAY()` updates dynamically every single day you reopen the file; `Ctrl + ;` stamps today's fixed date permanently so historical logs never shift!",
            "They are identical",
            "`Ctrl + ;` deletes the date",
            "`=TODAY()` stays frozen forever"
          ],
          "correctIndex": 0,
          "explanation": "Use `Ctrl + ;` for invoice/log timestamps that should stay fixed, and `=TODAY()` for live aging formulas."
        },
        {
          "q": "Which shortcut toggles **Show Formulas** mode across the entire worksheet so you can spot hardcoded numbers in 3 seconds?",
          "options": [
            "`Ctrl + ~` (Control + Tilde)",
            "`Ctrl + B`",
            "`Ctrl + S`",
            "`Alt + Tab`"
          ],
          "correctIndex": 0,
          "explanation": "`Ctrl + ~` exposes every formula side by side — the #1 financial model audit shortcut."
        }
      ],
      "quiz": {
        "q": "Which shortcut instantly highlights from your current cell down to the last filled row of a 5,000-row column?",
        "options": [
          "`Ctrl + Shift + Down Arrow`",
          "`Alt + F4`",
          "`Ctrl + P`",
          "`Ctrl + Z`"
        ],
        "correctIndex": 0,
        "explanation": "Holding `Ctrl + Shift` with any Arrow key selects cleanly to the data boundary in milliseconds."
      }
    }
  ],
  "mod9": [
    {
      "id": "EXA_25",
      "title": "25. Excel Power Pivot & Multi-Table Data Model Relationships (No VLOOKUP Needed!)",
      "duration": "20 min self-paced",
      "zeroAssumption": "Ever wished you could build ONE PivotTable combining `Orders`, `Products`, and `Regions` from 3 separate sheets WITHOUT writing 50,000 slow `VLOOKUP` or `XLOOKUP` formulas? Excel's built-in **Data Model (Power Pivot)** lets you link tables cleanly just like Power BI!",
      "concept": "Classic PivotTables only read ONE single flat sheet, which forces analysts to bloat their Sales sheet with 12 extra lookup columns (`Product_Category`, `Unit_Cost`, `Regional_Manager`) — slowing large files to a crawl. Checking ONE single tiny box when inserting a PivotTable — **'Add this data to the Data Model'** — unlocks Microsoft's ultra-fast VertiPaq compression engine right inside Excel!\n\nOnce your tables (`tbl_Orders`, `tbl_Products`, `tbl_Regions`) are inside the Excel Data Model, you click `Data -> Relationships` (or `Power Pivot -> Diagram View`) and drag `tbl_Products[Product_ID]` -> `tbl_Orders[Product_ID]` to build a clean `1 -> *` Star Schema. Suddenly your PivotTable field list shows ALL three tables cleanly together, unlocks `Distinct Count` (unique customers!), and even supports real DAX Measures (`DIVIDE(SUM(Profit), SUM(Revenue))`) directly inside Microsoft Excel!\n\nThis exact bridge makes jumping from Excel Advanced into Power BI completely effortless because they share the exact same underlying engine.",
      "workedExample": {
        "title": "Ibrahim Eliminates 60,000 Slow Lookup Formulas Using Excel's Built-In Data Model",
        "scenario": "Ibrahim's 45,000-row Excel sales tracker had 6 XLOOKUP columns pulling product cost, supplier, and manager names — taking 18 seconds to recalculate every time he typed a number.",
        "walkthrough": "He deleted all 6 lookup columns, loaded `tbl_Sales`, `tbl_Products`, and `tbl_Regions` into Excel's Data Model (`Add this data to the Data Model`), linked them via `1 -> *` Relationships, and built ONE multi-table PivotTable with Distinct Count of Customers.",
        "result": "File size shrank by 65%, recalculation dropped from 18 seconds to instant, and his PivotTable gained true `Distinct Count` automatically!"
      },
      "glossary": [
        {
          "term": "Excel Data Model (Power Pivot)",
          "meaning": "Excel's built-in relational engine that links multiple Excel Tables via key IDs and compresses millions of rows in RAM."
        },
        {
          "term": "Add this data to the Data Model",
          "meaning": "The crucial checkbox in the Insert PivotTable dialog that unlocks multi-table relationships, Distinct Count, and DAX Measures."
        },
        {
          "term": "Distinct Count",
          "meaning": "Counts unique customers/orders inside a PivotTable — ONLY available when the PivotTable uses the Data Model!"
        }
      ],
      "steps": [
        {
          "title": "Format both sheets as clean Excel Tables",
          "detail": "Format Orders as `tbl_Orders` (`Ctrl + T`) and Products as `tbl_Products` (`Ctrl + T`), making sure `Product_ID` is unique in `tbl_Products`.",
          "result": "Two clean structured tables ready for relational linking."
        },
        {
          "title": "Insert PivotTable WITH Data Model checked",
          "detail": "Click inside `tbl_Orders` -> Insert -> PivotTable -> CHECK **'Add this data to the Data Model'** -> OK.",
          "result": "Excel loads the table into its high-speed relational engine."
        },
        {
          "title": "Link tables via Data -> Relationships",
          "detail": "Click `Data -> Relationships -> New` -> Table: `tbl_Orders (Product_ID)` -> Related Table: `tbl_Products (Product_ID)` -> OK.",
          "result": "You can now drag `tbl_Products[Category]` into Rows and `tbl_Orders[Revenue]` into Values with ZERO lookup formulas!"
        }
      ],
      "excelSteps": [
        {
          "title": "Format both sheets as clean Excel Tables",
          "detail": "Format Orders as `tbl_Orders` (`Ctrl + T`) and Products as `tbl_Products` (`Ctrl + T`), making sure `Product_ID` is unique in `tbl_Products`.",
          "result": "Two clean structured tables ready for relational linking."
        },
        {
          "title": "Insert PivotTable WITH Data Model checked",
          "detail": "Click inside `tbl_Orders` -> Insert -> PivotTable -> CHECK **'Add this data to the Data Model'** -> OK.",
          "result": "Excel loads the table into its high-speed relational engine."
        },
        {
          "title": "Link tables via Data -> Relationships",
          "detail": "Click `Data -> Relationships -> New` -> Table: `tbl_Orders (Product_ID)` -> Related Table: `tbl_Products (Product_ID)` -> OK.",
          "result": "You can now drag `tbl_Products[Category]` into Rows and `tbl_Orders[Revenue]` into Values with ZERO lookup formulas!"
        }
      ],
      "formula": "// Inside Excel Power Pivot (DAX Measure):\nProfit Margin % := DIVIDE(SUM(tbl_Orders[Profit]), SUM(tbl_Orders[Revenue]), 0)\nUnique Buyers   := DISTINCTCOUNT(tbl_Orders[Customer_ID])",
      "code": "// Inside Excel Power Pivot (DAX Measure):\nProfit Margin % := DIVIDE(SUM(tbl_Orders[Profit]), SUM(tbl_Orders[Revenue]), 0)\nUnique Buyers   := DISTINCTCOUNT(tbl_Orders[Customer_ID])",
      "breakdown": [
        "Checking 'Add this data to the Data Model' turns a standard PivotTable into a multi-table Star Schema engine.",
        "Value Field Settings immediately gains **Distinct Count** at the very bottom of the aggregation list!",
        "Everything you build in Excel Power Pivot transfers 1-for-1 directly into Microsoft Power BI Desktop."
      ],
      "formulaBreakdown": [
        "Checking 'Add this data to the Data Model' turns a standard PivotTable into a multi-table Star Schema engine.",
        "Value Field Settings immediately gains **Distinct Count** at the very bottom of the aggregation list!",
        "Everything you build in Excel Power Pivot transfers 1-for-1 directly into Microsoft Power BI Desktop."
      ],
      "proTip": "Always check 'Add this data to the Data Model' whenever a manager asks for 'Unique Customers per Region' — it unlocks native `Distinct Count` in 2 seconds!",
      "commonMistake": "Trying to build a relationship when the lookup table (`tbl_Products`) has duplicate `Product_ID` rows — always deduplicate your `1`-side Dimension table first!",
      "practiceTask": "In Excel, create two mini tables (`tbl_Orders` and `tbl_Branches`), insert a PivotTable with 'Add this data to the Data Model' checked, link them by `Branch_ID`, and pull Branch Manager into Rows alongside Revenue!",
      "quizzes": [
        {
          "q": "Which single checkbox inside Excel's `Insert -> PivotTable` dialog unlocks multi-table relationships AND native **Distinct Count**?",
          "options": [
            "'Add this data to the Data Model'",
            "'Autofit column widths on update'",
            "'Classic PivotTable layout'",
            "'Save source data with file'"
          ],
          "correctIndex": 0,
          "explanation": "Adding data to the Excel Data Model activates Power Pivot's relational VertiPaq engine."
        },
        {
          "q": "How does Excel's Data Model eliminate thousands of slow `VLOOKUP`/`XLOOKUP` columns across large sales workbooks?",
          "options": [
            "You wire `1 -> *` Relationships directly between structured Tables (`tbl_Orders` -> `tbl_Products`), letting PivotTables combine fields from multiple tables in RAM",
            "It deletes the Products table",
            "It converts all formulas to screenshots",
            "It exports everything to Notepad"
          ],
          "correctIndex": 0,
          "explanation": "Relational modeling replaces redundant text lookups with lean integer ID joins."
        },
        {
          "q": "Which rule MUST your lookup table (`tbl_Products`) obey on its `Product_ID` column for Excel to accept a `1 -> *` Relationship?",
          "options": [
            "Every `Product_ID` in `tbl_Products` must be strictly UNIQUE with zero duplicates or blanks",
            "Every `Product_ID` must appear at least twice",
            "Values must be negative",
            "It must have more rows than `tbl_Orders`"
          ],
          "correctIndex": 0,
          "explanation": "The `1`-side dimension key must contain strictly unique values so every order matches unambiguously."
        },
        {
          "q": "Why is learning Excel Power Pivot / Data Model a massive accelerator for learning Microsoft Power BI?",
          "options": [
            "Both run on the exact same VertiPaq compression engine, Star Schema rules, Power Query M, and DAX Measure language!",
            "Excel replaces Power BI completely",
            "Power BI uses VBA instead of DAX",
            "They have nothing in common"
          ],
          "correctIndex": 0,
          "explanation": "Master Data Modeling once in Excel and you are already halfway to Power BI mastery."
        }
      ],
      "quiz": {
        "q": "Which single checkbox inside Excel's `Insert -> PivotTable` dialog unlocks multi-table relationships AND native **Distinct Count**?",
        "options": [
          "'Add this data to the Data Model'",
          "'Autofit column widths on update'",
          "'Classic PivotTable layout'",
          "'Save source data with file'"
        ],
        "correctIndex": 0,
        "explanation": "Adding data to the Excel Data Model activates Power Pivot's relational VertiPaq engine."
      }
    }
  ],
  "mod11": [
    {
      "id": "EXA_26",
      "title": "26. Corporate Financial Modeling: PMT, NPV, IRR & Loan Amortization Schedules",
      "duration": "20 min self-paced",
      "zeroAssumption": "Want to build real bank-grade loan schedules and investment project evaluations in Excel? You do NOT need an MBA — Excel's 3 flagship financial functions (`PMT`, `NPV`, `IRR`) let you evaluate loans, business expansions, and real estate deals in 5 minutes!",
      "concept": "Every CFO, entrepreneur, and bank analyst asks two practical money questions: (1) *'If we borrow ₦15,000,000 at 18% annual interest for 36 months, what is our exact monthly repayment?'* and (2) *'If a new delivery van costs ₦12M upfront and generates ₦4.5M/year for 4 years, is it actually worth buying at a 15% cost of capital?'*\n\nWatch the TWO classic Excel financial traps that trip up 80% of learners:\n- **Trap 1 (Monthly vs Annual Rates in `PMT`)**: If your loan is **18% per YEAR** paid **MONTHLY** over **3 years**, you MUST divide rate by 12 (`18%/12`) and multiply years by 12 (`3*12 = 36` periods) -> `=PMT(18%/12, 36, -15000000)`! Passing `18%` directly calculates an absurd 18%-per-month loan!\n- **Trap 2 (Excel's `NPV` Quirky Period-0 Rule!)**: Excel's `=NPV(rate, Year1:Year4)` discounts ONLY future cash flows starting at Year 1 — you MUST add the upfront Year 0 investment **OUTSIDE** `NPV()`: `=NPV(15%, C5:F5) + B5` (where `B5 = -12,000,000`)! Positive NPV (> 0) and `IRR > Hurdle Rate` signal a value-creating investment!",
      "workedExample": {
        "title": "Favour Evaluates a ₦12M Cold-Chain Van Investment Using NPV, IRR & PMT",
        "scenario": "Favour's food logistics founder wanted to borrow ₦12M at 18% APR over 36 months to buy a refrigerated van projected to earn ₦4.8M/year net cash for 4 years.",
        "walkthrough": "Favour computed exact monthly repayment with `=PMT(18%/12, 36, -12000000)` (`₦433,829/mo`), built a 36-row Amortization Schedule splitting Interest vs Principal each month, and calculated project `=NPV(18%, Year1:Year4) - 12000000` (`+₦912,294`) and `=IRR(Year0:Year4)` (`21.9% > 18%`).",
        "result": "Because NPV was positive and IRR beat the 18% borrowing cost, the bank approved the equipment loan immediately using Favour's clean 1-page Excel model!"
      },
      "glossary": [
        {
          "term": "PMT(rate, nper, pv)",
          "meaning": "Calculates the fixed periodic loan repayment (put `-pv` negative so the repayment outputs cleanly as a positive number)."
        },
        {
          "term": "NPV (Net Present Value)",
          "meaning": "Today's Naira value of all future project cash flows minus upfront cost (`=NPV(rate, Year1:YearN) + Year0_Negative`). Positive NPV = profitable!"
        },
        {
          "term": "IRR (Internal Rate of Return)",
          "meaning": "The project's annualized percentage return (`=IRR(Year0:YearN)` — includes Year 0 negative outflow!). Approve when IRR > Cost of Capital."
        }
      ],
      "steps": [
        {
          "title": "Calculate exact monthly loan payment with PMT",
          "detail": "Put `18%` in `B2` (Annual Rate), `3` in `B3` (Years), `12000000` in `B4` (Loan). In `B6`, type `=PMT(B2/12, B3*12, -B4)`.",
          "result": "Excel calculates exact monthly payment `₦433,829` (positive because `-B4` reflects cash sign convention)."
        },
        {
          "title": "Compute true Project NPV correctly (Year 0 OUTSIDE!)",
          "detail": "Enter `-12000000` in `C10` (Year 0) and `4800000` in `D10:G10` (Years 1–4). In `C12`, type `=NPV(B2, D10:G10) + C10`.",
          "result": "Excel returns `+₦912,294` — proving the van creates net value above an 18% hurdle rate!"
        },
        {
          "title": "Check project IRR on the full cash flow stream",
          "detail": "In `C13`, type `=IRR(C10:G10)` (notice `IRR` DOES include Year 0 `C10`!).",
          "result": "Excel displays `21.9%` — comfortably beating the 18% financing rate."
        }
      ],
      "excelSteps": [
        {
          "title": "Calculate exact monthly loan payment with PMT",
          "detail": "Put `18%` in `B2` (Annual Rate), `3` in `B3` (Years), `12000000` in `B4` (Loan). In `B6`, type `=PMT(B2/12, B3*12, -B4)`.",
          "result": "Excel calculates exact monthly payment `₦433,829` (positive because `-B4` reflects cash sign convention)."
        },
        {
          "title": "Compute true Project NPV correctly (Year 0 OUTSIDE!)",
          "detail": "Enter `-12000000` in `C10` (Year 0) and `4800000` in `D10:G10` (Years 1–4). In `C12`, type `=NPV(B2, D10:G10) + C10`.",
          "result": "Excel returns `+₦912,294` — proving the van creates net value above an 18% hurdle rate!"
        },
        {
          "title": "Check project IRR on the full cash flow stream",
          "detail": "In `C13`, type `=IRR(C10:G10)` (notice `IRR` DOES include Year 0 `C10`!).",
          "result": "Excel displays `21.9%` — comfortably beating the 18% financing rate."
        }
      ],
      "formula": "=PMT(AnnualRate/12, Years*12, -LoanAmount)\n=NPV(HurdleRate, Year1_to_YearN) + Year0_Outflow\n=IRR(Year0_to_YearN)",
      "code": "=PMT(AnnualRate/12, Years*12, -LoanAmount)\n=NPV(HurdleRate, Year1_to_YearN) + Year0_Outflow\n=IRR(Year0_to_YearN)",
      "breakdown": [
        "In `PMT`, rate and periods MUST match the exact same time unit (monthly rate `Annual/12` with monthly periods `Years*12`).",
        "In Excel's `NPV()`, ALWAYS keep Year 0 upfront cash outflow OUTSIDE the parentheses (`+ Year0`) — putting it inside wrongly discounts today's cash by 1 full year!",
        "In `IRR()`, INCLUDE Year 0 negative cash flow alongside positive future years (at least one negative and one positive cash flow required)."
      ],
      "formulaBreakdown": [
        "In `PMT`, rate and periods MUST match the exact same time unit (monthly rate `Annual/12` with monthly periods `Years*12`).",
        "In Excel's `NPV()`, ALWAYS keep Year 0 upfront cash outflow OUTSIDE the parentheses (`+ Year0`) — putting it inside wrongly discounts today's cash by 1 full year!",
        "In `IRR()`, INCLUDE Year 0 negative cash flow alongside positive future years (at least one negative and one positive cash flow required)."
      ],
      "proTip": "Whenever dates of cash flows are irregular (not neat equal years), use `=XNPV(rate, values, dates)` and `=XIRR(values, dates)` — both handle Year 0 cleanly AND respect exact calendar days!",
      "commonMistake": "Passing `18%` directly into `=PMT(18%, 36, -12000000)` for a monthly loan — that calculates 18% interest PER MONTH (over 216% per year!) instead of `18%/12`.",
      "practiceTask": "Build a 12-month Loan Amortization mini-table in Excel (`Opening Balance`, `Payment = PMT`, `Interest = Opening * Rate/12`, `Principal = Payment - Interest`, `Closing = Opening - Principal`) and verify Month 12 Closing hits exactly `₦0.00`!",
      "quizzes": [
        {
          "q": "You take a ₦5,000,000 loan at **24% annual interest** paid **monthly** for **2 years**. Which `PMT` formula gives the exact monthly payment?",
          "options": [
            "`=PMT(24%/12, 2*12, -5000000)`",
            "`=PMT(24%, 2, -5000000)`",
            "`=PMT(24%, 24, -5000000)`",
            "`=PMT(24%/12, 2, -5000000)`"
          ],
          "correctIndex": 0,
          "explanation": "Monthly payments require monthly interest (`24%/12 = 2%`) AND total months (`2*12 = 24`)."
        },
        {
          "q": "What is the famous quirk in Microsoft Excel's `=NPV()` function that trips up analysts in finance interviews?",
          "options": [
            "`=NPV()` starts discounting from Period 1, so you MUST add today's Period 0 upfront investment OUTSIDE the formula (`=NPV(rate, Y1:Y5) + Y0`)",
            "`NPV` only works on monthly dates",
            "`NPV` ignores the discount rate",
            "`NPV` returns a percentage instead of Naira"
          ],
          "correctIndex": 0,
          "explanation": "Putting Year 0 inside Excel's `NPV()` wrongly discounts today's cash flow by an extra year!"
        },
        {
          "q": "When a business expansion project has `NPV = +₦3,400,000` and `IRR = 26%` against a `18%` cost of capital, what does the financial model recommend?",
          "options": [
            "Approve / Accept — the project generates ₦3.4M in net value today above the 18% required return",
            "Reject — IRR must be negative",
            "Reject — NPV must equal zero",
            "Cannot be determined"
          ],
          "correctIndex": 0,
          "explanation": "Positive NPV (> 0) and IRR > Hurdle Rate indicate a value-creating investment."
        },
        {
          "q": "Which Excel functions handle real-world investments where cash flows arrive on **irregular calendar dates** (e.g., March 14, August 2, November 29)?",
          "options": [
            "`=XNPV(rate, values, dates)` and `=XIRR(values, dates)`",
            "`=SUMIFS()`",
            "`=VLOOKUP()`",
            "`=MOD()`"
          ],
          "correctIndex": 0,
          "explanation": "`XNPV` and `XIRR` use exact calendar days and even handle Year 0 right inside the range automatically."
        }
      ],
      "quiz": {
        "q": "You take a ₦5,000,000 loan at **24% annual interest** paid **monthly** for **2 years**. Which `PMT` formula gives the exact monthly payment?",
        "options": [
          "`=PMT(24%/12, 2*12, -5000000)`",
          "`=PMT(24%, 2, -5000000)`",
          "`=PMT(24%, 24, -5000000)`",
          "`=PMT(24%/12, 2, -5000000)`"
        ],
        "correctIndex": 0,
        "explanation": "Monthly payments require monthly interest (`24%/12 = 2%`) AND total months (`2*12 = 24`)."
      }
    }
  ],
  "mod12": [
    {
      "id": "EXA_27",
      "title": "27. Dynamic Chart Automation, Linked Pictures (Camera) & Executive Print Packs",
      "duration": "18 min self-paced",
      "zeroAssumption": "Want your Excel charts to automatically expand when next month's sales drop in, highlight the highest bar in Gold automatically, and export to a crisp 1-page executive PDF? These final 3 automation tricks put true boardroom polish on any Advanced Excel model!",
      "concept": "Standard static Excel charts break silently in two ways: (1) Next month you add Row 13 (`Jan 2027`), and your chart stays frozen at Row 12 until you manually drag the blue outline! Backing every chart with an official `Ctrl + T` Excel Table (or Dynamic Array `FILTER`/`SORT` spill range using `#`, like `=Summary!$A$2#`) makes charts stretch automatically with zero manual edits.\n\n(2) Want your Bar Chart to automatically highlight ONLY the #1 Best-Performing Branch in Emerald Green while keeping all others Calm Navy? Add a tiny helper column `=IF(B2=MAX($B$2:$B$7), B2, NA())` (`NA()` plots nothing cleanly instead of a messy zero stub!) and overlap it at `100% Series Overlap` on the exact same chart! Combine that with **Paste -> Linked Picture** (which lets you float a live auto-updating snapshot of a KPI table onto a dashboard without messing up column widths!) and your Excel deliverables look agency-crafted.",
      "workedExample": {
        "title": "Nneka Auto-Highlights Top & Bottom Branches Live Inside Every Weekly Chart",
        "scenario": "Every Friday, Nneka manually clicked the tallest bar on 5 regional charts to paint it green and the shortest bar red before printing the executive PDF.",
        "walkthrough": "Nneka backed all 5 charts with `Ctrl + T` tables, added two tiny helper series using `=IF(Rev=MAX(Rev), Rev, NA())` (Green) and `=IF(Rev=MIN(Rev), Rev, NA())` (Coral-Red) at `100% Series Overlap`, and configured Landscape Fit-to-1-Page Print Area.",
        "result": "The moment new numbers refreshed, the Green winner highlight and Red alert bar automatically jumped to the new top and bottom branches with zero manual clicks!"
      },
      "glossary": [
        {
          "term": "NA() in Charts",
          "meaning": "Returns `#N/A`, which Excel charts intelligently SKIP instead of dropping down to a misleading zero spike!"
        },
        {
          "term": "100% Series Overlap",
          "meaning": "Stacks a highlighted Max/Min helper bar cleanly right on top of the base bar so the winning bar changes color automatically."
        },
        {
          "term": "Linked Picture (Camera)",
          "meaning": "Paste Special -> Linked Picture creates a live, freely resizable mirror image of any table range that updates automatically when cells recalculate."
        }
      ],
      "steps": [
        {
          "title": "Create a dynamic Top-Performer helper series",
          "detail": "Next to Revenue (`D2:D7`), add column `Top_Bar` with `=IF(D2=MAX($D$2:$D$7), D2, NA())`.",
          "result": "Only the #1 highest revenue row holds a number; all other rows safely hold `#N/A`."
        },
        {
          "title": "Overlay at 100% Series Overlap",
          "detail": "Plot BOTH `Revenue` (Navy) and `Top_Bar` (Emerald Green) on a 2D Clustered Bar Chart -> right-click any bar -> Format Data Series -> set `Series Overlap = 100%`.",
          "result": "The #1 branch automatically lights up Emerald Green — edit any cell to beat it and the green highlight jumps live!"
        },
        {
          "title": "Lock Executive Print-to-PDF Scaling",
          "detail": "Select your summary area -> Page Layout -> Print Area -> Set Print Area -> Orientation: Landscape -> Scale to Fit: `1 Page Wide by 1 Page Tall`.",
          "result": "`Ctrl + P` produces a spotless single-page boardroom PDF every single time."
        }
      ],
      "excelSteps": [
        {
          "title": "Create a dynamic Top-Performer helper series",
          "detail": "Next to Revenue (`D2:D7`), add column `Top_Bar` with `=IF(D2=MAX($D$2:$D$7), D2, NA())`.",
          "result": "Only the #1 highest revenue row holds a number; all other rows safely hold `#N/A`."
        },
        {
          "title": "Overlay at 100% Series Overlap",
          "detail": "Plot BOTH `Revenue` (Navy) and `Top_Bar` (Emerald Green) on a 2D Clustered Bar Chart -> right-click any bar -> Format Data Series -> set `Series Overlap = 100%`.",
          "result": "The #1 branch automatically lights up Emerald Green — edit any cell to beat it and the green highlight jumps live!"
        },
        {
          "title": "Lock Executive Print-to-PDF Scaling",
          "detail": "Select your summary area -> Page Layout -> Print Area -> Set Print Area -> Orientation: Landscape -> Scale to Fit: `1 Page Wide by 1 Page Tall`.",
          "result": "`Ctrl + P` produces a spotless single-page boardroom PDF every single time."
        }
      ],
      "formula": "=IF(D2=MAX($D$2:$D$7), D2, NA())\n=IF(D2=MIN($D$2:$D$7), D2, NA())",
      "code": "=IF(D2=MAX($D$2:$D$7), D2, NA())\n=IF(D2=MIN($D$2:$D$7), D2, NA())",
      "breakdown": [
        "`NA()` tells Excel charts 'skip plotting this point cleanly' — far cleaner than `0` which draws zero data labels.",
        "Setting `Series Overlap = 100%` aligns the green winner bar pixel-for-pixel directly over the base navy bar.",
        "Backing charts with `Ctrl + T` tables guarantees automatic growth whenever new months arrive."
      ],
      "formulaBreakdown": [
        "`NA()` tells Excel charts 'skip plotting this point cleanly' — far cleaner than `0` which draws zero data labels.",
        "Setting `Series Overlap = 100%` aligns the green winner bar pixel-for-pixel directly over the base navy bar.",
        "Backing charts with `Ctrl + T` tables guarantees automatic growth whenever new months arrive."
      ],
      "proTip": "Hide `#N/A` text cleanly on your helper sheet (if visible) using Conditional Formatting -> Format only cells with Errors -> set font color identical to cell background!",
      "commonMistake": "Using `\"\"` (empty string) instead of `NA()` inside a chart helper formula — Excel charts treat `\"\"` as `0`, dragging line charts straight down to the floor!",
      "practiceTask": "Add a `Top_Bar` (`=IF(D2=MAX($D$2:$D$7), D2, NA())`) column to your Advanced Analytics Workbook and watch the green highlight jump automatically when you change a branch's sales!",
      "quizzes": [
        {
          "q": "Why MUST you return `NA()` instead of `\"\"` (blank text) or `0` inside a helper column feeding an Excel Line or Highlight Chart?",
          "options": [
            "Excel charts cleanly SKIP `NA()`, whereas `\"\"` and `0` plot an ugly false zero point!",
            "`NA()` makes the chart 3D",
            "`0` crashes Microsoft Excel",
            "`\"\"` deletes the entire chart"
          ],
          "correctIndex": 0,
          "explanation": "`NA()` is Excel's official chart gap-skipping signal."
        },
        {
          "q": "What setting inside Format Data Series stacks a green `Max_Bar` helper series neatly right over your base navy bar?",
          "options": [
            "Set **Series Overlap** to **100%**",
            "Set Gap Width to 500%",
            "Turn on Vary Colors by Point",
            "Convert to a Scatterplot"
          ],
          "correctIndex": 0,
          "explanation": "100% overlap places the highlight bar cleanly in the exact slot of the winning category."
        },
        {
          "q": "What is Excel's **Paste -> Linked Picture** feature used for on polished executive dashboards?",
          "options": [
            "Placing a live, auto-updating visual snapshot of a formatted summary table anywhere on a dashboard without disturbing underlying column widths",
            "Pasting static frozen screenshots that never update",
            "Importing photos from Google",
            "Compressing `.xlsx` files to `.zip`"
          ],
          "correctIndex": 0,
          "explanation": "Linked Pictures let tables with completely different column widths sit harmoniously above or beside charts."
        },
        {
          "q": "How do you ensure a chart automatically includes brand-new rows next month without manually dragging chart ranges?",
          "options": [
            "Store the chart's source data inside an official `Ctrl + T` Excel Table (or reference a Dynamic Array spill range with `#`)",
            "Copy and paste the chart every month",
            "Turn Gridlines back ON",
            "Lock the chart with a password"
          ],
          "correctIndex": 0,
          "explanation": "Table-backed and spill-backed charts self-expand forever on refresh."
        }
      ],
      "quiz": {
        "q": "Why MUST you return `NA()` instead of `\"\"` (blank text) or `0` inside a helper column feeding an Excel Line or Highlight Chart?",
        "options": [
          "Excel charts cleanly SKIP `NA()`, whereas `\"\"` and `0` plot an ugly false zero point!",
          "`NA()` makes the chart 3D",
          "`0` crashes Microsoft Excel",
          "`\"\"` deletes the entire chart"
        ],
        "correctIndex": 0,
        "explanation": "`NA()` is Excel's official chart gap-skipping signal."
      }
    }
  ]
};
  const EXCEL_MOD_RESOURCES = {
  "mod1": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: Excel Basics & Getting Started",
      "description": "Official step-by-step Microsoft reference on workbooks, cell coordinates, and Ribbon navigation.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Excel Docs"
    },
    {
      "type": "Free Video Course",
      "title": "ExcelIsFun (Mike Girvin): Excel Basics Playlist",
      "description": "World-renowned free video walkthroughs explaining cell addresses, formulas, and spreadsheet logic from scratch.",
      "url": "https://www.youtube.com/@excelisfun",
      "actionLabel": "Watch on YouTube"
    },
    {
      "type": "Practice Workbook",
      "title": "Greach Excel Beginners Practice Workbook (.xlsx)",
      "description": "Download our live starter workbook with yellow entry cells, formulas, and a ready bar chart.",
      "downloadPath": "downloads/Excel_Beginners_Practice_Workbook.xlsx",
      "downloadName": "Excel_Beginners_Practice_Workbook.xlsx",
      "actionLabel": "Workbook (.xlsx)"
    },
    {
      "type": "Interactive Guide",
      "title": "Exceljet: 500+ Formula & Shortcut Cheat Sheets",
      "description": "Fast visual dictionary of every beginner Excel concept with crisp 30-second examples.",
      "url": "https://exceljet.net/formulas",
      "actionLabel": "Open Exceljet"
    }
  ],
  "mod2": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: Number, Currency & Date Formatting",
      "description": "Official guide to custom currency formats, percentages, `NETWORKDAYS`, and `EOMONTH`.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "Leila Gharani (XelPlus): Clean Formatting & Dates",
      "description": "Practical corporate Excel videos on formatting Naira/USD tables cleanly and automating date math.",
      "url": "https://www.youtube.com/@LeilaGharani",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Greach Master Excel Exercises (.xlsx)",
      "description": "16 guided exercises with instant automated green formula verification.",
      "downloadPath": "Master_Excel_Course_Exercises.xlsx",
      "downloadName": "Master_Excel_Course_Exercises.xlsx",
      "actionLabel": "Exercises (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "Exceljet Date & Time Functions Reference",
      "description": "Side-by-side cheat sheet for `DATEDIF`, `NETWORKDAYS`, `WORKDAY`, and `EOMONTH`.",
      "url": "https://exceljet.net/formulas",
      "actionLabel": "Browse Reference"
    }
  ],
  "mod3": [
    {
      "type": "Official Docs",
      "title": "Microsoft Learn: Excel Formulas & Functions Path",
      "description": "Free structured Microsoft Learn training modules covering `SUM`, `AVERAGE`, `COUNT`, and `$` locking.",
      "url": "https://learn.microsoft.com/en-us/training/browse/?products=office-excel",
      "actionLabel": "Microsoft Learn"
    },
    {
      "type": "Free Video Course",
      "title": "ExcelIsFun: Relative vs Absolute Cell References ($ F4)",
      "description": "Visual deep-dive proving exactly why locking `$B$1` stops broken dragged formulas.",
      "url": "https://www.youtube.com/@excelisfun",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Excel Beginners Practice Workbook (.xlsx)",
      "description": "Test `SUM`, `AVERAGE`, `MIN`, `MAX`, and `F4` cell locking live on desktop Excel.",
      "downloadPath": "downloads/Excel_Beginners_Practice_Workbook.xlsx",
      "downloadName": "Excel_Beginners_Practice_Workbook.xlsx",
      "actionLabel": "Workbook (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "Exceljet Top 100 Essential Excel Formulas",
      "description": "Bookmarkable quick-reference with copyable examples for everyday workplace math.",
      "url": "https://exceljet.net/formulas",
      "actionLabel": "Formula Library"
    }
  ],
  "mod4": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: IF, AND, OR & Conditional Formatting",
      "description": "Official documentation on logical decision formulas and dynamic icon/color rules.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "Leila Gharani: Mastering Excel IF & Logic Formulas",
      "description": "Clear business walkthroughs showing tiered commissions, status alerts, and formula-driven colors.",
      "url": "https://www.youtube.com/@LeilaGharani",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Master Excel Exercises (.xlsx)",
      "description": "Hands-on IF, AND, OR target-flagging drills with automatic self-checking.",
      "downloadPath": "Master_Excel_Course_Exercises.xlsx",
      "downloadName": "Master_Excel_Course_Exercises.xlsx",
      "actionLabel": "Exercises (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "XelPlus Free Searchable Tutorial Index",
      "description": "Browse hundreds of free step-by-step Excel logic and formatting tutorials.",
      "url": "https://www.xelplus.com/tutorials/",
      "actionLabel": "Open XelPlus"
    }
  ],
  "mod5": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: Excel Tables (Ctrl+T) & Data Validation",
      "description": "Official reference on structured Table references, deduplication, and dropdown validation lists.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "Leila Gharani: Data Cleaning & Dropdown Validation",
      "description": "Step-by-step practical guides to `TRIM`, `PROPER`, dependent dropdowns, and cleaning messy exports.",
      "url": "https://www.youtube.com/@LeilaGharani",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Master Excel Course Exercises (.xlsx)",
      "description": "Clean messy real-world branch names and test Data Validation rules locally.",
      "downloadPath": "Master_Excel_Course_Exercises.xlsx",
      "downloadName": "Master_Excel_Course_Exercises.xlsx",
      "actionLabel": "Exercises (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "Exceljet Text Cleaning Formulas Cheat Sheet",
      "description": "Quick examples of `TRIM`, `CLEAN`, `PROPER`, `TEXTSPLIT`, and `SUBSTITUTE`.",
      "url": "https://exceljet.net/formulas",
      "actionLabel": "Text Cheat Sheet"
    }
  ],
  "mod6": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: Creating Business Charts & Printing PDFs",
      "description": "Official reference on bar/line chart design, page setup, and executive PDF exports.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "ExcelIsFun: Complete Beginners-to-Workplace Excel Review",
      "description": "Comprehensive free review videos cementing charts, shortcuts, and end-to-end trackers.",
      "url": "https://www.youtube.com/@excelisfun",
      "actionLabel": "Watch Course"
    },
    {
      "type": "Practice Workbook",
      "title": "Beginners Capstone Workbook (.xlsx)",
      "description": "Complete your full Sales Tracker + Live Chart Capstone locally.",
      "downloadPath": "downloads/Excel_Beginners_Practice_Workbook.xlsx",
      "downloadName": "Excel_Beginners_Practice_Workbook.xlsx",
      "actionLabel": "Capstone (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "Exceljet 200+ Excel Keyboard Shortcuts Guide",
      "description": "Master Windows & Mac keyboard navigation shortcuts to double your daily speed.",
      "url": "https://exceljet.net/shortcuts",
      "actionLabel": "Shortcuts Guide"
    }
  ],
  "mod7": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: SUMIFS, COUNTIFS & AVERAGEIFS",
      "description": "Official syntax reference and multi-criteria wildcard examples.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "ExcelIsFun: Multi-Criteria Analytics Masterclass",
      "description": "Deep analytical drills combining date boundaries, wildcards, and locked SUMIFS summary tables.",
      "url": "https://www.youtube.com/@excelisfun",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Excel Advanced Analytics Workbook (.xlsx)",
      "description": "Multi-branch regional analytics dataset with live `SUMIFS` and Margin % models.",
      "downloadPath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
      "downloadName": "Excel_Advanced_Analytics_Workbook.xlsx",
      "actionLabel": "Advanced (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "Exceljet Conditional Aggregation Examples",
      "description": "Copyable templates for date-range `SUMIFS` and non-blank `COUNTIFS`.",
      "url": "https://exceljet.net/formulas",
      "actionLabel": "Open Examples"
    }
  ],
  "mod8": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: XLOOKUP & INDEX/MATCH Reference",
      "description": "Official documentation on modern `XLOOKUP`, multi-column returns, and approximate match tiers.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "Leila Gharani: XLOOKUP vs INDEX/MATCH vs VLOOKUP",
      "description": "Clear corporate walkthroughs showing exact two-way lookups and `IFERROR` bulletproofing.",
      "url": "https://www.youtube.com/@LeilaGharani",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Excel Advanced Analytics Workbook (.xlsx)",
      "description": "Practice joining product cost tables and branch lookup codes locally.",
      "downloadPath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
      "downloadName": "Excel_Advanced_Analytics_Workbook.xlsx",
      "actionLabel": "Advanced (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "Exceljet Complete Lookup Formula Guide",
      "description": "Side-by-side comparison of `XLOOKUP`, `INDEX/MATCH`, and `VLOOKUP` edge cases.",
      "url": "https://exceljet.net/formulas",
      "actionLabel": "Lookup Guide"
    }
  ],
  "mod9": [
    {
      "type": "Official Docs",
      "title": "Microsoft Learn: PivotTables & Excel Data Model (Power Pivot)",
      "description": "Official training on PivotTables, Calculated Fields, Relationships, and `Distinct Count`.",
      "url": "https://learn.microsoft.com/en-us/training/browse/?products=office-excel",
      "actionLabel": "Microsoft Learn"
    },
    {
      "type": "Free Video Course",
      "title": "ExcelIsFun: Excel BI, PivotTables & Power Pivot Course",
      "description": "University-grade free video series bridging Excel PivotTables straight into Power Pivot DAX.",
      "url": "https://www.youtube.com/@excelisfun",
      "actionLabel": "Watch Course"
    },
    {
      "type": "Practice Workbook",
      "title": "Excel Advanced Analytics Workbook (.xlsx)",
      "description": "Build shared-cache PivotTables, Calculated Fields, and Data Model links locally.",
      "downloadPath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
      "downloadName": "Excel_Advanced_Analytics_Workbook.xlsx",
      "actionLabel": "Advanced (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "SQLBI: Free Introducing DAX Course (Works in Excel Power Pivot!)",
      "description": "Learn foundational DAX measures directly applicable inside Excel's Data Model.",
      "url": "https://www.sqlbi.com/p/introducing-dax-video-course/",
      "actionLabel": "Open SQLBI"
    }
  ],
  "mod10": [
    {
      "type": "Official Docs",
      "title": "Microsoft Learn: Official Power Query Documentation",
      "description": "Authoritative reference for Get & Transform Data, Unpivot, Merge, Append, and M functions.",
      "url": "https://learn.microsoft.com/en-us/power-query/",
      "actionLabel": "Power Query Docs"
    },
    {
      "type": "Free Video Course",
      "title": "Leila Gharani: Power Query Automation Series",
      "description": "Hands-on walkthroughs for combining folders of CSV files and automating weekly cleanups.",
      "url": "https://www.youtube.com/@LeilaGharani",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Excel Advanced Analytics Workbook (.xlsx)",
      "description": "Import this workbook into Power Query to test Unpivot, Trim, and Merge steps.",
      "downloadPath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
      "downloadName": "Excel_Advanced_Analytics_Workbook.xlsx",
      "actionLabel": "Advanced (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "XelPlus Power Query Tutorials Archive",
      "description": "Practical real-world Power Query transformation patterns with downloadable examples.",
      "url": "https://www.xelplus.com/tutorials/",
      "actionLabel": "Open Archive"
    }
  ],
  "mod11": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: Dynamic Arrays (FILTER, SORT, LET) & Financial Functions",
      "description": "Official documentation on spill formulas, `LET`, `LAMBDA`, `PMT`, `NPV`, and `XIRR`.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "ExcelIsFun: Dynamic Arrays & Financial Modeling Videos",
      "description": "Thorough walkthroughs of `FILTER`, `SORTBY`, `UNIQUE`, loan amortization, and NPV/IRR models.",
      "url": "https://www.youtube.com/@excelisfun",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Excel Advanced Analytics Workbook (.xlsx)",
      "description": "Build live `FILTER`/`SORT` extracts and a 12-month Loan Amortization schedule locally.",
      "downloadPath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
      "downloadName": "Excel_Advanced_Analytics_Workbook.xlsx",
      "actionLabel": "Advanced (.xlsx)"
    },
    {
      "type": "Cheat Sheet",
      "title": "Exceljet Dynamic Array Formulas Guide",
      "description": "Clean visual guide to `#` spill operators, `FILTER`, `UNIQUE`, `LET`, and `LAMBDA`.",
      "url": "https://exceljet.net/formulas",
      "actionLabel": "Array Guide"
    }
  ],
  "mod12": [
    {
      "type": "Official Docs",
      "title": "Microsoft Support: What-If Analysis (Goal Seek & Data Tables)",
      "description": "Official guide to scenario modeling, Goal Seek, and formula auditing tools.",
      "url": "https://support.microsoft.com/en-us/excel",
      "actionLabel": "Microsoft Docs"
    },
    {
      "type": "Free Video Course",
      "title": "Leila Gharani: Executive Charts & Automated Excel Models",
      "description": "Learn `NA()` dynamic highlights, Linked Pictures, and executive presentation polish.",
      "url": "https://www.youtube.com/@LeilaGharani",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Excel Advanced Capstone Workbook (.xlsx)",
      "description": "Complete your 3-Layer Advanced Analytics & Financial Modeling Capstone locally.",
      "downloadPath": "downloads/Excel_Advanced_Analytics_Workbook.xlsx",
      "downloadName": "Excel_Advanced_Analytics_Workbook.xlsx",
      "actionLabel": "Capstone (.xlsx)"
    },
    {
      "type": "Practice Hub",
      "title": "Executive Dashboard Studio (Next Track!)",
      "description": "Continue straight into our 20-lesson Executive Excel Dashboard Studio.",
      "url": "Excel_Dashboard_Hub.html",
      "actionLabel": "Open Dashboard Studio"
    }
  ]
};
  CURRICULUM.forEach(function (mod) {
    const add = EXCEL_EXTRA_LESSONS[mod.modKey];
    if (add && add.length) {
      add.forEach(function (nl) {
        if (!mod.lessons.some(function (x) { return x.id === nl.id; })) {
          mod.lessons.push(nl);
        }
      });
    }
    const res = EXCEL_MOD_RESOURCES[mod.modKey] || [];
    mod.resources = res;
    if (MODULE_META[mod.modKey]) MODULE_META[mod.modKey].resources = res;
    const examQs = [];
    mod.lessons.forEach(function (l, i) {
      if (examQs.length >= 5) return;
      const ql = Array.isArray(l.quizzes) && l.quizzes.length ? l.quizzes : (l.quiz ? [l.quiz] : []);
      if (ql.length) examQs.push(ql[ql.length - 1]);
    });
    // Ensure every module exam has 5 questions (pull a 2nd distinct question from first lesson if module has 4 lessons)
    if (examQs.length < 5 && mod.lessons.length) {
      const ql0 = mod.lessons[0].quizzes || [];
      if (ql0.length >= 2) examQs.push(ql0[1]);
    }
    mod.moduleExam = examQs;
    if (MODULE_META[mod.modKey]) MODULE_META[mod.modKey].moduleExam = examQs;
  });


  // === ATTACH DOWNLOADABLE COURSE PDF CHEAT SHEET ===
  const COURSE_PDF_CARD = {"type": "PDF Cheat Sheet", "title": "Greach Excel Masterclass Complete Cheat Sheet (.pdf)", "description": "Downloadable 1-page printable PDF covering core formulas, shortcuts, lookups, Dynamic Arrays, and PMT/NPV/IRR.", "downloadPath": "downloads/Greach_Excel_Masterclass_CheatSheet.pdf", "downloadName": "Greach_Excel_Masterclass_CheatSheet.pdf", "actionLabel": "PDF Cheat Sheet"};
  CURRICULUM.forEach(function (mod) {
    mod.resources = Array.isArray(mod.resources) ? mod.resources : [];
    if (!mod.resources.some(function (r) { return r.downloadName === COURSE_PDF_CARD.downloadName; })) {
      mod.resources.push(COURSE_PDF_CARD);
    }
  });

  // === SEQUENTIAL LESSON NUMBERING (Beginners 1..27, Advanced 28..54 + per-track index) ===
  (function normalizeSequentialLessonNumbers() {
    let globalSeq = 1;
    let begSeq = 1;
    let advSeq = 1;
    CURRICULUM.forEach(function (mod) {
      const isAdv = mod.track === 'advanced';
      (mod.lessons || []).forEach(function (les) {
        if (!les || !les.title) return;
        const cleanTitle = String(les.title).replace(/^\d+\.\s*/, '');
        les.cleanTitle = cleanTitle;
        les.globalSeq = globalSeq;
        les.trackSeq = isAdv ? advSeq++ : begSeq++;
        les.title = globalSeq + '. ' + cleanTitle;
        globalSeq++;
      });
    });
  })();

  window.GreachExcelMasterCurriculum = {
    MODULE_META: MODULE_META,
    MODULE_TOURS: MODULE_TOURS,
    CURRICULUM: CURRICULUM
  };
})();
