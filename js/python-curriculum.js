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


  // === HUMANIZED GRANULAR DEPTH & 4-QUESTION QUIZ ENRICHMENT ===
  const PY_ENRICHMENT = {
  "PY_1": {
    "zeroAssumption": "Never coded in your life? You are in the exact right room! Python was invented specifically to read like calm, clear everyday language — no tangled curly braces `{}` or cryptic symbols. If you can write a cooking recipe step-by-step, you can write Python!",
    "extraConcept": "Picture what happens when you hit **Run** on a Python script: Python reads your instructions strictly from **top to bottom, line by line**, doing exactly what you wrote at lightning speed without getting tired or making copy-paste mistakes.\n\nTwo tiny beginner habits unlock everything on Day 1:\n1. **`print(...)`** displays results on your screen so you can check your work at every step.\n2. **`# Comments`** let you leave plain-English notes for your future self and teammates — Python skips any line starting with `#`!",
    "workedExample": {
      "title": "Kemi Automates a 3-Hour Weekly Sales Cleanup Into a 2-Second Python Script",
      "scenario": "Every Friday afternoon at her distribution company in Ikeja, Kemi opened 12 branch CSV exports in Excel, deleted blank header rows, fixed messy city names, and pasted them into one master file — taking 3 hours every single week.",
      "walkthrough": "After learning Python basics, Kemi wrote a clean 25-line script that read all 12 files, cleaned them identically, and wrote out one ready-to-share Excel summary.",
      "result": "Her 3-hour Friday chore shrank to 2 seconds — freeing up 150 hours a year for actual business analysis and earning her a fast-track promotion."
    },
    "extraQuizzes": [
      {
        "q": "In what order does Python execute statements inside a basic script?",
        "options": [
          "Strictly from top to bottom, one line at a time",
          "From the bottom line up to line 1",
          "Alphabetically by variable name",
          "All lines in random order"
        ],
        "correctIndex": 0,
        "explanation": "Top-to-bottom sequential execution means you must define a variable BEFORE you try to print or use it."
      },
      {
        "q": "What does Python do when it sees a line starting with `# Calculate Lagos gross profit`?",
        "options": [
          "Ignores it completely — `#` marks a human-readable comment to document your logic",
          "Prints it in bold red letters",
          "Crashes with a SyntaxError",
          "Deletes the previous variable"
        ],
        "correctIndex": 0,
        "explanation": "Clear comments explain *why* a business rule exists, making your scripts easy for teammates (and future you!) to maintain."
      },
      {
        "q": "Why is Python the #1 programming language worldwide for data analysts and data scientists?",
        "options": [
          "Clean English-like syntax paired with powerhouse free analytics libraries (`pandas`, `numpy`, `matplotlib`, `seaborn`) that automate Excel, CSV, SQL, and ML workflows",
          "Because Python can only run inside Microsoft Excel",
          "Because Python has no variables",
          "Because Python forbids working with CSV files"
        ],
        "correctIndex": 0,
        "explanation": "Python bridges easy beginner readability with industrial-strength analytics automation."
      }
    ]
  },
  "PY_2": {
    "zeroAssumption": "Think of a **Variable** like a labeled plastic storage jar in your kitchen! Writing `revenue = 450000` puts `450000` inside a jar labeled `revenue`. Whenever you need that number later, just call the jar by its name!",
    "extraConcept": "Python cares deeply about **4 Core Data Types** — and mixing them carelessly causes the #1 beginner crash (`TypeError`):\n- **`int`** (Whole integer: `45`, `250000`) — no quotes, no commas!\n- **`float`** (Decimal number: `38.5`, `0.075`) — used for rates, margins, prices.\n- **`str`** (Text string inside quotes: `'Lagos'`, `'25000'`) — remember `'25000' + '5000'` glues text into `'250005000'`, NOT `30000`! Always convert text digits using `int()` or `float()` first!\n- **`bool`** (True / False switch: `True`, `False` — capital T and F!).\n\nUnsure what type sits inside a jar? Run `print(type(my_var))` to inspect it instantly!",
    "workedExample": {
      "title": "Dapo Debugs a Classic '250005000' String-Concatenation Bug on His First CSV Import",
      "scenario": "Dapo read two sales columns from a raw CSV file and ran `total = jan_sales + feb_sales`. Instead of `75000`, Python printed `'4500030000'`!",
      "walkthrough": "Dapo ran `print(type(jan_sales))` and saw `<class 'str'>` — CSV files always read raw cells as text strings! Casting them with `float(jan_sales) + float(feb_sales)` immediately yielded `75000.0`.",
      "result": "Checking `type()` and casting cleanly with `int()`/`float()` saved him from silent math bugs on every future project."
    },
    "extraQuizzes": [
      {
        "q": "What does Python print if you run `print('150' + '50')`?",
        "options": [
          "`'15050'` (because both values are quoted strings `str`, `+` glues text together instead of adding numbers!)",
          "`200`",
          "`100`",
          "`True`"
        ],
        "correctIndex": 0,
        "explanation": "Use `int('150') + int('50')` to convert strings into integers before doing arithmetic."
      },
      {
        "q": "Which of the following is a valid, clean Python variable name following snake_case best practice?",
        "options": [
          "`monthly_revenue_ngn`",
          "`2026_revenue` (cannot start with a digit)",
          "`monthly revenue` (cannot contain spaces)",
          "`monthly-revenue` (hyphen means subtraction!)"
        ],
        "correctIndex": 0,
        "explanation": "Python variable names start with a letter or underscore and use lowercase words joined by underscores (`snake_case`)."
      },
      {
        "q": "What does `type(3.14)` return in Python?",
        "options": [
          "`<class 'float'>`",
          "`<class 'int'>`",
          "`<class 'str'>`",
          "`<class 'bool'>`"
        ],
        "correctIndex": 0,
        "explanation": "Any number containing a decimal point is stored as a `float` (floating-point decimal)."
      }
    ]
  },
  "PY_3": {
    "zeroAssumption": "Real-world text data always arrives ugly: `'  abuja  '`, `'LAGOS'`, `'chinedu okafor'`. Python gives you one-line string cleaning tools (`.strip()`, `.title()`, `.replace()`) PLUS **f-Strings** (`f'Revenue: ₦{rev:,.0f}'`) so your printed reports look crisp and executive-ready!",
    "extraConcept": "Look at how clean Python string methods chain together in ONE line:\n`clean_city = raw_city.strip().title()` -> turns `'   port harcourt  '` into `'Port Harcourt'`!\n\nAnd once your numbers are calculated, **f-Strings** (put the letter `f` right before the opening quote!) let you drop live variables AND professional number formatting straight inside sentences:\n- `f'₦{rev:,.0f}'` -> formats `1450000` into `'₦1,450,000'` (comma thousands + 0 decimals!).\n- `f'{margin:.1%}'` -> formats `0.3846` cleanly into `'38.5%'` automatically!",
    "workedExample": {
      "title": "Zainab Generates 40 Personalized Branch Summary Messages in 1 Second Using f-Strings",
      "scenario": "Zainab had to send every branch manager a neat WhatsApp/email headline like 'Ikeja Branch: Revenue ₦4,250,000 | Gross Margin 41.2%'. Typing and formatting 40 messages manually took an hour.",
      "walkthrough": "Zainab standardized raw branch names with `.strip().title()` and formatted each message cleanly with `f'{branch}: Revenue ₦{rev:,.0f} | Margin {margin:.1%}'`.",
      "result": "All 40 error-free executive summaries printed cleanly in under a second with zero missing commas or ugly 12-decimal numbers like `0.412398471`."
    },
    "extraQuizzes": [
      {
        "q": "If `rev = 2500000`, what does `f'Total: ₦{rev:,.0f}'` produce?",
        "options": [
          "`'Total: ₦2,500,000'`",
          "`'Total: ₦{rev:,.0f}'`",
          "`'Total: ₦2500000.00'`",
          "A `SyntaxError`"
        ],
        "correctIndex": 0,
        "explanation": "Inside an f-string, `:,` adds thousands commas and `.0f` rounds cleanly to zero decimal places."
      },
      {
        "q": "What happens if you forget the leading `f` and write `'Margin is {margin:.1%}'`?",
        "options": [
          "Python prints the literal text `'Margin is {margin:.1%}'` without substituting the variable!",
          "Python automatically adds the `f` for you",
          "Python crashes immediately",
          "Python deletes `margin`"
        ],
        "correctIndex": 0,
        "explanation": "The leading `f` before the quote tells Python to evaluate expressions inside `{...}`."
      },
      {
        "q": "What does `'  ₦45,000  '.strip().replace('₦', '').replace(',', '')` return?",
        "options": [
          "`'45000'` — clean digits ready to convert with `int()` or `float()`!",
          "`'₦45000'`",
          "`45000` as an integer already",
          "`'  45000  '`"
        ],
        "correctIndex": 0,
        "explanation": "Chaining `.strip()` and `.replace()` turns messy formatted currency text into clean numeric strings ready for `float()`."
      }
    ]
  },
  "PY_4": {
    "zeroAssumption": "Python works like the fastest scientific calculator on Earth — plus comparison operators (`==`, `!=`, `>=`) that output `True` or `False` so your script can automatically test business rules like *'Did this branch beat its ₦2M target?'*",
    "extraConcept": "Watch out for three super-useful Python math & comparison details:\n1. **Single `=` vs Double `==`**: Single `=` *assigns* a value (`target = 500000`), while double `==` *asks a Yes/No question* (`sales == target` -> `True` or `False`). Confusing them is the #1 Week-1 typo!\n2. **Division `/`, Floor Division `//`, Modulo `%`, Power `**`**: `10 / 4 = 2.5` (always float!), `10 // 4 = 2` (whole groups), `10 % 4 = 2` (remainder — great for checking even/odd or every Nth row!), and `2 ** 3 = 8` (exponent, NOT `^`!).\n3. **Parentheses First**: Always write `(revenue - cost) / revenue` for Gross Margin % — forgetting parentheses computes `revenue - (cost / revenue)` and ruins your profit figure!",
    "workedExample": {
      "title": "Emeka Fixes a Missing-Parentheses Margin Formula Before Sending Pricing Sheets",
      "scenario": "Emeka wrote `margin = rev - cost / rev` for a product selling at `₦100,000` with cost `₦60,000`. Python returned `99999.4` instead of `0.40` (40%)!",
      "walkthrough": "Because division `/` runs BEFORE subtraction `-` (PEMDAS), Python divided `60000 / 100000 = 0.6` and subtracted it from `100000`! Adding parentheses `(rev - cost) / rev` returned exact `0.40` (`40.0%`).",
      "result": "Checking order of operations with clear parentheses guaranteed rock-solid unit economics across all 120 SKUs."
    },
    "extraQuizzes": [
      {
        "q": "What is the critical difference between `=` and `==` in Python?",
        "options": [
          "`=` assigns/stores a value into a variable (`x = 10`); `==` compares two values and returns `True` or `False` (`x == 10`)",
          "They do the exact same thing",
          "`==` is only used for text",
          "`=` is used inside `if` checks"
        ],
        "correctIndex": 0,
        "explanation": "Read `=` aloud as 'gets' (`x gets 10`) and `==` aloud as 'is equal to?'."
      },
      {
        "q": "In Python, how do you calculate `1.08` raised to the power of `5` (5 years of 8% compound growth)?",
        "options": [
          "`1.08 ** 5`",
          "`1.08 ^ 5`",
          "`1.08 * 5`",
          "`1.08 // 5`"
        ],
        "correctIndex": 0,
        "explanation": "Python uses double asterisk `**` for exponents (`^` is bitwise XOR, a sneaky trap for Excel users!)."
      },
      {
        "q": "What does `17 % 5` (Modulo operator) return?",
        "options": [
          "`2` (the remainder after 5 goes into 17 three times with 2 left over)",
          "`3.4`",
          "`0.85`",
          "`12`"
        ],
        "correctIndex": 0,
        "explanation": "Modulo `%` returns the integer remainder — widely used to check divisibility (`n % 2 == 0` for even numbers)."
      }
    ]
  },
  "PY_5": {
    "zeroAssumption": "Just like Excel's `=IF()` teaches a spreadsheet how to make decisions, Python's `if / elif / else` lets your program automatically route orders, flag risky accounts, or calculate tiered commissions — and Python's clean **4-space indentation** shows which actions belong inside each decision!",
    "extraConcept": "Two simple rules make `if / elif / else` 100% painless:\n1. **Always end `if`, `elif`, and `else` lines with a colon `:`** and indent the lines underneath by **4 spaces** (one Tab).\n2. **Order matters!** Python tests `if`, then each `elif` from top to bottom, and **exits immediately after the FIRST match**! Just like SQL `CASE WHEN`, always put your highest/strictest threshold FIRST (`>= 500000` before `>= 200000`) so VIP accounts never accidentally get caught in the lower tier!\n\nCombine conditions cleanly with readable English words: `and`, `or`, `not` (`if revenue >= 200000 and margin >= 0.35:`).",
    "workedExample": {
      "title": "Ngozi Automates 3-Tier Sales Commission Rules Across 60 Reps With Zero Disputes",
      "scenario": "HR previously calculated monthly sales bonuses manually in Excel (`>= ₦5M` = 10%, `>= ₦2M` = 6%, else 3%), leading to occasional formula drag mistakes and heated payroll disputes.",
      "walkthrough": "Ngozi wrote a crystal-clear `if / elif / else` block checking `>= 5_000_000` first, then `>= 2_000_000`, then `else` — with underscore digit separators (`5_000_000`) so every HR manager could verify the numbers at a glance!",
      "result": "Monthly commission runs became instant, auditable, and 100% dispute-free."
    },
    "extraQuizzes": [
      {
        "q": "Why does Python require consistent **4-space indentation** underneath `if`, `elif`, and `else` statements?",
        "options": [
          "Indentation defines WHICH lines of code belong inside that decision block (replacing the `{ }` braces used in other languages)",
          "Only to make code look pretty; Python ignores indentation",
          "To make variables uppercase",
          "Because Python cannot run more than 4 lines"
        ],
        "correctIndex": 0,
        "explanation": "In Python, whitespace indentation IS syntax — consistent 4-space indentation makes code blocks unmistakably clear."
      },
      {
        "q": "Suppose `score = 92`. What does `if score >= 50: grade = 'Pass' / elif score >= 90: grade = 'Distinction'` assign to `grade`?",
        "options": [
          "`'Pass'`! Because `92 >= 50` is checked FIRST and succeeds, Python skips `elif score >= 90` — always check `>= 90` FIRST!",
          "`'Distinction'`",
          "Both `'Pass'` and `'Distinction'`",
          "Nothing (`None`)"
        ],
        "correctIndex": 0,
        "explanation": "`if / elif` short-circuits on the first true condition; put the highest cutoff at the top."
      },
      {
        "q": "What punctuation symbol MUST appear at the end of every `if`, `elif`, and `else` header line?",
        "options": [
          "A colon `:`",
          "A semicolon `;`",
          "A comma `,`",
          "A question mark `?`"
        ],
        "correctIndex": 0,
        "explanation": "The colon `:` signals 'an indented code block starts on the next line'."
      }
    ]
  },
  "PY_6": {
    "zeroAssumption": "Imagine sending 500 individual invoices or checking 10,000 sales rows for errors by hand — you'd be at your desk until midnight! A **`for` loop** tells Python: *'Do this exact task cleanly for EVERY item in my list, one after another, without me lifting a finger!'*",
    "extraConcept": "Look at the classic **Accumulator Pattern** — one of the most useful 4-line patterns in all of programming:\n```python\ntotal_rev = 0\nfor sale in [120000, 85000, 210000]:\n    total_rev += sale   # shorthand for total_rev = total_rev + sale\nprint(f'Total: ₦{total_rev:,}')\n```\nAlso know two handy built-ins that supercharge `for` loops:\n- **`range(1, 6)`**: Generates `1, 2, 3, 4, 5` (remember the stop number `6` is EXCLUSIVE!).\n- **`enumerate(items, start=1)`**: Gives you BOTH the clean item number (`1, 2, 3...`) AND the item value at the same time — perfect for numbered leaderboards!",
    "workedExample": {
      "title": "Bola Computes Branch Tax & Net Payouts Across 180 Transactions in One 5-Line Loop",
      "scenario": "Bola needed to deduct 7.5% VAT and flag any order above ₦200,000 across 180 daily POS records.",
      "walkthrough": "She initialized `total_net = 0` and `vip_count = 0`, looped through every order with `for amount in daily_orders:`, computed `net = amount / 1.075`, added to `total_net`, and incremented `vip_count` inside an indented `if`.",
      "result": "What used to take 30 minutes of manual filtering ran in 0.0004 seconds with zero missed rows."
    },
    "extraQuizzes": [
      {
        "q": "What numbers does `list(range(1, 5))` generate in Python?",
        "options": [
          "`[1, 2, 3, 4]` (start `1` is inclusive; stop `5` is EXCLUSIVE)",
          "`[1, 2, 3, 4, 5]`",
          "`[0, 1, 2, 3, 4, 5]`",
          "`[2, 3, 4, 5]`"
        ],
        "correctIndex": 0,
        "explanation": "Python's `range(start, stop)` always stops one number BEFORE `stop`."
      },
      {
        "q": "In a `for` loop summing sales (`total = 0` before the loop, `total += sale` inside), why MUST `total = 0` be placed OUTSIDE (above) the loop?",
        "options": [
          "If you put `total = 0` INSIDE the loop, it resets `total` back to zero on every single iteration and you only end up with the very last sale!",
          "Python forbids creating variables above loops",
          "It makes the loop run backwards",
          "It turns integers into strings"
        ],
        "correctIndex": 0,
        "explanation": "Initialize accumulator variables once BEFORE the loop starts, update them inside, and print the final result AFTER the loop."
      },
      {
        "q": "Why is `for idx, city in enumerate(cities, start=1):` cleaner than manually tracking `idx = idx + 1`?",
        "options": [
          "`enumerate()` automatically yields both the human-friendly position number (`1, 2, 3...`) and each element in one clean line",
          "`enumerate()` sorts the list alphabetically",
          "`enumerate()` deletes duplicate cities",
          "`enumerate()` converts text into floats"
        ],
        "correctIndex": 0,
        "explanation": "`enumerate()` is idiomatic Python for numbered rankings and clean progress reports."
      }
    ]
  },
  "PY_7": {
    "zeroAssumption": "Use a `for` loop when you already have a fixed list of items (`10 orders`). Use a **`while` loop** when you don't know upfront how many steps it will take — like *'Keep adding 8% monthly compound interest UNTIL our savings hit ₦5,000,000!'*",
    "extraConcept": "Three tiny keywords give you total control over loops:\n- **`while condition:`**: Repeats as long as `condition` stays `True`. Golden safety rule: **ALWAYS update a variable inside the loop so the condition eventually turns `False`**, otherwise you create an Infinite Loop!\n- **`break`**: Emergency exit — immediately stops the entire loop the moment you find what you're looking for (e.g., first fraudulent transaction!).\n- **`continue`**: Skip ONLY the current bad item (e.g., a refunded or negative row) and jump straight to the next item in the loop!",
    "workedExample": {
      "title": "Sadiq Models Exact Months to Reach a ₦10M Savings Target With a while Loop",
      "scenario": "A client asked: 'If I start with ₦2,000,000 and add ₦350,000 every month earning 1% monthly interest, in how many exact months will I hit ₦10,000,000?'",
      "walkthrough": "Sadiq wrote `months = 0` and `while balance < 10_000_000: balance = balance * 1.01 + 350_000; months += 1`.",
      "result": "In 0.0001 seconds Python answered `19 months` (balance ₦10,126,541) — instant goal-seek modeling with zero manual spreadsheet dragging!"
    },
    "extraQuizzes": [
      {
        "q": "What is the exact difference between `break` and `continue` inside a Python loop?",
        "options": [
          "`break` exits the ENTIRE loop immediately; `continue` skips only the remainder of the CURRENT iteration and moves on to the next item",
          "They are identical",
          "`continue` shuts down Python completely",
          "`break` skips only one row and keeps looping"
        ],
        "correctIndex": 0,
        "explanation": "Use `continue` to bypass dirty/irrelevant rows while processing the rest; use `break` to stop searching once a target is reached."
      },
      {
        "q": "What causes a dreaded **Infinite Loop** in a `while` loop?",
        "options": [
          "Forgetting to update the condition variable inside the loop body so the `while` condition stays `True` forever",
          "Using `for` instead of `while`",
          "Having more than 10 items in a list",
          "Printing inside a loop"
        ],
        "correctIndex": 0,
        "explanation": "Always verify that every path through a `while` loop moves closer to ending (and add a safety counter cap in production!)."
      },
      {
        "q": "When should you prefer a `for` loop over a `while` loop?",
        "options": [
          "Whenever you are iterating over a known collection (a list of sales, rows of a CSV, or `range(n)`)",
          "Never — always use `while` for everything",
          "Only when calculating percentages",
          "Only when reading text strings"
        ],
        "correctIndex": 0,
        "explanation": "`for` loops are safer and cleaner for fixed collections because they can never accidentally become infinite."
      }
    ]
  },
  "PY_8": {
    "zeroAssumption": "Once you get comfortable with 4-line `for` loops that build a filtered list, Python lets you write the EXACT same thing in one crisp, readable line called a **List Comprehension** — and Python analysts use it every single day!",
    "extraConcept": "Compare both side by side so it clicks immediately:\n- **Classic 4-line loop**:\n```python\nhigh_sales = []\nfor s in sales:\n    if s >= 100000:\n        high_sales.append(s)\n```\n- **1-Line List Comprehension**:\n`high_sales = [s for s in sales if s >= 100000]`\n\nRead it aloud like clear everyday language: *'Give me `s` for every `s` in `sales` IF `s >= 100000`!'* You can even transform values at the same time — like applying a 10% discount to every qualifying order: `[round(s * 0.9, 2) for s in sales if s >= 100000]`! Keep them to one clear line; if logic gets nested or messy, stick with a regular `for` loop for readability.",
    "workedExample": {
      "title": "Aisha Cleans 1,200 Raw Customer Emails in One Readable Line",
      "scenario": "Aisha received a raw signup list containing blanks, extra spaces, and random capital letters (`['  ADA@GMAIL.COM ', '', ' Tobi@Company.NG ']`).",
      "walkthrough": "She wrote `clean_emails = [e.strip().lower() for e in raw_emails if e.strip()]`.",
      "result": "In one single readable line, Python dropped blank strings, stripped trailing spaces, and lowercased every email ready for CRM import!"
    },
    "extraQuizzes": [
      {
        "q": "Given `nums = [10, 25, 40, 5]`, what does `[n * 2 for n in nums if n >= 20]` return?",
        "options": [
          "`[50, 80]` (keeps `25` and `40`, then doubles each)",
          "`[20, 50, 80, 10]`",
          "`[25, 40]`",
          "`[20, 10]`"
        ],
        "correctIndex": 0,
        "explanation": "The `if n >= 20` filter runs first (`25`, `40`), and the left expression `n * 2` transforms each surviving item (`50`, `80`)."
      },
      {
        "q": "What is the cleanest 1-line List Comprehension to strip spaces and Title-Case every city in `raw_cities`?",
        "options": [
          "`[c.strip().title() for c in raw_cities]`",
          "`for c in raw_cities: c.strip()`",
          "`[raw_cities.title()]`",
          "`{c for c in 10}`"
        ],
        "correctIndex": 0,
        "explanation": "List comprehensions apply string cleaners uniformly across entire lists in milliseconds."
      },
      {
        "q": "When should you avoid squeezing logic into a List Comprehension and use a standard multi-line `for` loop instead?",
        "options": [
          "When the logic requires multiple nested conditions, complex `try/except` error handling, or becomes hard for a teammate to read in 3 seconds",
          "Whenever the list has more than 5 numbers",
          "Whenever you want to filter with `if`",
          "List comprehensions should never be used"
        ],
        "correctIndex": 0,
        "explanation": "Clarity always beats cleverness — great code is written for humans to read first."
      }
    ]
  },
  "PY_9": {
    "zeroAssumption": "A **Python List** (`['Lagos', 'Abuja', 'Enugu']`) is simply an ordered row of items inside square brackets `[]`. One tiny quirk surprises EVERY single beginner on Earth: **Python starts counting at `0`, NOT `1`!** Once you know that, indexing and Top-N slicing feel effortless!",
    "extraConcept": "Picture 4 ranked cities: `cities = ['Lagos', 'Abuja', 'Port Harcourt', 'Enugu']`:\n- `cities[0]` -> `'Lagos'` (1st item!)\n- `cities[-1]` -> `'Enugu'` (LAST item — super handy without needing to know list length!)\n- **Slicing `[start : stop]`** (stop is EXCLUSIVE!): `cities[:3]` grabs the **Top 3** (`['Lagos', 'Abuja', 'Port Harcourt']`)!\n\nWatch one famous sorting trap: `sorted(sales, reverse=True)` returns a **brand-new sorted copy** without touching your original list, whereas `sales.sort(reverse=True)` changes `sales` in-place and returns `None`! Beginners often write `top = sales.sort()` and wonder why `top` became `None`!",
    "workedExample": {
      "title": "Chidi Extracts the Top 3 & Bottom 1 Branch Revenues Without Mutating Original Order",
      "scenario": "Chidi had branch revenues aligned in calendar order and accidentally called `revs.sort()`, scrambling the original order needed for his month-by-month chart.",
      "walkthrough": "Chidi switched to `ranked = sorted(revs, reverse=True)` -> `top_3 = ranked[:3]` and `lowest = ranked[-1]` — leaving original `revs` untouched!",
      "result": "He got instant Top-3 and Bottom-1 insights while preserving his chronological trend intact."
    },
    "extraQuizzes": [
      {
        "q": "Given `scores = [95, 88, 76, 64, 52]`, what do `scores[0]`, `scores[-1]`, and `scores[:3]` return?",
        "options": [
          "`95`, `52`, and `[95, 88, 76]`",
          "`88`, `95`, and `[95, 88, 76, 64]`",
          "`95`, `64`, and `[88, 76, 64]`",
          "`0`, `-1`, and `[3]`"
        ],
        "correctIndex": 0,
        "explanation": "Index `0` is first, `-1` is last, and `[:3]` slices indexes `0, 1, 2` (the Top 3)."
      },
      {
        "q": "Why does `x = my_list.sort()` store `None` inside `x`?",
        "options": [
          "`.sort()` modifies `my_list` directly in-place and returns `None`; use `x = sorted(my_list)` when you want a newly returned sorted list!",
          "Because `.sort()` only works on text",
          "Because `my_list` was empty",
          "Because Python cannot sort numbers"
        ],
        "correctIndex": 0,
        "explanation": "Knowing `sorted(list)` (returns copy) vs `list.sort()` (in-place, returns `None`) avoids one of Python's most common beginner surprises."
      },
      {
        "q": "How do you safely add a new item `'Kano'` to the end of an existing list `cities`?",
        "options": [
          "`cities.append('Kano')`",
          "`cities.add('Kano')`",
          "`cities[0] = 'Kano'` (that overwrites the first item!)",
          "`cities - 'Kano'`"
        ],
        "correctIndex": 0,
        "explanation": "`.append(item)` attaches one new element neatly to the tail of a list."
      }
    ]
  },
  "PY_10": {
    "zeroAssumption": "Imagine a real paper dictionary: you don't flip through 1,000 pages looking for page 412 — you jump straight to the word (the **Key**) to grab its definition (the **Value**)! A Python **Dictionary (`{'city': 'Lagos', 'revenue': 450000}`)** stores labeled business facts in `{key: value}` pairs!",
    "extraConcept": "Dictionaries are the backbone of JSON web APIs, configuration settings, and fast lookup maps (like Python's instant `XLOOKUP`!):\n- **Safe Lookup with `.get()`**: If you ask for `order['coupon']` and `'coupon'` doesn't exist, Python crashes with `KeyError`! Asking `order.get('coupon', 'NONE')` returns `'NONE'` cleanly with ZERO crash!\n- **Grouping / Counting with a Dictionary**: Looping through sales and running `totals[city] = totals.get(city, 0) + amount` builds a live PivotTable right in pure Python in 3 lines!",
    "workedExample": {
      "title": "Uche Builds a Crash-Proof Revenue-by-City Aggregator Using dict.get()",
      "scenario": "Uche processed webhook payment payloads from Paystack where optional fields like `'discount_code'` were sometimes missing — crashing his script with `KeyError`.",
      "walkthrough": "Uche replaced `payload['discount_code']` with `payload.get('discount_code', 'NONE')`, and totaled revenue per city with `rev_by_city[city] = rev_by_city.get(city, 0) + amt`.",
      "result": "Zero `KeyError` crashes ever interrupted his nightly payment sync again."
    },
    "extraQuizzes": [
      {
        "q": "Why is `student.get('phone', 'Missing')` safer in production data scripts than `student['phone']`?",
        "options": [
          "If the `'phone'` key is missing from a record, `.get()` returns `'Missing'` cleanly instead of crashing the whole script with a `KeyError`",
          "`.get()` automatically calls the student's phone",
          "`student['phone']` is invalid syntax",
          "`.get()` deletes the dictionary"
        ],
        "correctIndex": 0,
        "explanation": "Real-world APIs and JSON files frequently omit optional fields; `.get(key, default)` keeps pipelines rock-solid."
      },
      {
        "q": "How do you loop cleanly over BOTH the keys AND values of a dictionary `branch_rev` at the same time?",
        "options": [
          "`for branch, rev in branch_rev.items():`",
          "`for branch, rev in branch_rev:`",
          "`for branch in branch_rev.append():`",
          "`while branch_rev:`"
        ],
        "correctIndex": 0,
        "explanation": "`.items()` yields `(key, value)` pairs cleanly on every loop iteration."
      },
      {
        "q": "Can a single Python Dictionary contain two identical keys like `{'Lagos': 100, 'Lagos': 250}`?",
        "options": [
          "No — dictionary keys must be unique, so the second `'Lagos'` overwrites the first (`{'Lagos': 250}`)",
          "Yes, both keys stay side by side",
          "Python adds them into `350` automatically",
          "Python crashes with a SyntaxError"
        ],
        "correctIndex": 0,
        "explanation": "Because keys are unique hash lookups, assigning to an existing key updates its value cleanly."
      }
    ]
  },
  "PY_11": {
    "zeroAssumption": "Python gives you two more super-handy containers besides Lists and Dictionaries: **Tuples `(a, b)`** (locked lists that nobody can accidentally alter) and **Sets `{a, b}`** (magical bags that instantly erase duplicates in 1 line!).",
    "extraConcept": "Know exactly when to reach for each one:\n- **Tuple `('Lagos', 6.5244, 3.3792)`**: Uses round parentheses `()` and is **immutable** (read-only). Perfect for fixed records (GPS coordinates, database credentials, returning multiple values from a function) so no stray line of code can accidentally corrupt it!\n- **Set `set(email_list)`**: Uses curly braces `{}` (like a dictionary without values!) and enforces **100% uniqueness**! Even better, Set math lets you compare two customer lists in ONE line:\n  - `jan_buyers & feb_buyers` (**Intersection** -> Repeat loyal buyers!)\n  - `jan_buyers - feb_buyers` (**Difference** -> Churned buyers who bought in Jan but NOT Feb!)",
    "workedExample": {
      "title": "Miriam Finds Exact Repeat Buyers vs Churned Customers in 2 Lines of Set Math",
      "scenario": "Miriam had 800 customer emails from January and 950 from February and needed to know: (1) how many bought in BOTH months, and (2) who bought in January and vanished in February.",
      "walkthrough": "She converted both lists with `jan = set(jan_list)` and `feb = set(feb_list)`, then ran `loyal = jan & feb` and `churned = jan - feb`.",
      "result": "In 2 milliseconds she had exact counts and win-back email lists — zero slow nested Excel `VLOOKUP`s required!"
    },
    "extraQuizzes": [
      {
        "q": "What does `len(set(['Lagos', 'Abuja', 'Lagos', 'Enugu', 'Abuja']))` return?",
        "options": [
          "`3` (`set()` removes duplicates automatically, leaving `{'Lagos', 'Abuja', 'Enugu'}`)",
          "`5`",
          "`2`",
          "`0`"
        ],
        "correctIndex": 0,
        "explanation": "`len(set(col))` is Python's instant equivalent to SQL's `COUNT(DISTINCT col)`!"
      },
      {
        "q": "If `jan = {'Ada', 'Tobi', 'Musa'}` and `feb = {'Tobi', 'Kemi'}`, what do `jan & feb` and `jan - feb` return?",
        "options": [
          "`{'Tobi'}` (bought in BOTH months) and `{'Ada', 'Musa'}` (bought in Jan ONLY — churned in Feb)",
          "`{'Ada', 'Tobi', 'Musa', 'Kemi'}` and `{'Kemi'}`",
          "`set()` and `{'Tobi'}`",
          "A `TypeError`"
        ],
        "correctIndex": 0,
        "explanation": "Set intersection (`&`) finds overlaps; set difference (`-`) finds records present in the first group but missing from the second."
      },
      {
        "q": "What is the main structural difference between a Python **List `[1, 2, 3]`** and a **Tuple `(1, 2, 3)`**?",
        "options": [
          "Lists are mutable (you can append or edit items); Tuples are immutable (locked after creation to protect fixed records)",
          "Tuples cannot hold text strings",
          "Lists cannot be indexed from `0`",
          "Tuples automatically remove duplicates"
        ],
        "correctIndex": 0,
        "explanation": "Immutability protects fixed values and even lets Tuples serve as dictionary keys!"
      }
    ]
  },
  "PY_12": {
    "zeroAssumption": "How does Python represent an entire Excel spreadsheet or database table BEFORE you even install Pandas? Simple! A **List of Dictionaries** — where each Dictionary is one row, and the List holds all the rows stacked in order!",
    "extraConcept": "Look at how familiar this structure looks:\n```python\norders = [\n  {'id': 101, 'city': 'Lagos', 'rev': 145000},\n  {'id': 102, 'city': 'Abuja', 'rev': 120000}\n]\n```\nThis exact `list[dict]` shape is **100% identical to JSON arrays returned by modern REST APIs** (Paystack, Stripe, Shopify, Supabase, GitHub) AND what Python's built-in `csv.DictReader` produces! Master filtering (`[r for r in orders if r['city'] == 'Lagos']`), summing (`sum(r['rev'] for r in orders)`), and sorting (`sorted(orders, key=lambda r: r['rev'], reverse=True)`) on lists of dicts, and you can parse ANY real-world API or CSV on Earth!",
    "workedExample": {
      "title": "Tobi Ranks Top-Performing Regions Directly From a Raw JSON API Response",
      "scenario": "Tobi fetched live sales JSON from his company's checkout API — a list of 650 order dictionaries — and needed the Top 5 largest orders plus Lagos total revenue.",
      "walkthrough": "He ran `lagos_rev = sum(r['rev'] for r in orders if r['city'] == 'Lagos')` and `top5 = sorted(orders, key=lambda r: r['rev'], reverse=True)[:5]`.",
      "result": "Pure zero-dependency Python answered both questions cleanly in 3 milliseconds."
    },
    "extraQuizzes": [
      {
        "q": "Given `orders = [{'city': 'Lagos', 'rev': 500}, {'city': 'Abuja', 'rev': 300}]`, how do you access `'Abuja'`?",
        "options": [
          "`orders[1]['city']` (2nd dictionary at index `1`, then key `'city'`)",
          "`orders['city'][1]`",
          "`orders[2]['city']`",
          "`orders.Abuja`"
        ],
        "correctIndex": 0,
        "explanation": "Index the outer list first (`[1]` for row 2), then look up the column key (`['city']`) inside that row dictionary."
      },
      {
        "q": "How do you sort a list of order dictionaries `orders` from HIGHEST `rev` to LOWEST `rev`?",
        "options": [
          "`sorted(orders, key=lambda r: r['rev'], reverse=True)`",
          "`sorted(orders)`",
          "`orders.sort('rev')`",
          "`max(orders)`"
        ],
        "correctIndex": 0,
        "explanation": "Passing `key=lambda r: r['rev']` tells Python which dictionary field to rank rows by!"
      },
      {
        "q": "Why is mastering `list[dict]` so important even if you also plan to use Pandas?",
        "options": [
          "Almost every web API (JSON), NoSQL database, and `csv.DictReader` returns a list of dictionaries — and Pandas `pd.DataFrame(records)` reads it directly!",
          "Because Pandas cannot read CSV files",
          "Because dictionaries only hold numbers",
          "Lists of dictionaries replace SQL servers"
        ],
        "correctIndex": 0,
        "explanation": "`list[dict]` is the universal interchange format between APIs, raw files, and Pandas DataFrames."
      }
    ]
  },
  "PY_13": {
    "zeroAssumption": "Ever copied and pasted the exact same 6 lines of tax or margin code into 5 different places in your script? The moment the tax rate changes from 7.5% to 10%, you have to hunt down all 5 copies! **Functions (`def ... return`)** let you wrap that formula into ONE reusable named tool!",
    "extraConcept": "Understand the #1 distinction that trips up beginners: **`print()` vs `return`**!\n- **`print()`** ONLY writes text onto the screen for human eyes — the function hands back `None` to Python, so you CANNOT use its result in the next calculation!\n- **`return`** hands the real calculated value back to your program so you can store it (`m = calc_margin(100000, 60000)`), add it, format it, or write it to Excel!\n\nAdding **default parameters** (`def add_vat(amount, rate=0.075):`) makes functions flexible — call `add_vat(50000)` for standard 7.5% VAT or `add_vat(50000, rate=0.05)` for a custom region!",
    "workedExample": {
      "title": "Favour Wraps Profit Margin & Zero-Division Guard Into One Reusable Function",
      "scenario": "Favour kept hitting `ZeroDivisionError` whenever a free promo order had `revenue = 0` across four different reporting scripts.",
      "walkthrough": "She wrote `def calc_margin(rev, cost): return 0.0 if rev <= 0 else round((rev - cost) / rev * 100, 1)` once and reused it everywhere.",
      "result": "Every single report stayed crash-proof, consistent, and half as long to read."
    },
    "extraQuizzes": [
      {
        "q": "What happens if your function ends with `print(result)` instead of `return result`, and you write `total = calc_tax(1000) + 500`?",
        "options": [
          "Python crashes with `TypeError` (`NoneType + int`) because a function without `return` hands back `None`!",
          "Python adds `500` to whatever was printed on screen",
          "Python turns `500` into a string",
          "It runs silently and outputs `1500`"
        ],
        "correctIndex": 0,
        "explanation": "Always `return` computed values from analytical functions so callers can reuse them downstream."
      },
      {
        "q": "Given `def apply_discount(price, pct=0.10): return price * (1 - pct)`, what do `apply_discount(10000)` and `apply_discount(10000, 0.25)` return?",
        "options": [
          "`9000.0` (uses default `0.10`) and `7500.0` (overrides with `0.25`)",
          "Both return `9000.0`",
          "The first call crashes for missing `pct`",
          "`1000.0` and `2500.0`"
        ],
        "correctIndex": 0,
        "explanation": "Default arguments give callers smart standard behavior while allowing easy overrides."
      },
      {
        "q": "What is the **DRY** engineering principle that functions help you obey?",
        "options": [
          "Don't Repeat Yourself — define core business logic once cleanly so updates happen in ONE single place",
          "Delete Raw Yearly data",
          "Data Requires YAML",
          "Divide Rows Yearly"
        ],
        "correctIndex": 0,
        "explanation": "DRY functions eliminate copy-paste bugs and keep analytics codebases clean and auditable."
      }
    ]
  },
  "PY_14": {
    "zeroAssumption": "You never have to reinvent the wheel in Python! Python ships 'batteries included' with a massive **Standard Library** (`statistics`, `math`, `datetime`, `csv`, `json`, `collections`) already installed for free — just `import` and use!",
    "extraConcept": "Meet the 4 built-in modules data analysts import constantly:\n- **`import statistics as stats`**: `stats.mean(x)`, `stats.median(x)`, `stats.stdev(x)` — exact sample standard deviation in 1 word!\n- **`import math`**: `math.sqrt()`, `math.ceil()` (round UP for truckloads or server counts!), `math.floor()`.\n- **`from datetime import date, timedelta`**: Date arithmetic made painless (`due_date = date.today() + timedelta(days=30)` and `(d2 - d1).days` for invoice aging!).\n- **`from collections import Counter`**: `Counter(cities).most_common(3)` finds your Top 3 cities in ONE single line!",
    "workedExample": {
      "title": "Ibrahim Automates 30-Day Overdue Invoice Aging Using datetime & Counter",
      "scenario": "Ibrahim had to flag every unpaid invoice older than 30 days and count which branch had the most overdue accounts.",
      "walkthrough": "Using `date.fromisoformat(inv_date)` and `(date.today() - inv_dt).days > 30`, plus `Counter(overdue_branches).most_common(3)`, he built the entire aging audit in 12 lines with zero external installs!",
      "result": "His script ran natively on every locked-down company laptop with zero package installation hurdles."
    },
    "extraQuizzes": [
      {
        "q": "Which built-in Python standard library module gives you instant `.mean()`, `.median()`, and `.stdev()` without installing anything extra?",
        "options": [
          "`statistics` (`import statistics`)",
          "`datetime`",
          "`json`",
          "`os`"
        ],
        "correctIndex": 0,
        "explanation": "Python's built-in `statistics` module computes accurate descriptive statistics right out of the box."
      },
      {
        "q": "You need to calculate how many trucks are required to carry `103` crates if each truck fits `25` crates (4.12 -> must round UP to `5` trucks!). Which `math` function do you use?",
        "options": [
          "`math.ceil(103 / 25)` -> `5`",
          "`math.floor(103 / 25)` -> `4`",
          "`round(103 / 25)` -> `4`",
          "`103 // 25` -> `4`"
        ],
        "correctIndex": 0,
        "explanation": "`math.ceil()` always rounds upward to the next whole integer — vital for capacity, staffing, and shipping calculations."
      },
      {
        "q": "What does `from collections import Counter; Counter(['Lagos', 'Abuja', 'Lagos']).most_common(1)` return?",
        "options": [
          "`[('Lagos', 2)]` — the #1 most frequent category and its exact count!",
          "`['Abuja']`",
          "`3`",
          "`{'Lagos': 1}`"
        ],
        "correctIndex": 0,
        "explanation": "`Counter.most_common(n)` builds instant frequency leaderboards in one line."
      }
    ]
  },
  "PY_15": {
    "zeroAssumption": "Typing sample data inside your script is only for day-one practice — real analysts read live `.csv` and `.json` files straight off disk and save clean output files automatically! Python's `with open(...)` pattern handles files safely with zero leaked memory.",
    "extraConcept": "Always follow these 3 production file-handling habits:\n1. **Always use `with open(path, mode, encoding='utf-8') as f:`** — Python automatically closes the file cleanly even if an error happens halfway through!\n2. **Use `csv.DictReader(f)` instead of plain `csv.reader(f)`**: Access columns by clean header names (`row['Revenue_NGN']`) instead of fragile column numbers (`row[4]`) that break if someone adds a column!\n3. **Use `newline=''` when writing CSVs on Windows** (`open('out.csv', 'w', newline='', encoding='utf-8')`) — otherwise Windows inserts annoying blank empty rows between every single record!",
    "workedExample": {
      "title": "Nneka Stops Windows Double-Blank-Row CSV Exports and UTF-8 Naira Garbling",
      "scenario": "When Nneka saved a Nigerian sales CSV on Windows, Excel showed a blank row after every order AND turned `₦` into ugly gibberish characters (`â‚¦`).",
      "walkthrough": "Adding `newline=''` and `encoding='utf-8-sig'` inside `with open('report.csv', 'w', newline='', encoding='utf-8-sig') as f:` fixed BOTH issues immediately!",
      "result": "Her exported CSV opened in Microsoft Excel with crisp `₦` symbols and zero blank gaps."
    },
    "extraQuizzes": [
      {
        "q": "Why should you always open files using `with open('data.csv', 'r', encoding='utf-8') as f:` instead of calling `f = open(...)` by itself?",
        "options": [
          "The `with` context manager guarantees the file is automatically closed cleanly as soon as the block finishes — even if an error occurs inside",
          "`with` makes CSV files run 100× larger",
          "Without `with`, Python cannot read text",
          "`with` converts CSV into SQL"
        ],
        "correctIndex": 0,
        "explanation": "Context managers prevent file-handle leaks and half-written corrupted files."
      },
      {
        "q": "Why is `csv.DictReader(f)` usually better than `csv.reader(f)` for real business CSVs?",
        "options": [
          "It lets you reference columns by clear header names (`row['Region']`) instead of brittle index positions (`row[2]`) that break if columns shift",
          "`DictReader` automatically converts strings into integers",
          "`DictReader` deletes empty rows",
          "`csv.reader` cannot read more than 10 rows"
        ],
        "correctIndex": 0,
        "explanation": "Name-based column access makes scripts self-documenting and resilient to column reordering."
      },
      {
        "q": "What is the difference between file modes `'w'` and `'a'` in `open('log.txt', mode)`?",
        "options": [
          "`'w'` OVERWRITES/wipes the entire file from scratch; `'a'` APPENDS new lines safely to the end of the existing file",
          "`'w'` is for Windows and `'a'` is for Apple",
          "`'a'` deletes the file",
          "They behave identically"
        ],
        "correctIndex": 0,
        "explanation": "Always double-check `'w'` vs `'a'` before opening an important log or ledger file!"
      }
    ]
  },
  "PY_16": {
    "zeroAssumption": "Imagine a script processing 5,000 sales rows — and Row 4,102 has `'TBD'` instead of a number in the Revenue column! Without `try / except`, your entire script crashes and produces ZERO output. With `try / except`, Python catches that ONE bad row, logs it cleanly, and finishes all 4,999 good rows!",
    "extraConcept": "Write clean, defensive error handling like a senior engineer:\n```python\nerrors = []\nfor idx, row in enumerate(rows, start=2):\n    try:\n        rev = float(row['Revenue'])\n    except (ValueError, KeyError) as err:\n        errors.append(f'Row {idx}: {err}')\n        continue\n```\nTwo golden rules: (1) **Catch SPECIFIC exceptions** (`ValueError`, `ZeroDivisionError`, `FileNotFoundError`) instead of a silent bare `except: pass` that hides real bugs! (2) **Always log skipped rows** so you know *how many* rows failed and *why* — silent data loss is worse than a loud crash!",
    "workedExample": {
      "title": "Rotimi Bulletproofs a Nightly 20,000-Row POS Importer Against Bad Cashier Entries",
      "scenario": "Every few nights, a cashier accidentally entered `'N/A'` in the price column, crashing the 2 AM automated sales sync so executives woke up to empty dashboards.",
      "walkthrough": "Rotimi wrapped row parsing in `try / except ValueError`, routed bad rows into a `quarantine_errors.csv` audit file, and printed a clean summary: `'Loaded 19,998 rows | Quarantined 2 bad rows'`.",
      "result": "Morning dashboards loaded 100% on time every day while Ops received an exact 2-row fix list by 8 AM."
    },
    "extraQuizzes": [
      {
        "q": "Why is writing a bare `except: pass` (silently ignoring all errors) considered a dangerous bad habit in analytics scripts?",
        "options": [
          "It silently hides real bugs (like typos or missing columns) and drops rows without warning, producing quietly wrong revenue totals!",
          "Python forbids the word `pass`",
          "It makes the script run infinitely",
          "It deletes the input CSV"
        ],
        "correctIndex": 0,
        "explanation": "Always catch specific expected exceptions and log or count quarantined records transparently."
      },
      {
        "q": "Which specific Python exception occurs when you try to run `float('N/A')`?",
        "options": [
          "`ValueError`",
          "`ZeroDivisionError`",
          "`FileNotFoundError`",
          "`KeyError`"
        ],
        "correctIndex": 0,
        "explanation": "`ValueError` fires when a function receives the right type (`str`) but an unconvertible value (`'N/A'`)."
      },
      {
        "q": "In a `try / except / finally` block, when does the `finally` block run?",
        "options": [
          "ALWAYS — whether the `try` block succeeded OR raised an exception (ideal for cleanup tasks)",
          "Only when an error happens",
          "Only when zero errors happen",
          "Only on the first loop iteration"
        ],
        "correctIndex": 0,
        "explanation": "`finally` guarantees cleanup code executes no matter what happened inside `try`."
      }
    ]
  },
  "PY_17": {
    "zeroAssumption": "Need to multiply 1,000,000 prices by 1.075 VAT? A regular Python `for` loop does them one-by-one like a single cashier; **NumPy** runs **Vectorized Math** — applying `prices * 1.075` across all 1,000,000 numbers simultaneously in C-level speed (50× faster!) with ZERO loops!",
    "extraConcept": "Notice how clean and readable NumPy array operations are compared to plain Python lists:\n- On a plain Python list, `[100, 200] * 2` repeats the list (`[100, 200, 100, 200]`) — NOT math!\n- On a **NumPy array** `arr = np.array([100, 200])`, `arr * 2` performs true element-by-element math (`array([200, 400])`)!\n- **Boolean Masking**: `arr[arr >= 150]` filters a million numbers cleanly in 1 line!\n- **Instant Stats**: `np.mean(arr)`, `np.median(arr)`, `np.percentile(arr, [25, 75])`, `np.std(arr, ddof=1)` (remember `ddof=1` for Sample Standard Deviation matching Excel `STDEV.S`!).",
    "workedExample": {
      "title": "Obinna Cuts a 500,000-Row Pricing Simulation From 14 Seconds Down to 0.03 Seconds",
      "scenario": "Obinna ran a 12-scenario discount simulation over 500,000 retail transactions using nested Python `for` loops, waiting 14 seconds per scenario.",
      "walkthrough": "He converted `units` and `prices` into NumPy arrays and computed `revs = units * prices * (1 - discount)` plus `np.percentile(revs, 90)` vectorized.",
      "result": "All 12 scenarios finished in under half a second — a 300× speedup that also forms the exact mathematical engine underneath Pandas!"
    },
    "extraQuizzes": [
      {
        "q": "What is the difference between `[10, 20, 30] * 2` (Python list) and `np.array([10, 20, 30]) * 2` (NumPy array)?",
        "options": [
          "The Python list duplicates itself into `[10, 20, 30, 10, 20, 30]`, while the NumPy array multiplies every element mathematically into `[20, 40, 60]`!",
          "Both return `[20, 40, 60]`",
          "The NumPy array throws a `TypeError`",
          "Both return `120`"
        ],
        "correctIndex": 0,
        "explanation": "Element-wise vectorized arithmetic is NumPy's core superpower."
      },
      {
        "q": "When computing **Sample Standard Deviation** in NumPy to match Excel's `STDEV.S`, which parameter MUST you pass to `np.std()`?",
        "options": [
          "`np.std(arr, ddof=1)` (because NumPy defaults to `ddof=0` Population SD!)",
          "`np.std(arr, ddof=0)`",
          "`np.std(arr, sample=True)`",
          "`np.std(arr, axis=99)`"
        ],
        "correctIndex": 0,
        "explanation": "`ddof=1` divides by `n - 1` (Bessel's correction), matching Excel `STDEV.S` and Pandas `.std()` (which already defaults to `ddof=1`!)."
      },
      {
        "q": "What does `sales[sales > 100000]` do on a NumPy array `sales`?",
        "options": [
          "Boolean masking — returns a filtered NumPy array containing ONLY values strictly greater than `100000`",
          "Replaces every element with `100000`",
          "Returns `True` only",
          "Sorts the array descending"
        ],
        "correctIndex": 0,
        "explanation": "Boolean masks filter massive numeric arrays cleanly in one line with zero loops."
      }
    ]
  },
  "PY_18": {
    "zeroAssumption": "If you love Microsoft Excel tables, you are about to fall in love with **Pandas**! A **Pandas DataFrame (`df`)** is literally a super-fast programmable Excel worksheet inside Python — handling 1,000,000 rows in 1 second with 3 lines of code!",
    "extraConcept": "Memorize this 5-command First-Minute EDA Ritual every time you load a new CSV with `df = pd.read_csv('Python_Greach_Sales_Dataset.csv')`:\n1. `df.head()` -> Peek at the first 5 rows.\n2. `df.shape` -> Exact `(rows, columns)` dimensions.\n3. `df.info()` -> Every column's data type AND non-null count (spots missing values + text-as-numbers immediately!).\n4. `df.describe()` -> Instant count, mean, std, min, Q1, median, Q3, max across every numeric column!\n5. Creating new calculated columns is effortless vectorized math: `df['Gross_Profit'] = df['Revenue_NGN'] - df['Cost_NGN']` — zero formula dragging required!",
    "workedExample": {
      "title": "Adaeze Audits a 180,000-Row Telecom Billing CSV in 4 Lines of Pandas",
      "scenario": "Opening a 180,000-row billing export in Excel took 2 minutes just to load and froze every time Adaeze applied a filter.",
      "walkthrough": "She ran `df = pd.read_csv('billing.csv')`, `df.info()`, `df.describe()`, and added `df['Margin_Pct'] = (df['Revenue'] - df['Cost']) / df['Revenue'] * 100`.",
      "result": "Complete structural audit, missing-value check, and margin calculation finished in 0.6 seconds flat."
    },
    "extraQuizzes": [
      {
        "q": "What is the difference between a Pandas **Series** and a Pandas **DataFrame**?",
        "options": [
          "A Series is a single 1-dimensional labeled column (`df['Revenue_NGN']`); a DataFrame is the full 2-dimensional table of rows and columns (`df`)",
          "A Series holds 10 tables while a DataFrame holds 1 number",
          "Series only hold text; DataFrames only hold integers",
          "They are completely unrelated libraries"
        ],
        "correctIndex": 0,
        "explanation": "Every column inside a DataFrame is a Pandas Series."
      },
      {
        "q": "Which single Pandas command shows every column's data type (`int64`, `float64`, `object`) AND exact non-null counts to spot missing values immediately?",
        "options": [
          "`df.info()`",
          "`df.head()`",
          "`df.sort_values()`",
          "`df.tail()`"
        ],
        "correctIndex": 0,
        "explanation": "`df.info()` is the fastest X-ray of schema types and missingness in any DataFrame."
      },
      {
        "q": "How do you create a new column `Profit` equal to `Revenue` minus `Cost` across every row of DataFrame `df`?",
        "options": [
          "`df['Profit'] = df['Revenue'] - df['Cost']`",
          "`df.Profit = Revenue - Cost`",
          "`for row in df: Profit = Revenue - Cost`",
          "`df['Profit'] == df['Revenue'] - df['Cost']`"
        ],
        "correctIndex": 0,
        "explanation": "Pandas performs clean vectorized column arithmetic across all rows in one expression."
      }
    ]
  },
  "PY_19": {
    "zeroAssumption": "Data analysts spend up to 70% of real jobs cleaning messy data: blanks (`NaN`), duplicate orders, trailing spaces, and multi-condition filtering! Pandas gives you 5 razor-sharp cleaning commands that turn filthy raw exports into spotless analytics tables.",
    "extraConcept": "Keep these 5 everyday Pandas cleaners right beside your keyboard:\n- **Missing Values**: `df.isna().sum()` counts blanks per column; `df['Discount'].fillna(0)` fills numeric gaps safely; `df.dropna(subset=['Order_ID'])` drops rows missing critical IDs.\n- **Deduplication**: `df = df.drop_duplicates(subset=['Order_ID'])` removes double-imported invoices cleanly.\n- **Text Cleaning**: `df['Region'] = df['Region'].str.strip().str.title()` fixes `' lagos '` -> `'Lagos'` across 100,000 rows in milliseconds!\n- **Multi-Condition Filtering (WATCH THE PARENTHESES!)**: Use `&` (AND), `|` (OR), and `~` (NOT) — NEVER Python words `and`/`or` — and wrap EVERY condition in parentheses: `df[(df['Region'] == 'Lagos') & (df['Revenue_NGN'] >= 150000)]`!",
    "workedExample": {
      "title": "Samson Rescues a Corrupted Multi-Branch CSV With a 6-Line Pandas Cleaning Pipeline",
      "scenario": "A merged branch file had 34 duplicate order IDs, 18 missing costs (`NaN`), and messy region spellings (`'abuja '`, `'ABUJA'`).",
      "walkthrough": "Samson ran `.drop_duplicates(subset=['Order_ID'])`, `.str.strip().str.title()`, `.fillna({'Cost_NGN': df['Cost_NGN'].median()})`, and filtered cleanly with `&` and `.isin(['Lagos', 'Abuja'])`.",
      "result": "Clean, reproducible cleaning code replaced 45 minutes of error-prone manual Excel Find-and-Replace."
    },
    "extraQuizzes": [
      {
        "q": "Why does `df[df['Region'] == 'Lagos' and df['Revenue'] > 100000]` raise a `ValueError` in Pandas?",
        "options": [
          "Pandas element-wise filtering requires `&` (not `and`) AND parentheses around each condition: `df[(df['Region'] == 'Lagos') & (df['Revenue'] > 100000)]`",
          "Pandas cannot filter by two columns at once",
          "Strings must use `=` instead of `==`",
          "Revenue must be converted to text first"
        ],
        "correctIndex": 0,
        "explanation": "Using `&`, `|`, `~` with explicit parentheses `(cond1) & (cond2)` is mandatory in Pandas filtering."
      },
      {
        "q": "How do you cleanly check how many missing (`NaN`) values exist in EVERY column of a Pandas DataFrame `df`?",
        "options": [
          "`df.isna().sum()` (or `df.isnull().sum()`)",
          "`df.count(0)`",
          "`df.missing()`",
          "`len(df)`"
        ],
        "correctIndex": 0,
        "explanation": "`df.isna()` builds a True/False grid and `.sum()` totals the `True` (missing) count per column."
      },
      {
        "q": "Which method cleanly cleans leading/trailing whitespace across an entire Pandas text column `df['City']`?",
        "options": [
          "`df['City'].str.strip()`",
          "`df['City'].strip()`",
          "`strip(df['City'])`",
          "`df['City'].fillna()`"
        ],
        "correctIndex": 0,
        "explanation": "Use the `.str` vectorized string accessor (`.str.strip()`, `.str.lower()`, `.str.contains()`) on Pandas Series."
      }
    ]
  },
  "PY_20": {
    "zeroAssumption": "If you loved SQL `GROUP BY` and Excel PivotTables, Pandas **`.groupby()` and `.pivot_table()`** give you the EXACT same multi-metric executive summarization power right inside Python!",
    "extraConcept": "Look how expressive **Named Aggregation (`.agg()`)** is in modern Pandas:\n```python\nsummary = (\n  df.groupby('Region', as_index=False)\n    .agg(\n      orders=('Order_ID', 'count'),\n      total_rev=('Revenue_NGN', 'sum'),\n      avg_order=('Revenue_NGN', 'mean')\n    )\n    .sort_values('total_rev', ascending=False)\n)\n```\nNotice two pro tricks right there: (1) `as_index=False` keeps `Region` as a normal clean column (instead of hiding it in the index!), ready for charts and Excel export. (2) `.pivot_table(index='Region', columns='Channel', values='Revenue_NGN', aggfunc='sum', fill_value=0)` builds a 2D cross-tab executive matrix in ONE line!",
    "workedExample": {
      "title": "Halima Builds a Multi-Metric Regional Leaderboard + Channel Matrix in 8 Lines of Pandas",
      "scenario": "Every Monday morning, Halima produced two summaries: (1) Orders, Total Revenue, and Avg Ticket per Region sorted descending, and (2) a Region × Channel cross-tab matrix.",
      "walkthrough": "She chained `.groupby('Region', as_index=False).agg(...).sort_values('total_rev', ascending=False)` plus one `pd.pivot_table(..., fill_value=0)` call.",
      "result": "Both executive tables generated identically every Monday in 0.05 seconds with zero manual PivotTable dragging."
    },
    "extraQuizzes": [
      {
        "q": "In Pandas `.groupby('Region', as_index=False).agg(total_rev=('Revenue', 'sum'))`, what does `as_index=False` do?",
        "options": [
          "Keeps `'Region'` as a standard regular column in the output DataFrame instead of turning it into the row index",
          "Sorts `'Region'` alphabetically descending",
          "Drops the `'Region'` column",
          "Ignores missing values"
        ],
        "correctIndex": 0,
        "explanation": "Keeping group keys as normal columns makes downstream plotting, merging, and Excel export super smooth."
      },
      {
        "q": "In `df.pivot_table(index='Region', columns='Channel', values='Revenue', aggfunc='sum', fill_value=0)`, why is `fill_value=0` helpful?",
        "options": [
          "It replaces empty Region × Channel combinations with a clean `0` instead of ugly `NaN` cells",
          "It deletes rows with zero sales",
          "It turns every revenue into zero",
          "It changes `sum` into `mean`"
        ],
        "correctIndex": 0,
        "explanation": "Replacing sparse matrix `NaN`s with `0` produces clean, presentation-ready cross-tabs."
      },
      {
        "q": "How do you sort a grouped Pandas summary `summary` from HIGHEST `total_rev` to LOWEST `total_rev`?",
        "options": [
          "`summary.sort_values('total_rev', ascending=False)`",
          "`summary.sort_values('total_rev', ascending=True)`",
          "`summary.order_by('total_rev')`",
          "`sorted(summary)`"
        ],
        "correctIndex": 0,
        "explanation": "`ascending=False` puts top-performing regions or products right at row 1."
      }
    ]
  },
  "PY_21": {
    "zeroAssumption": "Building charts manually in Excel every week gets old fast — **Matplotlib** lets Python automatically draw crisp, publication-grade bar, line, and scatter charts and save them as high-resolution PNG images (`300 DPI`) ready to drop into board decks!",
    "extraConcept": "Follow the clean Object-Oriented Matplotlib pattern (`fig, ax = plt.subplots(figsize=(8, 4.5))`) used by senior analysts:\n1. Draw your visual cleanly (`ax.barh(regions, revs, color='#0A0A5E')` — horizontal bars make long category names easy to read!).\n2. Always strip clutter: remove top and right borders (`ax.spines['top'].set_visible(False)` and `right`), add a clear action title (`ax.set_title(...)`), axis label, and exact data labels!\n3. Save cleanly BEFORE closing (`plt.tight_layout(); plt.savefig('regional_sales.png', dpi=300)` — always call `savefig()` BEFORE `plt.show()`, otherwise `plt.show()` clears the canvas and saves a blank white image!).",
    "workedExample": {
      "title": "Damilare Auto-Generates 6 High-Res Branch Charts Every Monday at 7:00 AM",
      "scenario": "Damilare used to spend 45 minutes screenshotting Excel charts into PowerPoint slides every Monday, often getting blurry images with cut-off axis labels.",
      "walkthrough": "He wrote a clean Matplotlib helper function with `figsize=(8, 4.5)`, stripped top/right spines, added direct Naira bar labels, called `plt.tight_layout()`, and saved crisp `300 DPI` PNGs.",
      "result": "Every single slide looked magazine-sharp and generated automatically in 1.2 seconds."
    },
    "extraQuizzes": [
      {
        "q": "Why should you ALWAYS call `plt.savefig('chart.png', dpi=300)` BEFORE calling `plt.show()` in Matplotlib?",
        "options": [
          "Because `plt.show()` clears/resets the figure canvas after displaying it — calling `savefig()` afterward saves a blank white image!",
          "`plt.show()` deletes the `.png` file",
          "`savefig()` only works with `dpi=10`",
          "Order does not matter at all"
        ],
        "correctIndex": 0,
        "explanation": "Calling `plt.tight_layout()` followed by `plt.savefig()` BEFORE `plt.show()` guarantees crisp, non-blank saved charts."
      },
      {
        "q": "What does `plt.tight_layout()` fix in Matplotlib figures?",
        "options": [
          "Automatically adjusts outer margins and padding so long titles or rotated axis labels don't get awkwardly clipped off",
          "Changes bar colors to green",
          "Converts a bar chart into a pie chart",
          "Sorts the bars from largest to smallest"
        ],
        "correctIndex": 0,
        "explanation": "`tight_layout()` prevents cut-off x-axis labels in saved PNGs and PDFs."
      },
      {
        "q": "When plotting Revenue across 8 Nigerian cities with long names like `'Port Harcourt'`, which chart orientation is easiest for executives to read?",
        "options": [
          "Horizontal Bar Chart (`ax.barh()`) sorted descending — so long city names read naturally left-to-right without neck-twisting diagonal text!",
          "A 3D Pie Chart",
          "A vertical chart with 90-degree rotated tiny labels",
          "A line chart connecting unrelated cities"
        ],
        "correctIndex": 0,
        "explanation": "Horizontal bars give generous space for long category labels and make length comparison effortless."
      }
    ]
  },
  "PY_22": {
    "zeroAssumption": "Need to spot outliers across 4 regions or inspect correlations across 6 financial KPIs in ONE single line of code? **Seaborn** sits right on top of Matplotlib and produces gorgeous statistical visuals — **Boxplots, Histograms + KDE, and Correlation Heatmaps** — directly from Pandas DataFrames!",
    "extraConcept": "Know the 3 high-impact statistical visuals Seaborn makes effortless:\n- **`sns.boxplot(data=df, x='Region', y='Revenue_NGN')`**: Instantly draws Q1, Median, Q3, `1.5×IQR` whiskers, AND outlier dots side-by-side across every Region in 1 line!\n- **`sns.histplot(data=df, x='Revenue_NGN', kde=True)`**: Reveals skew, peaks, and distribution shape immediately.\n- **`sns.heatmap(df.corr(numeric_only=True), annot=True, cmap='coolwarm', center=0)`**: Paints an entire correlation matrix with exact `r` numbers printed right inside every square — spotting strong drivers and multicollinearity in 2 seconds!",
    "workedExample": {
      "title": "Ifeoma Spots an Extreme Discount-vs-Margin Trade-Off With One Seaborn Heatmap",
      "scenario": "Leadership couldn't see which of 7 operational metrics drove Gross Profit Margin up or down across 1,500 orders.",
      "walkthrough": "Ifeoma ran `sns.heatmap(df.corr(numeric_only=True), annot=True, fmt='.2f', cmap='coolwarm', center=0)` plus `sns.boxplot(data=df, x='Channel', y='Margin_Pct')`.",
      "result": "The heatmap glowed deep blue (`r = -0.84`) on Discount % vs Margin %, while the boxplot instantly exposed that Affiliate orders had 3× wider margin volatility than Direct Sales."
    },
    "extraQuizzes": [
      {
        "q": "In `sns.heatmap(df.corr(numeric_only=True), annot=True, cmap='coolwarm', center=0)`, what does `annot=True` do?",
        "options": [
          "Prints the exact numerical correlation value (`r`, e.g. `0.85` or `-0.72`) inside every colored square of the heatmap",
          "Hides all negative numbers",
          "Removes the color legend",
          "Turns the heatmap into a Boxplot"
        ],
        "correctIndex": 0,
        "explanation": "Combining color intensity with printed numeric annotations makes heatmaps immediately readable without guessing shades."
      },
      {
        "q": "Which Seaborn plot displays Median, Q1–Q3 box, `1.5×IQR` whiskers, and individual outlier dots side-by-side across categories like `Region`?",
        "options": [
          "`sns.boxplot(data=df, x='Region', y='Revenue_NGN')`",
          "`sns.lineplot()`",
          "`sns.heatmap()`",
          "`plt.pie()`"
        ],
        "correctIndex": 0,
        "explanation": "Boxplots condense 5-number statistical summaries plus outlier detection into one compact visual comparison."
      },
      {
        "q": "Why should you pass `numeric_only=True` inside `df.corr(numeric_only=True)` in modern Pandas 2.x?",
        "options": [
          "To tell Pandas to ignore text columns like `Region` and `Channel` instead of throwing a `ValueError` trying to correlate words!",
          "To convert strings into random numbers",
          "To delete text columns permanently",
          "To only correlate the first 2 rows"
        ],
        "correctIndex": 0,
        "explanation": "Modern Pandas strictly requires `numeric_only=True` when text columns exist in your DataFrame."
      }
    ]
  },
  "PY_23": {
    "zeroAssumption": "Here is the skill that makes non-technical managers think you have actual superpowers: **generating clean, multi-sheet Microsoft Excel (`.xlsx`) reports directly from Python** — so your Finance and Operations bosses receive polished Excel workbooks every Monday without you ever touching Copy-Paste!",
    "extraConcept": "With `pd.ExcelWriter('Executive_Weekly_Report.xlsx', engine='openpyxl') as writer:`, you can export MULTIPLE clean tabs into ONE single Excel workbook in 5 lines:\n- Sheet 1: `Executive_Summary` (your grouped Regional KPI leaderboard)\n- Sheet 2: `Channel_Matrix` (your Region × Channel pivot table)\n- Sheet 3: `Clean_Raw_Data` (your deduplicated, validated order rows)\n\nAlways pass **`index=False`** on standard tables (`summary.to_excel(writer, sheet_name='Executive_Summary', index=False)`) so Python doesn't dump an ugly meaningless `0, 1, 2, 3` column in Column A! And using `openpyxl`, you can even auto-fit column widths, apply Navy headers, and write Naira currency formats (`₦#,##0`) automatically!",
    "workedExample": {
      "title": "Gbenga Automates a 4-Tab Board Excel Pack Every Friday Using pd.ExcelWriter",
      "scenario": "Gbenga's directors refused to look at Python terminals — they wanted a clean 4-tab Excel workbook emailed every Friday at 5:00 PM.",
      "walkthrough": "Gbenga piped his cleaned Pandas DataFrame, Regional Summary, Channel Pivot, and Exception Audit into `with pd.ExcelWriter('Weekly_Board_Pack.xlsx', engine='openpyxl') as writer:` with `index=False` and formatted Naira currency columns.",
      "result": "Executives received their beloved native Excel workbook with zero manual effort, and Gbenga never worked late on Fridays again."
    },
    "extraQuizzes": [
      {
        "q": "Why do analysts routinely pass `index=False` inside `df.to_excel(writer, sheet_name='Summary', index=False)`?",
        "options": [
          "To prevent Pandas from exporting its meaningless internal `0, 1, 2, 3...` row index numbers as an extra unnamed Column A in Excel",
          "To delete the column headers",
          "To disable Excel formulas",
          "To save as `.csv` instead of `.xlsx`"
        ],
        "correctIndex": 0,
        "explanation": "Dropping the default integer index keeps exported Excel sheets crisp and boardroom-ready."
      },
      {
        "q": "How do you write **3 different DataFrames** into **3 separate tabs** inside ONE single `.xlsx` workbook?",
        "options": [
          "Open one `with pd.ExcelWriter('Report.xlsx', engine='openpyxl') as writer:` block and call `.to_excel(writer, sheet_name=...)` for each DataFrame",
          "Call `df.to_excel('Report.xlsx')` three times in a row (that overwrites the file each time!)",
          "Rename `.csv` to `.xlsx`",
          "Pandas can only export 1 tab per file"
        ],
        "correctIndex": 0,
        "explanation": "A single `ExcelWriter` context writes multiple named sheets cleanly into one workbook without overwriting earlier tabs."
      },
      {
        "q": "What happens if your script tries to overwrite `'Report.xlsx'` while Microsoft Excel currently has `'Report.xlsx'` open on your desktop?",
        "options": [
          "Windows raises a `PermissionError` — close the file in Excel first (or stamp the filename with today's date like `Report_2026-12-25.xlsx`!)",
          "Excel automatically updates live without saving",
          "Python deletes Microsoft Excel",
          "Nothing — Windows ignores open locks"
        ],
        "correctIndex": 0,
        "explanation": "Date-stamping automated output filenames prevents file-lock crashes AND builds a clean historical archive automatically!"
      }
    ]
  },
  "PY_24": {
    "zeroAssumption": "Congratulations — you just went from zero coding experience to building an **End-to-End Automated Python Analytics Pipeline** (Extract -> Clean -> Validate -> Aggregate -> Visualize -> Export Excel)! This is the exact workflow companies pay junior and mid-level data analysts to build every day.",
    "extraConcept": "A production-grade Python Capstone Pipeline separates cleanly into 5 modular functions so anyone on Earth can read, test, and reuse it:\n1. `load_data(path)`: Reads raw CSV safely with `try / except`.\n2. `clean_data(df)`: Strips text, fixes types, drops duplicates, handles missing values, computes `Gross_Profit` and `Margin_Pct`.\n3. `build_summaries(df)`: Generates Regional Leaderboard (`groupby().agg()`), Channel Matrix (`pivot_table`), and Statistical Outlier flags (`1.5×IQR`).\n4. `export_outputs(summary, df)`: Writes multi-tab Excel report (`ExcelWriter`) + high-res Matplotlib chart.\n5. `print_executive_brief(summary)`: Prints a crisp 4-line headline memo with exact Naira KPIs and top recommendation!",
    "workedExample": {
      "title": "Chisom Showcases Her Automated Python Sales Pipeline to Land a Data Analyst Offer",
      "scenario": "Chisom wanted her portfolio to prove she could automate real business reporting end-to-end, not just solve toy quiz puzzles.",
      "walkthrough": "She built the Greach Capstone Sales Pipeline reading `Python_Greach_Sales_Dataset.csv`, cleaning dirty rows, generating Regional & Channel summaries, saving a 3-tab Excel pack + 300-DPI chart, and pushing clean documented code to GitHub.",
      "result": "During her technical screen, she ran the entire pipeline live in 1.1 seconds — demonstrating production-ready Python fluency immediately."
    },
    "extraQuizzes": [
      {
        "q": "What does the **ETL** acronym describe in your Python Automated Sales Pipeline Capstone?",
        "options": [
          "Extract (read raw CSV/SQL/API) -> Transform (clean, deduplicate, compute KPIs & aggregations) -> Load (export clean Excel/DB/charts)",
          "Excel Tables Locally",
          "Error Testing Loops",
          "Estimate Total Loss"
        ],
        "correctIndex": 0,
        "explanation": "ETL pipelines are the core backbone of modern data analytics and data engineering teams."
      },
      {
        "q": "Why should you split your Capstone Pipeline into modular functions (`load_data`, `clean_data`, `summarize`, `export_excel`) instead of one giant 200-line script?",
        "options": [
          "Each stage is easy to test independently, debug quickly, reuse on new datasets, and read clearly by teammates or interviewers",
          "Python crashes after 50 lines without functions",
          "Functions double the revenue values",
          "Pandas refuses to run outside a function"
        ],
        "correctIndex": 0,
        "explanation": "Clean modular functions separate hobby scripts from maintainable production analytics pipelines."
      },
      {
        "q": "Before emailing an automated Excel pack generated by your Python pipeline, what automated **Data Quality Assertion** should your script verify?",
        "options": [
          "Verify non-zero row count, zero duplicate `Order_ID`s, no negative prices/costs, and confirm summed summary revenue equals raw cleaned revenue!",
          "Check that the script has zero comments",
          "Confirm `index=True` exported extra numbers",
          "Verify at least 50 `NaN` cells remain"
        ],
        "correctIndex": 0,
        "explanation": "Automated sanity checks catch upstream data corruption BEFORE executives ever see bad numbers."
      }
    ]
  }
};
  CURRICULUM.forEach(function (mod) {
    (mod.lessons || []).forEach(function (l) {
      const e = PY_ENRICHMENT[l.id];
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
      "id": "PY_25",
      "title": "25. Fetching Live Data From Web REST APIs (requests & JSON Parsing)",
      "duration": "19 min self-paced",
      "zeroAssumption": "Ever wondered how Python scripts pull live FX exchange rates, weather feeds, or Paystack/Shopify sales directly from the internet without manually downloading CSVs? **REST APIs** hand Python clean JSON dictionaries over HTTPS in 4 simple lines!",
      "concept": "Think of a REST API like ordering food from a restaurant menu: your Python script sends an HTTP `GET` request to a URL endpoint (passing clean parameters and any API key safely in `headers` — NEVER hardcode secret keys inside code pushed to GitHub!), checks `resp.raise_for_status()` to confirm HTTP `200 OK`, and calls `data = resp.json()` to convert the response directly into a standard Python Dictionary or List of Dictionaries!\n\nOnce `data` is a `list[dict]`, one single line — `df = pd.json_normalize(data)` — flattens nested JSON fields (`customer.city`, `payment.amount`) directly into a crisp Pandas DataFrame ready for analysis or Excel export! Always add `timeout=15` to every `requests.get()` call so a slow server never hangs your automated script forever.\n\nWhen working with live web APIs in real analytics jobs, always inspect the HTTP status code (`200` = success, `401` = bad API key, `429` = rate-limit slow down!) and print one single sample record (`json.dumps(records[0], indent=2)`) so you understand the exact nested keys before flattening into Pandas.",
      "workedExample": {
        "title": "Dapo Automates Daily Live Naira/USD FX Conversion Inside His Sales Pipeline",
        "scenario": "Dapo manually Googled the USD/NGN exchange rate every morning and typed it into Excel to convert international client invoices.",
        "walkthrough": "Dapo added `resp = requests.get(url, timeout=15); resp.raise_for_status(); fx_rate = resp.json()['rates']['NGN']` inside a `try / except requests.RequestException` block with a clean fallback.",
        "result": "His daily currency conversion ran 100% hands-free with live rates and zero manual typing errors."
      },
      "glossary": [
        {
          "term": "REST API (HTTP GET)",
          "meaning": "A structured web URL that returns machine-readable JSON data instead of a human webpage."
        },
        {
          "term": "resp.raise_for_status()",
          "meaning": "Immediately raises an error if the server returned `401 Unauthorized`, `404 Not Found`, or `500 Server Error` instead of silently parsing garbage."
        },
        {
          "term": "pd.json_normalize()",
          "meaning": "Flattens nested JSON dictionaries into clean tabular Pandas DataFrame columns automatically."
        }
      ],
      "steps": [
        {
          "title": "Send a safe GET request with timeout",
          "detail": "Write `resp = requests.get(url, params={'limit': 50}, timeout=15)` and call `resp.raise_for_status()`.",
          "result": "Confirmed HTTP `200 OK` response without hanging indefinitely."
        },
        {
          "title": "Parse JSON directly into Python dicts/lists",
          "detail": "Call `payload = resp.json()` and inspect top-level keys with `print(payload.keys())`.",
          "result": "Exact visibility into where the records array lives inside the API response."
        },
        {
          "title": "Convert nested JSON into a Pandas DataFrame",
          "detail": "Pass the records array to `df = pd.json_normalize(payload['data'])`.",
          "result": "A flat, analysis-ready table ready for groupby and Excel export!"
        }
      ],
      "formula": "import os, requests, pandas as pd\n\nheaders = {'Authorization': f\"Bearer {os.getenv('API_TOKEN', '')}\"}\nresp = requests.get('https://api.example.com/v1/orders', headers=headers, timeout=15)\nresp.raise_for_status()\ndf = pd.json_normalize(resp.json()['data'])",
      "syntax": "import os, requests, pandas as pd\n\nheaders = {'Authorization': f\"Bearer {os.getenv('API_TOKEN', '')}\"}\nresp = requests.get('https://api.example.com/v1/orders', headers=headers, timeout=15)\nresp.raise_for_status()\ndf = pd.json_normalize(resp.json()['data'])",
      "code": "import os, requests, pandas as pd\n\nheaders = {'Authorization': f\"Bearer {os.getenv('API_TOKEN', '')}\"}\nresp = requests.get('https://api.example.com/v1/orders', headers=headers, timeout=15)\nresp.raise_for_status()\ndf = pd.json_normalize(resp.json()['data'])",
      "breakdown": [
        "`os.getenv('API_TOKEN')` reads secret keys from environment variables instead of hardcoding secrets in source code!",
        "`timeout=15` guarantees a dead API server never freezes your scheduled job.",
        "`pd.json_normalize()` effortlessly unpacks nested JSON objects like `customer.email` into flat columns."
      ],
      "proTip": "When calling paginated APIs (e.g., 100 rows per page across 2,000 orders), loop cleanly over `page = 1, 2, 3...` and pause gently (`time.sleep(0.2)`) to stay polite to rate limits!",
      "commonMistake": "Pasting a live secret API key directly into a `.py` file and pushing it to a public GitHub repo — ALWAYS use environment variables (`os.getenv`) and `.gitignore` your `.env` file!",
      "practiceTask": "Practice `pd.json_normalize([{'id': 1, 'cust': {'name': 'Ada', 'city': 'Lagos'}, 'amt': 25000}])` in our Live Python Pyodide Lab to see nested JSON flatten cleanly into columns!",
      "quizzes": [
        {
          "q": "What does calling `resp.raise_for_status()` right after `requests.get(url, timeout=15)` protect you from?",
          "options": [
            "It immediately catches HTTP errors (`401`, `404`, `500`) instead of letting your script try to parse an error webpage as valid JSON data",
            "It speeds up internet Wi-Fi",
            "It converts CSV to Excel",
            "It hides secret tokens"
          ],
          "correctIndex": 0,
          "explanation": "Failing loudly on bad HTTP status codes makes API bugs easy to diagnose inside `try/except`."
        },
        {
          "q": "Where should a responsible analyst store API keys and database passwords used by a Python script?",
          "options": [
            "Inside environment variables (`os.getenv('API_KEY')` loaded from a `.gitignore`d `.env` file), NEVER hardcoded in committed `.py` code!",
            "Typed as plain text on line 1 and pushed publicly to GitHub",
            "Inside the CSV filename",
            "Inside a Matplotlib title"
          ],
          "correctIndex": 0,
          "explanation": "Leaking hardcoded credentials in Git repositories is a major security breach — environment variables keep secrets safe."
        },
        {
          "q": "Which Pandas helper flattens nested JSON dictionaries (like `{'customer': {'city': 'Lagos'}}`) cleanly into flat table columns (`customer.city`)?",
          "options": [
            "`pd.json_normalize(records)`",
            "`pd.read_excel()`",
            "`df.dropna()`",
            "`plt.savefig()`"
          ],
          "correctIndex": 0,
          "explanation": "`pd.json_normalize()` saves dozens of lines of manual dictionary unpacking."
        },
        {
          "q": "Why should EVERY `requests.get()` call in an automated script include a `timeout=15` argument?",
          "options": [
            "Without a timeout, a hanging remote server can freeze your script forever until manually killed",
            "Without a timeout, Python refuses to import `requests`",
            "Timeout makes the JSON twice as big",
            "Timeout deletes `NULL` rows"
          ],
          "correctIndex": 0,
          "explanation": "Explicit timeouts keep production data pipelines resilient and predictable."
        }
      ],
      "quiz": {
        "q": "What does calling `resp.raise_for_status()` right after `requests.get(url, timeout=15)` protect you from?",
        "options": [
          "It immediately catches HTTP errors (`401`, `404`, `500`) instead of letting your script try to parse an error webpage as valid JSON data",
          "It speeds up internet Wi-Fi",
          "It converts CSV to Excel",
          "It hides secret tokens"
        ],
        "correctIndex": 0,
        "explanation": "Failing loudly on bad HTTP status codes makes API bugs easy to diagnose inside `try/except`."
      }
    }
  ],
  "mod5": [
    {
      "id": "PY_26",
      "title": "26. Connecting Python Directly to SQL Databases (sqlite3 + pd.read_sql)",
      "duration": "18 min self-paced",
      "zeroAssumption": "Why manually export a CSV from your SQL database every morning just to read it into Python? Python's built-in **`sqlite3`** (and SQLAlchemy for PostgreSQL/MySQL) lets Pandas run a SQL query and pull results STRAIGHT into a DataFrame in 3 lines!",
      "concept": "Combining **SQL + Python** is one of the highest-paid analyst superpowers on Earth: let SQL do what databases do best (fast indexed filtering, 3-table JOINs, and initial aggregation across 10 million rows on the server), and pull ONLY the clean summarized result straight into a Pandas DataFrame via `pd.read_sql_query(sql, conn)` for statistical testing, forecasting, Seaborn charts, and formatted Excel packs!\n\nWatch one crucial security rule when passing user or date variables into SQL from Python: **ALWAYS use Parameterized Queries (`?` in SQLite, `%s` in Postgres)** like `pd.read_sql_query('SELECT * FROM orders WHERE city = ?', conn, params=('Lagos',))` — NEVER glue text into SQL with f-strings (`f\"WHERE city = '{city}'\"`), which opens the door to dangerous **SQL Injection** attacks and crashes on apostrophes like `'O'Connor'`!\n\nUsing `sqlite3` together with Pandas gives you the best of both worlds on any laptop: you can run complex multi-table `JOIN`s, `CTE`s, and Window Functions in SQL, then hand the exact summarized table straight into Pandas, Seaborn, or `openpyxl` Excel exports in one unified script.",
      "workedExample": {
        "title": "Adaeze Eliminates Intermediate CSV Exports by Pairing SQLite + Pandas",
        "scenario": "Adaeze used to run 3 SQL queries in DB Browser, save 3 CSV files to Desktop, and load all 3 into Pandas — sometimes accidentally loading yesterday's stale CSV.",
        "walkthrough": "She opened `with sqlite3.connect('academy.db') as conn:` and loaded her parameterized SQL query directly with `df = pd.read_sql_query(sql, conn, params=('Paid',))`.",
        "result": "Zero stale CSV files on her Desktop — one single Python command pulled live database truth and produced her finished Excel board pack!"
      },
      "glossary": [
        {
          "term": "sqlite3 (Built-In Module)",
          "meaning": "Python's zero-install built-in SQL database driver — works right inside our browser Pyodide lab AND on every laptop!"
        },
        {
          "term": "pd.read_sql_query(sql, conn)",
          "meaning": "Executes any SQL `SELECT` query against a live database connection and returns the result straight as a Pandas DataFrame."
        },
        {
          "term": "Parameterized Query (`?` + `params=`)",
          "meaning": "Safely passes filter values separately from SQL code to prevent SQL Injection and apostrophe syntax crashes."
        }
      ],
      "steps": [
        {
          "title": "Open a safe SQLite connection with a context manager",
          "detail": "Use `import sqlite3, pandas as pd` and `with sqlite3.connect(':memory:') as conn:` (or a `.db` file path).",
          "result": "Clean auto-closing database connection."
        },
        {
          "title": "Write a Pandas DataFrame INTO SQL (`to_sql`)",
          "detail": "Run `df.to_sql('sales', conn, if_exists='replace', index=False)` to create a live queryable SQL table from any CSV in 1 line!",
          "result": "Instant SQL database table created inside Python."
        },
        {
          "title": "Query SQL straight BACK into Pandas (`read_sql_query`)",
          "detail": "Run `summary = pd.read_sql_query('SELECT Region, SUM(Revenue_NGN) AS rev FROM sales WHERE Region = ? GROUP BY Region', conn, params=('Lagos',))`.",
          "result": "Live SQL results returned straight inside a Pandas DataFrame!"
        }
      ],
      "formula": "import sqlite3, pandas as pd\n\nwith sqlite3.connect(':memory:') as conn:\n    df = pd.read_csv('Python_Greach_Sales_Dataset.csv')\n    df.to_sql('sales', conn, if_exists='replace', index=False)\n    res = pd.read_sql_query(\n        'SELECT Region, SUM(Revenue_NGN) AS total_rev FROM sales WHERE Region = ? GROUP BY Region',\n        conn, params=('Lagos',)\n    )\nprint(res)",
      "syntax": "import sqlite3, pandas as pd\n\nwith sqlite3.connect(':memory:') as conn:\n    df = pd.read_csv('Python_Greach_Sales_Dataset.csv')\n    df.to_sql('sales', conn, if_exists='replace', index=False)\n    res = pd.read_sql_query(\n        'SELECT Region, SUM(Revenue_NGN) AS total_rev FROM sales WHERE Region = ? GROUP BY Region',\n        conn, params=('Lagos',)\n    )\nprint(res)",
      "code": "import sqlite3, pandas as pd\n\nwith sqlite3.connect(':memory:') as conn:\n    df = pd.read_csv('Python_Greach_Sales_Dataset.csv')\n    df.to_sql('sales', conn, if_exists='replace', index=False)\n    res = pd.read_sql_query(\n        'SELECT Region, SUM(Revenue_NGN) AS total_rev FROM sales WHERE Region = ? GROUP BY Region',\n        conn, params=('Lagos',)\n    )\nprint(res)",
      "breakdown": [
        "`df.to_sql('sales', conn, if_exists='replace', index=False)` lets you run full SQL queries on ANY CSV file instantly!",
        "`params=('Lagos',)` safely binds variables to `?` placeholders (never forget the trailing comma in a 1-item Python tuple `('Lagos',)`!).",
        "For PostgreSQL, MySQL, or SQL Server at work, simply swap `sqlite3.connect(...)` for a `sqlalchemy.create_engine(...)` connection string!"
      ],
      "proTip": "You can run that exact `sqlite3` + `pd.read_sql_query` snippet LIVE right now inside our Python Studio browser lab — SQLite is built into Python 3.12!",
      "commonMistake": "Writing `f\"SELECT * FROM users WHERE name = '{user_input}'\"` instead of parameterized `params=(user_input,)` — creates SQL Injection security holes and breaks on names with apostrophes!",
      "practiceTask": "Click 'Try in Lab' to load `Python_Greach_Sales_Dataset.csv` into an in-memory SQLite table and run a `GROUP BY Region` SQL query right inside Python!",
      "quizzes": [
        {
          "q": "Which Pandas function executes a SQL `SELECT` query on a live database connection and returns a DataFrame directly?",
          "options": [
            "`pd.read_sql_query(sql, conn, params=...)`",
            "`pd.read_csv()`",
            "`df.groupby()`",
            "`json.loads()`"
          ],
          "correctIndex": 0,
          "explanation": "`pd.read_sql_query()` bridges SQL databases directly into Pandas with zero intermediate CSV exports."
        },
        {
          "q": "Why should you ALWAYS use parameterized placeholders (`?` with `params=('Lagos',)`) instead of f-strings inside SQL queries?",
          "options": [
            "Parameterized queries block SQL Injection security attacks AND safely handle text containing quotes/apostrophes like `O'Brien`",
            "f-strings don't work in Python 3",
            "Placeholders double query results",
            "SQLite forbids `WHERE` without `?`"
          ],
          "correctIndex": 0,
          "explanation": "Never interpolate untrusted text directly into SQL strings — always pass values via `params`."
        },
        {
          "q": "In a large enterprise with 50 million database rows, where should heavy filtering (`WHERE year = 2026`) and initial grouping happen?",
          "options": [
            "Inside SQL on the database server FIRST, pulling only the clean needed rows/aggregates into Pandas!",
            "Pull all 50 million raw rows into laptop RAM first and filter in Python",
            "Export 50 million rows to Microsoft Excel first",
            "Filter manually in Notepad"
          ],
          "correctIndex": 0,
          "explanation": "Pushing filtering and joins down to the SQL database prevents out-of-memory crashes and runs 20× faster."
        },
        {
          "q": "Notice the trailing comma in `params=('Lagos',)` — why is that comma needed in Python?",
          "options": [
            "In Python, `('Lagos')` is just a plain string in parentheses; adding the comma `('Lagos',)` makes it a true 1-element Tuple (or pass a list `['Lagos']`)!",
            "It tells SQL to sort descending",
            "It adds a comma to the city name",
            "It is optional syntax decoration"
          ],
          "correctIndex": 0,
          "explanation": "A 1-item Python tuple strictly requires a trailing comma `(val,)` — or simply use a 1-item list `[val]`!"
        }
      ],
      "quiz": {
        "q": "Which Pandas function executes a SQL `SELECT` query on a live database connection and returns a DataFrame directly?",
        "options": [
          "`pd.read_sql_query(sql, conn, params=...)`",
          "`pd.read_csv()`",
          "`df.groupby()`",
          "`json.loads()`"
        ],
        "correctIndex": 0,
        "explanation": "`pd.read_sql_query()` bridges SQL databases directly into Pandas with zero intermediate CSV exports."
      }
    },
    {
      "id": "PY_27",
      "title": "27. Time-Series Dates & Resampling in Pandas (to_datetime, dt & resample)",
      "duration": "18 min self-paced",
      "zeroAssumption": "When you load a CSV into Pandas, dates like `'2026-03-14'` start out as plain dumb text (`object`)! One single line — `pd.to_datetime()` — unlocks instant month extraction, monthly/quarterly `.resample('ME').sum()`, and 7-day `.rolling(7).mean()` moving averages!",
      "concept": "Trying to sort or group raw text dates in Pandas causes the exact same headaches as Excel text dates (`'April'` before `'January'`, impossible date subtraction). Convert your date column cleanly right during your cleaning stage:\n```python\ndf['Order_Date'] = pd.to_datetime(df['Order_Date'], errors='coerce')\ndf['Year_Month'] = df['Order_Date'].dt.to_period('M')\ndf['Day_Name']   = df['Order_Date'].dt.day_name()\n```\nNotice **`errors='coerce'`** — if one dirty row says `'Invalid Date'`, Pandas turns just that cell into `NaT` (Not-a-Time) instead of crashing your entire script! Once indexed by datetime (`df.set_index('Order_Date')`), **`.resample('ME')['Revenue'].sum()`** rolls daily orders cleanly into Monthly totals (`'QE'` for Quarterly, `'W'` for Weekly), and **`.rolling(3).mean()`** computes exact 3-Month Moving Averages + **`.pct_change() * 100`** calculates instant Month-over-Month `%` growth in ONE line!\n\nRemember to sort chronologically (`df = df.sort_values('Order_Date')`) BEFORE calling `.rolling()` or `.pct_change()` — if raw CSV rows arrive out of date order, `.pct_change()` compares the wrong days together and produces nonsensical growth spikes!",
      "workedExample": {
        "title": "Tobi Rolls 40,000 Daily POS Timestamps Into Monthly MoM Growth & 7-Day Moving Averages in 4 Lines",
        "scenario": "Tobi's retail POS exported 40,000 individual minute-by-minute receipt timestamps and management wanted weekly trends, monthly totals, and MoM % growth.",
        "walkthrough": "Tobi converted timestamps with `pd.to_datetime(..., errors='coerce')`, resampled monthly with `monthly = df.set_index('Date')['Revenue'].resample('ME').sum()`, and added `mom_pct = monthly.pct_change() * 100`.",
        "result": "Four clean lines replaced 45 minutes of Excel PivotTable date grouping and produced zero-gap chronological series."
      },
      "glossary": [
        {
          "term": "pd.to_datetime(col, errors='coerce')",
          "meaning": "Converts text date strings into true Pandas `datetime64` timestamps, turning unparseable typos cleanly into `NaT` instead of crashing."
        },
        {
          "term": ".dt Accessor",
          "meaning": "Unlocks `.dt.year`, `.dt.month`, `.dt.day_name()`, and `.dt.quarter` across an entire datetime column in one vectorized line."
        },
        {
          "term": ".resample('ME').sum()",
          "meaning": "Time-based GroupBy that rolls daily/hourly series neatly into Month-End (`'ME'`), Quarter-End (`'QE'`), or Weekly (`'W'`) buckets."
        }
      ],
      "steps": [
        {
          "title": "Parse text dates safely with errors='coerce'",
          "detail": "Run `df['Order_Date'] = pd.to_datetime(df['Order_Date'], errors='coerce')` and check `df['Order_Date'].isna().sum()` for any bad date typos.",
          "result": "True `datetime64` column ready for calendar math."
        },
        {
          "title": "Extract calendar features with .dt",
          "detail": "Create `df['Quarter'] = 'Q' + df['Order_Date'].dt.quarter.astype(str)` and `df['Weekday'] = df['Order_Date'].dt.day_name()`.",
          "result": "Instant weekday vs weekend sales analysis!"
        },
        {
          "title": "Resample & compute MoM % growth in 2 lines",
          "detail": "Set datetime index -> `.resample('ME')['Revenue_NGN'].sum()` -> call `.pct_change() * 100` and `.rolling(3).mean()`.",
          "result": "Instant monthly revenue, MoM % growth, and 3-month rolling trend!"
        }
      ],
      "formula": "df['Order_Date'] = pd.to_datetime(df['Order_Date'], errors='coerce')\nmonthly = df.set_index('Order_Date')['Revenue_NGN'].resample('ME').sum()\nmom_pct = monthly.pct_change() * 100\nrolling_3m = monthly.rolling(3).mean()",
      "syntax": "df['Order_Date'] = pd.to_datetime(df['Order_Date'], errors='coerce')\nmonthly = df.set_index('Order_Date')['Revenue_NGN'].resample('ME').sum()\nmom_pct = monthly.pct_change() * 100\nrolling_3m = monthly.rolling(3).mean()",
      "code": "df['Order_Date'] = pd.to_datetime(df['Order_Date'], errors='coerce')\nmonthly = df.set_index('Order_Date')['Revenue_NGN'].resample('ME').sum()\nmom_pct = monthly.pct_change() * 100\nrolling_3m = monthly.rolling(3).mean()",
      "breakdown": [
        "`errors='coerce'` prevents one malformed text date from crashing a 50,000-row pipeline.",
        "`.resample('ME')` (Month-End in Pandas 2.2+) automatically inserts `0` for empty months so no calendar gaps hide in your line chart!",
        "`.pct_change()` computes `(Current - Prior) / Prior` across the whole time series in one call."
      ],
      "proTip": "Always check `df['Order_Date'].dt.day_name()` on retail or e-commerce data — discovering that Friday/Saturday generates 42% of weekly sales is one of the fastest actionable insights you can hand a marketing team!",
      "commonMistake": "Calling `.resample()` on a column that is still `object` (text string) instead of converting with `pd.to_datetime()` and setting it as the index first.",
      "practiceTask": "Test `pd.to_datetime` and `.dt.day_name()` in our Python Pyodide Studio to check which day of the week sells the most in `Python_Greach_Sales_Dataset.csv`!",
      "quizzes": [
        {
          "q": "What does passing `errors='coerce'` inside `pd.to_datetime(df['Date'], errors='coerce')` do when Row 842 contains `'TBD'`?",
          "options": [
            "Turns `'TBD'` safely into `NaT` (missing timestamp) so the rest of the column parses cleanly instead of crashing the whole script",
            "Deletes the entire column",
            "Replaces `'TBD'` with today's date",
            "Turns all dates back into strings"
          ],
          "correctIndex": 0,
          "explanation": "`errors='coerce'` lets you parse cleanly and then audit `df['Date'].isna().sum()` explicitly."
        },
        {
          "q": "Which Pandas method rolls daily revenue indexed by timestamp cleanly into **Monthly totals**, even preserving zero-sales months?",
          "options": [
            "`df.set_index('Date')['Revenue'].resample('ME').sum()`",
            "`df.head(12)`",
            "`df['Date'].str.strip()`",
            "`df.drop_duplicates()`"
          ],
          "correctIndex": 0,
          "explanation": "`.resample()` is Pandas's dedicated calendar-aware time-series aggregator."
        },
        {
          "q": "Which single Pandas method computes **Period-over-Period % change** (`(Current - Previous) / Previous`) across a sorted monthly Series `monthly`?",
          "options": [
            "`monthly.pct_change() * 100`",
            "`monthly.cumsum()`",
            "`monthly.nunique()`",
            "`monthly.fillna(0)`"
          ],
          "correctIndex": 0,
          "explanation": "`.pct_change()` delivers instant MoM or YoY percentage growth with `NaN` cleanly on Row 1."
        },
        {
          "q": "What does `df['Order_Date'].dt.day_name()` return on a parsed Pandas datetime column?",
          "options": [
            "The human weekday name for every row (`'Monday'`, `'Tuesday'`, ..., `'Sunday'`)",
            "The year number (`2026`)",
            "The total sales per day",
            "A Boolean True/False"
          ],
          "correctIndex": 0,
          "explanation": "The `.dt` accessor exposes every calendar attribute cleanly without loops."
        }
      ],
      "quiz": {
        "q": "What does passing `errors='coerce'` inside `pd.to_datetime(df['Date'], errors='coerce')` do when Row 842 contains `'TBD'`?",
        "options": [
          "Turns `'TBD'` safely into `NaT` (missing timestamp) so the rest of the column parses cleanly instead of crashing the whole script",
          "Deletes the entire column",
          "Replaces `'TBD'` with today's date",
          "Turns all dates back into strings"
        ],
        "correctIndex": 0,
        "explanation": "`errors='coerce'` lets you parse cleanly and then audit `df['Date'].isna().sum()` explicitly."
      }
    }
  ],
  "mod6": [
    {
      "id": "PY_28",
      "title": "28. Packaging Your Python Analytics Portfolio on GitHub (Clean Scripts, README & Requirements)",
      "duration": "16 min self-paced",
      "zeroAssumption": "Writing great Python code on your own laptop won't land interviews if nobody can see or run it! Packaging your Capstone neatly on **GitHub** (`README.md`, `requirements.txt`, clean folder layout, and chart preview images) turns your work into a 24/7 global proof of skill!",
      "concept": "When a recruiter or Lead Data Analyst clicks a candidate's GitHub repository, they spend roughly **30 seconds** deciding whether to invite them for an interview. Messy repos packed with `untitled3_final_FINAL.ipynb` and zero explanation get closed immediately!\n\nFollow the **5-Piece World-Class Analytics Repo Blueprint**:\n1. **Clean Folder Structure**: `data/` (sample CSV — NEVER private customer PII!), `src/pipeline.py` (clean modular functions with `if __name__ == '__main__':`), and `outputs/` (generated chart PNG + Excel summary).\n2. **`requirements.txt`**: Lists exact libraries (`pandas>=2.0`, `numpy`, `matplotlib`, `seaborn`, `openpyxl`) so anyone can reproduce your work in one `pip install -r requirements.txt` command!\n3. **`.gitignore`**: Excludes `.env` secrets, `__pycache__/`, and giant temporary files.\n4. **Executive `README.md`**: Opens with **Business Problem -> Key Quantified Findings (3 bullets) -> Embedded Chart PNG -> How to Run**!\n5. **Zero Hardcoded Local Paths**: Use `pathlib.Path(__file__).resolve().parent` instead of `'C:\\Users\\MyName\\Desktop\\sales.csv'` so your script runs cleanly on Windows, Mac, and Linux!",
      "workedExample": {
        "title": "Chiamaka's 30-Second GitHub README Lands Remote Analytics Interviews Worldwide",
        "scenario": "Chiamaka previously uploaded a bare `.py` file with hardcoded `C:\\Users\\Chiamaka\\Desktop` paths and no README; zero recruiters replied.",
        "walkthrough": "She reorganized her Greach Capstone into `src/sales_pipeline.py` using `pathlib.Path`, added `requirements.txt` and `.gitignore`, embedded her crisp 300-DPI Matplotlib Regional Chart right at the top of `README.md`, and led with 3 concrete Naira insights.",
        "result": "Two UK/US remote hiring managers explicitly cited her clean `README.md` and reproducible pipeline structure during interview calls!"
      },
      "glossary": [
        {
          "term": "requirements.txt",
          "meaning": "A plain text file listing the Python packages needed to run your project (`pip install -r requirements.txt`)."
        },
        {
          "term": "pathlib.Path",
          "meaning": "Python's modern cross-platform path tool that replaces brittle `'C:\\Users\\...'` strings so scripts run identically on Windows, Mac, and Linux."
        },
        {
          "term": "if __name__ == '__main__':",
          "meaning": "Standard Python entry-point guard so helper functions can be imported and tested cleanly without auto-running the whole pipeline."
        }
      ],
      "steps": [
        {
          "title": "Replace hardcoded Desktop paths with pathlib",
          "detail": "Write `BASE = Path(__file__).resolve().parent.parent` and `CSV_PATH = BASE / 'data' / 'sales.csv'`.",
          "result": "Your script runs seamlessly on ANY colleague's or interviewer's machine!"
        },
        {
          "title": "Add requirements.txt and .gitignore",
          "detail": "Create `requirements.txt` (`pandas`, `numpy`, `matplotlib`, `seaborn`, `openpyxl`) and `.gitignore` (`.env`, `__pycache__/`, `.venv/`).",
          "result": "Zero leaked secrets and 1-command reproducibility."
        },
        {
          "title": "Write a crisp Executive README.md with visuals",
          "detail": "Lead with the Business Problem, 3 Quantified Findings, your embedded `.png` chart (`![Chart](outputs/regional_sales.png)`), and 2 lines showing how to run `python src/pipeline.py`.",
          "result": "A global-standard data analytics portfolio centerpiece!"
        }
      ],
      "formula": "from pathlib import Path\nimport pandas as pd\n\nBASE_DIR = Path(__file__).resolve().parent.parent\nDATA_PATH = BASE_DIR / 'data' / 'Python_Greach_Sales_Dataset.csv'\n\ndef main():\n    df = pd.read_csv(DATA_PATH)\n    print(f'Loaded {len(df):,} clean records!')\n\nif __name__ == '__main__':\n    main()",
      "syntax": "from pathlib import Path\nimport pandas as pd\n\nBASE_DIR = Path(__file__).resolve().parent.parent\nDATA_PATH = BASE_DIR / 'data' / 'Python_Greach_Sales_Dataset.csv'\n\ndef main():\n    df = pd.read_csv(DATA_PATH)\n    print(f'Loaded {len(df):,} clean records!')\n\nif __name__ == '__main__':\n    main()",
      "code": "from pathlib import Path\nimport pandas as pd\n\nBASE_DIR = Path(__file__).resolve().parent.parent\nDATA_PATH = BASE_DIR / 'data' / 'Python_Greach_Sales_Dataset.csv'\n\ndef main():\n    df = pd.read_csv(DATA_PATH)\n    print(f'Loaded {len(df):,} clean records!')\n\nif __name__ == '__main__':\n    main()",
      "breakdown": [
        "`Path(__file__).resolve().parent` finds your project root automatically regardless of operating system.",
        "`if __name__ == '__main__':` keeps your script cleanly modular and importable for unit tests.",
        "Leading `README.md` with business insights + an embedded chart wins recruiter attention in seconds."
      ],
      "proTip": "Never upload real private customer names, phone numbers, or bank details to a public GitHub repo — always anonymize or use synthetic/public datasets!",
      "commonMistake": "Hardcoding `'C:\\Users\\John\\Downloads\\sales.csv'` inside your GitHub script — the instant an interviewer tries to run it on their Mac or Linux laptop, it crashes with `FileNotFoundError`!",
      "practiceTask": "Package your Module 6 Capstone script using the `pathlib` template above, draft a 10-line `README.md` with your top 3 business takeaways, and push it to your GitHub portfolio!",
      "quizzes": [
        {
          "q": "Why should you NEVER hardcode `'C:\\Users\\YourName\\Desktop\\sales.csv'` in a Python script shared with teammates or uploaded to GitHub?",
          "options": [
            "It immediately crashes with `FileNotFoundError` on anyone else's computer — use relative paths with `pathlib.Path` instead!",
            "Python cannot read folders on Desktop",
            "Windows forbids backslashes",
            "Pandas only reads from Google Drive"
          ],
          "correctIndex": 0,
          "explanation": "Relative `pathlib.Path` references make projects portable across Windows, macOS, and Linux."
        },
        {
          "q": "What is the purpose of including a `requirements.txt` file inside your Python analytics repository?",
          "options": [
            "So teammates or reviewers can install all exact required libraries (`pandas`, `openpyxl`, `seaborn`) in one command: `pip install -r requirements.txt`",
            "To list your personal hobbies",
            "To store database passwords",
            "To replace `.py` files"
          ],
          "correctIndex": 0,
          "explanation": "`requirements.txt` guarantees clean, reproducible environments anywhere in the world."
        },
        {
          "q": "What should sit at the VERY TOP of a standout Data Analytics GitHub `README.md`?",
          "options": [
            "The real business problem, 3 quantified findings, and a clean visual chart preview — followed by clear instructions to run the pipeline",
            "Only the words 'My Homework'",
            "2,000 raw CSV rows pasted as text",
            "Your API secret keys"
          ],
          "correctIndex": 0,
          "explanation": "Recruiters scan top-down: leading with business impact and visuals makes your repo memorable in 30 seconds."
        },
        {
          "q": "Why should `.env` ALWAYS be listed inside `.gitignore`?",
          "options": [
            "To guarantee private API keys and database passwords inside `.env` are NEVER accidentally pushed to GitHub",
            "To make Python run faster",
            "To hide `.py` files from Git",
            "To delete `requirements.txt`"
          ],
          "correctIndex": 0,
          "explanation": "`.gitignore` acts as your safety net against leaking credentials or messy cache files into version control."
        }
      ],
      "quiz": {
        "q": "Why should you NEVER hardcode `'C:\\Users\\YourName\\Desktop\\sales.csv'` in a Python script shared with teammates or uploaded to GitHub?",
        "options": [
          "It immediately crashes with `FileNotFoundError` on anyone else's computer — use relative paths with `pathlib.Path` instead!",
          "Python cannot read folders on Desktop",
          "Windows forbids backslashes",
          "Pandas only reads from Google Drive"
        ],
        "correctIndex": 0,
        "explanation": "Relative `pathlib.Path` references make projects portable across Windows, macOS, and Linux."
      }
    }
  ]
};
  const MOD_RESOURCES = {
  "mod1": [
    {
      "type": "Interactive Course",
      "title": "Kaggle Learn: Free Python Micro-Course (Lessons 1–3)",
      "description": "Zero-install browser coding drills reinforcing variables, data types, f-strings, and math.",
      "url": "https://www.kaggle.com/learn/python",
      "actionLabel": "Start Kaggle Python"
    },
    {
      "type": "Official Docs",
      "title": "Official Python 3 Tutorial (Sections 1–3)",
      "description": "The authoritative Python.org beginner walkthrough on numbers, strings, and expressions.",
      "url": "https://docs.python.org/3/tutorial/",
      "actionLabel": "Python.org Docs"
    },
    {
      "type": "Practice Script",
      "title": "Module 1 Variables & Formatting Script (.py)",
      "description": "Downloadable commented `.py` file to run locally in VS Code or Google Colab.",
      "downloadPath": "downloads/Python_M1_Variables_Types_Formatting.py",
      "downloadName": "Python_M1_Variables_Types_Formatting.py",
      "actionLabel": "Module 1 (.py)"
    },
    {
      "type": "Free Guides",
      "title": "Real Python: Python Basics & f-String Formatting Guide",
      "description": "Clear, human-written tutorials covering every f-string number and currency format code.",
      "url": "https://realpython.com/",
      "actionLabel": "Browse Real Python"
    }
  ],
  "mod2": [
    {
      "type": "Interactive Course",
      "title": "Kaggle Learn: Booleans, Conditionals & Loops",
      "description": "Hands-on auto-graded exercises drilling `if/elif/else`, `for` loops, and list comprehensions.",
      "url": "https://www.kaggle.com/learn/python",
      "actionLabel": "Practice Loops"
    },
    {
      "type": "Official Docs",
      "title": "Official Python 3 Control Flow Tutorial (Section 4)",
      "description": "Complete official reference on `if`, `for`, `range()`, `break`, and `continue`.",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "actionLabel": "Control Flow Docs"
    },
    {
      "type": "Practice Script",
      "title": "Module 2 Conditionals & Loops Script (.py)",
      "description": "Run tiered sales commissions, goal-seek `while` loops, and list comprehensions locally.",
      "downloadPath": "downloads/Python_M2_ControlFlow_Conditionals_Loops.py",
      "downloadName": "Python_M2_ControlFlow_Conditionals_Loops.py",
      "actionLabel": "Module 2 (.py)"
    },
    {
      "type": "Dataset",
      "title": "Greach Sales Dataset (.csv)",
      "description": "The live sales dataset mounted in our Pyodide studio for local VS Code / Colab practice.",
      "downloadPath": "downloads/Python_Greach_Sales_Dataset.csv",
      "downloadName": "Python_Greach_Sales_Dataset.csv",
      "actionLabel": "Sales (.csv)"
    }
  ],
  "mod3": [
    {
      "type": "Official Docs",
      "title": "Official Python 3 Data Structures Guide (Section 5)",
      "description": "Deep reference on Lists, Slicing, Dictionaries, Tuples, Sets, and Comprehensions.",
      "url": "https://docs.python.org/3/tutorial/datastructures.html",
      "actionLabel": "Data Structures Docs"
    },
    {
      "type": "Interactive Course",
      "title": "Kaggle Learn: Lists, Strings & Dictionaries",
      "description": "Interactive coding challenges mastering zero-indexing, `.get()`, and set operations.",
      "url": "https://www.kaggle.com/learn/python",
      "actionLabel": "Drill Structures"
    },
    {
      "type": "Practice Script",
      "title": "Module 3 Lists, Dicts & Sets Script (.py)",
      "description": "Real-world customer deduplication, dictionary grouping, and `list[dict]` sorting.",
      "downloadPath": "downloads/Python_M3_Lists_Dicts_Sets_Structures.py",
      "downloadName": "Python_M3_Lists_Dicts_Sets_Structures.py",
      "actionLabel": "Module 3 (.py)"
    },
    {
      "type": "Free Textbook",
      "title": "Python for Data Analysis (Wes McKinney — Ch. 3)",
      "description": "Free online edition by the creator of Pandas covering Python built-in data structures.",
      "url": "https://wesmckinney.com/book/",
      "actionLabel": "Read Free Book"
    }
  ],
  "mod4": [
    {
      "type": "Official Docs",
      "title": "Official Python Standard Library (`csv`, `json`, `statistics`, `datetime`)",
      "description": "Direct reference to Python's built-in modules for files, APIs, error handling, and dates.",
      "url": "https://docs.python.org/3/library/index.html",
      "actionLabel": "StdLib Reference"
    },
    {
      "type": "Free Guides",
      "title": "Real Python: Working With REST APIs, CSV & try/except",
      "description": "Practical tutorials on `requests`, safe file reading, and defensive error handling.",
      "url": "https://realpython.com/",
      "actionLabel": "Read Guides"
    },
    {
      "type": "Practice Script",
      "title": "Module 4 Functions, CSV & Error Handling (.py)",
      "description": "Reusable functions, safe `with open()` CSV readers, and `try/except` validation.",
      "downloadPath": "downloads/Python_M4_Functions_Modules_CSV_Files.py",
      "downloadName": "Python_M4_Functions_Modules_CSV_Files.py",
      "actionLabel": "Module 4 (.py)"
    },
    {
      "type": "Free Textbook",
      "title": "Python for Data Analysis — Ch. 6 (Data Loading, CSV & JSON APIs)",
      "description": "Authoritative walkthrough of loading messy real-world files and web APIs into Python.",
      "url": "https://wesmckinney.com/book/",
      "actionLabel": "Read Chapter 6"
    }
  ],
  "mod5": [
    {
      "type": "Interactive Course",
      "title": "Kaggle Learn: Free Pandas Micro-Course (Complete)",
      "description": "World's best free interactive Pandas drills: indexing, filtering, `groupby`, cleaning, and sorting.",
      "url": "https://www.kaggle.com/learn/pandas",
      "actionLabel": "Launch Kaggle Pandas"
    },
    {
      "type": "Official Docs",
      "title": "Official Pandas Documentation & Getting Started",
      "description": "Complete up-to-date reference for `DataFrame`, `groupby`, `pivot_table`, `read_sql_query`, and `resample`.",
      "url": "https://pandas.pydata.org/docs/",
      "actionLabel": "Pandas Docs"
    },
    {
      "type": "Practice Script",
      "title": "Module 5 NumPy & Pandas Analytics Script (.py)",
      "description": "Vectorized NumPy, Pandas cleaning, `groupby().agg()`, and `pivot_table` pipeline.",
      "downloadPath": "downloads/Python_M5_NumPy_Pandas_Analytics.py",
      "downloadName": "Python_M5_NumPy_Pandas_Analytics.py",
      "actionLabel": "Module 5 (.py)"
    },
    {
      "type": "Official Docs",
      "title": "Official NumPy Quickstart & Array Math Guide",
      "description": "Fast official reference for vectorized array math, boolean masks, and `np.std(ddof=1)`.",
      "url": "https://numpy.org/doc/stable/user/quickstart.html",
      "actionLabel": "NumPy Docs"
    }
  ],
  "mod6": [
    {
      "type": "Official Docs",
      "title": "Matplotlib & Seaborn Official Visual Tutorials",
      "description": "Complete gallery of executive bar charts, boxplots, histograms, and correlation heatmaps.",
      "url": "https://seaborn.pydata.org/tutorial.html",
      "actionLabel": "Seaborn Tutorials"
    },
    {
      "type": "Free Textbook",
      "title": "Python for Data Analysis (Full Free Online 3rd Edition)",
      "description": "Wes McKinney's definitive reference for Pandas, Time Series, Plotting, and real pipelines.",
      "url": "https://wesmckinney.com/book/",
      "actionLabel": "Read Full Book"
    },
    {
      "type": "Practice Script",
      "title": "Module 6 Capstone Automated Sales Pipeline (.py)",
      "description": "End-to-end ETL -> Clean -> Aggregate -> Export Excel Capstone ready for your GitHub.",
      "downloadPath": "downloads/Python_M6_Capstone_Automated_Sales_Pipeline.py",
      "downloadName": "Python_M6_Capstone_Automated_Sales_Pipeline.py",
      "actionLabel": "Capstone (.py)"
    },
    {
      "type": "Official Docs",
      "title": "Matplotlib Official Tutorials & Plot Gallery",
      "description": "Browse ready-to-adapt Python visualization recipes for executive reporting.",
      "url": "https://matplotlib.org/stable/tutorials/index.html",
      "actionLabel": "Matplotlib Gallery"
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
  const COURSE_PDF_CARD = {"type": "PDF Cheat Sheet", "title": "Greach Python & Pandas Analytics Cheat Sheet (.pdf)", "description": "Downloadable printable PDF covering core syntax, Pandas cleaning/groupby/resample, REST APIs, SQLite + Pandas, and Excel automation.", "downloadPath": "downloads/Greach_Python_CheatSheet.pdf", "downloadName": "Greach_Python_CheatSheet.pdf", "actionLabel": "PDF Cheat Sheet"};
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

  window.GreachPythonCurriculum = {
    MODULE_META: MODULE_META,
    MODULE_TOURS: MODULE_TOURS,
    CURRICULUM: CURRICULUM
  };
})();
