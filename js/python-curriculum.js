/**
 * Greach Impact Academy — Python for Beginners (Self-Paced 24-Lesson Curriculum)
 * 6 Modules x 4 Lessons (PY_1 .. PY_24) — each module has its OWN runnable .py script,
 * practice CSV dataset, live Pyodide Python 3.12 starter code, and Guided Walkthrough!
 */
(function () {
  'use strict';

  const MODULE_META = {
    mod1: {
      moduleNum: 1,
      shortLabLabel: 'Module 1 Variables & f-Strings Lab',
      badge: 'MODULE 1 LIVE PYTHON LAB • Variables, Core Types, String Cleaning & f-Strings',
      name: 'Module 1 Lab Pack: Variables & String Cleaning (.py) + Practice CSV',
      fileName: 'Python_M1_Variables_Types_Formatting.py',
      filePath: 'downloads/Python_M1_Variables_Types_Formatting.py',
      extLabel: 'Python (.py)',
      extraName: 'Python_Greach_Sales_Dataset.csv',
      extraPath: 'downloads/Python_Greach_Sales_Dataset.csv',
      extraLabel: 'Sales CSV',
      starterCode: 'student_name = "  amaka okafor  ".strip().title()\nrevenue = 250000\ncost = 145000\nprofit = revenue - cost\nmargin = (profit / revenue) * 100\n\nprint(f"Analyst: {student_name}")\nprint(f"Gross Profit: NGN {profit:,}")\nprint(f"Profit Margin: {margin:.1f}%")',
      description: 'Runnable Module 1 Python script teaching variables, text cleaning (.strip/.title) & formatted executive KPI f-strings.'
    },
    mod2: {
      moduleNum: 2,
      shortLabLabel: 'Module 2 Loops & Logic Lab',
      badge: 'MODULE 2 LIVE PYTHON LAB • if/elif/else Classification, for/while Loops & List Comprehensions',
      name: 'Module 2 Lab Pack: Conditionals, Loops & Comprehensions (.py)',
      fileName: 'Python_M2_ControlFlow_Conditionals_Loops.py',
      filePath: 'downloads/Python_M2_ControlFlow_Conditionals_Loops.py',
      extLabel: 'Python (.py)',
      extraName: 'Python_Greach_Sales_Dataset.csv',
      extraPath: 'downloads/Python_Greach_Sales_Dataset.csv',
      extraLabel: 'Sales CSV',
      starterCode: 'orders = [8500, 22000, 15000, 48000, 6000, 31000]\nfor idx, amt in enumerate(orders, start=1):\n    tier = "VIP" if amt >= 30000 else ("Standard" if amt >= 15000 else "Small")\n    print(f"Order #{idx}: NGN {amt:>7,} -> {tier}")\n\nhigh_value = [x for x in orders if x >= 15000]\nprint(f"\\nHigh-Value Orders: {high_value} (Total: NGN {sum(high_value):,})")',
      description: 'Automate order tier classification and high-value filtering across lists using real Python 3.12 loops.'
    },
    mod3: {
      moduleNum: 3,
      shortLabLabel: 'Module 3 Lists & Dicts Lab',
      badge: 'MODULE 3 LIVE PYTHON LAB • Lists, Dictionaries, Sets (Deduplication) & Record Grouping',
      name: 'Module 3 Lab Pack: Data Structures & City Grouping (.py)',
      fileName: 'Python_M3_Lists_Dicts_Sets_Structures.py',
      filePath: 'downloads/Python_M3_Lists_Dicts_Sets_Structures.py',
      extLabel: 'Python (.py)',
      extraName: 'Python_Greach_Sales_Dataset.csv',
      extraPath: 'downloads/Python_Greach_Sales_Dataset.csv',
      extraLabel: 'Sales CSV',
      starterCode: 'emails = ["amaka@greach.ng", "chidi@greach.ng", "amaka@greach.ng", "fatima@greach.ng"]\nprint("Unique Contacts:", sorted(set(emails)))\n\nrecords = [\n    {"city": "Lagos", "rev": 420000},\n    {"city": "Abuja", "rev": 285000},\n    {"city": "Lagos", "rev": 310000},\n    {"city": "Enugu", "rev": 195000},\n]\ntotals = {}\nfor r in records:\n    totals[r["city"]] = totals.get(r["city"], 0) + r["rev"]\nfor city, rev in sorted(totals.items(), key=lambda kv: kv[1], reverse=True):\n    print(f"{city:<8} | NGN {rev:>9,}")',
      description: 'Deduplicate emails in 1 line with set() and aggregate sales records by city using dictionaries.'
    },
    mod4: {
      moduleNum: 4,
      shortLabLabel: 'Module 4 Functions & try/except Lab',
      badge: 'MODULE 4 LIVE PYTHON LAB • Reusable def Functions, statistics Module & Safe try/except Cleaning',
      name: 'Module 4 Lab Pack: Functions, Modules & Error Handling (.py)',
      fileName: 'Python_M4_Functions_Modules_CSV_Files.py',
      filePath: 'downloads/Python_M4_Functions_Modules_CSV_Files.py',
      extLabel: 'Python (.py)',
      extraName: 'Python_Greach_Sales_Dataset.csv',
      extraPath: 'downloads/Python_Greach_Sales_Dataset.csv',
      extraLabel: 'Sales CSV',
      starterCode: 'import statistics\n\ndef safe_float(raw, fallback=0.0):\n    try:\n        return float(str(raw).replace(",", "").replace("NGN", "").strip())\n    except ValueError:\n        return fallback\n\nraw_prices = ["15,000", "22000", "CORRUPT_ROW", "NGN 31000", "18500"]\nclean = [safe_float(x) for x in raw_prices if safe_float(x) > 0]\nprint("Cleaned Values:", clean)\nprint(f"Mean: NGN {statistics.mean(clean):,.2f} | Median: NGN {statistics.median(clean):,.2f}")',
      description: 'Build reusable cleaning functions with try/except error handling and Python\'s standard statistics module.'
    },
    mod5: {
      moduleNum: 5,
      diagramKey: 'python_pipeline',
      shortLabLabel: 'Module 5 GroupBy Analytics Lab',
      badge: 'MODULE 5 LIVE PYTHON LAB • Tabular Grouping, Margin Calculation & Pandas Analytics Workflows',
      name: 'Module 5 Lab Pack: GroupBy & Tabular Reporting (.py) + CSV',
      fileName: 'Python_M5_NumPy_Pandas_Analytics.py',
      filePath: 'downloads/Python_M5_NumPy_Pandas_Analytics.py',
      extLabel: 'Python (.py)',
      extraName: 'Python_Greach_Sales_Dataset.csv',
      extraPath: 'downloads/Python_Greach_Sales_Dataset.csv',
      extraLabel: 'Sales CSV',
      starterCode: 'rows = [\n    {"region": "Lagos", "rev": 420000, "cost": 240000},\n    {"region": "Lagos", "rev": 275000, "cost": 165000},\n    {"region": "Abuja", "rev": 355000, "cost": 210000},\n    {"region": "Enugu", "rev": 225000, "cost": 145000},\n]\nsummary = {}\nfor r in rows:\n    s = summary.setdefault(r["region"], {"rev": 0, "cost": 0, "n": 0})\n    s["rev"] += r["rev"]; s["cost"] += r["cost"]; s["n"] += 1\n\nfor reg, s in sorted(summary.items(), key=lambda x: x[1]["rev"], reverse=True):\n    margin = ((s["rev"] - s["cost"]) / s["rev"]) * 100\n    print(f"{reg:<8} | Orders: {s[\'n\']} | Rev: NGN {s[\'rev\']:>9,} | Margin: {margin:.1f}%")',
      description: 'Group multi-row regional transactions, compute Gross Profit Margin %, and export clean summary tables.'
    },
    mod6: {
      moduleNum: 6,
      diagramKey: 'python_pipeline',
      shortLabLabel: 'Module 6 Capstone Pipeline Lab',
      badge: 'MODULE 6 LIVE PYTHON LAB • Automated End-to-End Sales Deduplication & Executive KPI Pipeline',
      name: 'Module 6 Lab Pack: Automated Sales Capstone Script (.py) + CSV',
      fileName: 'Python_M6_Capstone_Automated_Sales_Pipeline.py',
      filePath: 'downloads/Python_M6_Capstone_Automated_Sales_Pipeline.py',
      extLabel: 'Python (.py)',
      extraName: 'Python_Greach_Sales_Dataset.csv',
      extraPath: 'downloads/Python_Greach_Sales_Dataset.csv',
      extraLabel: 'Sales CSV',
      starterCode: 'import statistics\n\nraw_rows = [\n    {"id": "ORD-01", "region": "Lagos", "rev": 420000, "cost": 239400},\n    {"id": "ORD-02", "region": "Abuja", "rev": 310000, "cost": 182900},\n    {"id": "ORD-03", "region": "Lagos", "rev": 420000, "cost": 239400},  # Duplicate!\n    {"id": "ORD-04", "region": "Enugu", "rev": 240000, "cost": 151200},\n    {"id": "ORD-05", "region": "Lagos", "rev": 560000, "cost": 308000},\n]\nseen, clean = set(), []\nfor r in raw_rows:\n    if r["id"] not in seen:\n        seen.add(r["id"]); clean.append(r)\ntotal_rev = sum(r["rev"] for r in clean)\ntotal_prof = sum(r["rev"] - r["cost"] for r in clean)\nprint("=== GREACH AUTOMATED EXECUTIVE BRIEF ===")\nprint(f"Valid Orders  : {len(clean)} (Removed {len(raw_rows)-len(clean)} duplicate)")\nprint(f"Total Revenue : NGN {total_rev:,}")\nprint(f"Gross Profit  : NGN {total_prof:,} ({(total_prof/total_rev)*100:.1f}% Margin)")\nprint(f"Median Order  : NGN {statistics.median(r[\'rev\'] for r in clean):,.0f}")',
      description: 'Complete runnable Capstone pipeline: ingest -> deduplicate -> compute KPIs & Median -> print executive report.'
    }
  };

  const MODULE_TOURS = {
    mod1: [
      { id: 'p1_run', badge: '1', title: 'Real Python 3.12 Runtime', whatItIs: 'Executes genuine CPython 3.12 right inside your browser via Pyodide WebAssembly — zero installation needed!', whatToTry: 'Click the green "Run Python" button right now (first run loads Python in ~3–5 sec, after that it runs instantly!).', howYourself: 'Download Python_M1_Variables_Types_Formatting.py to run locally in VS Code or Google Colab too.' },
      { id: 'p1_edit', badge: '2', title: 'Edit & Re-Run Live', whatItIs: 'You can modify any variable, string, or formula inside the dark code editor and immediately see the output below.', whatToTry: 'Change revenue = 250000 to 400000 and click "Run Python" — watch Gross Profit & Profit Margin % recalculate live!', howYourself: 'Use f-strings (f"NGN {profit:,}") to print clean commas and 1-decimal percentages.' }
    ],
    mod2: [
      { id: 'p2_loop', badge: '1', title: 'Real Loops & Conditionals', whatItIs: 'Processes every item in orders automatically using enumerate(), if/elif/else, and a 1-line List Comprehension!', whatToTry: 'Click "Run Python", then add ", 75000" to the orders list and run again to watch Python auto-classify it as VIP!', howYourself: 'Remember Python defines indented blocks with 4 spaces after a colon (:).' }
    ],
    mod3: [
      { id: 'p3_dict', badge: '1', title: 'Deduplication & Grouping', whatItIs: 'Demonstrates set() removing duplicate emails in 1 line and a dictionary accumulating revenue per city.', whatToTry: 'Add another {"city": "Enugu", "rev": 350000} row and click Run Python — watch Enugu climb the sorted leaderboard!', howYourself: 'Always use dict.get(key, 0) so missing keys never crash with KeyError.' }
    ],
    mod4: [
      { id: 'p4_err', badge: '1', title: 'Crash-Proof try / except', whatItIs: 'Notice "CORRUPT_ROW" inside raw_prices! Instead of crashing the script, safe_float() catches ValueError cleanly.', whatToTry: 'Click Run Python and verify CORRUPT_ROW is skipped cleanly while Mean & Median compute accurately!', howYourself: 'Always wrap messy external CSV conversions inside try / except ValueError.' }
    ],
    mod5: [
      { id: 'p5_grp', badge: '1', title: 'Regional GroupBy Table', whatItIs: 'Groups multi-row transactions by Region, summing Revenue & Cost to print a formatted Margin % summary table.', whatToTry: 'Click Run Python and inspect the aligned console report — then download Python_Greach_Sales_Dataset.csv to practice with Pandas!', howYourself: 'In Pandas locally, df.groupby("Region")["Revenue_NGN"].agg(["count", "sum", "mean"]) does this in 1 line!' }
    ],
    mod6: [
      { id: 'p6_cap', badge: '1', title: 'Automated Capstone Pipeline', whatItIs: 'Runs a full 4-stage pipeline: Raw Rows -> Deduplicate by ID -> Compute Revenue, Profit, Margin & Median -> Print Executive Brief!', whatToTry: 'Click Run Python and verify ORD-03 duplicate is caught, then download Python_M6_Capstone_Automated_Sales_Pipeline.py!', howYourself: 'Extend this script with your own CSV and click Capstone Rubric in the top bar to claim your certificate.' }
    ]
  };

  function makeLesson(id, title, duration, concept, whyItMatters, glossary, steps, code, breakdown, proTip, commonMistake, practiceTask, quiz) {
    return { id, title, duration, concept, whyItMatters, glossary, steps, code, breakdown, proTip, commonMistake, practiceTask, quiz };
  }

  const CURRICULUM = [
    {
      module: 'Module 1: Python Basics & Data Types',
      tag: 'MODULE 1 • FOUNDATIONS',
      modKey: 'mod1',
      lessons: [
        makeLesson(
          'PY_1', '1. Welcome to Python & Writing Your Very First Script', '12 min self-paced',
          'Python is the #1 programming language for data analytics, Excel automation, and AI — because its syntax is clean, direct, and easy to read! Unlike older programming languages full of cryptic curly braces and semicolons, Python lets a complete beginner print a formatted business message in ONE single line: print("Hello, Data Analyst!").\n\nAnything starting with the # symbol is a Comment — Python completely ignores comments when running, so you use them to leave helpful notes explaining what your script does.',
          'Learning Python turns tedious 3-hour weekly spreadsheet copy-paste chores into 2-second automated scripts you run with one click.',
          [
            { term: 'print(...)', meaning: 'Python\'s built-in command to display text, numbers, or calculation results in the output console.' },
            { term: 'Comment (#)', meaning: 'Human-readable notes starting with # that Python ignores during execution.' },
            { term: 'Pyodide (Python 3.12)', meaning: 'A real Python interpreter running right inside your browser so you can practice immediately without installing anything!' }
          ],
          [
            { title: 'Switch to "View How It Looks (Module 1 Lab)"', detail: 'Click the right switcher button at the top (or "Try in Lab" below) to open our real Python 3.12 console.', result: 'You see the starter Python script ready in the dark editor.' },
            { title: 'Click the green "Run Python" button', detail: 'First run loads the real Python 3.12 WebAssembly engine in ~3–5 seconds; every run after that executes in milliseconds!', result: 'Clean green console output prints Amaka\'s formatted Gross Profit and Margin %!' },
            { title: 'Edit a print() message and re-run', detail: 'Add print("My first Python script works!") at the bottom and click Run Python.', result: 'Your custom message prints directly in the console!' }
          ],
          'print("Hello, Greach Impact Data Analyst!")\n# Comments start with # and explain your code',
          ['Quotes ("..." or \'...\') wrap text strings.', 'Lines starting with # are helpful notes for humans.'],
          'Write short comments above tricky calculations — 3 months from now, your future self will thank you!',
          'Capitalizing Print("Hi") instead of lowercase print("Hi") — Python is strictly case-sensitive!',
          'Open Module 1 Live Lab, click Run Python, and add a print() line showing your own name.',
          { q: 'Which function displays output to the console in Python?', options: ['print()', 'echo()', 'console.log()', 'display()'], correctIndex: 0, explanation: 'Python uses the built-in print() function to output text and values.' }
        ),
        makeLesson(
          'PY_2', '2. Variables & Core Data Types (int, float, str, bool)', '14 min self-paced',
          'Think of a Variable as a labeled storage jar in your kitchen. Instead of repeating the number 250000 in ten formulas, you store it once in a cleanly named jar: revenue = 250000.\n\nPython automatically knows 4 everyday Data Types:\n• int (Integer): Whole numbers with no decimal (courses_completed = 4, revenue = 250000).\n• float (Floating-Point): Numbers with decimals (avg_score = 94.5, tax_rate = 0.075).\n• str (String): Text inside quotes (student_name = "Amaka").\n• bool (Boolean): Pure True or False (capital T / F, NO quotes!).',
          'Knowing data types prevents classic bugs like trying to add text "500" + number 100 (which throws a TypeError!).',
          [
            { term: 'Variable', meaning: 'A named container storing a value in memory using = (e.g., revenue = 250000).' },
            { term: 'int vs float', meaning: 'int = whole numbers (250); float = decimal numbers (94.5).' },
            { term: 'str & bool', meaning: 'str = text inside quotes ("Lagos"); bool = True or False.' }
          ],
          [
            { title: 'Create 4 variables & check their types with type()', detail: 'In Module 1 Live Lab, run print(type(94.5), type(4), type("Lagos"), type(True)).', result: 'Python prints <class \'float\'> <class \'int\'> <class \'str\'> <class \'bool\'>!' }
          ],
          'student_name = "Amaka"\ncourses_completed = 4\navg_score = 94.5\nis_certified = True\nprint(student_name, type(avg_score))',
          ['Use descriptive snake_case variable names (avg_score, total_revenue) — never cryptic single letters like a, b, c.', 'True and False MUST start with a capital letter and have NO quotes.'],
          'Remember: typing "True" inside quotes turns it into plain text (str) instead of a real boolean (bool)!',
          'Putting spaces or starting a variable with a number (e.g., 1st_sale = 500 or total sales = 500 throws SyntaxError!).',
          'In Module 1 Lab, create variables price = 25000 and qty = 3, multiply them into total, and print total.',
          { q: 'What data type is the value 94.5 in Python?', options: ['float', 'int', 'str', 'bool'], correctIndex: 0, explanation: 'Numbers containing a decimal point are stored as float values.' }
        ),
        makeLesson(
          'PY_3', '3. Cleaning Messy Text & Formatting Reports with f-Strings', '15 min self-paced',
          'Real-world Excel and CSV exports are full of ugly text: extra spaces ("  lagos  "), inconsistent caps ("ABUJA", "abuja"), or currency symbols stuck inside numbers ("NGN 25,000"). Python cleans text in ONE chained line:\n\nclean_city = "  lagos  ".strip().title() -> "Lagos"!\n\nAnd to build crisp executive output, put the letter f right before your opening quote (an f-string) and drop variables inside curly braces {}: f"Revenue: NGN {total:,}" automatically adds thousand commas!',
          'Text cleaning is 60% of real data analyst work — .strip(), .title(), .lower(), .replace(), and f-strings save hours every week.',
          [
            { term: '.strip()', meaning: 'Trims invisible leading and trailing spaces from both ends of a string.' },
            { term: '.title() / .lower()', meaning: '.title() capitalizes Each Word; .lower() turns everything lowercase.' },
            { term: 'f-String', meaning: 'Formatted string starting with f"..." that injects live variables and formatting like {val:,.2f} cleanly inside text.' }
          ],
          [
            { title: 'Clean dirty text in Module 1 Live Lab', detail: 'Run raw_city = "  lagos  "; print(raw_city.strip().title()) in our Pyodide lab.', result: 'Outputs clean "Lagos" with zero extra spaces!' },
            { title: 'Format currency & percentages with f-strings', detail: 'Notice f"NGN {profit:,}" adds commas (NGN 105,000) and f"{margin:.1f}%" rounds cleanly to 1 decimal (42.0%)!', result: 'Executive-ready text output with zero messy concatenation.' }
          ],
          'raw_city = "  lagos  "\nclean_city = raw_city.strip().title()\nrevenue = 1450000\nprint(f"Hub Location: {clean_city} | Sales: NGN {revenue:,}")',
          ['.strip() removes spaces first, then .title() capitalizes cleanly.', '{revenue:,} adds commas automatically; {pct:.1f} rounds to 1 decimal place.'],
          'Chain .strip().lower() on every email column before comparing or deduplicating customer lists!',
          'Forgetting the leading f before the quote — print("Total: {revenue}") literally prints the word "{revenue}" instead of the number!',
          'In Module 1 Lab, clean raw_name = "   chidi OBI  " into "Chidi Obi" and print it using an f-string.',
          { q: 'What does "  Lagos  ".strip() return?', options: ['"Lagos"', '"LAGOS"', '"lagos"', '"  Lagos"'], correctIndex: 0, explanation: '.strip() removes leading and trailing whitespace while preserving original capitalization.' }
        ),
        makeLesson(
          'PY_4', '4. Math, Profit Margins & Comparison Operators', '14 min self-paced',
          'Python works like a super-powered calculator with standard operators: + (add), - (subtract), * (multiply), / (divide), and ** (power/exponent, e.g., 2 ** 3 = 8).\n\nFor comparing KPIs against targets, Python uses == (is equal to?), != (not equal), >, >=, <, <=. Notice the crucial difference: ONE equals sign (=) STORES a value (revenue = 250000); TWO equals signs (==) CHECKS if two values match (status == "Completed")!',
          'Every KPI formula — Profit Margin, Growth %, Target Variance, and Discount Calculation — relies on clean arithmetic and comparisons.',
          [
            { term: '= vs ==', meaning: 'Single = assigns a variable; Double == checks equality and returns True or False.' },
            { term: '** (Exponent)', meaning: 'Raises a number to a power (e.g., 10 ** 2 = 100, and 16 ** 0.5 = 4.0 square root!).' }
          ],
          [
            { title: 'Compute Profit Margin % in Module 1 Live Lab', detail: 'Run the pre-loaded Module 1 script and inspect margin = (profit / revenue) * 100.', result: 'Outputs Profit Margin: 42.0% cleanly.' },
            { title: 'Test a KPI benchmark comparison', detail: 'Add print("Healthy Margin?", margin >= 35) and click Run Python!', result: 'Prints "Healthy Margin? True"!' }
          ],
          'revenue = 250000\ncost = 145000\nmargin_pct = ((revenue - cost) / revenue) * 100\nprint(f"Profit Margin: {margin_pct:.1f}% | Target Met: {margin_pct >= 35}")',
          ['Parentheses around (revenue - cost) guarantee subtraction happens BEFORE dividing by revenue!'],
          'Remember PEMDAS order of operations: always use parentheses in growth formulas ((new - old) / old) * 100.',
          'Writing if status = "Paid": with a single = instead of double == — Python raises an immediate SyntaxError!',
          'In Module 1 Lab, calculate YoY Growth % when rev_2025 = 180000 and rev_2026 = 250000 using ((rev_2026 - rev_2025) / rev_2025) * 100.',
          { q: 'Which operator checks if two values are equal in Python?', options: ['==', '=', '===', ':='], correctIndex: 0, explanation: '== checks equality, while single = assigns a value to a variable.' }
        )
      ]
    },
    {
      module: 'Module 2: Control Flow, Conditionals & Loops',
      tag: 'MODULE 2 • LOGIC & LOOPS',
      modKey: 'mod2',
      lessons: [
        makeLesson(
          'PY_5', '5. Decision Making with if / elif / else (Indentation Explained!)', '15 min self-paced',
          'Whenever you want your script to make automatic business decisions — like grading students (Distinction / Pass / Review) or flagging VIP orders — you use if / elif / else.\n\nNotice Python\'s signature rule: after every if, elif, or else line you put a colon (:), and every line INSIDE that branch is indented by 4 spaces! That indentation tells Python exactly which lines belong to which branch.',
          'Conditional logic replaces fragile nested Excel IF(IF(IF(...))) formulas with crystal-clear readable rules.',
          [
            { term: 'elif', meaning: 'Short for "else if" — checks a second condition only if the first if was False.' },
            { term: 'Indentation (4 spaces)', meaning: 'Leading spaces that tell Python which lines belong inside an if, for, or def block.' }
          ],
          [
            { title: 'Test a 3-tier grading block in Module 2 Lab', detail: 'Run the if / elif / else block and test changing score from 86 to 65 to 45.', result: 'Grade automatically switches from Distinction -> Pass -> Review!' }
          ],
          'score = 86\nif score >= 80:\n    grade = "Distinction"\nelif score >= 60:\n    grade = "Pass"\nelse:\n    grade = "Review"\nprint(f"Score {score} -> {grade}")',
          ['Python checks top-to-bottom and stops at the FIRST True branch.', 'Consistent 4-space indentation is mandatory inside every block.'],
          'Order thresholds from HIGHEST to LOWEST (>= 80 before >= 60) so 86 gets "Distinction" instead of stopping at ">= 60"!',
          'Forgetting the colon (:) at the end of if score >= 80: or mixing tabs and spaces.',
          'In Module 2 Lab, write an if/elif/else block that flags an order >= 50000 as "Enterprise", >= 20000 as "Pro", else "Standard".',
          { q: 'How does Python define code blocks inside an if statement?', options: ['Indentation (spaces)', 'Curly braces {}', 'Semicolons ;', 'BEGIN / END'], correctIndex: 0, explanation: 'Python relies on consistent indentation (4 spaces) after a colon to define code blocks.' }
        ),
        makeLesson(
          'PY_6', '6. Automating Repetitive Work with for Loops', '15 min self-paced',
          'Imagine processing 5,000 sales invoices one by one — typing 5,000 print() lines is impossible! A for loop says: "For EVERY single item inside this list, run the exact same indented block automatically!"\n\nYou can loop directly over a list of orders (for amount in revenues:) OR loop a fixed number of times using range(5) (which produces 0, 1, 2, 3, 4 — 5 clean iterations!).',
          'for loops are the engine of automation: cleaning 50 CSV files takes the exact same 4 lines of Python as cleaning 1 file!',
          [
            { term: 'for Loop', meaning: 'Repeats an indented block of code once for every element in a list, string, or range().' },
            { term: 'enumerate(list, start=1)', meaning: 'Handy helper that gives you BOTH the row number (1, 2, 3...) AND the value during a for loop!' }
          ],
          [
            { title: 'Run the Module 2 Live Loop Lab', detail: 'Click "View How It Looks (Module 2 Loops & Logic Lab)" and hit Run Python!', result: 'All 6 orders are numbered, classified (VIP / Standard / Small), and printed cleanly in 1 millisecond!' }
          ],
          'revenues = [45000, 62000, 81000]\nfor idx, amount in enumerate(revenues, start=1):\n    print(f"Order #{idx}: NGN {amount:,}")',
          ['range(5) starts at 0 and stops BEFORE 5 (0, 1, 2, 3, 4 = 5 total loops).', 'enumerate(..., start=1) starts human numbering cleanly at 1.'],
          'Give your loop variable a clear singular name matching the plural list: for order in orders: or for city in cities:!',
          'Forgetting to indent the print() line inside the for loop — Python raises IndentationError.',
          'Add two more order amounts (e.g., 120000 and 9000) to orders in Module 2 Live Lab and re-run!',
          { q: 'How many times does `for i in range(5):` iterate?', options: ['5 times (0 through 4)', '6 times', '4 times', '1 time'], correctIndex: 0, explanation: 'range(5) generates 0, 1, 2, 3, 4 — five iterations total.' }
        ),
        makeLesson(
          'PY_7', '7. while Loops, break & continue', '14 min self-paced',
          'While a for loop runs over a known list, a while loop keeps repeating AS LONG AS a condition remains True (e.g., retrying a network sync up to 3 times). Always make sure your counter updates inside the loop so it eventually stops — and remember two handy control words:\n• break: Exit the loop IMMEDIATELY.\n• continue: Skip the rest of THIS iteration and jump to the next one.',
          'while loops with break handle retry logic, pagination through API pages, and interactive CLI prompts.',
          [
            { term: 'while Loop', meaning: 'Repeats while a boolean condition stays True.' },
            { term: 'break vs continue', meaning: 'break stops the entire loop immediately; continue skips only the current item.' }
          ],
          [
            { title: 'Run a safe 3-attempt while loop in Module 2 Lab', detail: 'Run attempts = 0; while attempts < 3: attempts += 1; print("Attempt:", attempts) in the Pyodide lab.', result: 'Prints Attempt 1, Attempt 2, Attempt 3 and stops cleanly!' }
          ],
          'attempts = 0\nwhile attempts < 3:\n    attempts += 1\n    print("Checking sync attempt:", attempts)\n    if attempts == 2:\n        print("Connected! Stopping early.")\n        break',
          ['attempts += 1 is clean shorthand for attempts = attempts + 1.', 'break exits the loop immediately on attempt 2 without running attempt 3!'],
          'Always double-check that your while loop condition can become False (or hits a break) before clicking Run!',
          'Forgetting attempts += 1 inside a while loop — creating an infinite loop that never terminates!',
          'In Module 2 Live Lab, run a loop over [100, -50, 200, 300] using `if x < 0: continue` to skip negative refunds and print only positive sales.',
          { q: 'Which keyword immediately exits the nearest enclosing loop?', options: ['break', 'skip', 'stop', 'exit_loop'], correctIndex: 0, explanation: 'break terminates the enclosing loop right away.' }
        ),
        makeLesson(
          'PY_8', '8. One-Line Filtering with List Comprehensions', '14 min self-paced',
          'Instead of writing 4 lines to create an empty list, loop through orders, check if >= 15000, and append — Python lets you filter and transform a list in ONE crisp, English-like line called a List Comprehension:\n\nhigh_value = [x for x in orders if x >= 15000]\n\nRead it straight aloud: "Give me x, for every x in orders, if x is at least 15000!"',
          'List comprehensions are used constantly in real Python analytics code to clean strings, filter thresholds, and calculate discounted price lists.',
          [
            { term: 'List Comprehension', meaning: 'Compact 1-line syntax [expression for item in list if condition] that creates a new transformed/filtered list.' }
          ],
          [
            { title: 'Test a List Comprehension in Module 2 Live Lab', detail: 'Look at the bottom 2 lines of the Module 2 starter script: high_value = [x for x in orders if x >= 15000]. Click Run Python!', result: 'Instantly extracts [22000, 15000, 48000, 31000] and sums them to NGN 116,000!' }
          ],
          'orders = [8500, 22000, 15000, 48000, 6000, 31000]\nhigh_value = [x for x in orders if x >= 15000]\nwith_vat = [round(x * 1.075, 2) for x in high_value]\nprint("High Value:", high_value)\nprint("With 7.5% VAT:", with_vat)',
          ['Part 1 (x * 1.075): what to put in the new list.', 'Part 2 (for x in orders): where items come from.', 'Part 3 (if x >= 15000): optional filter!'],
          'Keep list comprehensions simple and readable — if logic requires 3 nested conditions, a normal for loop is clearer!',
          'Writing a giant unreadable 200-character nested comprehension instead of a clean 5-line function.',
          'In Module 2 Live Lab, write a list comprehension that doubles every number in [10, 20, 30, 40] -> [20, 40, 60, 80].',
          { q: 'What does [x * 2 for x in [1, 2, 3]] evaluate to?', options: ['[2, 4, 6]', '[1, 2, 3]', '6', '(2, 4, 6)'], correctIndex: 0, explanation: 'The list comprehension multiplies each item by 2 and returns [2, 4, 6].' }
        )
      ]
    },
    {
      module: 'Module 3: Core Data Structures',
      tag: 'MODULE 3 • DATA STRUCTURES',
      modKey: 'mod3',
      lessons: [
        makeLesson(
          'PY_9', '9. Lists, Zero-Indexing & Top-N Slicing', '15 min self-paced',
          'A Python List stores an ordered collection inside square brackets [72, 85, 91, 68, 95]. Here is the #1 rule every programmer learns on Day 1: Python starts counting at ZERO (0), NOT 1! So scores[0] is the FIRST item (72), scores[1] is the second (85), and scores[-1] is a super handy shortcut for the VERY LAST item (95)!\n\nWant the Top 3 highest scores? Sort descending and slice [:3]: sorted(scores, reverse=True)[:3]!',
          'Indexing and slicing work identically across Python Lists, NumPy arrays, and Pandas DataFrames.',
          [
            { term: 'Zero-Based Indexing', meaning: 'First element is index 0; last element is index -1.' },
            { term: 'Slicing [:3]', meaning: 'Grabs items from index 0 up to (not including) index 3 — the exact first 3 items!' }
          ],
          [
            { title: 'Extract Top 3 scores & summary KPIs in Module 3 Lab', detail: 'Run scores = [72, 85, 91, 68, 95]; print("Top 3:", sorted(scores, reverse=True)[:3], "Avg:", sum(scores)/len(scores)).', result: 'Outputs Top 3: [95, 91, 85] and Avg: 82.2!' }
          ],
          'scores = [72, 85, 91, 68, 95]\ntop_three = sorted(scores, reverse=True)[:3]\nprint("First:", scores[0], "| Last:", scores[-1], "| Top 3:", top_three)',
          ['sorted(scores, reverse=True) returns a brand-new sorted copy without modifying the original list.', '[:3] slices the first 3 items cleanly.'],
          'Use sum(x) / len(x) for quick averages, and min(x) / max(x) for instant range checks!',
          'Asking for scores[1] expecting the first item — remember index 0 is ALWAYS first in Python!',
          'In Module 3 Lab, slice the BOTTOM 2 lowest scores from [72, 85, 91, 68, 95] using sorted(scores)[:2].',
          { q: 'What is the index of the first element in a Python list?', options: ['0', '1', '-1', 'first'], correctIndex: 0, explanation: 'Python lists are zero-indexed, so index 0 is always the first item.' }
        ),
        makeLesson(
          'PY_10', '10. Dictionaries (Key-Value Business Records)', '16 min self-paced',
          'While Lists find items by position (0, 1, 2), Dictionaries store labeled Key-Value pairs inside curly braces {} — just like a single row of a spreadsheet or a JSON API record: student = {"name": "Chidi", "course": "Python", "score": 92}.\n\nTo read a value safely without crashing if a key is missing, use .get("phone", "N/A") instead of student["phone"]!',
          'JSON APIs, Supabase records, and Pandas DataFrame rows all map directly to Python Dictionaries.',
          [
            { term: 'Dictionary {key: value}', meaning: 'Unordered/insertion-ordered key-value lookup table (instant O(1) lookup by key name).' },
            { term: '.get(key, default)', meaning: 'Safely looks up a key and returns default (like 0 or "N/A") if that key does not exist — zero KeyError crashes!' }
          ],
          [
            { title: 'Group revenue by city using dict.get() in Module 3 Lab', detail: 'Click "View How It Looks (Module 3 Lists & Dicts Lab)" and click Run Python! Inspect totals[city] = totals.get(city, 0) + rev.', result: 'Lagos combines 420k + 310k = NGN 730,000 cleanly with zero KeyError!' }
          ],
          'student = {"name": "Chidi", "course": "Python", "score": 92}\nprint("Course:", student["course"])\nprint("Phone :", student.get("phone", "Not Provided"))',
          ['student.get("phone", "Not Provided") safely returns "Not Provided" instead of crashing your script!'],
          'totals[key] = totals.get(key, 0) + amount is the #1 most useful pure-Python aggregation pattern — memorize it!',
          'Writing student["phone"] when some customer records are missing phone numbers, causing an unhandled KeyError crash.',
          'In Module 3 Live Lab, add a new city {"city": "Kano", "rev": 250000} to records and watch it appear automatically in the sorted city totals!',
          { q: 'How do you safely read a dictionary key with a default fallback if missing?', options: ['student.get("phone", "N/A")', 'student["phone"]', 'student.find("phone")', 'student.pop()'], correctIndex: 0, explanation: '.get(key, default) returns the fallback cleanly when a key is absent.' }
        ),
        makeLesson(
          'PY_11', '11. Tuples & Sets (1-Line Deduplication!)', '14 min self-paced',
          'Python gives you two more super-useful collections alongside Lists and Dictionaries:\n• Tuple (parentheses ()): An immutable (locked) list for fixed pairs like coordinates (6.5244, 3.3792) or fixed settings that shouldn\'t accidentally change.\n• Set (set()): A collection that AUTOMATICALLY deletes all duplicates! Have 10,000 customer emails with duplicates? set(emails) deduplicates the entire list in 1 millisecond!',
          'Sets make deduplicating order IDs, counting unique active users (DAU/MAU), and finding overlapping customer lists effortless.',
          [
            { term: 'Set (set())', meaning: 'Collection of strictly unique items — automatically removes duplicates and supports fast membership checks ("x in seen").' },
            { term: 'Tuple (a, b)', meaning: 'Fixed, unchangeable sequence useful for returning multiple values from a function.' }
          ],
          [
            { title: 'Deduplicate emails in 1 line in Module 3 Live Lab', detail: 'Inspect Line 1–2 of the Module 3 starter script: unique = sorted(set(emails)). Click Run Python!', result: '4 emails with a duplicate Amaka cleanly reduce to 3 unique sorted contacts!' }
          ],
          'emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com"]\nunique_emails = sorted(set(emails))\nprint(f"Raw: {len(emails)} -> Unique: {len(unique_emails)} -> {unique_emails}")',
          ['set(emails) removes all duplicates instantly; wrapping in sorted(...) turns it back into an alphabetized list.'],
          'Checking `if order_id in seen_set:` is 1,000× faster than checking `if order_id in seen_list:` on big datasets!',
          'Trying to access a set by index like unique_set[0] — sets have no index positions; convert with list(my_set) or sorted(my_set) first.',
          'Add 2 duplicate emails to emails in Module 3 Live Lab and confirm len(set(emails)) stays 3!',
          { q: 'Which Python collection automatically removes duplicate items?', options: ['set', 'list', 'tuple', 'string'], correctIndex: 0, explanation: 'Sets store only unique elements and discard duplicates automatically.' }
        ),
        makeLesson(
          'PY_12', '12. Combining Lists of Dictionaries (Pure-Python Tables!)', '15 min self-paced',
          'Put a List and Dictionaries together — [{row1}, {row2}, {row3}] — and you have a complete structured table right inside pure Python! Every CSV row loaded by csv.DictReader and every JSON array returned by an API arrives as a List of Dictionaries — the exact stepping stone to Pandas DataFrames!',
          'Once you master looping over Lists of Dictionaries, you can aggregate any API response or CSV export even without external libraries.',
          [
            { term: 'List of Dictionaries', meaning: 'A list where each element is a dictionary representing one table row (e.g., [{"city": "Lagos", "rev": 420000}, ...]).' }
          ],
          [
            { title: 'Sum & filter a List of Dictionaries in Module 3 Lab', detail: 'Run total = sum(r["rev"] for r in records) and lagos_total = sum(r["rev"] for r in records if r["city"] == "Lagos") in the lab.', result: 'Computes exact grand total and Lagos-only total in 1 line each!' }
          ],
          'orders = [\n    {"city": "Lagos", "amt": 50000},\n    {"city": "Abuja", "amt": 40000},\n    {"city": "Lagos", "amt": 75000}\n]\ntotal = sum(o["amt"] for o in orders)\nlagos = sum(o["amt"] for o in orders if o["city"] == "Lagos")\nprint(f"Total: NGN {total:,} | Lagos: NGN {lagos:,}")',
          ['sum(o["amt"] for o in orders) is a clean generator expression — fast and memory-efficient!'],
          'Remember: SQL WHERE + SUM() in Python is simply sum(r["amt"] for r in rows if condition)!',
          'Forgetting quotes around the dictionary key (o[amt] instead of o["amt"]).',
          'In Module 3 Lab, compute the count of orders where rev >= 30000 using sum(1 for r in records if r["rev"] >= 30000).',
          { q: 'What does sum(o["amt"] for o in orders) compute?', options: ['Total amount across all order dictionaries', 'Count of orders', 'Highest order', 'List of cities'], correctIndex: 0, explanation: 'It extracts and sums the "amt" value from every dictionary in the orders list.' }
        )
      ]
    },
    {
      module: 'Module 4: Functions, Modules & Files',
      tag: 'MODULE 4 • FUNCTIONS & FILES',
      modKey: 'mod4',
      lessons: [
        makeLesson(
          'PY_13', '13. Writing Reusable Functions (def & return)', '16 min self-paced',
          'Rule of Professional Programming (DRY — "Don\'t Repeat Yourself"): whenever you calculate the same formula twice (like discount price, VAT, or profit margin), package it into a reusable Function using def! Pass inputs as parameters, compute the result, and hand it back cleanly with return so you can reuse it anywhere in your script.',
          'Clean functions turn messy 200-line scripts into modular, bug-free analytics pipelines that teammates can read and test easily.',
          [
            { term: 'def function_name(params):', meaning: 'Defines a reusable named block of Python code.' },
            { term: 'return vs print()', meaning: 'print() only shows text on screen; return hands the actual calculated value back so other formulas can use it!' }
          ],
          [
            { title: 'Write & call a discount function in Module 4 Lab', detail: 'Run def apply_discount(price, pct=20): return price * (1 - pct/100) and call apply_discount(25000, 80) and apply_discount(25000).', result: 'First call returns 5000.0 (80% off); second call uses the default 20% off -> 20000.0!' }
          ],
          'def apply_discount(price, pct=20):\n    return price * (1 - pct / 100)\n\nprint("80% Promo:", apply_discount(25000, 80))\nprint("Default 20%:", apply_discount(25000))',
          ['pct=20 sets a helpful default value if the caller doesn\'t specify a discount percentage.', 'return hands back a float so you can sum or store the result.'],
          'Give every function ONE clear verb name (clean_price, calc_margin, load_sales) — if a function does 5 unrelated things, split it!',
          'Using print() inside a function instead of return — the caller gets None and crashes when trying to do math on the result!',
          'In Module 4 Lab, write a function calc_margin(rev, cost) that returns ((rev - cost) / rev) * 100 and test it on (250000, 145000).',
          { q: 'Which keyword defines a new function in Python?', options: ['def', 'function', 'func', 'create'], correctIndex: 0, explanation: 'Python functions are declared using the def keyword.' }
        ),
        makeLesson(
          'PY_14', '14. Importing Python\'s Built-In Standard Library (statistics, math, datetime)', '14 min self-paced',
          'Python ships "batteries included" — you don\'t have to write Mean, Median, Standard Deviation, Square Root, or Date math from scratch! Just type `import statistics`, `import math`, or `import datetime` at the top of your script to unlock battle-tested tools immediately — even right inside our browser Pyodide lab!',
          'Using standard library modules makes your scripts shorter, faster, and far less error-prone than hand-coding math formulas.',
          [
            { term: 'import statistics', meaning: 'Built-in Python library providing mean(), median(), stdev(), and quantiles() out of the box.' },
            { term: 'import datetime', meaning: 'Built-in library for today\'s date, timestamping reports, and calculating days between dates.' }
          ],
          [
            { title: 'Run import statistics in Module 4 Live Lab', detail: 'Click "View How It Looks (Module 4 Functions & try/except Lab)" and click Run Python!', result: 'Python imports statistics and prints exact Mean (NGN 21,625.00) and Median (NGN 20,250.00)!' }
          ],
          'import statistics, datetime\n\nprices = [15000, 22000, 31000, 18500]\nprint("Report Date:", datetime.date.today())\nprint(f"Mean: NGN {statistics.mean(prices):,.2f} | Median: NGN {statistics.median(prices):,.2f}")',
          ['Put all import statements cleanly at the very top of your Python file.'],
          'Explore statistics.stdev(prices) and statistics.quantiles(prices) — built right into Python 3.12 with zero installs!',
          'Naming your own Python file `statistics.py` or `math.py` on your computer — that shadows Python\'s real built-in library!',
          'In Module 4 Lab, add `statistics.stdev(clean)` to print the sample standard deviation alongside Mean and Median.',
          { q: 'Which built-in module provides mean() and median() out of the box?', options: ['statistics', 'random', 'os', 'sys'], correctIndex: 0, explanation: 'Python includes the statistics module in its standard library.' }
        ),
        makeLesson(
          'PY_15', '15. Reading & Writing CSV and JSON Business Files Safely', '15 min self-paced',
          'Almost every business tool (banks, CRMs, Excel, Paystack, Shopify) exports CSV or JSON files. Python reads them cleanly with the built-in `csv` and `json` modules using the `with open(...)` context manager — which automatically closes the file safely the instant your code finishes (even if an error occurs halfway through!).',
          'Automating CSV ingestion and JSON export is the bridge between Python basics and real workplace automation.',
          [
            { term: 'with open(...) as f:', meaning: 'Safe Python context manager that opens a file and guarantees it closes automatically afterward.' },
            { term: 'csv.DictReader(f)', meaning: 'Reads each CSV row directly into a handy dictionary using Row 1 headers as keys!' }
          ],
          [
            { title: 'Download Python_Greach_Sales_Dataset.csv', detail: 'Click "Sales CSV" in the Module 4 Resource Bar above to inspect the exact 12-row dataset.', result: 'You have a clean local CSV file ready to read in VS Code, Google Colab, or Pandas.' },
            { title: 'Practice csv.DictReader right inside our browser lab using io.StringIO!', detail: 'Even in the browser, you can test csv.DictReader with `import csv, io` on sample CSV text!', result: 'Every CSV row becomes a clean dictionary automatically!' }
          ],
          'import csv\nwith open("Python_Greach_Sales_Dataset.csv", mode="r", encoding="utf-8") as f:\n    rows = list(csv.DictReader(f))\nprint(f"Loaded {len(rows)} sales records! First region:", rows[0]["Region"])',
          ['encoding="utf-8" prevents crashes on currency symbols like ₦ or accented names.', 'csv.DictReader automatically maps column headers to dictionary keys.'],
          'Remember: CSV files store EVERYTHING as strings — always convert numeric columns with float(row["Revenue_NGN"]) before summing!',
          'Opening a file with plain f = open("sales.csv") and forgetting f.close(), leaving files locked on Windows!',
          'Download Python_Greach_Sales_Dataset.csv and Python_M4_Functions_Modules_CSV_Files.py to test running locally on your computer.',
          { q: 'Why is `with open(...)` preferred over plain `open(...)`?', options: ['It automatically closes the file safely after the block finishes', 'It doubles file size', 'It deletes the file', 'It encrypts text'], correctIndex: 0, explanation: 'The with context manager guarantees files close cleanly even when errors occur.' }
        ),
        makeLesson(
          'PY_16', '16. Crash-Proof Data Scripts with try / except', '15 min self-paced',
          'Imagine processing a 50,000-row CSV overnight, and Row #49,812 has "N/A" typed inside the Revenue column! Without error handling, `float("N/A")` crashes your entire script with ValueError and wastes the whole run.\n\nWrapping risky conversions inside `try: ... except ValueError:` lets your script catch dirty rows gracefully, log or replace them with 0.0, and finish all 50,000 rows without ever crashing!',
          'Resilient error handling separates hobby scripts from production-grade data pipelines.',
          [
            { term: 'try / except', meaning: 'Attempts code inside try:; if a specific exception (like ValueError or ZeroDivisionError) happens, runs except: safely instead of crashing.' }
          ],
          [
            { title: 'Run safe_float() on dirty data in Module 4 Live Lab', detail: 'Open Module 4 Live Lab — notice "CORRUPT_ROW" inside raw_prices! Click Run Python.', result: 'safe_float() catches ValueError on CORRUPT_ROW and cleanly computes Mean & Median on the 4 valid prices!' }
          ],
          'def safe_float(raw, fallback=0.0):\n    try:\n        return float(str(raw).replace(",", "").replace("NGN", "").strip())\n    except ValueError:\n        return fallback\n\nprint(safe_float("25,000"), safe_float("BROKEN_CELL"))',
          ['Catch specific errors like ValueError or ZeroDivisionError — avoid bare `except:` which hides typos in your own code!'],
          'Always strip commas (",") and currency labels ("NGN", "₦") before calling float() on financial text!',
          'Leaving a bare `except: pass` that silently swallows real bugs so you never realize your script did nothing.',
          'In Module 4 Live Lab, add "N/A" and "42,500" to raw_prices and click Run Python to confirm "N/A" is skipped safely!',
          { q: 'Which block runs when an exception is raised inside `try:`?', options: ['except', 'else', 'loop', 'catch'], correctIndex: 0, explanation: 'Python catches and handles exceptions inside the except block.' }
        )
      ]
    },
    {
      module: 'Module 5: Data Analysis with NumPy & Pandas',
      tag: 'MODULE 5 • PANDAS ANALYTICS',
      modKey: 'mod5',
      lessons: [
        makeLesson(
          'PY_17', '17. Fast Vectorized Math with NumPy Arrays', '14 min self-paced',
          'Standard Python lists process one number at a time in a loop. NumPy (Numerical Python) stores numbers in compact C-powered arrays so multiplying 1,000,000 prices by a 10% uplift (`rev * 1.10`) happens simultaneously in a single vectorized flash — up to 50× faster than a regular loop!',
          'NumPy is the high-speed mathematical engine sitting underneath Pandas, SciPy, and Scikit-Learn.',
          [
            { term: 'Vectorization', meaning: 'Applying one math operation (like rev * 1.10) to an entire array at once without writing a manual for loop.' }
          ],
          [
            { title: 'Understand vectorized syntax for VS Code / Colab', detail: 'Compare loop `[x * 1.10 for x in rev]` vs NumPy `rev_array * 1.10` — NumPy applies arithmetic directly across entire columns!', result: 'Cleaner code AND 50× faster speed on million-row datasets.' }
          ],
          'import numpy as np\nrev = np.array([15000, 22000, 31000])\nprint("10% Uplift:", rev * 1.10)\nprint("Mean:", np.mean(rev), "| Median:", np.median(rev))',
          ['`import numpy as np` is the universal global alias used by every Python analyst.'],
          'Use free Google Colab (colab.research.google.com) whenever you want NumPy, Pandas, Matplotlib, and Seaborn pre-installed with zero setup!',
          'Multiplying a regular Python list by 2 (`[10, 20] * 2` gives `[10, 20, 10, 20]`!) instead of a NumPy array (`np.array([10, 20]) * 2` gives `[20, 40]`)!',
          'In Module 5 Live Lab, run the regional summary script and compare how pure-Python grouping mirrors Pandas groupby.',
          { q: 'Why do analysts use NumPy arrays for large numerical datasets?', options: ['Fast vectorized math operations and lower memory usage', 'They only hold text', 'They require no RAM', 'They replace SQL databases'], correctIndex: 0, explanation: 'NumPy runs compiled C-level vectorized math far faster than pure Python loops.' }
        ),
        makeLesson(
          'PY_18', '18. Pandas DataFrames: Excel on Steroids in 3 Lines', '16 min self-paced',
          'Think of a Pandas DataFrame as a programmable Excel worksheet that can effortlessly hold 5,000,000 rows without lagging! With ONE line (`pd.read_csv("Python_Greach_Sales_Dataset.csv")` or `pd.read_excel(...)`), your entire spreadsheet loads into `df`, and 3 instant commands give you full EDA:\n• `df.head()` -> Preview top 5 rows.\n• `df.info()` -> Check column data types & missing counts.\n• `df.describe()` -> Instant count, mean, std, min, Q1, median, Q3, max for EVERY numeric column at once!',
          'Pandas is the #1 daily workhorse library for Python data analysts worldwide.',
          [
            { term: 'DataFrame (df)', meaning: 'A 2D tabular spreadsheet-like object in Pandas with labeled columns and row indexes.' },
            { term: 'df.describe()', meaning: 'Generates an instant full descriptive statistics table (count, mean, std, min, 25%, 50%, 75%, max).' }
          ],
          [
            { title: 'Download Python_Greach_Sales_Dataset.csv', detail: 'Click "Sales CSV" above, upload it to Google Colab (or your VS Code folder), and run the 4-line Pandas snippet below.', result: 'Instant full EDA summary across all 12 orders in under 1 second!' }
          ],
          'import pandas as pd\ndf = pd.read_csv("Python_Greach_Sales_Dataset.csv")\nprint(df.head())\nprint(df.describe())',
          ['`import pandas as pd` is the universal convention.', '`df.describe()` even computes exact linear-interpolated 25%, 50%, and 75% quartiles!'],
          'Need to load a specific tab from a multi-sheet Excel file? Pass `sheet_name="Raw_Data"` inside `pd.read_excel("file.xlsx", sheet_name="Raw_Data")`!',
          'Forgetting the parentheses on `df.head()` or `df.describe()` (methods need `()`, whereas properties like `df.shape` and `df.columns` do NOT!).',
          'Practice inspecting the regional dataset inside Module 5 Live Lab by clicking "View How It Looks (Module 5 GroupBy Analytics Lab)".',
          { q: 'Which Pandas method displays summary statistics (count, mean, std, min, max)?', options: ['df.describe()', 'df.head()', 'df.columns', 'df.drop()'], correctIndex: 0, explanation: 'df.describe() outputs summary descriptive statistics for numeric columns.' }
        ),
        makeLesson(
          'PY_19', '19. Cleaning, Deduplicating & Filtering DataFrames', '15 min self-paced',
          'In Excel, clicking AutoFilter -> Remove Duplicates -> Find & Replace blanks has to be repeated manually every single Monday. In Pandas, you write 3 clean repeatable lines ONCE:\n1. `df = df.drop_duplicates()` -> Deletes duplicate rows.\n2. `df["Revenue_NGN"] = df["Revenue_NGN"].fillna(0)` -> Replaces missing NaNs cleanly.\n3. `lagos = df[df["Region"] == "Lagos"]` -> Filters rows cleanly just like SQL WHERE!',
          'Repeatable Python cleaning scripts guarantee zero manual copy-paste mistakes across 52 weeks of reporting.',
          [
            { term: 'NaN', meaning: '"Not a Number" — Pandas\' representation of a blank/missing cell.' },
            { term: '.fillna(0)', meaning: 'Replaces missing NaN entries with a clean default value like 0 or the column median.' }
          ],
          [
            { title: 'Run cleaning & filtering in Pandas or Module 5 Live Lab', detail: 'Study the 3-line Pandas cleaning pipeline below — notice you can chain multiple filters with `&` (AND) wrapped in parentheses!', result: 'Clean, zero-duplicate, filtered DataFrame ready for aggregation.' }
          ],
          'clean = df.drop_duplicates()\nclean["Revenue_NGN"] = clean["Revenue_NGN"].fillna(0)\nlagos_high = clean[(clean["Region"] == "Lagos") & (clean["Revenue_NGN"] >= 300000)]\nprint(lagos_high)',
          ['Always wrap each Pandas filter condition inside parentheses when combining with `&` (AND) or `|` (OR)!'],
          'Check `df.isna().sum()` first to see exact missing value counts in every column before deciding whether to `.fillna()` or `.dropna()`.',
          'Using Python\'s word `and` instead of `&` inside a Pandas DataFrame filter — Pandas requires `&` and `|` with parentheses!',
          'Test filtering only Lagos rows inside Module 5 Live Lab by adding `if r["region"] == "Lagos":` inside the loop and re-running!',
          { q: 'Which method replaces missing (NaN) values in a Pandas column?', options: ['.fillna()', '.remove_null()', '.blank()', '.clean()'], correctIndex: 0, explanation: '.fillna(value) fills missing NaN values with a specified replacement.' }
        ),
        makeLesson(
          'PY_20', '20. GroupBy Aggregations & Pivot Tables in Python', '16 min self-paced',
          'Just like SQL\'s GROUP BY and Excel\'s PivotTable, Pandas `.groupby()` splits your DataFrame by any category (Region, Division, Channel) and computes Count, Sum, Mean, and Median in ONE single line:\n\nsummary = df.groupby("Region")["Revenue_NGN"].agg(["count", "sum", "mean"])',
          'GroupBy transforms raw transaction exports into executive summary tables ready for charts and Excel export.',
          [
            { term: 'df.groupby("Region")', meaning: 'Groups rows by unique values of Region so you can run .sum(), .mean(), or .agg([...]) per group.' }
          ],
          [
            { title: 'Run the live Regional GroupBy table in Module 5 Lab', detail: 'Click "View How It Looks (Module 5 GroupBy Analytics Lab)" and hit Run Python!', result: 'Outputs Lagos, Abuja & Enugu ranked by Total Revenue with exact Order counts and Gross Profit Margin %!' }
          ],
          'summary = (\n    df.groupby("Region", as_index=False)\n      .agg(Orders=("Order_ID", "count"), Total_Rev=("Revenue_NGN", "sum"), Avg_Rev=("Revenue_NGN", "mean"))\n      .sort_values("Total_Rev", ascending=False)\n)\nprint(summary)',
          ['`as_index=False` keeps Region as a normal clean column (ideal for exporting straight to Excel!).'],
          'Named aggregations (`Total_Rev=("Revenue_NGN", "sum")`) automatically create clean executive column names in one step!',
          'Forgetting `ascending=False` inside `.sort_values()` — which puts your smallest region at the top instead of your #1 winner!',
          'In Module 5 Live Lab, add a 5th transaction row for Enugu (`{"region": "Enugu", "rev": 500000, "cost": 260000}`) and watch Enugu jump in the sorted GroupBy table!',
          { q: 'Which Pandas operation is equivalent to SQL GROUP BY or Excel PivotTable?', options: ['df.groupby()', 'df.sort_values()', 'df.head()', 'df.copy()'], correctIndex: 0, explanation: 'df.groupby() splits records into groups and computes summary aggregations.' }
        )
      ]
    },
    {
      module: 'Module 6: Visualization & Capstone Automation',
      tag: 'MODULE 6 • VISUALIZATION & CAPSTONE',
      modKey: 'mod6',
      lessons: [
        makeLesson(
          'PY_21', '21. Creating Executive Charts Automatically with Matplotlib', '14 min self-paced',
          'Once Pandas summarizes your regional revenue, Matplotlib turns that summary into a crisp PNG bar, line, or scatter chart automatically — and saves it straight to disk (`plt.savefig("revenue_chart.png", dpi=150, bbox_inches="tight")`) so your weekly report builds BOTH the numbers AND the charts with zero manual clicking!',
          'Automated charting guarantees consistent company brand colors (#0A0A5E Navy) and clean labels across every weekly report.',
          [
            { term: 'Matplotlib (plt)', meaning: 'Python\'s foundational plotting library for bar, line, histogram, and scatter charts.' },
            { term: 'plt.savefig(...)', meaning: 'Exports your finished chart cleanly to PNG or PDF.' }
          ],
          [
            { title: 'Review the 5-line Matplotlib chart recipe', detail: 'Notice how `bbox_inches="tight"` prevents long axis labels from getting cut off at the edges when saving!', result: 'Produces a crisp publication-ready PNG chart.' }
          ],
          'import matplotlib.pyplot as plt\n\nax = summary.plot(kind="bar", x="Region", y="Total_Rev", color="#0A0A5E", legend=False)\nplt.title("Total Revenue by Region (NGN)")\nplt.ylabel("Revenue (NGN)")\nplt.tight_layout()\nplt.savefig("revenue_by_region.png", dpi=150)',
          ['`plt.tight_layout()` auto-adjusts margins so titles and labels never clip.', 'Always call `plt.savefig(...)` BEFORE `plt.show()` — `plt.show()` clears the canvas afterward!'],
          'Pass your company brand hex code directly (`color="#0A0A5E"`) so every automated chart looks executive-ready!',
          'Calling `plt.show()` BEFORE `plt.savefig()` — which saves a completely blank white image!',
          'Test the Matplotlib snippet in Google Colab with our downloaded Python_Greach_Sales_Dataset.csv.',
          { q: 'Which Matplotlib function saves a rendered chart to an image file?', options: ['plt.savefig()', 'plt.export()', 'plt.download()', 'plt.write()'], correctIndex: 0, explanation: 'plt.savefig("filename.png") exports the rendered figure to disk.' }
        ),
        makeLesson(
          'PY_22', '22. Statistical Plots (Boxplots & Heatmaps) with Seaborn', '14 min self-paced',
          'Seaborn sits right on top of Matplotlib to make gorgeous statistical charts in ONE line — especially Boxplots (`sns.boxplot`, which visually display Median, Q1–Q3 IQR boxes, and Outlier dots across regions!) and Correlation Heatmaps (`sns.heatmap(df.corr(numeric_only=True), annot=True)`).',
          'Connecting Statistics (Module 2 IQR outliers & Module 6 correlation) directly with Python Seaborn unlocks super-fast visual diagnostics.',
          [
            { term: 'Seaborn (sns)', meaning: 'High-level Python statistical visualization library built on Matplotlib.' },
            { term: 'sns.boxplot()', meaning: 'Draws side-by-side Median + IQR boxes and flags outliers visually across categories.' }
          ],
          [
            { title: 'Compare regional distributions & outliers in 2 lines', detail: 'Use `sns.boxplot(data=df, x="Region", y="Revenue_NGN")` to inspect spread and outliers across Lagos, Abuja, and Enugu instantly.', result: 'Immediate visual proof of skewness and extreme values per region.' }
          ],
          'import seaborn as sns\nimport matplotlib.pyplot as plt\n\nsns.set_theme(style="whitegrid")\nsns.boxplot(data=df, x="Region", y="Revenue_NGN", palette="Blues")\nplt.title("Order Value Distribution & Outliers by Region")\nplt.savefig("regional_boxplot.png", dpi=150, bbox_inches="tight")',
          ['`sns.set_theme(style="whitegrid")` instantly upgrades Matplotlib\'s default style to clean modern visuals.'],
          'Always pass `numeric_only=True` inside `df.corr(numeric_only=True)` in modern Pandas 2.x so text columns don\'t raise errors!',
          'Using a pie chart for 8 categories instead of a clean horizontal bar chart or boxplot.',
          'Write down in Study Notes which Seaborn chart best visualizes (a) IQR outliers across regions (`boxplot`) and (b) pairwise correlations (`heatmap`).',
          { q: 'Which Seaborn chart is ideal for spotting outliers across categories?', options: ['sns.boxplot()', 'sns.pie()', 'sns.text()', 'sns.table()'], correctIndex: 0, explanation: 'Boxplots display medians, quartiles (IQR), and outlier dots across categories.' }
        ),
        makeLesson(
          'PY_23', '23. Automating Excel Reports Directly from Python (to_excel)', '15 min self-paced',
          'Most managers still prefer receiving a clean `.xlsx` Excel file on Monday morning! Pandas exports your cleaned summary directly into Microsoft Excel with ONE line: `summary.to_excel("Weekly_Executive_Report.xlsx", sheet_name="KPIs", index=False)`. You can even write MULTIPLE tabs (KPIs + Raw_Clean_Data) into one `.xlsx` workbook using `pd.ExcelWriter`!',
          'Automating Excel report generation from Python is one of the fastest ways to save 5+ hours every single week on the job.',
          [
            { term: 'df.to_excel(..., index=False)', meaning: 'Writes a Pandas DataFrame directly into a clean .xlsx Excel file without the extra 0, 1, 2 row index column.' },
            { term: 'pd.ExcelWriter', meaning: 'Context manager allowing you to write multiple DataFrames onto different tabs of the same Excel workbook.' }
          ],
          [
            { title: 'Export multi-sheet Excel reports cleanly', detail: 'Use `with pd.ExcelWriter("Weekly_Report.xlsx") as writer:` to place your Regional Summary on Tab 1 and Clean Raw Data on Tab 2!', result: 'Generates a polished 2-tab .xlsx workbook in 1 second.' }
          ],
          'with pd.ExcelWriter("Weekly_Executive_Report.xlsx") as writer:\n    summary.to_excel(writer, sheet_name="Regional_KPIs", index=False)\n    clean.to_excel(writer, sheet_name="Clean_Data", index=False)',
          ['Always pass `index=False` so Excel doesn\'t get an ugly unlabeled 0, 1, 2, 3 column in Column A!'],
          'Install `openpyxl` (`pip install openpyxl`) alongside Pandas so Python can both read and write modern `.xlsx` files seamlessly.',
          'Forgetting `index=False` inside `to_excel()`, adding unnecessary index numbers to every exported table.',
          'Download Python_M6_Capstone_Automated_Sales_Pipeline.py and inspect how cleanly it prepares KPI summaries ready for Excel export.',
          { q: 'Which Pandas method exports a DataFrame to an Excel (.xlsx) file?', options: ['df.to_excel()', 'df.save_xlsx()', 'df.export_excel()', 'df.write_xls()'], correctIndex: 0, explanation: 'df.to_excel("filename.xlsx", index=False) writes a DataFrame directly to Excel.' }
        ),
        makeLesson(
          'PY_24', '24. Capstone Project: End-to-End Automated Sales Pipeline', '30 min capstone project',
          'Congratulations on reaching Lesson 24! You went from your very first `print()` statement all the way to real Python 3.12 loops, dictionaries, sets, reusable functions, crash-proof `try/except`, Pandas aggregations, and automated Excel reporting!\n\nYour Capstone Project brings every module together into one working **Automated Sales Pipeline** (`Python_M6_Capstone_Automated_Sales_Pipeline.py`) that ingests raw transactions, catches & removes duplicate Order IDs, computes Total Revenue, Gross Profit, Margin %, and Median Order Value, and prints an executive brief!',
          'Showing a real working automation script on your GitHub/CV proves you can write clean, bug-free Python that solves real workplace problems.',
          [
            { term: 'End-to-End Pipeline', meaning: 'An automated workflow moving data cleanly from Raw Input -> Cleaning/Deduplication -> KPI Aggregation -> Final Report/Export.' }
          ],
          [
            { title: 'Run the live Capstone Pipeline in Module 6 Lab', detail: 'Click "View How It Looks (Module 6 Capstone Pipeline Lab)" and click the green "Run Python" button!', result: 'Pyodide Python 3.12 catches duplicate ORD-03 and prints your complete Executive Brief live!' },
            { title: 'Download Module 6 Script (.py) & Sales CSV', detail: 'Download Python_M6_Capstone_Automated_Sales_Pipeline.py and Python_Greach_Sales_Dataset.csv to customize and extend on your computer or Google Colab.', result: 'You have a portfolio-ready script you can run and extend anytime.' },
            { title: 'Self-Grade via Capstone Rubric & Claim Certificate', detail: 'Click "Capstone Rubric" in the top toolbar to check the 100-point rubric, pass your final Knowledge Check below, and claim your verified Python Certificate.', result: 'Your Python for Beginners Capstone is complete.' }
          ],
          '# Automated Capstone Pipeline Stages:\n# 1. Ingest raw transactions (CSV or list of dicts)\n# 2. Deduplicate by Order ID using a set() & clean values with try/except\n# 3. Compute Revenue, Gross Profit, Margin % & Median Order Value\n# 4. Print Executive Brief & Export Summary (.xlsx / .png)',
          ['Review all 4 rubric criteria via "Capstone Rubric" in the top bar before submitting.'],
          'Try extending the Module 6 live script right in the browser to also print a sorted Regional Revenue breakdown.',
          'Submitting an untested script with syntax errors — always click Run Python first to confirm clean green output.',
          'Run the Module 6 Capstone script in the live lab, add one extra region breakdown loop, complete the final Knowledge Check below, and claim your certificate.',
          { q: 'What earns your verified Python for Beginners Certificate at Greach Impact?', options: ['Completing & submitting your Automated Analytics Pipeline Capstone', 'Memorizing syntax only', 'Skipping Pandas labs', 'Copying empty files'], correctIndex: 0, explanation: 'Completing and submitting your working Automated Analytics Pipeline Capstone unlocks your verified certificate.' }
        )
      ]
    }
  ];

  const PY_DEEP_ENRICHMENT = {
    PY_1: {
      extraConcept: 'Python executes your script strictly from top to bottom, one line at a time — just like following numbered instructions in a cooking recipe! Every time you run a script, Python reads line 1, performs that action, moves to line 2, and prints results to the Console so you can immediately verify what happened.',
      workedExample: {
        title: 'Printing a Multi-Line Executive Welcome Banner',
        scenario: 'Write a 3-line script that labels a weekly analytics run cleanly.',
        walkthrough: 'print("=== GREACH WEEKLY SALES REPORT ===")\nprint("Region: Lagos & Abuja")\nprint("Status: Ready")',
        result: 'Console prints all 3 formatted lines cleanly in exact top-to-bottom order.'
      }
    },
    PY_2: {
      extraConcept: 'Think of a variable like a labeled storage box in memory: `revenue = 250000` creates a box named `revenue` and puts the integer `250000` inside. Python automatically detects the data type (`int`, `float`, `str`, `bool`), which you can always inspect using `type(variable)`. Never put quotes around numbers you plan to add — `"100" + "50"` glues text into `"10050"` instead of calculating `150`!',
      workedExample: {
        title: 'Why Text Numbers ("250") Differ from Real Numbers (250)',
        scenario: 'You accidentally store two order amounts as strings instead of integers.',
        walkthrough: '• As strings: "25000" + "15000" -> "2500015000" (concatenation bug!).\n• As ints: 25000 + 15000 -> 40000 (true math).\n• Fix text input: int("25000") + int("15000") -> 40000.',
        result: 'Always verify numeric columns are `int` or `float` before running sums or profit margins.'
      },
      extraSteps: [
        { title: 'Inspect Variable Types in Module 1 Lab', detail: 'In Module 1 Lab, add print(type(revenue), type(margin), type(student_name)) and click Run Python.', result: "Prints <class 'int'> <class 'float'> <class 'str'> cleanly." },
        { title: 'Practice Locally in Google Colab or VS Code', detail: 'Download Python_M1_Variables_Types_Formatting.py and run it in Google Colab or VS Code (see Practice Tools -> My PC).', result: 'Same output runs identically on your own system.' }
      ]
    },
    PY_3: {
      extraConcept: 'Messy real-world spreadsheets are full of hidden trailing spaces (`"Lagos   "`), inconsistent casing (`"ABUJA"`, `"abuja"`), and currency symbols (`"₦25,000"`). Chaining Python string methods — `raw.strip().title()` — cleans hundreds of thousands of messy text values in milliseconds, while modern f-strings (`f"NGN {profit:,.2f}"`) format numbers with commas and exact decimals cleanly.',
      workedExample: {
        title: 'Cleaning Messy CRM City Names & Formatting Naira KPIs',
        scenario: 'Raw input arrives as `city = "  port harcourt  "` and `rev = 1250000.5`.',
        walkthrough: 'clean_city = city.strip().title()   # -> "Port Harcourt"\nprint(f"{clean_city} Sales: NGN {rev:,.2f}")',
        result: 'Console outputs: `Port Harcourt Sales: NGN 1,250,000.50` — clean, standardized, and presentation-ready.'
      },
      extraSteps: [
        { title: 'Test .strip(), .title(), and .replace() in Module 1 Lab', detail: 'Change student_name to "   chinedu_okafor  ".strip().replace("_", " ").title() and run.', result: 'Outputs clean "Chinedu Okafor".' },
        { title: 'Format Numbers with Commas & Decimals', detail: 'Compare print(margin) vs print(f"{margin:.1f}%") and print(f"{revenue:,}").', result: 'Eliminates messy 42.0000000001 floating-point tails.' }
      ]
    },
    PY_4: {
      extraConcept: 'Python follows standard BODMAS/PEMDAS math precedence — always use parentheses `((revenue - cost) / revenue) * 100` so subtraction happens BEFORE division! Also remember the crucial operator distinction: single `=` assigns a value (`x = 10`), whereas double `==` tests equality (`x == 10` returns `True` or `False`).',
      workedExample: {
        title: 'Computing Gross Profit, Margin % & Target Check',
        scenario: 'Revenue = ₦320,000, Cost = ₦192,000, Target Margin = 35%.',
        walkthrough: 'profit = 320000 - 192000               # 128000\nmargin = (profit / 320000) * 100       # 40.0\nhit_target = margin >= 35.0            # True',
        result: 'Prints Profit = NGN 128,000, Margin = 40.0%, and Target Achieved = True.'
      },
      extraSteps: [
        { title: 'Test Arithmetic & Comparison Operators Live', detail: 'In Module 1 Lab, add target_met = margin >= 40 and print("Target Met:", target_met), then click Run Python.', result: 'Prints True when margin >= 40% and False when you raise cost.' },
        { title: 'Test Floor Division (//) vs Normal Division (/)', detail: 'Run print(10 / 3, 10 // 3, 10 % 3) to see decimal division, whole quotient, and remainder.', result: 'Prints 3.3333... , 3 , and 1.' }
      ]
    },
    PY_5: {
      extraConcept: 'Conditional logic (`if / elif / else`) lets your script make automated business decisions — grading students, flagging suspicious transactions, or assigning customer loyalty tiers. Remember Python checks conditions from TOP to BOTTOM and exits as soon as the FIRST condition is `True`, so always order numeric thresholds from highest to lowest (or lowest to highest) consistently!',
      workedExample: {
        title: 'Assigning Automatic Customer Discount Tiers',
        scenario: 'Orders ≥ ₦50k get 15% off, ≥ ₦20k get 10% off, otherwise 0%. Test with order = ₦35,000.',
        walkthrough: 'order = 35000\nif order >= 50000:\n    disc = 0.15\nelif order >= 20000:\n    disc = 0.10\nelse:\n    disc = 0.0\nprint(f"Net Payable: NGN {order * (1 - disc):,.0f}")',
        result: '35,000 skips >= 50000, matches >= 20000 -> applies 10% -> prints `Net Payable: NGN 31,500`.'
      },
      extraSteps: [
        { title: 'Open Module 2 Loops & Logic Lab', detail: 'Click View How It Looks (Module 2 Lab) and click Run Python.', result: 'Every order in the list automatically receives a VIP, Standard, or Small badge.' },
        { title: 'Edit the Threshold Rule', detail: 'Change the VIP cutoff from 30000 to 20000 and click Run Python.', result: 'Notice how additional orders immediately upgrade to VIP.' },
        { title: 'Download Module 2 Script (.py)', detail: 'Download Python_M2_ControlFlow_Conditionals_Loops.py to practice branching logic locally.', result: 'Ready for Google Colab or VS Code.' }
      ]
    },
    PY_6: {
      extraConcept: 'A `for` loop is how Python automates repetitive spreadsheet work: write the calculation ONCE inside the indented loop body, and Python repeats it automatically across 5 items or 5,000,000 items without getting tired! Using `enumerate(items, start=1)` even hands you a clean 1, 2, 3 row counter automatically alongside each value.',
      workedExample: {
        title: 'Calculating Cumulative Running Revenue Across 4 Months',
        scenario: 'Monthly sales: `[120000, 155000, 140000, 210000]`. Print each month\'s sale and running YTD total.',
        walkthrough: 'running = 0\nfor m, amt in enumerate([120000, 155000, 140000, 210000], start=1):\n    running += amt\n    print(f"Month {m}: NGN {amt:,} | YTD: NGN {running:,}")',
        result: 'Prints 4 clean lines ending at `Month 4: NGN 210,000 | YTD: NGN 625,000`.'
      },
      extraSteps: [
        { title: 'Run the Live for Loop in Module 2 Lab', detail: 'Open Module 2 Lab and inspect how `for idx, amt in enumerate(orders, start=1):` processes every order.', result: 'Each numbered order prints cleanly with its tier.' },
        { title: 'Add Two New Orders to the List', detail: 'Append `, 55000, 12000` inside `orders = [...]` and re-run.', result: 'Loop automatically scales to 8 orders with zero extra code.' },
        { title: 'Test range(1, 6)', detail: 'Write `for n in range(1, 6): print("Batch", n)` and run.', result: 'Prints Batch 1 through Batch 5.' }
      ]
    },
    PY_7: {
      extraConcept: 'Use a `for` loop when you already know what collection you are looping over, and use a `while` loop when you want to keep repeating UNTIL a condition changes (like retrying a network download up to 3 times or collecting items until a budget hits ₦100,000). Always guarantee your loop variable updates on every pass — otherwise you create an infinite loop!',
      workedExample: {
        title: 'Adding Orders Until Reaching a ₦50,000 Daily Quota',
        scenario: 'Process queued orders `[18000, 22000, 15000, 30000]` and stop (`break`) as soon as cumulative total reaches ₦50,000.',
        walkthrough: 'total = 0\nfor amt in [18000, 22000, 15000, 30000]:\n    total += amt\n    if total >= 50000:\n        print(f"Quota reached at NGN {total:,}!")\n        break',
        result: 'Stops cleanly after the 3rd order (18k+22k+15k = 55k) without processing the 4th.'
      },
      extraSteps: [
        { title: 'Test a Safe while Loop with Counter', detail: 'In Module 2 Lab, run `attempts = 0` with `while attempts < 3: attempts += 1; print("Attempt", attempts)`.', result: 'Executes exactly 3 times and exits cleanly.' },
        { title: 'Test continue to Skip Invalid Zeros', detail: 'Loop over `[15000, 0, 22000, -500, 18000]` using `if x <= 0: continue` to skip bad values.', result: 'Only valid positive orders are processed.' },
        { title: 'Test break to Stop Early', detail: 'Add `if x > 20000: break` and watch the loop halt immediately on 22000.', result: 'Full control over loop execution.' }
      ]
    },
    PY_8: {
      extraConcept: 'List Comprehensions (`[transform for item in data if condition]`) are one of Python\'s most beloved superpowers: they replace a 4-line `for` + `if` + `.append()` block with ONE crystal-clear, faster line! Read them left-to-right like a sentence: "Give me `x * 1.10` for every `x` in `orders` if `x >= 15000`."',
      workedExample: {
        title: 'Filtering High-Value Orders & Applying 7.5% VAT in One Line',
        scenario: 'From `orders = [8500, 22000, 15000, 48000, 6000]`, keep orders ≥ ₦15k and add 7.5% VAT.',
        walkthrough: 'with_vat = [round(x * 1.075, 2) for x in orders if x >= 15000]\nprint(with_vat)',
        result: 'Outputs `[23650.0, 16125.0, 51600.0]` in a single readable line!'
      },
      extraSteps: [
        { title: 'Inspect the Live List Comprehension in Module 2 Lab', detail: 'Run Module 2 Lab and inspect `high_value = [x for x in orders if x >= 15000]`.', result: 'Prints the filtered high-value list and its sum.' },
        { title: 'Add a Calculation Inside the Comprehension', detail: 'Change `[x for x in orders if x >= 15000]` to `[int(x * 1.075) for x in orders if x >= 15000]` and re-run.', result: 'Filters and transforms simultaneously in one step.' },
        { title: 'Compare with a Classic for Loop', detail: 'Confirm the comprehension gives the exact same output as initializing `res = []` and calling `res.append(...)`.', result: 'Cleaner, shorter, faster Python.' }
      ]
    },
    PY_9: {
      extraConcept: 'Python lists are **zero-indexed** — meaning the very first item sits at `[0]`, the second at `[1]`, and the LAST item sits at `[-1]`! Slicing (`scores[:3]` for first 3, `scores[-2:]` for last 2) grabs sub-lists safely without modifying your original data. Combine `sorted(scores, reverse=True)[:3]` to pull a Top-3 leaderboard in one line.',
      workedExample: {
        title: 'Extracting Top-3 & Bottom-2 Performing Regions',
        scenario: 'Weekly revenues (₦k): `revs = [180, 420, 290, 510, 145, 360]`.',
        walkthrough: 'ranked = sorted(revs, reverse=True)   # [510, 420, 360, 290, 180, 145]\ntop_3 = ranked[:3]                    # [510, 420, 360]\nlowest = ranked[-1]                   # 145',
        result: 'Top 3 revenue totals ₦1,290k while the lowest region (₦145k) is flagged immediately using `[-1]`.'
      },
      extraSteps: [
        { title: 'Open Module 3 Lists & Dicts Lab', detail: 'Switch to View How It Looks (Module 3 Lab) and run the starter script.', result: 'Live Python 3.12 outputs unique contacts and grouped city revenue.' },
        { title: 'Practice Indexing & Slicing', detail: 'Add `nums = [10, 25, 40, 55, 70]` and print `nums[0], nums[-1], nums[:3]` in the editor.', result: 'Outputs `10 70 [10, 25, 40]`.' },
        { title: 'Download Module 3 Script (.py)', detail: 'Download Python_M3_Lists_Dicts_Sets_Structures.py for offline practice.', result: 'Saved locally for VS Code / Colab.' }
      ]
    },
    PY_10: {
      extraConcept: 'While lists store items by numeric position (`[0]`, `[1]`), Dictionaries (`{"key": value}`) store structured business records by meaningful field names — just like a JSON API response or an Excel row with column headers! Always use `.get("phone", "N/A")` instead of `student["phone"]` whenever a key might be missing so your script never crashes with a `KeyError`.',
      workedExample: {
        title: 'Safely Reading & Updating a Student Profile Dictionary',
        scenario: 'A student record is missing an optional `"discount_code"` field.',
        walkthrough: 'student = {"name": "Amaka", "city": "Lagos", "paid": 25000}\ncode = student.get("discount_code", "NONE")\nstudent["status"] = "Active"\nprint(student["name"], code, student["status"])',
        result: 'Safely returns `"NONE"` instead of crashing with `KeyError`, and adds `"status": "Active"` cleanly.'
      },
      extraSteps: [
        { title: 'Inspect Dictionary Grouping in Module 3 Lab', detail: 'Look closely at `totals[r["city"]] = totals.get(r["city"], 0) + r["rev"]` in Module 3 Lab.', result: 'See how `.get(key, 0)` initializes unseen cities to 0 automatically!' },
        { title: 'Add a New City Record', detail: 'Add `{"city": "Port Harcourt", "rev": 260000}` to `records` and click Run Python.', result: 'Port Harcourt automatically joins the sorted revenue leaderboard.' },
        { title: 'Loop Over .items()', detail: 'Notice how `for city, rev in totals.items():` unpacks both key and value cleanly in one step.', result: 'Core pattern used in nearly every Python data script.' }
      ]
    },
    PY_11: {
      extraConcept: 'Why does Python give you Tuples `(...)` and Sets `{...}` in addition to Lists `[...]`? Tuples are **immutable** (locked after creation), making them ideal for fixed coordinates or constant settings you never want accidentally edited. Sets store ONLY **unique unordered elements** and support instant mathematical comparisons (`set_a & set_b` for common customers, `set_a - set_b` for churned customers!).',
      workedExample: {
        title: 'Finding Repeat vs. Churned Customers with Set Math',
        scenario: 'Jan buyers: `{"Ada", "Bola", "Chidi"}`. Feb buyers: `{"Bola", "Chidi", "Dami"}`.',
        walkthrough: 'jan = {"Ada", "Bola", "Chidi"}\nfeb = {"Bola", "Chidi", "Dami"}\nretained = jan & feb     # {"Bola", "Chidi"}\nchurned = jan - feb      # {"Ada"}\nnew_buyers = feb - jan   # {"Dami"}',
        result: 'In 3 one-line set operations, you have built a complete customer retention and churn audit!'
      },
      extraSteps: [
        { title: 'Run set() Email Deduplication in Module 3 Lab', detail: 'Inspect `sorted(set(emails))` in Module 3 Lab and notice the duplicate `amaka@greach.ng` disappears.', result: '4 raw emails collapse cleanly to 3 unique contacts.' },
        { title: 'Test Set Intersection (&) and Difference (-)', detail: 'Add the Jan vs. Feb customer sets above into the lab editor and print retained & churned buyers.', result: 'Instant retention analytics with zero loops.' },
        { title: 'Verify Tuple Immutability', detail: 'Create `coords = (6.5244, 3.3792)` (Lagos lat/lon) and unpack it with `lat, lon = coords`.', result: 'Clean, protected fixed values.' }
      ]
    },
    PY_12: {
      extraConcept: 'A **List of Dictionaries** (`[{"city": "Lagos", "rev": 420000}, ...]`) is the exact shape of JSON data returned by web APIs and rows loaded by Python\'s `csv.DictReader` — and it is the direct bridge to Pandas DataFrames! Mastering how to filter, sum, and group a List of Dictionaries in pure Python means you can analyze structured tables anywhere even without external libraries.',
      workedExample: {
        title: 'Computing Total Revenue & Lagos Share from Table Records',
        scenario: '4 order dictionaries across Lagos, Abuja, and Enugu total ₦1,210,000.',
        walkthrough: 'total = sum(r["rev"] for r in records)\nlagos_rev = sum(r["rev"] for r in records if r["city"] == "Lagos")\nprint(f"Lagos Share: {(lagos_rev / total) * 100:.1f}%")',
        result: 'Lagos accounts for ₦730,000 / ₦1,210,000 = 60.3% of total revenue!'
      },
      extraSteps: [
        { title: 'Run the List-of-Dicts Aggregator in Module 3 Lab', detail: 'Execute Module 3 Lab and verify Lagos sums BOTH Lagos rows (420,000 + 310,000 = 730,000).', result: 'Matches SQL GROUP BY city completely.' },
        { title: 'Filter Records Inside sum(...)', detail: 'Add the Lagos Share generator expression above and run it.', result: 'Outputs exact 60.3% regional share.' },
        { title: 'Sort Results Largest to Smallest', detail: 'Inspect `sorted(totals.items(), key=lambda kv: kv[1], reverse=True)` to see how Python ranks by value.', result: 'Ranked executive leaderboard.' }
      ]
    },
    PY_13: {
      extraConcept: 'Whenever you copy-paste the same formula 3 times in a script, stop and turn it into a reusable Function (`def`)! A function takes inputs (parameters), performs a clean calculation, and sends back an output with `return` — NOT `print()`. Remember: `print()` only shows text on screen (returning `None`), whereas `return` hands the actual number back so the rest of your program can keep calculating with it!',
      workedExample: {
        title: 'Writing a Reusable Profit Margin Function with Default Tax',
        scenario: 'Calculate net profit margin for 3 products cleanly without repeating formulas.',
        walkthrough: 'def net_margin(rev, cost, fee_pct=0.05):\n    net = rev * (1 - fee_pct) - cost\n    return round((net / rev) * 100, 1)\n\nprint(net_margin(250000, 145000))       # uses default 5% fee -> 37.0%\nprint(net_margin(250000, 145000, 0.02)) # custom 2% fee -> 40.0%',
        result: 'One single well-tested function cleanly powers every product in your pipeline.'
      },
      extraSteps: [
        { title: 'Open Module 4 Functions & try/except Lab', detail: 'Switch to View How It Looks (Module 4 Lab) and inspect `def safe_float(raw, fallback=0.0):`.', result: 'See parameters, default fallback value, and `return` working together.' },
        { title: 'Write and Call Your Own Function', detail: 'Add `def calc_vat(amount, rate=0.075): return amount * rate` and call it on ₦25,000.', result: 'Returns ₦1,875.0 cleanly.' },
        { title: 'Download Module 4 Script (.py)', detail: 'Download Python_M4_Functions_Modules_CSV_Files.py to practice modular functions locally.', result: 'Ready for Google Colab or VS Code.' }
      ]
    },
    PY_14: {
      extraConcept: 'Python comes "batteries included" — meaning dozens of battle-tested standard modules (`math`, `statistics`, `datetime`, `csv`, `json`, `collections`) are already built right into Python 3.12 with ZERO `pip install` needed! Importing `statistics` gives you instant `mean()`, `median()`, and `stdev()` with rock-solid accuracy.',
      workedExample: {
        title: 'Auditing Order Pricing with Built-in statistics & datetime',
        scenario: 'Stamp today\'s date onto a summary report showing Mean, Median, and Sample SD of 5 orders.',
        walkthrough: 'import statistics, datetime\norders = [15000, 22000, 18500, 31000, 27500]\nprint("Report Date:", datetime.date.today())\nprint(f"Mean: {statistics.mean(orders):,.0f} | Median: {statistics.median(orders):,.0f} | SD: {statistics.stdev(orders):,.1f}")',
        result: 'Outputs today\'s ISO date plus Mean (22,800), Median (22,000), and Sample SD (6,524.9) in 4 lines!'
      },
      extraSteps: [
        { title: 'Run import statistics in Module 4 Lab', detail: 'Click Run Python in Module 4 Lab and inspect `statistics.mean(clean)` and `statistics.median(clean)`.', result: 'Real Python 3.12 standard library computes exact values live.' },
        { title: 'Add statistics.stdev(clean)', detail: 'Add `print("SD:", round(statistics.stdev(clean), 2))` and click Run Python.', result: 'Prints exact sample standard deviation.' },
        { title: 'Try import math', detail: 'Test `import math; print(math.sqrt(144), math.ceil(4.2))`.', result: 'Outputs `12.0 5`.' }
      ]
    },
    PY_15: {
      extraConcept: 'In real analytics jobs, data lives in CSV and JSON files on disk — not typed manually inside your script! Python\'s `with open("sales.csv", mode="r", encoding="utf-8") as f:` context manager opens the file safely and guarantees it closes automatically even if an error occurs halfway through. Using `csv.DictReader(f)` turns every CSV row straight into a dictionary keyed by the column header!',
      workedExample: {
        title: 'Loading Python_Greach_Sales_Dataset.csv with csv.DictReader',
        scenario: 'Read our downloaded CSV file on your computer and sum all Lagos revenue in 6 lines.',
        walkthrough: 'import csv\nwith open("Python_Greach_Sales_Dataset.csv", encoding="utf-8") as f:\n    rows = list(csv.DictReader(f))\nlagos = sum(float(r["Revenue_NGN"]) for r in rows if r["City"] == "Lagos")\nprint(f"Loaded {len(rows)} rows | Lagos Rev: NGN {lagos:,.0f}")',
        result: 'Remember: CSV values always load as text strings, so convert numeric fields with `float(...)` or `int(...)` before summing!'
      },
      extraSteps: [
        { title: 'Run csv.DictReader Locally on Python_Greach_Sales_Dataset.csv', detail: 'Save Python_Greach_Sales_Dataset.csv and Python_M4_Functions_Modules_CSV_Files.py in the same folder on your PC (or upload both to Google Colab) and run the script.', result: 'Python reads all CSV rows into dictionaries and sums regional revenue cleanly.' }
      ]
    },
    PY_16: {
      extraConcept: 'Without error handling, ONE single bad row (`"N/A"`, `"CORRUPT_ROW"`, or `"₦15,000"`) inside a 50,000-row CSV crashes your entire script with a `ValueError`! Wrapping risky conversions inside `try: ... except ValueError:` catches corrupt rows gracefully, logs or substitutes a clean fallback, and lets the other 49,999 valid rows finish cleanly.',
      workedExample: {
        title: 'Cleaning Dirty Currency Strings Without Crashing',
        scenario: 'Raw prices arrive as `["15,000", "NGN 31000", "CORRUPT_ROW", "22000"]`.',
        walkthrough: 'def safe_float(raw, fallback=0.0):\n    try:\n        return float(str(raw).replace(",", "").replace("NGN", "").strip())\n    except ValueError:\n        return fallback',
        result: '"15,000" -> 15000.0, "NGN 31000" -> 31000.0, "CORRUPT_ROW" -> safely returns 0.0 instead of crashing!'
      },
      extraSteps: [
        { title: 'Run safe_float() in Module 4 Lab', detail: 'Click Run Python in Module 4 Lab and watch `"CORRUPT_ROW"` get skipped gracefully without any Traceback crash.', result: 'Cleaned Values, Mean, and Median print smoothly.' },
        { title: 'Inject Another Messy Value', detail: 'Add `"TBD"` and `"NGN 45,500"` into `raw_prices` and re-run.', result: '"TBD" is safely ignored while 45500.0 joins the clean numbers.' },
        { title: 'Always Catch Specific Exceptions', detail: 'Notice we wrote `except ValueError:` (specific) rather than bare `except:` so genuine typos still alert you.', result: 'Production-grade defensive Python.' }
      ]
    },
    PY_17: {
      extraConcept: 'Standard Python lists store objects scattered across memory and process loops one element at a time. **NumPy** (`import numpy as np`) stores numeric arrays in contiguous C memory blocks, enabling **Vectorized Math** — multiplying 1,000,000 order prices by `1.075` in one single expression (`prices * 1.075`) runs 50× to 100× faster than a Python `for` loop!',
      workedExample: {
        title: 'Vectorized 10% Price Uplift & Boolean Filtering in NumPy',
        scenario: 'Given `rev = np.array([15000, 22000, 31000, 12000])`, add 10% and keep only values above ₦20,000.',
        walkthrough: 'uplifted = rev * 1.10            # [16500., 24200., 34100., 13200.]\nhigh = uplifted[uplifted > 20000] # [24200., 34100.]\nprint("Mean High:", high.mean())',
        result: 'Zero loops needed — clean, concise mathematical syntax that powers Pandas and scikit-learn.'
      },
      extraSteps: [
        { title: 'Compare Loop vs Vectorized Thinking', detail: 'In Module 5 Lab, inspect how tabular rows are aggregated across regions.', result: 'Clear bridge from pure Python loops to vectorized NumPy/Pandas.' },
        { title: 'Download Module 5 Script & Sales CSV', detail: 'Download Python_M5_NumPy_Pandas_Analytics.py and Python_Greach_Sales_Dataset.csv.', result: 'Both files saved for Google Colab or Anaconda.' },
        { title: 'Run Vectorized NumPy in Google Colab', detail: 'Open colab.research.google.com (Practice Tools -> My PC), paste the NumPy snippet, and press Shift+Enter.', result: 'Executes in milliseconds with NumPy pre-installed.' }
      ]
    },
    PY_18: {
      extraConcept: '**Pandas** is the Excel of the Python world — except it easily handles 5 million rows without freezing and documents every single step as reproducible code! The moment you load a file with `df = pd.read_csv("sales.csv")` or `pd.read_excel(...)`, run the "Golden Trio" inspection commands: `df.head()` (first 5 rows), `df.info()` (data types & missing counts), and `df.describe()` (Mean, SD, Min, Quartiles, Max).',
      workedExample: {
        title: 'Inspecting Python_Greach_Sales_Dataset.csv in 4 Lines of Pandas',
        scenario: 'Audit the downloaded Greach Sales CSV immediately upon loading.',
        walkthrough: 'import pandas as pd\ndf = pd.read_csv("Python_Greach_Sales_Dataset.csv")\nprint(df.info())\nprint(df.describe())',
        result: 'In 1 second you see exact row count, column types, missing values, and full statistical quartiles for Revenue and Cost.'
      },
      extraSteps: [
        { title: 'Download Python_Greach_Sales_Dataset.csv', detail: 'Click Download Sales CSV above so you have the real dataset ready.', result: 'Contains Order ID, City, Course, Revenue_NGN, Cost_NGN, and Rating.' },
        { title: 'Upload to Google Colab or Open in VS Code', detail: 'In Google Colab, click the left Folder icon -> Upload -> select Python_Greach_Sales_Dataset.csv.', result: 'Dataset is mounted and ready for `pd.read_csv(...)`.' },
        { title: 'Run df.head(), df.info(), and df.describe()', detail: 'Execute the 4-line inspection script above and review every column\'s summary stats.', result: 'Instant full-table exploratory audit.' }
      ]
    },
    PY_19: {
      extraConcept: 'Data analysts spend 60% of their week cleaning messy tables — duplicate rows, missing `NaN` values, and wrong filters. Pandas makes cleaning 100% repeatable: `df.drop_duplicates()` removes exact duplicates, `df["Revenue"].fillna(0)` fills missing `NaN` blanks safely, and Boolean Masking (`df[(df["Region"] == "Lagos") & (df["Revenue"] > 200000)]`) filters like Excel AutoFilter with zero clicking!',
      workedExample: {
        title: 'Deduplicating, Filling NaN & Filtering Lagos VIP Orders',
        scenario: 'Clean raw orders and isolate Lagos transactions over ₦200,000.',
        walkthrough: 'clean = df.drop_duplicates(subset=["Order_ID"]).copy()\nclean["Revenue_NGN"] = clean["Revenue_NGN"].fillna(0)\nlagos_vip = clean[(clean["City"] == "Lagos") & (clean["Revenue_NGN"] >= 200000)]',
        result: 'Remember: inside Pandas multi-condition filters, use `&` (and), `|` (or), and wrap each condition in parentheses `(...)`!'
      },
      extraSteps: [
        { title: 'Audit Missing Values First', detail: 'Run `print(df.isna().sum())` in Pandas to see exactly how many `NaN` blanks exist per column.', result: 'Targeted cleaning instead of guessing.' },
        { title: 'Deduplicate & Fill Blanks Safely', detail: 'Chain `.drop_duplicates()` and `.fillna(0)` on numeric columns (or `.fillna("Unknown")` on text columns).', result: 'Zero duplicate inflation or NaN math breaks.' },
        { title: 'Apply Multi-Condition Boolean Masking', detail: 'Filter Lagos rows with Revenue >= 200000 using parentheses around each condition.', result: 'Clean filtered DataFrame ready for reporting.' }
      ]
    },
    PY_20: {
      extraConcept: '`df.groupby("Region")["Revenue"].agg(["count", "sum", "mean"])` is Pandas\' direct equivalent to SQL `GROUP BY` and Excel PivotTables! In one single line it splits your DataFrame by Region, calculates Order Count, Total Revenue, and Average Ticket Size, and returns a clean summary table ready to sort with `.sort_values("sum", ascending=False)`.',
      workedExample: {
        title: 'Regional Revenue & Gross Margin Leaderboard in Pandas',
        scenario: 'Summarize Revenue, Cost, and Profit Margin % by City from the Greach Sales CSV.',
        walkthrough: 'summary = df.groupby("City").agg(orders=("Order_ID","count"), rev=("Revenue_NGN","sum"), cost=("Cost_NGN","sum"))\nsummary["margin_pct"] = ((summary["rev"] - summary["cost"]) / summary["rev"] * 100).round(1)\nprint(summary.sort_values("rev", ascending=False))',
        result: 'Produces a ranked executive regional table identical to an Excel PivotTable — in 3 reproducible lines!'
      },
      extraSteps: [
        { title: 'Run the Live GroupBy Lab in Module 5', detail: 'Click View How It Looks (Module 5 GroupBy Analytics Lab) and click Run Python.', result: 'Prints aligned Regional Orders, Revenue, and Margin % live in the browser.' },
        { title: 'Add an Extra Abuja Row and Re-Run', detail: 'Insert another `{"region": "Abuja", "rev": 290000, "cost": 160000}` row in the editor and click Run Python.', result: 'Watch Abuja\'s Order Count, Revenue, and Margin % recalculate immediately.' },
        { title: 'Run the Full Pandas Version Locally', detail: 'Execute Python_M5_NumPy_Pandas_Analytics.py in Google Colab or VS Code with Python_Greach_Sales_Dataset.csv.', result: 'Real Pandas GroupBy summary table generated cleanly.' }
      ]
    },
    PY_21: {
      extraConcept: '**Matplotlib** (`import matplotlib.pyplot as plt`) is Python\'s foundational plotting library — letting you turn any Pandas summary into publication-ready bar charts, trend lines, and scatter plots with exact brand colors (`#0A0A5E`), crisp axis labels, and automatic high-DPI PNG export (`plt.savefig("chart.png", dpi=300, bbox_inches="tight")`) straight into PowerPoint decks!',
      workedExample: {
        title: 'Exporting a Branded Revenue-by-City Bar Chart to PNG',
        scenario: 'Save a crisp 300-DPI executive bar chart directly from your Pandas `summary` table.',
        walkthrough: 'import matplotlib.pyplot as plt\nax = summary["rev"].plot(kind="bar", color="#0A0A5E", figsize=(8, 4))\nplt.title("Total Revenue by City (NGN)")\nplt.ylabel("Revenue (NGN)")\nplt.tight_layout()\nplt.savefig("revenue_by_city.png", dpi=300)',
        result: 'Generates `revenue_by_city.png` cleanly cropped with zero cut-off labels!'
      },
      extraSteps: [
        { title: 'Build a Bar Chart from Your GroupBy Table', detail: 'Run the Matplotlib snippet in Google Colab or Jupyter Notebook right after your Module 5 GroupBy summary.', result: 'Branded navy bar chart renders inline immediately.' },
        { title: 'Add Title, Axis Labels & tight_layout()', detail: 'Always include `plt.title(...)`, `plt.ylabel(...)`, and `plt.tight_layout()` so text never clips at the edges.', result: 'Executive-ready chart polish.' },
        { title: 'Save High-Resolution Image with plt.savefig()', detail: 'Call `plt.savefig("revenue_by_city.png", dpi=300)` BEFORE `plt.show()`.', result: 'Crisp 300-DPI PNG ready for slides or reports.' }
      ]
    },
    PY_22: {
      extraConcept: 'Built right on top of Matplotlib, **Seaborn** (`import seaborn as sns`) produces rich statistical visualizations — Boxplots (spotting outliers across regions), Histograms with KDE density curves, and Correlation Heatmaps (`sns.heatmap(df.corr(numeric_only=True), annot=True)`) — in just ONE single line of code with clean modern styling out of the box!',
      workedExample: {
        title: 'Spotting Regional Outliers with One Line of Seaborn',
        scenario: 'Compare Revenue distributions across Lagos, Abuja, and Enugu to catch extreme outliers visually.',
        walkthrough: 'import seaborn as sns, matplotlib.pyplot as plt\nsns.set_theme(style="whitegrid")\nsns.boxplot(data=df, x="City", y="Revenue_NGN", palette="Blues")\nplt.title("Order Value Distribution & Outliers by City")\nplt.show()',
        result: 'Immediately reveals each city\'s Median line, IQR box, whiskers, and outlier dots side-by-side.'
      },
      extraSteps: [
        { title: 'Plot a Regional Boxplot in Google Colab / Jupyter', detail: 'Run `sns.boxplot(data=df, x="City", y="Revenue_NGN")` on Python_Greach_Sales_Dataset.csv.', result: 'Clean multi-city distribution comparison in 1 line.' },
        { title: 'Plot a Correlation Heatmap', detail: 'Run `sns.heatmap(df.corr(numeric_only=True), annot=True, cmap="coolwarm")` to visualize numeric relationships.', result: 'Color-coded correlation matrix with exact numbers inside each cell.' },
        { title: 'Export with plt.savefig()', detail: 'Save your Seaborn figure to PNG using the exact same `plt.savefig("outliers.png", dpi=300, bbox_inches="tight")`.', result: 'Seaborn charts integrate seamlessly with Matplotlib export.' }
      ]
    },
    PY_23: {
      extraConcept: 'Your manager still lives in Microsoft Excel — and Python makes you a hero by automating their weekly Excel workbook! With `pd.ExcelWriter("Weekly_Executive_Report.xlsx", engine="openpyxl")`, one Python script can ingest raw CSVs, remove duplicates, compute regional & course KPIs, and write multiple neatly named Excel tabs (`KPI_Summary`, `Clean_Data`) in 1 second every Monday morning.',
      workedExample: {
        title: 'Exporting a Multi-Sheet Excel Report Automatically from Python',
        scenario: 'Write both your Regional Summary AND your Clean Raw Data into separate tabs of one `.xlsx` file.',
        walkthrough: 'with pd.ExcelWriter("Weekly_Executive_Report.xlsx", engine="openpyxl") as writer:\n    summary.to_excel(writer, sheet_name="Regional_KPIs")\n    clean.to_excel(writer, sheet_name="Clean_Orders", index=False)',
        result: 'Creates a 2-sheet Microsoft Excel workbook ready to email — setting `index=False` prevents Pandas from adding an unwanted 0, 1, 2 index column!'
      },
      extraSteps: [
        { title: 'Export a Single DataFrame with to_excel()', detail: 'Run `summary.to_excel("Regional_Summary.xlsx", sheet_name="KPIs")` in Colab or VS Code (ensure `openpyxl` is installed).', result: 'Downloadable `.xlsx` workbook created automatically.' },
        { title: 'Upgrade to Multi-Sheet pd.ExcelWriter', detail: 'Use the `with pd.ExcelWriter(...)` pattern above to export both summary KPIs and cleaned rows in one file.', result: 'Professional multi-tab Excel deliverable generated by Python.' },
        { title: 'Open Your Generated .xlsx in Microsoft Excel', detail: 'Open the output workbook locally to verify clean column headers and zero stray index columns.', result: 'End-to-end Python-to-Excel workplace automation mastered.' }
      ]
    },
    PY_24: {
      extraConcept: 'Your Capstone Pipeline proves you can write clean, resilient, real-world Python code end to end: (1) Ingest raw transaction rows, (2) Deduplicate Order IDs with a `set()`, (3) Calculate Revenue, Gross Profit, Margin %, and Median Order Value with `statistics`, and (4) Output a clear executive report. Every senior analyst starts their GitHub portfolio with a clean automation script exactly like this!',
      workedExample: {
        title: 'Tracing the Module 6 Automated Capstone Pipeline Output',
        scenario: '5 raw rows include duplicate `ORD-03` (identical to `ORD-01`).',
        walkthrough: '• Stage 1 (Deduplicate): `seen` catches duplicate `ORD-03` -> 4 valid orders kept (1 duplicate removed).\n• Stage 2 (KPIs): Revenue = ₦1,530,000 | Gross Profit = ₦648,500 (42.4% Margin) | Median Order = ₦365,000.',
        result: 'Without deduplication, revenue would have been silently overstated by ₦420,000 — your pipeline catches it automatically!'
      }
    }
  };

  CURRICULUM.forEach(function (mod) {
    (mod.lessons || []).forEach(function (les) {
      var extra = PY_DEEP_ENRICHMENT[les.id];
      if (!extra) return;
      if (extra.extraConcept && les.concept && les.concept.indexOf(extra.extraConcept.slice(0, 30)) === -1) {
        les.concept = les.concept + '\n\n' + extra.extraConcept;
      }
      if (extra.workedExample) les.workedExample = extra.workedExample;
      if (Array.isArray(extra.extraSteps) && extra.extraSteps.length) {
        les.steps = (les.steps || []).concat(extra.extraSteps);
      }
    });
  });

  window.GreachPythonCurriculum = {
    MODULE_META: MODULE_META,
    MODULE_TOURS: MODULE_TOURS,
    CURRICULUM: CURRICULUM
  };
})();
