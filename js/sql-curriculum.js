/**
 * Greach Impact Academy — SQL for Beginners & Analytics (Self-Paced 24-Lesson Curriculum)
 * 6 Modules x 4 Lessons (L1 .. L24) — each module has its OWN .sql lab script,
 * visual relational Excel database copy, live AlaSQL starter query, and Guided Walkthrough!
 */
(function () {
  'use strict';

  const MODULE_META = {
    mod1: {
      moduleNum: 1,
      shortLabLabel: 'Module 1 Schema & SELECT Lab',
      badge: 'MODULE 1 LIVE SQL LAB • Relational Tables, Primary/Foreign Keys & Basic SELECT',
      name: 'Module 1 Lab Pack: SQL Foundations Script (.sql) + Database Tables (.xlsx)',
      fileName: 'SQL_M1_Foundations_SELECT_Lab.sql',
      filePath: 'downloads/SQL_M1_Foundations_SELECT_Lab.sql',
      extLabel: 'SQL (.sql)',
      extraName: 'SQL_Greach_Database_Tables.xlsx',
      extraPath: 'downloads/SQL_Greach_Database_Tables.xlsx',
      extraLabel: '3 Tables (.xlsx)',
      starterSql: 'SELECT id, name, email, course FROM students LIMIT 5;',
      description: 'Guided Module 1 SQL exercises exploring students, courses & orders tables + Excel visual reference of all Primary & Foreign Keys.'
    },
    mod2: {
      moduleNum: 2,
      diagramKey: 'sql_execution',
      shortLabLabel: 'Module 2 WHERE & LIKE Lab',
      badge: 'MODULE 2 LIVE SQL LAB • Aliases, WHERE Filters, AND/OR/IN & LIKE Wildcards',
      name: 'Module 2 Lab Pack: Filtering & Pattern Matching (.sql)',
      fileName: 'SQL_M2_Filtering_Sorting_WHERE_Lab.sql',
      filePath: 'downloads/SQL_M2_Filtering_Sorting_WHERE_Lab.sql',
      extLabel: 'SQL (.sql)',
      extraName: 'SQL_Greach_Database_Tables.xlsx',
      extraPath: 'downloads/SQL_Greach_Database_Tables.xlsx',
      extraLabel: '3 Tables (.xlsx)',
      starterSql: "SELECT order_id, student_id, amount, status, date FROM orders WHERE status = 'Completed' AND amount >= 20000 ORDER BY amount DESC;",
      description: 'Practice WHERE conditions, column aliases (AS), IN lists, and LIKE wildcard searches against live orders & students.'
    },
    mod3: {
      moduleNum: 3,
      diagramKey: 'sql_execution',
      shortLabLabel: 'Module 3 GROUP BY & HAVING Lab',
      badge: 'MODULE 3 LIVE SQL LAB • COUNT/SUM/AVG Aggregations, GROUP BY, HAVING & ORDER BY',
      name: 'Module 3 Lab Pack: Aggregations & HAVING (.sql)',
      fileName: 'SQL_M3_Aggregations_GROUP_BY_HAVING_Lab.sql',
      filePath: 'downloads/SQL_M3_Aggregations_GROUP_BY_HAVING_Lab.sql',
      extLabel: 'SQL (.sql)',
      extraName: 'SQL_Greach_Database_Tables.xlsx',
      extraPath: 'downloads/SQL_Greach_Database_Tables.xlsx',
      extraLabel: '3 Tables (.xlsx)',
      starterSql: "SELECT course_id, COUNT(*) AS paid_orders, SUM(amount) AS collected_revenue FROM orders WHERE status = 'Completed' GROUP BY course_id HAVING SUM(amount) >= 20000 ORDER BY collected_revenue DESC;",
      description: 'Master SQL execution order (FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY) on real revenue tables.'
    },
    mod4: {
      moduleNum: 4,
      diagramKey: 'sql_joins',
      shortLabLabel: 'Module 4 Relational JOINs Lab',
      badge: 'MODULE 4 LIVE SQL LAB • INNER JOIN, LEFT JOIN, 3-Table JOINs & COALESCE NULLs',
      name: 'Module 4 Lab Pack: Multi-Table Relational JOINs (.sql)',
      fileName: 'SQL_M4_Relational_JOINs_Lab.sql',
      filePath: 'downloads/SQL_M4_Relational_JOINs_Lab.sql',
      extLabel: 'SQL (.sql)',
      extraName: 'SQL_Greach_Database_Tables.xlsx',
      extraPath: 'downloads/SQL_Greach_Database_Tables.xlsx',
      extraLabel: '3 Tables (.xlsx)',
      starterSql: 'SELECT o.order_id, s.name AS student_name, c.name AS course_title, o.amount, o.status FROM orders o JOIN students s ON o.student_id = s.id LEFT JOIN courses c ON o.course_id = c.course_id ORDER BY o.amount DESC;',
      description: 'Combine students + orders + courses across Foreign Keys and spot unmatched NULL rows with LEFT JOIN.'
    },
    mod5: {
      moduleNum: 5,
      shortLabLabel: 'Module 5 CASE & Subquery Lab',
      badge: 'MODULE 5 LIVE SQL LAB • CASE WHEN Deal Tiers, String Functions, Subqueries & CTEs',
      name: 'Module 5 Lab Pack: CASE WHEN, Subqueries & CTEs (.sql)',
      fileName: 'SQL_M5_CASE_Subqueries_CTEs_Lab.sql',
      filePath: 'downloads/SQL_M5_CASE_Subqueries_CTEs_Lab.sql',
      extLabel: 'SQL (.sql)',
      extraName: 'SQL_Greach_Database_Tables.xlsx',
      extraPath: 'downloads/SQL_Greach_Database_Tables.xlsx',
      extraLabel: '3 Tables (.xlsx)',
      starterSql: "SELECT order_id, student_id, amount, CASE WHEN amount >= 50000 THEN 'VIP Bundle' WHEN amount >= 25000 THEN 'Pro Track' ELSE 'Starter Track' END AS revenue_tier FROM orders ORDER BY amount DESC;",
      description: 'Classify orders into VIP/Pro/Starter tiers with CASE WHEN and build readable multi-step queries.'
    },
    mod6: {
      moduleNum: 6,
      shortLabLabel: 'Module 6 Capstone Audit Lab',
      badge: 'MODULE 6 LIVE SQL LAB • Cohort Retention, Payment Audit & Executive Capstone SQL',
      name: 'Module 6 Lab Pack: Executive SQL Capstone Audit (.sql)',
      fileName: 'SQL_M6_Executive_Capstone_Audit.sql',
      filePath: 'downloads/SQL_M6_Executive_Capstone_Audit.sql',
      extLabel: 'SQL (.sql)',
      extraName: 'SQL_Greach_Database_Tables.xlsx',
      extraPath: 'downloads/SQL_Greach_Database_Tables.xlsx',
      extraLabel: '3 Tables (.xlsx)',
      starterSql: "SELECT c.name AS course_name, COUNT(o.order_id) AS total_enrollments, SUM(CASE WHEN o.status = 'Completed' THEN o.amount ELSE 0 END) AS collected_revenue FROM courses c LEFT JOIN orders o ON c.course_id = o.course_id GROUP BY c.name ORDER BY collected_revenue DESC;",
      description: 'Complete executive database audit combining LEFT JOIN, conditional SUM(CASE WHEN), GROUP BY & cohort tracking.'
    }
  };

  const MODULE_TOURS = {
    mod1: [
      { id: 'q1_ed', badge: '1', title: 'Live Real SQL Editor', whatItIs: 'A genuine in-browser SQL engine (AlaSQL) — not a fake mock! It parses real SELECT, WHERE, JOIN, GROUP BY & syntax errors.', whatToTry: 'Click "Run Query" (or Ctrl+Enter), then try changing LIMIT 5 to LIMIT 3 and running again!', howYourself: 'Download SQL_M1_Foundations_SELECT_Lab.sql and SQL_Greach_Database_Tables.xlsx to practice locally too.' },
      { id: 'q1_sch', badge: '2', title: '3-Table Schema Explorer', whatItIs: 'Shows the exact column names and Primary/Foreign Keys of students (10 rows), courses (5 rows), and orders (8 rows).', whatToTry: 'Click the "table: courses" and "table: orders" tabs right below the results grid to inspect their keys!', howYourself: 'Always inspect column names before typing a query so you never misspell student_id or course_id.' }
    ],
    mod2: [
      { id: 'q2_wh', badge: '1', title: 'WHERE & LIKE Filtering', whatItIs: 'Filters raw rows BEFORE displaying them so you isolate specific courses, statuses, or amounts.', whatToTry: 'Try changing status = \'Completed\' to status = \'Pending\' and hit Run Query — watch only unpaid orders appear!', howYourself: 'Always wrap SQL text values inside single quotes like \'Completed\'.' },
      { id: 'q2_err', badge: '2', title: 'Real SQL Error Checker', whatItIs: 'Because this studio runs a real SQL parser, typos like SELEC instead of SELECT report genuine SQL error messages!', whatToTry: 'Test deleting FROM in the editor and click Run Query to see real error feedback, then fix it back.', howYourself: 'Reading SQL error messages calmly is one of the top habits of senior data analysts.' }
    ],
    mod3: [
      { id: 'q3_grp', badge: '1', title: 'GROUP BY + HAVING Engine', whatItIs: 'Collapses individual order rows into per-course totals and filters those totals with HAVING.', whatToTry: 'Change HAVING SUM(amount) >= 20000 to >= 40000 and hit Run Query to isolate top revenue tracks!', howYourself: 'Remember: WHERE filters individual rows; HAVING filters grouped totals AFTER GROUP BY!' }
    ],
    mod4: [
      { id: 'q4_jn', badge: '1', title: 'Live Multi-Table JOINs', whatItIs: 'Stitches orders + students + courses together using matching Primary and Foreign Keys.', whatToTry: 'Change LEFT JOIN courses to INNER JOIN courses and notice how Complete Analytics Suite orders behave differently!', howYourself: 'Always use short table aliases (o, s, c) and prefix columns like s.name and o.amount so SQL never gets confused.' }
    ],
    mod5: [
      { id: 'q5_cs', badge: '1', title: 'CASE WHEN Executive Tiers', whatItIs: 'Creates brand-new calculated label columns (VIP Bundle, Pro Track, Starter Track) directly inside your query.', whatToTry: 'Edit the 50000 threshold to 20000 and click Run Query to watch orders re-classify live!', howYourself: 'Every CASE statement MUST close with END AS column_name.' }
    ],
    mod6: [
      { id: 'q6_cap', badge: '1', title: 'Capstone Executive Audit', whatItIs: 'Combines LEFT JOIN + SUM(CASE WHEN status = \'Completed\' ...) + GROUP BY + ORDER BY in one production query.', whatToTry: 'Run the pre-loaded Capstone query and inspect how collected revenue separates paid vs pending orders per course!', howYourself: 'Download SQL_M6_Executive_Capstone_Audit.sql and submit your documented queries via Capstone Rubric.' }
    ]
  };

  function makeLesson(id, title, duration, concept, whyItMatters, glossary, steps, syntax, sampleSql, breakdown, proTip, commonMistake, practiceTask, quiz) {
    return { id, title, duration, concept, whyItMatters, glossary, steps, syntax, sampleSql, breakdown, proTip, commonMistake, practiceTask, quiz };
  }

  const CURRICULUM = [
    {
      module: 'Module 1: Relational Databases & SQL Foundations',
      tag: 'MODULE 1 • FOUNDATIONS',
      modKey: 'mod1',
      lessons: [
        makeLesson(
          'L1', '1. What Is SQL & How Relational Databases Actually Work', '14 min self-paced',
          'Think of a company with 500,000 customers and 10 million orders. Microsoft Excel crashes past 1,048,576 rows — so real companies store their data inside Relational Databases (like PostgreSQL, MySQL, SQL Server, or Supabase) in clean linked tables.\n\nSQL (Structured Query Language — pronounced "S-Q-L" or "Sequel") is the universal English-like language you type to ask a database questions: "Show me all courses", "Sum Lagos sales this month", or "Find unpaid students." Once you learn SQL, the exact same core commands work across almost every database in the world!',
          'SQL appears in over 80% of Data Analyst job descriptions worldwide because every company\'s data lives inside SQL databases before it ever reaches Excel or Power BI.',
          [
            { term: 'RDBMS', meaning: 'Relational Database Management System — software (like PostgreSQL, MySQL, SQLite) that stores structured tables linked by shared ID keys.' },
            { term: 'Table / Row / Column', meaning: 'Just like an Excel sheet: a Table is a topic (students), each Row is one record (Amaka), and each Column is one attribute (email).' },
            { term: 'Query', meaning: 'A plain-text SQL question ending in a semicolon (;) that asks the database to fetch or summarize data.' }
          ],
          [
            { title: 'Download Module 1 SQL Script & Visual Tables (.xlsx)', detail: 'Click "Download Module 1 SQL (.sql)" and "3 Tables (.xlsx)" above so you can inspect our students, courses, and orders tables visually.', result: 'You see the exact 3 relational tables powering our live SQL engine.' },
            { title: 'Switch to "View How It Looks (Module 1 Schema & SELECT Lab)"', detail: 'Click the right switcher button at the top (or click "Try in Lab" below) to open our live AlaSQL engine.', result: 'You see a dark SQL code editor, live Results table, and 3-Table Schema Explorer.' },
            { title: 'Run your very first real SQL query!', detail: 'Type SELECT * FROM courses; and press Ctrl + Enter (or click Run Query).', result: 'All 5 academy courses appear cleanly in the Results grid with execution time in milliseconds!' }
          ],
          'SELECT * FROM courses;',
          'SELECT * FROM courses;',
          ['SELECT tells the database which columns to return (* means "all columns").', 'FROM courses tells the database which table to look inside.', 'The semicolon ; neatly marks the end of your SQL statement.'],
          'In production databases with millions of rows, avoid bare SELECT * without LIMIT — always add LIMIT 10 when peeking at a huge new table!',
          'Forgetting the FROM clause or misspelling a table name (typing student instead of students).',
          'Open Module 1 Live Lab, run SELECT * FROM courses;, then switch courses to orders and inspect all 20 order records.',
          { q: 'What does RDBMS stand for?', options: ['Relational Database Management System', 'Random Data Binary Machine System', 'Row Dynamic Base Memory Storage', 'Rapid Database Migration Software'], correctIndex: 0, explanation: 'RDBMS stands for Relational Database Management System, storing data in structured tables linked by keys.' }
        ),
        makeLesson(
          'L2', '2. Database Schemas, Tables & Primary Keys (PK)', '14 min self-paced',
          'What stops a bank or university database from mixing up two different people both named "Chidi Obi"? The answer is a Primary Key (PK)!\n\nA Primary Key is a special column (like students.id = "DEMO-STUDENT-001" or orders.order_id = 101) where EVERY single row MUST have a 100% unique, non-empty ID. No duplicates, no blanks — ever! That guarantees every student and every transaction can be identified accurately.',
          'Primary Keys protect data integrity and allow you to join tables cleanly without accidentally duplicating revenue.',
          [
            { term: 'Schema', meaning: 'The blueprint of a database listing all its tables, column names, data types, and key relationships.' },
            { term: 'Primary Key (PK)', meaning: 'A column that uniquely identifies every single row in a table (must be UNIQUE and NOT NULL).' },
            { term: 'LIMIT N', meaning: 'A handy SQL clause that caps output to the first N rows so you can preview tables quickly.' }
          ],
          [
            { title: 'Inspect the Primary Keys of all 3 studio tables', detail: 'In the SQL Lab Schema Explorer, click students (PK = id), courses (PK = course_id), and orders (PK = order_id).', result: 'Every table has one crystal-clear Primary Key column.' },
            { title: 'Select ONLY specific columns + LIMIT 5', detail: 'Run SELECT id, name, email FROM students LIMIT 5; in the live SQL editor.', result: 'Only those 3 clean columns and the first 5 students appear — faster and cleaner than SELECT *!' }
          ],
          'SELECT id, name, email\nFROM students\nLIMIT 5;',
          'SELECT id, name, email FROM students LIMIT 5;',
          ['Listing column names separated by commas (id, name, email) returns only what your report actually needs.', 'LIMIT 5 restricts the result to 5 rows.'],
          'Always verify a table\'s Primary Key before joining it — joining on a non-unique name column multiplies rows and inflates your totals!',
          'Putting a trailing comma right before FROM (e.g., SELECT id, name, FROM students;) — that causes an immediate SQL syntax error!',
          'Run SELECT id, name, email FROM students LIMIT 5; in the lab, then add ", cohort" after email and re-run.',
          { q: 'What is the main role of a Primary Key in SQL?', options: ['To uniquely identify each record in a table', 'To encrypt user passwords', 'To speed up website loading speed', 'To format text colors'], correctIndex: 0, explanation: 'A Primary Key uniquely identifies every row and forbids duplicates or NULLs.' }
        ),
        makeLesson(
          'L3', '3. SQL Data Types (TEXT, INTEGER, NUMERIC, BOOLEAN, DATE)', '13 min self-paced',
          'Unlike Excel — where someone can accidentally type "Fifteen Thousand" into a revenue column — SQL databases enforce strict Data Types on every column so math never breaks:\n• TEXT / VARCHAR: Words, names, emails, IDs (wrapped in single quotes \'Lagos\').\n• INTEGER / NUMERIC: Whole counts (order_id) and money values (amount, fee — NO quotes!).\n• BOOLEAN: Pure TRUE or FALSE flags (paid).\n• DATE: ISO dates like \'2026-10-01\' so chronological sorting works reliably.',
          'Knowing column data types stops silent bugs like sorting numbers alphabetically ("100" coming before "20") or wrapping numbers in quotes by mistake.',
          [
            { term: 'VARCHAR / TEXT', meaning: 'Character string data — always written inside single quotes (\'Completed\') in SQL queries.' },
            { term: 'NUMERIC / INTEGER', meaning: 'Pure numbers — written WITHOUT quotes (20000) so SUM(), AVG(), and >= math work accurately.' },
            { term: 'BOOLEAN', meaning: 'True/False logical flag (paid = true or paid = false).' }
          ],
          [
            { title: 'Inspect column data types in our Schema Explorer', detail: 'Click the "orders" tab in the Schema Explorer: order_id (INTEGER), amount (NUMERIC), status (TEXT), date (DATE).', result: 'You see immediately which columns need quotes (\'Completed\') and which do not (20000).' },
            { title: 'Run a numeric math query on fee', detail: 'Run SELECT course_id, name, fee, fee * 0.9 AS discounted_fee FROM courses; in the live lab!', result: 'Because fee is NUMERIC, SQL calculates a 10% discounted column live on the fly!' }
          ],
          'SELECT course_id, name, fee, fee * 0.9 AS discounted_fee\nFROM courses;',
          'SELECT course_id, name, fee, fee * 0.9 AS discounted_fee FROM courses;',
          ['Numbers never take quotes: fee * 0.9 works cleanly because fee is NUMERIC.', 'AS discounted_fee gives the calculated column a readable name.'],
          'Remember the single-quote rule in ANSI SQL: single quotes (\'Completed\') are for text values; numbers (20000) get NO quotes.',
          'Writing WHERE amount > \'20000\' with quotes around a number, or comparing a text date like \'10/01/26\' instead of ISO \'2026-10-01\'.',
          'Run the discounted_fee query in Module 1 Live Lab and verify Excel Advanced (25000) shows 22500!',
          { q: 'Which SQL data type is ideal for storing TRUE/FALSE payment verification flags?', options: ['BOOLEAN', 'DATE', 'INTEGER', 'TEXT'], correctIndex: 0, explanation: 'BOOLEAN stores binary true/false states cleanly.' }
        ),
        makeLesson(
          'L4', '4. Foreign Keys & How Relational Tables Connect', '14 min self-paced',
          'Why do we store students in one table, courses in a second table, and orders in a third table instead of repeating every student\'s email 20 times in one giant spreadsheet? Because repeating data causes typos and bloat!\n\nInstead, the orders table simply stores two connector IDs — called Foreign Keys (FK): orders.student_id points to students.id, and orders.course_id points to courses.course_id! Whenever we need a student\'s name alongside their order amount, SQL follows that Foreign Key link instantaneously.',
          'Understanding Primary Key → Foreign Key links is the entire foundation of relational databases, Power BI Star Schemas, and SQL JOINs.',
          [
            { term: 'Foreign Key (FK)', meaning: 'A column in one table (like orders.student_id) that references the Primary Key of another table (students.id) to link them together.' },
            { term: 'One-to-Many Relationship', meaning: 'One student can place MANY orders — so students.id appears once in students and multiple times in orders.' }
          ],
          [
            { title: 'Trace Foreign Keys inside SQL_Greach_Database_Tables.xlsx', detail: 'Open SQL_Greach_Database_Tables.xlsx and compare orders.student_id ("DEMO-STUDENT-001") against students.id ("DEMO-STUDENT-001").', result: 'You immediately see how Order #101 belongs to Amaka Okafor!' },
            { title: 'Inspect the connector columns in live SQL', detail: 'Run SELECT order_id, student_id, course_id, amount FROM orders; in the live SQL Lab.', result: 'Both Foreign Keys (student_id and course_id) appear side by side for every transaction.' }
          ],
          'SELECT order_id, student_id, course_id, amount, status\nFROM orders;',
          'SELECT order_id, student_id, course_id, amount, status FROM orders;',
          ['order_id is the Primary Key of orders.', 'student_id and course_id are Foreign Keys linking orders to students and courses.'],
          'Always sketch a tiny arrow diagram on paper (students.id -> orders.student_id) before writing any multi-table JOIN!',
          'Trying to join orders.order_id = students.id — those two IDs represent totally different things!',
          'Run the orders query above and match order_id 103\'s student_id and course_id by checking the students and courses tables.',
          { q: 'What connects a record in the orders table back to the exact student who placed it?', options: ['A Foreign Key (student_id referencing students.id)', 'A random color code', 'The order date', 'An Excel macro'], correctIndex: 0, explanation: 'A Foreign Key stores the related table\'s Primary Key to maintain clean relational links.' }
        )
      ]
    },
    {
      module: 'Module 2: Fundamental Querying (SELECT & WHERE)',
      tag: 'MODULE 2 • SELECT & WHERE',
      modKey: 'mod2',
      lessons: [
        makeLesson(
          'L5', '5. Column Aliases (AS) & Clean Business Output', '13 min self-paced',
          'Database engineers often name columns with technical abbreviations like amt, cust_nm, or dt. Before exporting results to management, use the AS keyword (called a Column Alias) to rename columns into clean, readable executive headers like total_paid_ngn or student_name — without changing the underlying database table at all!',
          'Clean aliases make your SQL queries self-documenting for teammates and ready to drop straight into dashboards.',
          [
            { term: 'Column Alias (AS)', meaning: 'A temporary friendly display name assigned to a column in your query output (e.g., name AS student_name).' }
          ],
          [
            { title: 'Run an aliased SELECT in Module 2 Live Lab', detail: 'Type SELECT name AS student_name, course AS enrolled_track, paid AS is_verified FROM students; and click Run Query.', result: 'Look at the table headers: they now read student_name, enrolled_track, and is_verified!' }
          ],
          'SELECT\n  name AS student_name,\n  course AS enrolled_track,\n  paid AS is_verified\nFROM students;',
          'SELECT name AS student_name, course AS enrolled_track, paid AS is_verified FROM students;',
          ['AS renames output columns for this query only — the real database schema stays untouched.', 'Use snake_case aliases (student_name) with underscores instead of spaces so they stay easy to reference.'],
          'Write one column per line in longer SELECT statements so coworkers can read your SQL in 3 seconds!',
          'Trying to filter by a SELECT alias inside a WHERE clause — remember WHERE runs BEFORE SELECT, so use the original column name inside WHERE!',
          'Run the aliased query above in Module 2 Lab, then also alias id AS student_code.',
          { q: 'Which SQL keyword renames a column in query output for readability?', options: ['AS', 'RENAME', 'ALIAS_TO', 'LABEL'], correctIndex: 0, explanation: 'The AS keyword creates a readable column alias in SELECT results.' }
        ),
        makeLesson(
          'L6', '6. Filtering Rows with WHERE & Comparison Operators', '15 min self-paced',
          'Managers rarely want ALL 500,000 rows — they want "Completed orders above ₦20,000" or "Pending invoices only." The WHERE clause filters individual rows right after FROM using clear comparison operators: = (equals), != or <> (not equals), > (greater than), >= (greater or equal), <, <=.',
          'WHERE is the single most frequently used SQL filter in daily reporting, financial audits, and customer segmentation.',
          [
            { term: 'WHERE Clause', meaning: 'Filters individual raw rows based on a condition before any grouping or sorting happens.' },
            { term: 'Comparison Operators', meaning: '= (equals), != or <> (not equals), > , >= , < , <= .' }
          ],
          [
            { title: 'Filter strictly Completed orders in Module 2 Lab', detail: 'Run SELECT order_id, student_id, amount, status FROM orders WHERE status = \'Completed\'; in the live SQL engine.', result: 'Only the 7 Completed orders appear — Order 106 (Pending) is filtered out!' },
            { title: 'Test numeric filtering with >=', detail: 'Change the condition to WHERE amount >= 25000 and hit Run Query.', result: 'Only orders worth ₦25,000 or more remain (4 rows).' }
          ],
          "SELECT order_id, student_id, amount, status\nFROM orders\nWHERE status = 'Completed';",
          "SELECT order_id, student_id, amount, status FROM orders WHERE status = 'Completed';",
          ["Text filters require single quotes: status = 'Completed'.", "Numeric filters take NO quotes: amount >= 25000."],
          'To test for Pending (unpaid) orders, try WHERE status != \'Completed\' or WHERE status = \'Pending\'.',
          'Forgetting quotes around text values (WHERE status = Completed throws an error!).',
          'Write a query on courses returning only courses whose fee is <= 20000.',
          { q: 'Which clause filters individual rows before grouping in SQL?', options: ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'], correctIndex: 0, explanation: 'WHERE filters raw table rows before any aggregation takes place.' }
        ),
        makeLesson(
          'L7', '7. Combining Conditions with AND, OR, IN & BETWEEN', '15 min self-paced',
          'Real business questions almost always have multiple conditions: "Completed orders AND at least ₦20,000" or "Courses in SQL, Power BI, or Dashboards." SQL gives you clean logical connectors:\n• AND: BOTH conditions must be true.\n• OR: EITHER condition can be true (always wrap OR groups in parentheses when mixing with AND!).\n• IN (\'A\', \'B\', \'C\'): Clean shorthand for multiple OR equality checks.\n• BETWEEN 15000 AND 25000: Inclusive range filter (includes both endpoints!).',
          'Using IN (...) and BETWEEN keeps complex business filters readable and prevents subtle AND/OR precedence bugs.',
          [
            { term: 'IN (...)', meaning: 'Checks if a column matches ANY item in a list — much cleaner than chaining five OR statements.' },
            { term: 'BETWEEN a AND b', meaning: 'Matches values from a through b inclusively (equivalent to >= a AND <= b).' }
          ],
          [
            { title: 'Combine AND with numeric & text conditions', detail: 'Run SELECT order_id, student_id, amount, status FROM orders WHERE status = \'Completed\' AND amount >= 20000; in the lab.', result: 'Returns 6 high-value Completed orders!' },
            { title: 'Filter a clean list with IN (...)', detail: 'Run SELECT * FROM courses WHERE course_id IN (\'CRS-SQL-BEG\', \'CRS-PBI-BEG\', \'CRS-EXC-DASH\');', result: 'Returns exactly those 3 targeted courses cleanly.' }
          ],
          "SELECT order_id, student_id, amount, status\nFROM orders\nWHERE status = 'Completed'\n  AND amount BETWEEN 20000 AND 65000;",
          "SELECT order_id, student_id, amount, status FROM orders WHERE status = 'Completed' AND amount BETWEEN 20000 AND 65000;",
          ['AND requires every condition to pass simultaneously.', 'BETWEEN 20000 AND 65000 includes both 20000 and 65000.'],
          'Whenever you mix AND and OR in the same WHERE clause, ALWAYS wrap the OR part in parentheses: WHERE status = \'Completed\' AND (course_id = \'CRS-SQL-BEG\' OR course_id = \'CRS-PBI-BEG\')!',
          'Writing WHERE a = 1 AND b = 2 OR c = 3 without parentheses — SQL evaluates AND before OR, producing unexpected rows!',
          'Run an IN (...) query on orders returning orders placed on \'2026-10-01\', \'2026-10-03\', or \'2026-10-05\'.',
          { q: 'Which operator is cleanest for checking if a column matches any of 5 specific course IDs?', options: ['IN (...)', 'LIKE', 'GROUP BY', 'LIMIT'], correctIndex: 0, explanation: 'IN (...) checks membership against a list cleanly without repetitive OR clauses.' }
        ),
        makeLesson(
          'L8', '8. Pattern Searching with LIKE & Wildcards (%)', '14 min self-paced',
          'What if you want EVERY student enrolled in any Excel course — whether their title says "Microsoft Excel for Beginners" or "Microsoft Excel Advanced"? Exact equals (=) would miss them! Use LIKE with the percent wildcard % (which stands for "zero or more of any characters"):\n• LIKE \'%Excel%\' -> contains "Excel" anywhere in the text.\n• LIKE \'A%\' -> starts with the letter A.\n• LIKE \'%@gmail.com\' -> ends with "@gmail.com".',
          'Pattern matching with LIKE lets you segment email domains, search product names, and clean inconsistent text categories effortlessly.',
          [
            { term: '% Wildcard', meaning: 'Matches zero, one, or many characters inside a LIKE pattern.' },
            { term: '_ Wildcard', meaning: 'Matches exactly ONE single character inside a LIKE pattern.' }
          ],
          [
            { title: 'Find every Excel student with %Excel%', detail: 'Run SELECT id, name, course FROM students WHERE course LIKE \'%Excel%\'; in Module 2 Live Lab.', result: 'Returns all 3 students across Beginners & Advanced Excel tracks!' },
            { title: 'Find all Gmail users with %@gmail.com', detail: 'Run SELECT name, email FROM students WHERE email LIKE \'%@gmail.com\';', result: 'Returns Amaka Okafor and Kelechi Iheanacho.' }
          ],
          "SELECT id, name, email, course\nFROM students\nWHERE course LIKE '%Excel%';",
          "SELECT id, name, email, course FROM students WHERE course LIKE '%Excel%';",
          ["'%Excel%' matches any text with 'Excel' at the beginning, middle, or end.", "Putting % ONLY at the start ('%@gmail.com') checks how the string ends."],
          'In PostgreSQL, use ILIKE instead of LIKE for case-insensitive matching (matching both "excel" and "Excel")!',
          'Writing WHERE course = \'%Excel%\' with an equals sign instead of LIKE — equals treats % as a literal percent character and returns 0 rows!',
          'In Module 2 Live Lab, find all students whose name starts with the letter "A" using WHERE name LIKE \'A%\'.',
          { q: 'Which LIKE pattern finds every email ending in "@gmail.com"?', options: ["LIKE '%@gmail.com'", "LIKE '@gmail.com%'", "LIKE '_@gmail.com'", "EQUALS '%@gmail.com'"], correctIndex: 0, explanation: 'A leading % matches any username characters preceding @gmail.com.' }
        )
      ]
    },
    {
      module: 'Module 3: Aggregations & Group Operations',
      tag: 'MODULE 3 • AGGREGATIONS',
      modKey: 'mod3',
      lessons: [
        makeLesson(
          'L9', '9. Aggregate KPI Functions (COUNT, SUM, AVG, MIN, MAX)', '15 min self-paced',
          'Aggregate functions collapse hundreds or millions of individual rows into a single executive KPI summary — just like Excel\'s SUM, AVERAGE, COUNT, MIN, and MAX! With ONE short SQL query you can compute Total Orders, Total Revenue Collected, Average Ticket Size, and Largest Order simultaneously.',
          'Aggregations turn raw transaction logs into instant management scorecards.',
          [
            { term: 'COUNT(*)', meaning: 'Counts total number of rows (including rows with NULLs in some columns).' },
            { term: 'SUM() / AVG()', meaning: 'Adds up or averages a numeric column (automatically ignores NULL values).' },
            { term: 'MIN() / MAX()', meaning: 'Finds the lowest or highest value (works on numbers AND dates!).' }
          ],
          [
            { title: 'Compute 4 executive KPIs in one SQL query', detail: 'Run SELECT COUNT(*) AS total_orders, SUM(amount) AS total_revenue, AVG(amount) AS avg_order, MAX(amount) AS top_order FROM orders WHERE status = \'Completed\'; in Module 3 Live Lab.', result: 'Returns 1 crisp summary row showing 7 paid orders, ₦230,000 total revenue, ~₦32,857 average, and ₦65,000 max!' }
          ],
          "SELECT\n  COUNT(*) AS total_orders,\n  SUM(amount) AS total_revenue,\n  AVG(amount) AS avg_order,\n  MAX(amount) AS top_order\nFROM orders\nWHERE status = 'Completed';",
          "SELECT COUNT(*) AS total_orders, SUM(amount) AS total_revenue, AVG(amount) AS avg_order, MAX(amount) AS top_order FROM orders WHERE status = 'Completed';",
          ['WHERE status = \'Completed\' removes unpaid Pending rows BEFORE SUM() and AVG() calculate!'],
          'Remember: COUNT(*) counts all rows, whereas COUNT(column_name) counts only non-NULL values in that column — comparing the two instantly detects missing values!',
          'Forgetting WHERE status = \'Completed\' when reporting collected cash flow, accidentally counting unpaid Pending invoices as cash received!',
          'Run the KPI query above with and without WHERE status = \'Completed\' to see the exact difference (₦230,000 vs ₦245,000).',
          { q: 'Which SQL function calculates the arithmetic mean of a numeric column?', options: ['AVG()', 'MEAN()', 'MEDIAN()', 'SUM()'], correctIndex: 0, explanation: 'SQL uses AVG(column) to compute the arithmetic mean.' }
        ),
        makeLesson(
          'L10', '10. Grouping Breakdowns with GROUP BY (SQL\'s PivotTable!)', '16 min self-paced',
          'Think of GROUP BY as Excel\'s PivotTable inside SQL! Instead of getting just ONE grand total for the whole company, GROUP BY splits your rows into separate buckets (for example, one bucket per Course or per Payment Status) and runs COUNT() or SUM() separately on each bucket.\n\nGOLDEN RULE OF GROUP BY: Every non-aggregated column listed in your SELECT clause MUST also appear inside your GROUP BY clause!',
          'GROUP BY is how you answer "Revenue by Course", "Students by Cohort", and "Orders by Day" directly from your database.',
          [
            { term: 'GROUP BY', meaning: 'Groups rows that share the same category value so aggregate functions (COUNT, SUM, AVG) calculate per group.' }
          ],
          [
            { title: 'Count students per course track in Module 3 Lab', detail: 'Run SELECT course, COUNT(*) AS student_count FROM students GROUP BY course ORDER BY student_count DESC;', result: 'Each unique course appears once with its exact headcount ranked largest to smallest!' },
            { title: 'Group revenue by payment status', detail: 'Run SELECT status, COUNT(*) AS orders_cnt, SUM(amount) AS total_ngn FROM orders GROUP BY status;', result: 'Instantly compares Completed (₦230,000) vs Pending (₦15,000).' }
          ],
          'SELECT course, COUNT(*) AS student_count\nFROM students\nGROUP BY course\nORDER BY student_count DESC;',
          'SELECT course, COUNT(*) AS student_count FROM students GROUP BY course ORDER BY student_count DESC;',
          ['course is the grouping column (appears in BOTH SELECT and GROUP BY).', 'COUNT(*) counts how many students sit inside each course bucket.'],
          'You can group by MULTIPLE columns (e.g., GROUP BY cohort, course) just like dragging 2 fields into Rows of an Excel PivotTable!',
          'Selecting a raw column like email alongside COUNT(*) without including email in GROUP BY — SQL refuses because it doesn\'t know which single email to show for a group of 5 students!',
          'In Module 3 Lab, group the orders table by date to compute daily_revenue = SUM(amount).',
          { q: 'Which clause is required whenever you compute SUM() or COUNT() broken down by category?', options: ['GROUP BY', 'LIMIT', 'LIKE', 'DISTINCT'], correctIndex: 0, explanation: 'GROUP BY defines the categories over which aggregate functions calculate.' }
        ),
        makeLesson(
          'L11', '11. Filtering Grouped Totals: WHERE vs. HAVING (Top Interview Question!)', '17 min self-paced',
          'Mixing up WHERE and HAVING is the #1 reason candidates fail SQL interviews — yet it becomes effortless forever once you memorize SQL\'s true execution order:\n\nFROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT\n\n• WHERE runs BEFORE GROUP BY -> filters individual raw rows (e.g., WHERE status = \'Completed\').\n• HAVING runs AFTER GROUP BY -> filters aggregated group totals (e.g., HAVING SUM(amount) >= 40000)!',
          'Knowing WHERE vs HAVING lets you build "Top Performing Branches with >= ₦1M Revenue" reports in one clean query.',
          [
            { term: 'WHERE vs HAVING', meaning: 'WHERE filters raw rows BEFORE grouping (cannot use SUM/COUNT); HAVING filters grouped totals AFTER GROUP BY (designed for SUM/COUNT/AVG!).' },
            { term: 'SQL Execution Order', meaning: 'The strict internal sequence SQL runs clauses: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.' }
          ],
          [
            { title: 'Combine WHERE and HAVING together in Module 3 Lab', detail: 'Run SELECT course_id, COUNT(*) AS paid_orders, SUM(amount) AS collected_rev FROM orders WHERE status = \'Completed\' GROUP BY course_id HAVING SUM(amount) >= 40000 ORDER BY collected_rev DESC;', result: 'First WHERE keeps only Completed orders; then GROUP BY sums by course_id; then HAVING keeps ONLY courses that collected >= ₦40,000!' }
          ],
          "SELECT course_id, COUNT(*) AS paid_orders, SUM(amount) AS collected_rev\nFROM orders\nWHERE status = 'Completed'\nGROUP BY course_id\nHAVING SUM(amount) >= 40000\nORDER BY collected_rev DESC;",
          "SELECT course_id, COUNT(*) AS paid_orders, SUM(amount) AS collected_rev FROM orders WHERE status = 'Completed' GROUP BY course_id HAVING SUM(amount) >= 40000 ORDER BY collected_rev DESC;",
          ["WHERE status = 'Completed' drops Pending rows first.", "GROUP BY course_id adds up each course's revenue.", "HAVING SUM(amount) >= 40000 drops smaller courses after summing."],
          'If your condition contains SUM(), COUNT(), AVG(), MIN(), or MAX(), it ALWAYS belongs in HAVING — never in WHERE!',
          'Writing WHERE SUM(amount) >= 40000 — every SQL database immediately rejects aggregates inside WHERE!',
          'Change HAVING SUM(amount) >= 40000 to HAVING COUNT(*) >= 2 in Module 3 Lab to find courses with at least 2 paid enrollments!',
          { q: 'Which clause filters aggregated totals like SUM(amount) > 40000 after GROUP BY?', options: ['HAVING', 'WHERE', 'FROM', 'LIMIT'], correctIndex: 0, explanation: 'HAVING filters grouped results after GROUP BY has computed aggregate totals.' }
        ),
        makeLesson(
          'L12', '12. Sorting Executive Leaderboards with ORDER BY (ASC / DESC)', '13 min self-paced',
          'Unsorted query tables force executives to scan up and down hunting for the #1 product or newest transaction. ORDER BY sorts your finished output cleanly by one or more columns:\n• DESC (Descending): Largest to smallest (Top Revenue, Newest Dates first).\n• ASC (Ascending — default): Smallest to largest (A → Z names, Oldest to Newest dates).\n\nPair ORDER BY ... DESC with LIMIT 3 to build instant "Top 3 Customers" leaderboards!',
          'Every professional dashboard table is sorted intentionally (highest revenue first, or chronological Jan → Dec).',
          [
            { term: 'ORDER BY ... DESC', meaning: 'Sorts results from highest to lowest (or Z → A, newest date → oldest).' },
            { term: 'Top-N Query', meaning: 'ORDER BY metric DESC LIMIT N — returns the top N performers cleanly.' }
          ],
          [
            { title: 'Build a Top 3 Highest Orders leaderboard', detail: 'Run SELECT order_id, student_id, amount, date FROM orders ORDER BY amount DESC LIMIT 3; in the live SQL lab.', result: 'Immediately shows the 3 largest orders (₦65k, ₦65k, ₦25k) ranked at the top!' }
          ],
          'SELECT order_id, student_id, amount, date\nFROM orders\nORDER BY amount DESC\nLIMIT 3;',
          'SELECT order_id, student_id, amount, date FROM orders ORDER BY amount DESC LIMIT 3;',
          ['ORDER BY runs right before LIMIT, so LIMIT 3 grabs the true Top 3 rows!'],
          'You can sort by multiple columns: ORDER BY status ASC, amount DESC puts Completed orders first, ranked highest amount to lowest within each status!',
          'Forgetting DESC when building a Top-5 query — default ASC returns your BOTTOM 5 smallest values instead!',
          'Run a query returning the 3 most recent orders (ORDER BY date DESC LIMIT 3).',
          { q: 'Which keyword sorts revenue totals from highest to lowest?', options: ['DESC', 'ASC', 'TOP', 'MAX'], correctIndex: 0, explanation: 'DESC (Descending) orders values from largest to smallest.' }
        )
      ]
    },
    {
      module: 'Module 4: Relational JOINs & Multi-Table Analytics',
      tag: 'MODULE 4 • RELATIONAL JOINS',
      modKey: 'mod4',
      lessons: [
        makeLesson(
          'L13', '13. How Relational JOINs Stitch Tables Together (Like Super-Powered XLOOKUP!)', '16 min self-paced',
          'If you know VLOOKUP or XLOOKUP in Excel, you ALREADY understand SQL JOINs! In our database, the orders table only has student_id ("DEMO-STUDENT-001"), NOT the student\'s name or email. A JOIN stitches orders and students together horizontally wherever orders.student_id = students.id — giving you ONE unified result table with BOTH the student\'s name AND their order amount!',
          'Almost every real analytics query joins 2 to 5 tables (Customers + Orders + Products + Regions).',
          [
            { term: 'JOIN ... ON', meaning: 'Connects two tables horizontally using their matching key pair (e.g., ON o.student_id = s.id).' },
            { term: 'Table Alias (orders o)', meaning: 'Short 1-letter nickname for a table so you can write o.amount and s.name cleanly.' }
          ],
          [
            { title: 'Run your first JOIN between orders and students', detail: 'Switch to Module 4 Live Lab and run SELECT o.order_id, s.name AS student_name, o.amount, o.status FROM orders o JOIN students s ON o.student_id = s.id;', result: 'Every order now displays the real human student name (Amaka Okafor, Chidi Obi, Fatima Bello...) right beside its ₦ amount!' }
          ],
          'SELECT o.order_id, s.name AS student_name, o.amount, o.status\nFROM orders o\nINNER JOIN students s ON o.student_id = s.id;',
          'SELECT o.order_id, s.name AS student_name, o.amount, o.status FROM orders o INNER JOIN students s ON o.student_id = s.id;',
          ['FROM orders o gives orders the alias "o".', 'INNER JOIN students s ON o.student_id = s.id matches each order\'s student_id to students.id.'],
          'Always prefix columns with their table alias (o.amount, s.name) whenever joining tables so you never hit "ambiguous column name" errors!',
          'Forgetting the ON clause — joining two tables without ON creates a Cartesian Cross Join multiplying every row by every row!',
          'Run the JOIN query above in Module 4 Live Lab and add s.email and s.cohort to the SELECT list.',
          { q: 'Which clause defines the matching key columns when joining two tables?', options: ['ON', 'GROUP BY', 'LIMIT', 'HAVING'], correctIndex: 0, explanation: 'The ON clause specifies the Primary Key = Foreign Key matching condition.' }
        ),
        makeLesson(
          'L14', '14. INNER JOIN vs. LEFT JOIN (Finding Missing Records!)', '17 min self-paced',
          'Understanding the exact difference between INNER JOIN and LEFT JOIN is a superpower for business audits:\n• INNER JOIN: Returns ONLY rows that have a match in BOTH tables. (Students who never placed an order disappear!)\n• LEFT JOIN: Keeps 100% of rows from the LEFT table (students), attaching matching orders when found — and filling NULL when no order exists!\n\nWant a list of leads who registered on your website but NEVER bought anything? Run a LEFT JOIN + WHERE o.order_id IS NULL!',
          'LEFT JOIN uncovers lost leads, courses with zero sales, and customers who haven\'t ordered this quarter — insights INNER JOIN completely hides!',
          [
            { term: 'INNER JOIN', meaning: 'Keeps ONLY rows that match in both tables.' },
            { term: 'LEFT JOIN', meaning: 'Keeps EVERY row from the first (left) table, placing NULL in right-table columns when no match exists.' },
            { term: 'NULL', meaning: 'Missing / unknown value (NOT zero and NOT blank text — test with IS NULL, never = NULL!).' }
          ],
          [
            { title: 'Compare INNER JOIN vs LEFT JOIN on students & orders', detail: 'In Module 4 Live Lab, run SELECT s.id, s.name, o.order_id, o.amount FROM students s LEFT JOIN orders o ON s.id = o.student_id;', result: 'All 10 students appear — notice David Adeleke (009) and Ngozi Okonjo (010) show NULL in order_id because they have no order row yet!' },
            { title: 'Isolate students with ZERO orders using IS NULL', detail: 'Add WHERE o.order_id IS NULL at the end of that LEFT JOIN and hit Run Query!', result: 'Instantly gives your sales team the exact 2 students to follow up with!' }
          ],
          'SELECT s.id, s.name, s.course, o.order_id, o.amount\nFROM students s\nLEFT JOIN orders o ON s.id = o.student_id;',
          'SELECT s.id, s.name, s.course, o.order_id, o.amount FROM students s LEFT JOIN orders o ON s.id = o.student_id;',
          ['students is the LEFT table, so all 10 students survive.', 'Unmatched students show NULL in o.order_id and o.amount.'],
          'Remember: NEVER write WHERE o.order_id = NULL! Always use IS NULL or IS NOT NULL.',
          'Adding a WHERE filter on the right table (like WHERE o.status = \'Completed\') after a LEFT JOIN — that silently turns your LEFT JOIN back into an INNER JOIN and drops all NULL rows!',
          'Run the LEFT JOIN query above, then add WHERE o.order_id IS NULL to find the exact 2 students without orders.',
          { q: 'Which JOIN keeps ALL students even if they have zero matching orders?', options: ['LEFT JOIN', 'INNER JOIN', 'CROSS JOIN', 'RIGHT ONLY'], correctIndex: 0, explanation: 'LEFT JOIN preserves every row from the left table (students) and fills NULL where no order matches.' }
        ),
        makeLesson(
          'L15', '15. Chaining 3-Table JOINs (Students + Orders + Courses)', '16 min self-paced',
          'Real executive reports rarely stop at 2 tables. You can chain as many JOINs as you want in one query! Here we start with orders (the central transaction table), JOIN students to get each buyer\'s name, and LEFT JOIN courses to get each course\'s official title!',
          'Multi-table JOINs let you pull a complete executive invoice table in a single SQL query.',
          [
            { term: 'Multi-Table JOIN', meaning: 'Chaining two or more JOIN ... ON clauses sequentially from a central fact table (orders) to dimension tables (students, courses).' }
          ],
          [
            { title: 'Run a full 3-table executive JOIN in Module 4 Lab', detail: 'Run SELECT o.order_id, s.name AS student_name, c.name AS course_title, o.amount, o.status FROM orders o JOIN students s ON o.student_id = s.id LEFT JOIN courses c ON o.course_id = c.course_id ORDER BY o.amount DESC;', result: 'Notice why LEFT JOIN courses was smart: orders for CRS-DAT-SUITE (Complete Analytics Suite) still survive instead of vanishing!' }
          ],
          'SELECT o.order_id, s.name AS student_name, c.name AS course_title, o.amount, o.status\nFROM orders o\nJOIN students s ON o.student_id = s.id\nLEFT JOIN courses c ON o.course_id = c.course_id\nORDER BY o.amount DESC;',
          'SELECT o.order_id, s.name AS student_name, c.name AS course_title, o.amount, o.status FROM orders o JOIN students s ON o.student_id = s.id LEFT JOIN courses c ON o.course_id = c.course_id ORDER BY o.amount DESC;',
          ['Always verify row count after each JOIN — if orders has 8 rows, joining to unique students and unique courses should still give 8 rows!'],
          'Use LEFT JOIN for optional lookup tables (like courses or discount codes) so you never accidentally drop valid orders if a lookup ID is missing.',
          'Chaining 3 JOINs without checking if the row count accidentally doubled due to a many-to-many join!',
          'Run the 3-table JOIN above, then switch LEFT JOIN courses to INNER JOIN courses and notice how many rows drop (8 -> 6!).',
          { q: 'When joining orders to students and courses, why do we assign aliases o, s, and c?', options: ['To keep queries readable and specify exactly which table each column comes from', 'Because SQL forbids full table names', 'To delete old columns', 'To encrypt data'], correctIndex: 0, explanation: 'Table aliases keep multi-table queries concise and eliminate ambiguous column errors.' }
        ),
        makeLesson(
          'L16', '16. Cleaning Missing Values Safely with COALESCE()', '14 min self-paced',
          'When you run a LEFT JOIN, missing matches show up as ugly NULL cells — and remember in SQL, 50000 + NULL equals NULL (breaking math!). COALESCE(column, fallback) rescues you cleanly: it returns the real value if it exists, or swaps in a friendly default (like 0 for money or \'Bundle / Unmapped\' for text) whenever the value is NULL!',
          'COALESCE() keeps dashboards, emails, and arithmetic calculations clean and free of blank NULL gaps.',
          [
            { term: 'COALESCE(a, b)', meaning: 'Returns the first non-NULL value from left to right (e.g., COALESCE(o.amount, 0) turns NULL into 0).' }
          ],
          [
            { title: 'Replace NULL amounts with 0 in a LEFT JOIN', detail: 'Run SELECT s.name, COALESCE(o.amount, 0) AS amount_paid, COALESCE(o.status, \'No Order Yet\') AS order_status FROM students s LEFT JOIN orders o ON s.id = o.student_id;', result: 'David Adeleke and Ngozi Okonjo now cleanly display 0 and "No Order Yet" instead of raw NULL!' }
          ],
          "SELECT\n  s.name,\n  COALESCE(o.amount, 0) AS amount_paid,\n  COALESCE(o.status, 'No Order Yet') AS order_status\nFROM students s\nLEFT JOIN orders o ON s.id = o.student_id;",
          "SELECT s.name, COALESCE(o.amount, 0) AS amount_paid, COALESCE(o.status, 'No Order Yet') AS order_status FROM students s LEFT JOIN orders o ON s.id = o.student_id;",
          ['COALESCE works identically across PostgreSQL, MySQL, SQL Server, SQLite, and AlaSQL!'],
          'Prefer standard COALESCE() over database-specific IFNULL() or NVL() so your SQL works everywhere without rewriting.',
          'Passing mismatched types into COALESCE (e.g., COALESCE(amount, \'None\') mixing a number with text in strict PostgreSQL).',
          'Run the COALESCE query above in Module 4 Live Lab and confirm all 10 students show clean labels with zero NULLs.',
          { q: 'Which standard SQL function replaces NULL values with a clean default like 0 or "N/A"?', options: ['COALESCE()', 'DELETE_NULL()', 'REPLACE_EMPTY()', 'SUM()'], correctIndex: 0, explanation: 'COALESCE() returns the first non-NULL value in its argument list.' }
        )
      ]
    },
    {
      module: 'Module 5: Intermediate Functions & Subqueries',
      tag: 'MODULE 5 • INTERMEDIATE SQL',
      modKey: 'mod5',
      lessons: [
        makeLesson(
          'L17', '17. Conditional Business Logic with CASE WHEN (SQL\'s IF Formula!)', '16 min self-paced',
          'CASE WHEN is SQL\'s version of Excel\'s IF / IFS function! It evaluates conditions from top to bottom for every row and outputs a custom category — for example classifying orders into \'VIP Bundle\' (>= ₦50,000), \'Pro Track\' (>= ₦25,000), or \'Starter Track\' (< ₦25,000).\n\nEven better: put CASE WHEN inside SUM() (SUM(CASE WHEN status = \'Completed\' THEN amount ELSE 0 END)) to create Pivot-style conditional totals right inside SQL!',
          'CASE WHEN lets you build customer tiers, SLA pass/fail flags, and conditional revenue columns without exporting to Excel.',
          [
            { term: 'CASE WHEN ... THEN ... ELSE ... END', meaning: 'Multi-branch conditional logic evaluated top to bottom; ALWAYS closes with END.' },
            { term: 'Conditional Aggregation', meaning: 'Wrapping CASE WHEN inside SUM() or COUNT() to sum only matching rows inside a GROUP BY.' }
          ],
          [
            { title: 'Classify every order into a revenue tier in Module 5 Lab', detail: 'Run the pre-loaded CASE WHEN query in Module 5 Live Lab to tag VIP Bundle, Pro Track, and Starter Track orders.', result: 'Every order gets a clean revenue_tier column ranked highest to lowest!' }
          ],
          "SELECT\n  order_id, student_id, amount,\n  CASE\n    WHEN amount >= 50000 THEN 'VIP Bundle'\n    WHEN amount >= 25000 THEN 'Pro Track'\n    ELSE 'Starter Track'\n  END AS revenue_tier\nFROM orders\nORDER BY amount DESC;",
          "SELECT order_id, student_id, amount, CASE WHEN amount >= 50000 THEN 'VIP Bundle' WHEN amount >= 25000 THEN 'Pro Track' ELSE 'Starter Track' END AS revenue_tier FROM orders ORDER BY amount DESC;",
          ['SQL stops at the FIRST WHEN condition that evaluates true — always put your highest threshold (>= 50000) first!', 'Always include ELSE so unmatched rows don\'t silently turn into NULL.'],
          'Remember: never forget the END keyword at the close of a CASE block!',
          'Putting WHEN amount >= 25000 ABOVE WHEN amount >= 50000 — every ₦65,000 VIP order would match >= 25000 first and get mislabeled "Pro Track"!',
          'Test changing the VIP threshold in Module 5 Live Lab from 50000 to 25000 and observe how the tiers update.',
          { q: 'Which SQL construct acts like Excel\'s IF/IFS function to create conditional labels?', options: ['CASE WHEN ... THEN ... ELSE ... END', 'GROUP BY', 'LIMIT', 'ORDER BY'], correctIndex: 0, explanation: 'CASE WHEN evaluates conditional branches and returns matching values.' }
        ),
        makeLesson(
          'L18', '18. Cleaning & Formatting Text with String Functions', '13 min self-paced',
          'Real-world customer names and emails are messy ("  amaka.o@gmail.com  ", "LAGOS", "lagos"). SQL\'s built-in text functions let you standardize strings right inside your query using UPPER(), LOWER(), TRIM(), LENGTH(), and CONCAT() so grouping never splits "Lagos" and "lagos" into two rows!',
          'Clean text prevents duplicate customer records and ugly inconsistent capitalization in executive tables.',
          [
            { term: 'UPPER() / LOWER()', meaning: 'Converts text to ALL CAPS or all lowercase for clean case-insensitive standardization.' },
            { term: 'CONCAT(a, b)', meaning: 'Joins multiple text strings together cleanly.' }
          ],
          [
            { title: 'Standardize student names & emails in Module 5 Lab', detail: 'Run SELECT UPPER(name) AS student_upper, LOWER(email) AS clean_email, course FROM students LIMIT 5;', result: 'Every name prints uniformly uppercase and every email is clean lowercase!' }
          ],
          'SELECT\n  UPPER(name) AS student_upper,\n  LOWER(email) AS clean_email,\n  course\nFROM students\nLIMIT 5;',
          'SELECT UPPER(name) AS student_upper, LOWER(email) AS clean_email, course FROM students LIMIT 5;',
          ['Always normalize emails with LOWER(TRIM(email)) before deduplicating or joining user tables!'],
          'Standardizing text inside SQL fixes casing for every downstream Excel and Power BI user at once.',
          'Grouping on raw dirty city strings where "Lagos " (with trailing space) and "Lagos" get counted as two different cities!',
          'Run the string formatting query above in Module 5 Live Lab and check the formatted output.',
          { q: 'Which SQL function converts an email address to uniform lowercase text?', options: ['LOWER()', 'SMALL()', 'DOWNCASE()', 'MIN()'], correctIndex: 0, explanation: 'LOWER() converts all characters in a string to lowercase.' }
        ),
        makeLesson(
          'L19', '19. Nested Subqueries (Queries Inside Queries!)', '16 min self-paced',
          'How do you find every order whose amount is ABOVE the company average — WITHOUT manually calculating the average first and hardcoding ₦30,625 into your WHERE clause? Put a tiny inner query inside parentheses right inside WHERE: WHERE amount > (SELECT AVG(amount) FROM orders)!\n\nSQL runs the inner Subquery first (getting 30625), plugs that number straight into the outer query, and returns only above-average orders — automatically updating forever as new orders arrive!',
          'Subqueries eliminate fragile hardcoded averages, thresholds, and lookup lists.',
          [
            { term: 'Subquery', meaning: 'A complete SQL query nested inside parentheses () within an outer SELECT, WHERE, or FROM clause.' }
          ],
          [
            { title: 'Find all above-average orders dynamically in Module 5 Lab', detail: 'Run SELECT order_id, student_id, amount, status FROM orders WHERE amount > (SELECT AVG(amount) FROM orders);', result: 'Returns ONLY the two ₦65,000 Complete Analytics Suite orders (the only orders above the ₦30,625 average)!' }
          ],
          'SELECT order_id, student_id, amount, status\nFROM orders\nWHERE amount > (SELECT AVG(amount) FROM orders);',
          'SELECT order_id, student_id, amount, status FROM orders WHERE amount > (SELECT AVG(amount) FROM orders);',
          ['The inner (SELECT AVG(amount) FROM orders) runs first and returns a single scalar number.', 'The outer query compares every order\'s amount against that live average!'],
          'If a subquery returns a single value, use =, >, <; if it returns a LIST of values (like student IDs), use IN (SELECT ...) instead of =!',
          'Writing WHERE amount > (SELECT amount FROM orders) — returning 8 rows instead of 1 average causes a subquery error!',
          'Run the above-average query in Module 5 Lab, then change > to < to see all below-average orders.',
          { q: 'Which part of a nested SQL query executes first in WHERE amount > (SELECT AVG(amount) FROM orders)?', options: ['The inner subquery inside parentheses', 'The ORDER BY clause', 'The LIMIT clause', 'The column alias'], correctIndex: 0, explanation: 'SQL evaluates the inner scalar subquery first and feeds its result to the outer WHERE comparison.' }
        ),
        makeLesson(
          'L20', '20. Writing Clean Multi-Step Queries with CTEs (WITH Clause)', '16 min self-paced',
          'When you nest 3 subqueries inside each other, your SQL becomes a tangled nightmare nobody can read! Senior analysts solve this with CTEs — Common Table Expressions using the WITH keyword.\n\nA CTE lets you define a clean named temporary table at the TOP of your query (Step 1: filter completed orders), and then query it neatly right below (Step 2: sum revenue per student) — reading top-to-bottom like a clear recipe!',
          'CTEs are the gold standard in modern PostgreSQL, BigQuery, Snowflake, and dbt analytics engineering.',
          [
            { term: 'CTE (Common Table Expression)', meaning: 'A temporary named result set defined at the top of a query using WITH cte_name AS (SELECT ...) to make complex SQL clean and modular.' }
          ],
          [
            { title: 'Inspect a clean 2-step CTE pattern', detail: 'Download SQL_M5_CASE_Subqueries_CTEs_Lab.sql and study Exercise 5.3 showing WITH completed_orders AS (...).', result: 'Notice how Step 1 isolates clean paid orders and Step 2 aggregates them with zero nested clutter!' },
            { title: 'Run the equivalent live query in Module 5 Lab', detail: 'Run SELECT student_id, SUM(amount) AS total_paid FROM (SELECT student_id, amount FROM orders WHERE status = \'Completed\') t GROUP BY student_id ORDER BY total_paid DESC;', result: 'Outputs every paying student ranked by total paid!' }
          ],
          "WITH completed_orders AS (\n  SELECT student_id, amount\n  FROM orders\n  WHERE status = 'Completed'\n)\nSELECT student_id, SUM(amount) AS total_paid\nFROM completed_orders\nGROUP BY student_id\nORDER BY total_paid DESC;",
          "SELECT student_id, SUM(amount) AS total_paid FROM (SELECT student_id, amount FROM orders WHERE status = 'Completed') t GROUP BY student_id ORDER BY total_paid DESC;",
          ['WITH names your clean Step 1 table (completed_orders).', 'The final SELECT queries completed_orders just like a real database table!'],
          'You can chain multiple CTEs separated by commas: WITH step1 AS (...), step2 AS (SELECT ... FROM step1) SELECT ... FROM step2!',
          'Putting a semicolon (;) between the CTE closing parenthesis and the main SELECT — a CTE and its final SELECT are ONE single statement!',
          'Study Exercise 5.3 in SQL_M5_CASE_Subqueries_CTEs_Lab.sql and explain in your Study Notes why CTEs beat deeply nested subqueries.',
          { q: 'Which SQL keyword starts a Common Table Expression (CTE)?', options: ['WITH', 'LET', 'DEFINE', 'CTE'], correctIndex: 0, explanation: 'The WITH keyword initiates a Common Table Expression at the top of a query.' }
        )
      ]
    },
    {
      module: 'Module 6: Analytics Capstone & Production SQL',
      tag: 'MODULE 6 • ANALYTICS CAPSTONE',
      modKey: 'mod6',
      lessons: [
        makeLesson(
          'L21', '21. Customer Cohort & Enrollment Velocity Analysis', '15 min self-paced',
          'A "Cohort" is simply a group of customers or students who joined during the same period (e.g., "Batch 2: 2026" or "January 2027 Signups"). Tracking cohorts over time shows management which tracks are accelerating and whether retention is improving from Batch 1 to Batch 2!',
          'Cohort analysis is one of the #1 metrics SaaS startups, banks, and online academies track in SQL.',
          [
            { term: 'Cohort', meaning: 'A group of users sharing a common sign-up batch or starting period so you can compare performance fairly over time.' }
          ],
          [
            { title: 'Run a Cohort & Course demand breakdown in Module 6 Lab', detail: 'Run SELECT cohort, course, COUNT(*) AS total_students FROM students GROUP BY cohort, course ORDER BY cohort, total_students DESC;', result: 'Shows exact enrollment velocity across every course inside Batch 2: 2026!' }
          ],
          'SELECT cohort, course, COUNT(*) AS total_students\nFROM students\nGROUP BY cohort, course\nORDER BY cohort, total_students DESC;',
          'SELECT cohort, course, COUNT(*) AS total_students FROM students GROUP BY cohort, course ORDER BY cohort, total_students DESC;',
          ['Grouping by two columns (cohort, course) creates a clean multi-level summary ready for Excel or Power BI charts.'],
          'Add SUM(CASE WHEN paid = true THEN 1 ELSE 0 END) to see Paid Conversion Rate per cohort in the exact same query!',
          'Comparing raw total signups across a 30-day cohort and a 5-day new cohort without adjusting for cohort age.',
          'Run the Cohort query in Module 6 Live Lab and identify the #1 most enrolled track in Batch 2.',
          { q: 'What is a cohort in analytics?', options: ['A group of users who share a common characteristic or sign-up period', 'A database error code', 'An encrypted password hash', 'A column data type'], correctIndex: 0, explanation: 'A cohort groups users by a shared starting time period or characteristic.' }
        ),
        makeLesson(
          'L22', '22. Revenue Run-Rate & Payment Reconciliation Audits', '15 min self-paced',
          'Finance teams rely on SQL Payment Audits every Friday to answer two critical questions: "How much cash ACTUALLY cleared (Completed)?" and "How much money is still stuck in Pending invoices that operations needs to follow up on?"',
          'Separating realized cash from pending receivables prevents executives from overspending cash that hasn\'t arrived yet.',
          [
            { term: 'Payment Reconciliation Audit', meaning: 'Grouping transaction records by payment status to compare realized revenue against unpaid receivables.' }
          ],
          [
            { title: 'Run the live Payment Audit query in Module 6 Lab', detail: 'Run SELECT status, COUNT(*) AS order_count, SUM(amount) AS total_revenue, AVG(amount) AS avg_ticket FROM orders GROUP BY status;', result: 'Clearly separates ₦230,000 Completed (7 orders) vs ₦15,000 Pending (1 order)!' }
          ],
          'SELECT status, COUNT(*) AS order_count, SUM(amount) AS total_revenue\nFROM orders\nGROUP BY status;',
          'SELECT status, COUNT(*) AS order_count, SUM(amount) AS total_revenue FROM orders GROUP BY status;',
          ['Grouping by status makes sure zero rows are silently dropped — every single Naira in the database is accounted for!'],
          'Always reconcile SUM(amount) across all statuses against your bank/payment gateway total before presenting revenue to the CFO!',
          'Filtering WHERE status = \'Completed\' and forgetting to report the Pending backlog separately.',
          'Run the Payment Audit query above and calculate what % of total order value (₦245,000) is already Completed.',
          { q: 'Which function sums monetary values by payment status?', options: ['SUM()', 'COUNT()', 'MAX()', 'MEDIAN()'], correctIndex: 0, explanation: 'SUM() calculates total monetary revenue across grouped transactions.' }
        ),
        makeLesson(
          'L23', '23. Database Indexes & Writing Fast Production SQL', '14 min self-paced',
          'Imagine finding "Amaka Okafor" inside a 5,000-page phonebook that has NO alphabetical order — you would have to read every single page from Page 1 to Page 5,000 (called a Full Table Scan)! A Database Index (B-Tree) is like the alphabetical index at the back of a textbook: it lets PostgreSQL jump straight to Amaka\'s exact row in 2 milliseconds instead of scanning 10 million rows!',
          'Slow queries freeze dashboards and crash production apps; adding proper indexes on Foreign Keys and Date columns makes queries 100× faster.',
          [
            { term: 'Database Index (B-Tree)', meaning: 'A fast lookup structure created on frequently filtered or joined columns (like student_id or order_date) to avoid slow full-table scans.' },
            { term: 'Full Table Scan', meaning: 'When a database has to read every single row in a huge table because no usable index exists.' }
          ],
          [
            { title: 'Learn the exact CREATE INDEX production syntax', detail: 'In PostgreSQL/MySQL/Supabase, database admins run CREATE INDEX idx_orders_student ON orders(student_id); on Foreign Key columns.', result: 'Every JOIN and WHERE student_id = ... lookup accelerates dramatically!' },
            { title: 'Test indexed Foreign Key lookup in Module 6 Lab', detail: "Run SELECT * FROM orders WHERE student_id = 'DEMO-STUDENT-001'; in the live SQL lab.", result: 'Returns Amaka\'s exact order record in ~1ms.' }
          ],
          'CREATE INDEX idx_orders_student ON orders(student_id);\n-- Fast indexed lookup:\nSELECT * FROM orders WHERE student_id = \'DEMO-STUDENT-001\';',
          "SELECT * FROM orders WHERE student_id = 'DEMO-STUDENT-001';",
          ['Always index Foreign Keys (student_id, course_id) and heavily filtered Date columns.', 'Avoid wrapping indexed columns in functions inside WHERE (e.g., WHERE YEAR(date) = 2026 disables the index — use date >= \'2026-01-01\' instead!).'],
          'Remember the golden performance rule: filter early with WHERE, select only the columns you need, and index Foreign Keys!',
          'Putting indexes on EVERY single column blindly — too many indexes slow down INSERT/UPDATE writes and waste storage.',
          'Run the indexed student_id lookup in Module 6 Live Lab and inspect the execution time.',
          { q: 'What is the primary benefit of creating an index on a foreign key column?', options: ['Accelerates search and JOIN query performance', 'Reduces database storage', 'Enforces automatic backups', 'Formats text strings'], correctIndex: 0, explanation: 'Indexes build fast search trees so the database locates matching rows without scanning the entire table.' }
        ),
        makeLesson(
          'L24', '24. Capstone Portfolio Project: Executive SQL Database Audit', '30 min capstone project',
          'Congratulations on reaching Lesson 24! You now write real production SQL — from SELECT, WHERE, and LIKE to GROUP BY, HAVING, Multi-Table JOINs, COALESCE, CASE WHEN, Subqueries, and CTEs!\n\nYour Capstone Project combines every single skill into one documented Executive Analytics SQL Report (`SQL_M6_Executive_Capstone_Audit.sql`) answering 5 executive questions for leadership and earning your verified Greach Impact SQL Certificate!',
          'A clean, well-commented GitHub SQL analysis script + executive summary table is the #1 portfolio asset that gets junior analysts past technical SQL screens.',
          [
            { term: 'SQL Portfolio Audit', meaning: 'A clean .sql script with comments explaining business questions, runnable ANSI SQL queries, and clear executive findings.' }
          ],
          [
            { title: 'Download Module 6 Capstone Script (.sql)', detail: 'Click "Download Module 6 SQL (.sql)" above to get SQL_M6_Executive_Capstone_Audit.sql.', result: 'Contains all 3 starter executive audit queries ready to run and extend.' },
            { title: 'Run the flagship Executive Course Revenue query in Module 6 Lab', detail: 'Click "View How It Looks (Module 6 Capstone Audit Lab)" and run the pre-loaded LEFT JOIN + SUM(CASE WHEN) + GROUP BY query.', result: 'Produces a complete course-by-course enrollment & collected cash leaderboard.' },
            { title: 'Self-grade with Capstone Rubric & Claim Certificate', detail: 'Click "Capstone Rubric" in the top bar to review the 100-point rubric, pass your final Knowledge Check below, and claim your verified certificate.', result: 'Your SQL Analytics Capstone is complete.' }
          ],
          "SELECT\n  c.name AS course_name,\n  COUNT(o.order_id) AS total_enrollments,\n  SUM(CASE WHEN o.status = 'Completed' THEN o.amount ELSE 0 END) AS collected_revenue\nFROM courses c\nLEFT JOIN orders o ON c.course_id = o.course_id\nGROUP BY c.name\nORDER BY collected_revenue DESC;",
          "SELECT c.name AS course_name, COUNT(o.order_id) AS total_enrollments, SUM(CASE WHEN o.status = 'Completed' THEN o.amount ELSE 0 END) AS collected_revenue FROM courses c LEFT JOIN orders o ON c.course_id = o.course_id GROUP BY c.name ORDER BY collected_revenue DESC;",
          ['LEFT JOIN keeps every course even if it has 0 orders.', 'SUM(CASE WHEN o.status = \'Completed\' THEN o.amount ELSE 0 END) counts ONLY realized cash while keeping total enrollment count accurate.'],
          'Add comments (-- Question 1: Realized Revenue by Track) above every query in your Capstone file — hiring managers value documented SQL.',
          'Forgetting to test every query in the live SQL engine before submitting your Capstone file.',
          'Run the Capstone query in Module 6 Live Lab, check the Capstone Rubric in the top toolbar, and complete the final Knowledge Check below.',
          { q: 'Congratulations! What is the final step to earn your SQL Analytics Certificate?', options: ['Submit your Capstone query in the project portal', 'Close browser', 'Delete database', 'Reset password'], correctIndex: 0, explanation: 'Submitting your completed SQL Capstone audit unlocks your verified Greach Academy credential.' }
        )
      ]
    }
  ];

  const SQL_DEEP_ENRICHMENT = {
    L1: {
      extraConcept: 'Why do companies store business data across multiple linked relational tables (`students`, `courses`, `orders`) instead of one giant spreadsheet? Because splitting entities prevents repetition and corruption! If a course price or title changes, you update ONE row in `courses` instead of 10,000 rows in `orders` — and Foreign Keys (`student_id`, `course_id`) guarantee every order always points to a real student and real course.',
      workedExample: {
        title: 'Tracing One Enrollment Across 3 Linked Tables',
        scenario: 'Student Chinedu (id=1) enrolls in SQL Analytics (course_id=3) for ₦15,000.',
        walkthrough: '• `students` stores: (id=1, name="Chinedu Okafor", city="Lagos").\n• `courses` stores: (course_id=3, name="SQL Analytics", price=15000).\n• `orders` links them via Foreign Keys: (order_id=101, student_id=1, course_id=3, amount=15000, status="Completed").',
        result: 'Zero duplicated student emails or course descriptions — and any query can stitch all 3 tables back together on demand.'
      }
    },
    L2: {
      extraConcept: 'Always remember the difference between `SELECT *` (fine during a quick 5-second exploration with `LIMIT 10`) and explicitly naming columns (`SELECT id, name, course`). On real company databases with 80 columns and 5 million rows, `SELECT *` wastes network bandwidth and can break downstream dashboards whenever a new column gets added to the table.',
      workedExample: {
        title: 'Pulling a Clean Student Directory with 3 Columns',
        scenario: 'Your coordinator only needs Student Name, Email, and Cohort — not internal timestamps or IDs.',
        walkthrough: 'Query:\nSELECT name, email, cohort\nFROM students;',
        result: 'Returns a crisp 3-column roster ready to export to Excel or email without clutter.'
      },
      extraSteps: [
        { title: 'Compare SELECT * vs Specific Columns', detail: 'In Module 1 Lab, first run SELECT * FROM students LIMIT 5; then replace * with name, email, cohort and run again.', result: 'Only your 3 requested columns appear in the exact order listed.' },
        { title: 'Practice Locally in DB Browser for SQLite', detail: 'Download SQL_M1_Foundations_SELECT_Lab.sql and open it in DB Browser for SQLite (see Practice Tools -> My PC).', result: 'You can run the exact same ANSI SQL queries offline on your computer.' }
      ]
    },
    L3: {
      extraConcept: 'Real database columns often have ugly technical names like `amt_ngn_v2` or `std_nm`. Column Aliases (`AS`) rename them cleanly in your output without modifying the database schema, while `DISTINCT` strips duplicate rows so you can immediately audit every unique city, cohort, or payment status present in a table.',
      workedExample: {
        title: 'Auditing Unique Cohorts & Renaming Columns for a Report',
        scenario: 'Management asks: "Which distinct cohorts exist in our database, and what are each student\'s Track labels?"',
        walkthrough: 'Query 1: SELECT DISTINCT cohort AS active_cohort FROM students;\nQuery 2: SELECT name AS student_name, course AS enrolled_track FROM students;',
        result: 'Query 1 collapses 100+ student rows down to the exact unique cohort list (Batch 1, Batch 2, etc.); Query 2 outputs clean presentation-ready headers.'
      },
      extraSteps: [
        { title: 'Run SELECT DISTINCT on course', detail: 'Switch to Module 1 Lab and run SELECT DISTINCT course FROM students; to see every unique course enrolled.', result: 'Duplicates disappear, leaving one row per distinct course.' },
        { title: 'Add Readable Aliases with AS', detail: 'Modify your query to SELECT name AS student_name, course AS track FROM students LIMIT 5; and click Run Query.', result: 'The result table headers immediately display student_name and track.' }
      ]
    },
    L4: {
      extraConcept: 'Why do SQL queries behave strangely sometimes when you mix `WHERE` and `SELECT` aliases? Because SQL executes in a strict logical order: `FROM` (pick table) -> `WHERE` (filter rows) -> `SELECT` (compute columns) -> `ORDER BY` (sort) -> `LIMIT` (cut top N). Knowing this execution order explains why `LIMIT 5` always works AFTER `ORDER BY`, not before!',
      workedExample: {
        title: 'Finding the Top 3 Highest-Value Orders Safely',
        scenario: 'You have 500 orders and want only the 3 largest completed payments.',
        walkthrough: 'SELECT order_id, amount, status\nFROM orders\nORDER BY amount DESC\nLIMIT 3;',
        result: 'SQL sorts all orders largest-to-smallest FIRST, then slices ONLY the top 3 rows cleanly.'
      },
      extraSteps: [
        { title: 'Test LIMIT 3 vs LIMIT 5 in Module 1 Lab', detail: 'Open Module 1 Lab, run SELECT id, name, course FROM students LIMIT 3; and verify exactly 3 rows return.', result: 'Fast, compact preview ideal for inspecting huge production tables safely.' },
        { title: 'Combine ORDER BY with LIMIT', detail: 'Add ORDER BY name ASC before LIMIT 3; and re-run.', result: 'Returns the first 3 students alphabetically.' }
      ]
    },
    L5: {
      extraConcept: 'The `WHERE` clause acts like a bouncer at the door: it evaluates every single row in your table against a True/False condition and keeps ONLY rows that pass! Remember the golden syntax rule: wrap text strings in single quotes (`\'Completed\'`), leave numbers bare (`15000`), and never confuse `=` (equality check) with `!=` or `<>` (not equal).',
      workedExample: {
        title: 'Isolating Completed Orders Above ₦10,000',
        scenario: 'Finance needs only settled transactions of ₦10,000 or more for bank reconciliation.',
        walkthrough: "SELECT order_id, student_id, amount\nFROM orders\nWHERE status = 'Completed' AND amount >= 10000;",
        result: 'Pending, Refunded, and small orders under ₦10k are excluded before any totals are calculated.'
      },
      extraSteps: [
        { title: 'Filter Orders by Status in Module 2 Lab', detail: "Switch to View How It Looks (Module 2 Lab) and run SELECT * FROM orders WHERE status = 'Completed';", result: 'Only Completed payment rows appear in the output grid.' },
        { title: 'Switch to Numeric Filtering', detail: 'Change the condition to WHERE amount >= 15000; and click Run Query.', result: 'Only high-ticket orders of ₦15,000+ remain.' },
        { title: 'Download Module 2 SQL Script for Local Practice', detail: 'Download SQL_M2_Filtering_Sorting_WHERE_Lab.sql and test additional WHERE filters in DB Browser for SQLite.', result: 'Full hands-on mastery of exact and numeric filtering.' }
      ]
    },
    L6: {
      extraConcept: 'Whenever you combine `AND` and `OR` in the same `WHERE` clause, ALWAYS wrap your `OR` conditions inside parentheses `(...)`! Why? Because SQL evaluates `AND` BEFORE `OR` (just like multiplication before addition in math). Forgetting parentheses around `(course = \'SQL\' OR course = \'Python\') AND status = \'Completed\'` is one of the most notorious real-world SQL bugs.',
      workedExample: {
        title: 'Parentheses Rescue: Filtering Two Courses That Are Paid',
        scenario: 'Find Completed orders for EITHER course_id = 1 OR course_id = 3.',
        walkthrough: "• WRONG: WHERE status = 'Completed' AND course_id = 1 OR course_id = 3 (accidentally returns Pending orders for course 3!).\n• RIGHT: WHERE status = 'Completed' AND (course_id = 1 OR course_id = 3);",
        result: 'Parentheses force SQL to check the course match first, then require status = \'Completed\' on both.'
      },
      extraSteps: [
        { title: 'Run a Combined AND Filter', detail: "In Module 2 Lab, run SELECT * FROM orders WHERE status = 'Completed' AND amount >= 15000;", result: 'Returns rows meeting BOTH conditions simultaneously.' },
        { title: 'Add Parenthesized OR Logic', detail: "Test WHERE status = 'Completed' AND (course_id = 1 OR course_id = 2);", result: 'Safely matches either course while enforcing Completed status.' }
      ]
    },
    L7: {
      extraConcept: 'Writing `course = \'A\' OR course = \'B\' OR course = \'C\'` gets messy fast! `IN (\'A\', \'B\', \'C\')` checks membership in a clean list, while `BETWEEN low AND high` checks an inclusive range (including BOTH endpoints!). Pair them with `NOT IN` or `NOT BETWEEN` to exclude test accounts or outliers in one readable line.',
      workedExample: {
        title: 'Filtering Mid-Tier Orders (₦10k–₦25k) Across Specific Courses',
        scenario: 'Audit all orders priced between ₦10,000 and ₦25,000 (inclusive) in courses 1, 2, or 3.',
        walkthrough: 'SELECT order_id, course_id, amount\nFROM orders\nWHERE amount BETWEEN 10000 AND 25000\n  AND course_id IN (1, 2, 3);',
        result: 'Replaces four clumsy OR/<=/>= expressions with two crystal-clear lines.'
      },
      extraSteps: [
        { title: 'Test BETWEEN on Order Amounts', detail: 'In Module 2 Lab, run SELECT order_id, amount FROM orders WHERE amount BETWEEN 10000 AND 25000;', result: 'Returns every order from ₦10,000 up to ₦25,000 inclusive.' },
        { title: 'Test IN (...) on Multiple Statuses', detail: "Run SELECT order_id, status, amount FROM orders WHERE status IN ('Completed', 'Pending');", result: 'Cleanly retrieves both Completed and Pending rows.' }
      ]
    },
    L8: {
      extraConcept: '`LIKE` unlocks pattern matching inside messy text columns using two wildcards: `%` matches zero or more characters of any length, while `_` matches exactly ONE single character. Combine `LIKE` with `ORDER BY col1 ASC, col2 DESC` to sort results cleanly — for instance sorting alphabetically by course first, and highest revenue first inside each course!',
      workedExample: {
        title: 'Searching All Excel Tracks & Ranking by Name',
        scenario: 'Your catalog has "Excel for Beginners", "Excel Advanced", and "Executive Excel Dashboard" — pull all of them in one query.',
        walkthrough: "SELECT id, name, course\nFROM students\nWHERE course LIKE '%Excel%'\nORDER BY course ASC, name ASC;",
        result: 'The `%Excel%` wildcard catches every track containing the word "Excel" anywhere in its title, neatly alphabetized.'
      },
      extraSteps: [
        { title: 'Run Wildcard Pattern Search in Module 2 Lab', detail: "Run SELECT name, email, course FROM students WHERE course LIKE '%Excel%';", result: 'Matches every student enrolled in any Excel track.' },
        { title: 'Test Multi-Column Sorting', detail: 'Add ORDER BY course ASC, name DESC; and click Run Query.', result: 'Groups identical courses alphabetically while sorting student names Z->A inside each course.' }
      ]
    },
    L9: {
      extraConcept: 'Pay close attention to the difference between `COUNT(*)` and `COUNT(column)`: `COUNT(*)` counts every row including blanks, whereas `COUNT(column)` silently skips `NULL` values — making `COUNT(*) - COUNT(email)` a clean one-line missing-data audit. Whenever leadership asks for headline totals, revenue averages, or transaction counts, SQL aggregate functions give you exact figures straight from the database without exporting massive tables into Excel.',
      workedExample: {
        title: 'One-Query Executive KPI Summary on Orders',
        scenario: 'Your CFO asks for Total Orders, Total Cash Collected, Average Ticket Size, Smallest Order, and Largest Order.',
        walkthrough: "SELECT\n  COUNT(*) AS total_orders,\n  SUM(amount) AS total_revenue,\n  AVG(amount) AS avg_order,\n  MIN(amount) AS min_order,\n  MAX(amount) AS max_order\nFROM orders\nWHERE status = 'Completed';",
        result: 'Returns 1 clean KPI summary row containing all 5 headline metrics calculated directly from the database.'
      },
      extraSteps: [
        { title: 'Switch to Module 3 Aggregations Lab', detail: 'Click View How It Looks (Module 3 Lab) to open the Aggregation starter workspace.', result: 'Lab pre-loads real aggregate functions over the Greach database.' },
        { title: 'Run the 5-Metric Summary Query', detail: "Execute SELECT COUNT(*) AS orders, SUM(amount) AS revenue, AVG(amount) AS avg_amt FROM orders WHERE status = 'Completed';", result: 'All 3 headline numbers appear in one clean summary row.' },
        { title: 'Check MIN and MAX Extremes', detail: 'Add MIN(amount) AS lowest, MAX(amount) AS highest to your SELECT list and re-run.', result: 'Immediately reveals the full price range of completed transactions.' }
      ]
    },
    L10: {
      extraConcept: '`GROUP BY` is SQL\'s version of an Excel PivotTable! It sorts your rows into buckets (for example, one bucket per `status` or one bucket per `course_id`) and runs `COUNT`/`SUM`/`AVG` independently inside each bucket. The golden rule every SQL developer memorizes: every non-aggregated column sitting in your `SELECT` clause MUST also appear in `GROUP BY`.',
      workedExample: {
        title: 'Revenue & Order Count Broken Down by Payment Status',
        scenario: 'See how much money is Completed vs. Pending vs. Refunded in one shot.',
        walkthrough: 'SELECT status, COUNT(*) AS order_count, SUM(amount) AS total_ngn\nFROM orders\nGROUP BY status\nORDER BY total_ngn DESC;',
        result: 'Produces one clean summary row per status — showing collected revenue vs. pending pipeline immediately.'
      },
      extraSteps: [
        { title: 'Group Orders by Payment Status', detail: 'In Module 3 Lab, run SELECT status, COUNT(*) AS orders, SUM(amount) AS total FROM orders GROUP BY status;', result: 'Each unique status gets its own bucketed count and revenue total.' },
        { title: 'Group Students by Course', detail: 'Run SELECT course, COUNT(*) AS student_count FROM students GROUP BY course ORDER BY student_count DESC;', result: 'Instant enrollment leaderboard ranked most popular course first.' }
      ]
    },
    L11: {
      extraConcept: 'Why does SQL have BOTH `WHERE` and `HAVING`? Because of execution order! `WHERE` filters individual raw rows BEFORE buckets are formed (for example, keep only `status = \'Completed\'`). `HAVING` filters whole buckets AFTER `GROUP BY` has calculated their totals (for example, keep only courses whose `SUM(amount) > 30000`). Trying to put `SUM(amount) > 30000` inside `WHERE` always throws a SQL syntax error!',
      workedExample: {
        title: 'Using WHERE and HAVING Together in One Clean Query',
        scenario: 'Find ONLY Completed orders, group them by course_id, and display ONLY courses that earned over ₦20,000.',
        walkthrough: "SELECT course_id, COUNT(*) AS paid_orders, SUM(amount) AS revenue\nFROM orders\nWHERE status = 'Completed'\nGROUP BY course_id\nHAVING SUM(amount) > 20000\nORDER BY revenue DESC;",
        result: 'WHERE strips Pending/Refunded rows first -> GROUP BY sums per course -> HAVING keeps only top-earning tracks above ₦20k.'
      },
      extraSteps: [
        { title: 'Run a GROUP BY + HAVING Query in Module 3 Lab', detail: "Run SELECT course_id, SUM(amount) AS rev FROM orders WHERE status = 'Completed' GROUP BY course_id HAVING SUM(amount) > 15000;", result: 'Only courses exceeding the ₦15,000 revenue threshold appear.' },
        { title: 'Test Raising the Threshold', detail: 'Change 15000 to 40000 in HAVING and re-run to watch lower-revenue buckets filter out cleanly.', result: 'Confirms HAVING operates directly on aggregated group totals.' },
        { title: 'Download Module 3 Script (.sql)', detail: 'Download SQL_M3_Aggregations_GROUP_BY_HAVING_Lab.sql to practice additional GROUP BY + HAVING scenarios locally.', result: 'Saved locally for offline review in SQLite/PostgreSQL.' }
      ]
    },
    L12: {
      extraConcept: 'Business analysts rarely just report raw columns — they compute new derived KPIs on the fly inside `SELECT`, such as Profit Margin %, Discounted Net Price, or Revenue Per Student! Pair `ROUND(value, 2)` with `COUNT(DISTINCT student_id)` so you report exact, executive-ready decimals without double-counting repeat buyers.',
      workedExample: {
        title: 'Computing 10% Platform Fee & Net Payout Per Course',
        scenario: 'After a 10% payment gateway & platform fee, what is Greach\'s net revenue per course?',
        walkthrough: "SELECT\n  course_id,\n  COUNT(DISTINCT student_id) AS unique_buyers,\n  SUM(amount) AS gross_rev,\n  ROUND(SUM(amount) * 0.90, 2) AS net_rev\nFROM orders\nWHERE status = 'Completed'\nGROUP BY course_id;",
        result: 'Displays unique customer count, gross cash, and net revenue rounded cleanly to 2 decimal places.'
      },
      extraSteps: [
        { title: 'Calculate Rounded Averages in Module 3 Lab', detail: "Run SELECT course_id, ROUND(AVG(amount), 2) AS avg_ticket FROM orders WHERE status = 'Completed' GROUP BY course_id;", result: 'Average order ticket prints cleanly without long trailing decimals.' },
        { title: 'Compute Net Revenue (90%)', detail: 'Add ROUND(SUM(amount) * 0.90, 2) AS net_revenue to the query and run.', result: 'Derived financial metric computes dynamically on every row.' },
        { title: 'Count Unique Buyers with COUNT(DISTINCT ...)', detail: 'Add COUNT(DISTINCT student_id) AS unique_students so repeat buyers are counted once per track.', result: 'Accurate unique customer count alongside total orders.' }
      ]
    },
    L13: {
      extraConcept: 'A Foreign Key is the invisible thread connecting two separate tables — just like an Order Receipt referencing a Customer ID. `INNER JOIN` matches rows from Table A and Table B ONLY where the key exists in BOTH tables. If an order has `student_id = 5` and Student #5 exists in `students`, they snap together into one combined row; unmatched rows are excluded.',
      workedExample: {
        title: 'Joining Orders with Student Names via INNER JOIN',
        scenario: 'The `orders` table only stores `student_id` (1, 2, 3), not student names — attach each student\'s real name to their payment.',
        walkthrough: 'SELECT o.order_id, s.name AS student_name, o.amount, o.status\nFROM orders o\nINNER JOIN students s ON o.student_id = s.id\nORDER BY o.amount DESC;',
        result: 'Produces a readable finance ledger showing Student Name right beside Order ID and Naira Amount.'
      },
      extraSteps: [
        { title: 'Open Module 4 Relational JOINs Lab', detail: 'Click View How It Looks (Module 4 Lab) and inspect the pre-loaded INNER JOIN query.', result: 'See how table aliases `o` and `s` keep the query compact and readable.' },
        { title: 'Run and Verify Matched Rows', detail: 'Click Run Query and verify every returned row displays both Student Name (from students) and Order Amount (from orders).', result: 'Two separate relational tables combined cleanly into one unified report.' },
        { title: 'Inspect the Relational Workbook Locally', detail: 'Download SQL_Greach_Database_Tables.xlsx from Resources to see how `students.id` maps directly to `orders.student_id`.', result: 'Visual clarity on Primary Key -> Foreign Key links.' }
      ]
    },
    L14: {
      extraConcept: 'When should you choose `LEFT JOIN` over `INNER JOIN`? Whenever keeping EVERY record from your main (left) table matters — even those with ZERO matches! For example, listing all courses with their sales using `INNER JOIN` silently hides brand-new courses that have 0 orders so far, whereas `courses LEFT JOIN orders` keeps every course and shows `0` sales — letting marketing spot underperforming products immediately!',
      workedExample: {
        title: 'Finding Students Who Have NEVER Placed an Order',
        scenario: 'Marketing wants a follow-up list of registered leads who have zero rows in the `orders` table.',
        walkthrough: 'SELECT s.id, s.name, s.email\nFROM students s\nLEFT JOIN orders o ON s.id = o.student_id\nWHERE o.order_id IS NULL;',
        result: 'LEFT JOIN keeps every student; unmatched students get NULL in `o.order_id`, and `WHERE o.order_id IS NULL` isolates your exact unpaid follow-up list!'
      },
      extraSteps: [
        { title: 'Run a LEFT JOIN Across Courses and Orders', detail: 'In Module 4 Lab, run SELECT c.name, COUNT(o.order_id) AS orders FROM courses c LEFT JOIN orders o ON c.course_id = o.course_id GROUP BY c.name;', result: 'Every single course in the catalog appears, even if its order count is 0.' },
        { title: 'Spot Unmatched Rows with IS NULL', detail: 'Test SELECT s.name, o.order_id FROM students s LEFT JOIN orders o ON s.id = o.student_id WHERE o.order_id IS NULL;', result: 'Isolates records on the left side with zero matching child rows.' }
      ]
    },
    L15: {
      extraConcept: 'In real corporate analytics, you rarely join just two tables — you chain 3 or 4 tables together in one query (`orders` -> `students` -> `courses`)! Always use short, intuitive 1- or 2-letter table aliases (`o`, `s`, `c`) and prefix EVERY column name (`o.amount`, `s.name`, `c.name`) so SQL never complains about "ambiguous column name: name" when two tables share a column name.',
      workedExample: {
        title: '3-Table Master Receipt Report (Orders + Students + Courses)',
        scenario: 'Generate a single report showing Student Name, Course Title, Payment Status, and Amount Paid.',
        walkthrough: 'SELECT o.order_id, s.name AS student_name, c.name AS course_title, o.amount, o.status\nFROM orders o\nINNER JOIN students s ON o.student_id = s.id\nINNER JOIN courses c ON o.course_id = c.course_id\nORDER BY o.amount DESC;',
        result: 'Stitches 3 separate tables into one executive sales ledger with zero ambiguity.'
      },
      extraSteps: [
        { title: 'Run the 3-Table JOIN in Module 4 Lab', detail: 'Paste or load the 3-table query joining `orders o`, `students s`, and `courses c` and click Run Query.', result: 'Student Name, Course Title, and Order Amount display together cleanly.' },
        { title: 'Aggregate Across the 3-Table Join', detail: 'Group by `c.name` with `SUM(o.amount)` to calculate total revenue per course title.', result: 'You have just written a real production BI reporting query!' },
        { title: 'Download Module 4 SQL Script', detail: 'Download SQL_M4_Relational_JOINs_Lab.sql to practice multi-table joins on your own computer.', result: 'Ready for offline SQLite / PostgreSQL practice.' }
      ]
    },
    L16: {
      extraConcept: 'One of the trickiest rules in SQL is `NULL`: `NULL` does NOT mean zero (`0`) and does NOT mean empty text (`""`) — it means UNKNOWN! Therefore `NULL = NULL` evaluates to UNKNOWN (not True!), and `1000 + NULL` turns into `NULL`! Always test blanks with `IS NULL` / `IS NOT NULL`, and wrap nullable numeric columns in `COALESCE(col, 0)` before adding or displaying them.',
      workedExample: {
        title: 'Preventing NULL Math Destruction with COALESCE',
        scenario: 'A LEFT JOIN returns a course with no orders (`SUM(o.amount)` is `NULL`), and you want clean `0` in your executive table.',
        walkthrough: 'SELECT c.name AS course_name, COALESCE(SUM(o.amount), 0) AS total_revenue\nFROM courses c\nLEFT JOIN orders o ON c.course_id = o.course_id\nGROUP BY c.name;',
        result: 'Any NULL total automatically becomes `0`, keeping downstream Excel charts and ratios error-free.'
      },
      extraSteps: [
        { title: 'Wrap LEFT JOIN Sums with COALESCE(..., 0)', detail: 'In Module 4 Lab, run SELECT c.name, COALESCE(SUM(o.amount), 0) AS rev FROM courses c LEFT JOIN orders o ON c.course_id = o.course_id GROUP BY c.name;', result: 'Zero-order courses display clean 0 instead of blank/NULL.' },
        { title: 'Test IS NULL vs = NULL', detail: 'Run WHERE o.order_id IS NULL on a LEFT JOIN and verify it works cleanly (unlike = NULL which returns 0 rows).', result: 'Locks in the #1 NULL safety rule in SQL.' },
        { title: 'Use COALESCE for Fallback Text Labels', detail: "Try COALESCE(s.cohort, 'Unassigned') to guarantee no missing text badges ever reach a dashboard.", result: 'Clean, defensive reporting output.' }
      ]
    },
    L17: {
      extraConcept: '`CASE WHEN ... THEN ... ELSE ... END` is SQL\'s equivalent of Excel\'s `IF()` / `IFS()` formula — letting you create customer segments ("VIP", "Standard", "Starter"), flag overdue invoices, or bucket ages directly inside your query! Even better, placing `CASE WHEN` inside `SUM(...)` lets you build side-by-side pivot columns (Completed Revenue vs. Pending Revenue) in a single query.',
      workedExample: {
        title: 'Classifying Orders into 3 Revenue Tiers with CASE WHEN',
        scenario: 'Label orders ≥ ₦20,000 as "Premium", ₦10,000–₦19,999 as "Standard", and under ₦10,000 as "Entry".',
        walkthrough: "SELECT order_id, amount,\n  CASE\n    WHEN amount >= 20000 THEN 'Premium'\n    WHEN amount >= 10000 THEN 'Standard'\n    ELSE 'Entry'\n  END AS deal_tier\nFROM orders;",
        result: 'SQL evaluates conditions top-to-bottom, stops at the first True branch, and tags every order cleanly.'
      },
      extraSteps: [
        { title: 'Run CASE WHEN Segmentation in Module 5 Lab', detail: 'Switch to View How It Looks (Module 5 Lab) and execute the deal-tier CASE WHEN query.', result: 'Every order gets a clean Premium, Standard, or Entry tier label.' },
        { title: 'Use Conditional Aggregation SUM(CASE WHEN ...)', detail: "Run SUM(CASE WHEN status = 'Completed' THEN amount ELSE 0 END) AS cash_in FROM orders;", result: 'Isolates realized cash cleanly inside an aggregate query.' },
        { title: 'Always Include an ELSE Fallback', detail: "Verify your CASE block ends with ELSE 'Other' END so unexpected values never turn into NULL.", result: 'Zero uncategorized blanks.' }
      ]
    },
    L18: {
      extraConcept: 'A Subquery is simply a query nested inside parentheses `(SELECT ...)` inside another query! Analysts use scalar subqueries in `WHERE` to compare every row against a live database benchmark — such as finding every order priced ABOVE the company\'s current average order value without ever hard-coding a static Naira number that goes stale next month.',
      workedExample: {
        title: 'Finding All Orders Strictly Above Company Average',
        scenario: 'Pull every order whose `amount` exceeds the live `AVG(amount)` across all orders.',
        walkthrough: 'SELECT order_id, student_id, amount\nFROM orders\nWHERE amount > (SELECT AVG(amount) FROM orders)\nORDER BY amount DESC;',
        result: 'The inner query computes the live average first, then the outer query returns only above-average high-value orders.'
      },
      extraSteps: [
        { title: 'Run the Above-Average Subquery in Module 5 Lab', detail: 'Execute SELECT order_id, amount FROM orders WHERE amount > (SELECT AVG(amount) FROM orders);', result: 'Returns only orders strictly higher than the dataset mean.' },
        { title: 'Compare Against the Inner Query Directly', detail: 'Run SELECT AVG(amount) FROM orders; by itself to confirm every row from Step 1 truly exceeds that benchmark.', result: 'Proves the dynamic comparison is 100% exact.' },
        { title: 'Download Module 5 Script (.sql)', detail: 'Download SQL_M5_CASE_Subqueries_CTEs_Lab.sql to practice nested queries locally.', result: 'Ready for offline SQLite / PostgreSQL practice.' }
      ]
    },
    L19: {
      extraConcept: 'Deeply nested subqueries inside subqueries quickly become unreadable spaghetti! Common Table Expressions (`WITH cte_name AS (SELECT ...)`) fix that by letting you name each logical step cleanly at the top of your query — turning complex 50-line analytics into readable step-1 -> step-2 -> step-3 pipelines that any teammate can understand in seconds.',
      workedExample: {
        title: 'Two-Step CTE: Course Totals -> Top Performers Only',
        scenario: 'First calculate each course\'s Completed revenue, then query that temporary table to show only tracks above ₦15,000.',
        walkthrough: "WITH course_totals AS (\n  SELECT course_id, COUNT(*) AS orders, SUM(amount) AS rev\n  FROM orders WHERE status = 'Completed'\n  GROUP BY course_id\n)\nSELECT c.name, ct.orders, ct.rev\nFROM course_totals ct\nJOIN courses c ON ct.course_id = c.course_id\nWHERE ct.rev > 15000;",
        result: 'Reads cleanly top-to-bottom like a recipe instead of backwards inside-out nested parentheses.'
      },
      extraSteps: [
        { title: 'Run the CTE Pipeline in Module 5 Lab', detail: 'Execute the WITH course_totals AS (...) query in Module 5 Lab.', result: 'Returns clean aggregated course revenue filtered by your outer WHERE.' },
        { title: 'Inspect Step 1 Independently', detail: 'Highlight/copy just the inner SELECT inside WITH and run it alone to verify intermediate numbers.', result: 'Debugging step-by-step is effortless with CTEs.' },
        { title: 'Adapt the CTE Filter Threshold', detail: 'Change WHERE ct.rev > 15000 to > 25000 and re-run to filter top-tier tracks.', result: 'Clean, modular SQL ready for enterprise code reviews.' }
      ]
    },
    L20: {
      extraConcept: 'Real-world data is messy: names arrive with extra spaces or inconsistent capitalization (`"  amaka "`), and dates need grouping by Year-Month (`2026-04`). SQL string functions (`UPPER`, `LOWER`, `TRIM`, `LENGTH`, `SUBSTR`) and date extractors (`SUBSTR(date, 1, 7)` or `DATE_TRUNC`) let you standardize dirty records directly in your query before exporting to Excel or Power BI.',
      workedExample: {
        title: 'Standardizing Emails & Grouping Orders by Month',
        scenario: 'Normalize student emails to lowercase and extract YYYY-MM from ISO order dates for monthly reporting.',
        walkthrough: "SELECT LOWER(TRIM(email)) AS clean_email, UPPER(cohort) AS cohort_code\nFROM students\nLIMIT 5;",
        result: 'Guarantees clean matching keys and uniform formatting across dashboards and email lists.'
      },
      extraSteps: [
        { title: 'Run String Cleaning Functions in Module 5 Lab', detail: 'Run SELECT UPPER(name) AS caps_name, LOWER(email) AS clean_email FROM students LIMIT 6;', result: 'Names appear cleanly uppercase and emails strictly lowercase.' },
        { title: 'Measure Text Lengths with LENGTH()', detail: 'Add LENGTH(name) AS name_len to spot unusually short or corrupted entries.', result: 'Quick text-quality audit in 1 line of SQL.' }
      ]
    },
    L21: {
      extraConcept: '`GROUP BY` collapses your rows down to 1 row per group — but what if you want to keep EVERY individual order row AND ALSO show its rank (`1, 2, 3`) or running cumulative revenue right next to it? Window Functions (`ROW_NUMBER()`, `RANK()`, `SUM() OVER (...)`) do exactly that: they compute rankings, moving averages, and % of total across a "window" of rows WITHOUT collapsing the detail rows!',
      workedExample: {
        title: 'Ranking Orders Within Each Course (PostgreSQL / SQLite 3.25+)',
        scenario: 'Find the #1 and #2 largest orders inside every course track simultaneously.',
        walkthrough: 'SELECT course_id, order_id, amount,\n  RANK() OVER (PARTITION BY course_id ORDER BY amount DESC) AS course_rank\nFROM orders;',
        result: 'PARTITION BY resets the ranking back to 1 for each new course — answering "Top-N per category" questions that plain GROUP BY cannot!'
      },
      extraSteps: [
        { title: 'Study the PARTITION BY + ORDER BY Pattern', detail: 'Trace how PARTITION BY splits rows into mini-windows while ORDER BY defines the ranking order inside each window.', result: 'Clear mental model of how Window Functions differ from GROUP BY.' },
        { title: 'Compare ROW_NUMBER() vs RANK() vs DENSE_RANK()', detail: 'On tied scores [100, 100, 90]: ROW_NUMBER gives 1,2,3; RANK gives 1,1,3; DENSE_RANK gives 1,1,2.', result: 'Know exactly which tie-breaker to pick in SQL interviews.' },
        { title: 'Practice Window Functions Locally in DB Browser for SQLite', detail: 'Download SQL_M6_Executive_Capstone_Audit.sql and run RANK() OVER (...) on your local SQLite 3.25+ / PostgreSQL database.', result: 'Hands-on mastery of senior-level analytical SQL.' }
      ]
    },
    L22: {
      extraConcept: 'Every time you save a complicated 5-table revenue query as a SQL `VIEW` (`CREATE VIEW v_executive_revenue AS SELECT ...`), you give your whole company a clean, pre-verified "virtual table"! Analysts and Power BI dashboards simply query `SELECT * FROM v_executive_revenue` instead of rewriting complex joins and risking conflicting numbers across departments.',
      workedExample: {
        title: 'Publishing a Reusable Executive Revenue View',
        scenario: 'Finance, Marketing, and Operations all need the exact same definition of "Collected Course Revenue".',
        walkthrough: "CREATE VIEW v_course_revenue AS\nSELECT c.name AS course_name, SUM(o.amount) AS collected_rev\nFROM courses c\nLEFT JOIN orders o ON c.course_id = o.course_id AND o.status = 'Completed'\nGROUP BY c.name;",
        result: 'Now any stakeholder runs `SELECT * FROM v_course_revenue;` — one single source of truth that always stays live.'
      },
      extraSteps: [
        { title: 'Run the Underlying View SELECT in Module 6 Lab', detail: 'Test the exact SELECT statement inside Module 6 Live Lab to verify every column and total is spotless before wrapping it in CREATE VIEW.', result: 'Verified single source of truth.' },
        { title: 'Remember Views Store Logic, Not Duplicate Data', detail: 'Because a standard View stores only the query definition, whenever a new order arrives, querying the View automatically includes it.', result: 'Zero stale copies of your data.' },
        { title: 'Create a View Locally in SQLite / PostgreSQL', detail: 'Open DB Browser for SQLite (Practice Tools -> My PC) and run CREATE VIEW v_course_revenue AS ... to see it appear under the Views tree.', result: 'Reusable virtual table ready for BI tools.' }
      ]
    },
    L23: {
      extraConcept: 'When a table grows from 100 rows to 50 million rows, a poorly written query can freeze the server for 5 minutes! Database Indexes work exactly like the alphabetical index at the back of a textbook: instead of reading all 800 pages one by one (a Full Table Scan), the database jumps straight to the exact row in milliseconds. Always filter early with `WHERE`, avoid wrapping indexed columns in functions (`WHERE YEAR(dt)=2026`), and index Foreign Keys.',
      workedExample: {
        title: 'Speeding Up a Slow Join with a Foreign Key Index',
        scenario: 'Joining 2,000,000 rows in `orders` to `students` takes 14 seconds because `orders.student_id` is unindexed.',
        walkthrough: '1. Create Index: CREATE INDEX idx_orders_student_id ON orders(student_id);\n2. Select only needed columns (never SELECT *).\n3. Filter by status/date first so fewer rows enter the join.',
        result: 'Query time drops from 14,000 ms down to under 15 ms — a nearly 1,000× speedup!'
      },
      extraSteps: [
        { title: 'Compare Indexed vs Full-Scan Thinking Locally', detail: 'In DB Browser for SQLite (Practice Tools -> My PC), run EXPLAIN QUERY PLAN SELECT * FROM orders WHERE student_id = 1; before and after creating an index on student_id.', result: 'Notice SQLite switches from SCAN orders to SEARCH orders USING INDEX.' }
      ]
    },
    L24: {
      extraConcept: 'A standout SQL portfolio project answers real business questions cleanly from start to finish: (1) Revenue & enrollment by course (keeping 0-sale courses via `LEFT JOIN`), (2) High-value customer segmentation (`CASE WHEN`), (3) Above-average order audit (Subquery or CTE), and (4) Clear executive recommendations summarizing what leadership should double down on or fix.',
      workedExample: {
        title: 'Reading Your Flagship Executive Course Revenue Output',
        scenario: 'Your Capstone query combines `courses LEFT JOIN orders` with `COUNT(o.order_id)` and `SUM(CASE WHEN o.status=\'Completed\' THEN o.amount ELSE 0 END)`.',
        walkthrough: '• Every course appears cleanly in one row.\n• Total Enrollments counts all signups while Collected Revenue sums strictly settled cash (never inflating revenue with Pending or Refunded rows!).',
        result: 'Comparing Total Enrollments vs. Collected Revenue immediately exposes which tracks have pending unpaid invoices ready for follow-up.'
      }
    }
  };

  CURRICULUM.forEach(function (mod) {
    (mod.lessons || []).forEach(function (les) {
      var extra = SQL_DEEP_ENRICHMENT[les.id];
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

  window.GreachSqlCurriculum = {
    MODULE_META: MODULE_META,
    MODULE_TOURS: MODULE_TOURS,
    CURRICULUM: CURRICULUM
  };
})();
