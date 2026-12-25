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


  // === HUMANIZED GRANULAR DEPTH & 4-QUESTION QUIZ ENRICHMENT ===
  const SQL_ENRICHMENT = {
  "L1": {
    "zeroAssumption": "Never written a single line of code before? Welcome! SQL (pronounced 'sequel' or 'S-Q-L') is literally asking questions in clear everyday language — like `SELECT name, city FROM students;` — to pull exact answers out of company databases holding millions of rows where Excel would freeze.",
    "extraConcept": "Picture a hospital or bank with 8 million customer transactions. Excel tops out at 1,048,576 rows and slows to a crawl long before that! A **Relational Database** stores those millions of records across clean, connected tables (`students`, `orders`, `courses`) on a secure server.\n\nInstead of manually opening a file and scrolling with a mouse, you write a short **SQL Query** (a polite request to the database). Notice SQL is **declarative**: you describe *what* answer you want (`SELECT name FROM students WHERE city = 'Lagos';`), and the database engine figures out the fastest way to fetch it in milliseconds — without ever modifying the raw data!",
    "workedExample": {
      "title": "Amaka Pulls 45,000 Paid Orders in 0.04 Seconds Instead of Freezing Excel",
      "scenario": "Amaka started her first analytics job at an online retail platform in Lagos. Every morning she used to ask an engineer to export 450,000 rows to CSV, wait 20 minutes, and watch Excel freeze trying to open it.",
      "walkthrough": "On Day 3, Amaka got read-only SQL access and wrote a 3-line query (`SELECT order_id, amount FROM orders WHERE status = 'Paid';`) directly against the database.",
      "result": "Her exact paid-order extract returned in 40 milliseconds — completely removing her dependency on engineers and saving 2 hours every single morning."
    },
    "extraQuizzes": [
      {
        "q": "Why do growing businesses store transactions in a Relational Database (SQL) rather than keeping everything inside one Microsoft Excel workbook?",
        "options": [
          "Databases safely handle millions of rows, multiple simultaneous users, strict data integrity rules, and millisecond queries without crashing",
          "Excel cannot add numbers together",
          "SQL databases automatically paint charts in 3D",
          "SQL works without electricity"
        ],
        "correctIndex": 0,
        "explanation": "Excel is unbeatable for flexible modeling and quick dashboards, while SQL databases scale reliably to millions of concurrent records."
      },
      {
        "q": "When you run a `SELECT` query in SQL, does it delete or permanently edit the rows stored in the company's database?",
        "options": [
          "No — `SELECT` is 100% read-only; it simply fetches a clean copy of the answer you asked for",
          "Yes, every `SELECT` deletes the rows after displaying them",
          "Yes, it permanently re-sorts the original server hard drive",
          "Only if you forget a semicolon"
        ],
        "correctIndex": 0,
        "explanation": "Analysts safely explore production databases with `SELECT` queries because reading never alters stored records."
      },
      {
        "q": "Why do senior SQL analysts avoid typing `SELECT *` inside recurring production reports?",
        "options": [
          "Listing explicit column names (`SELECT name, email, amount`) keeps queries fast, reduces network waste, and prevents reports from breaking if new columns are added later",
          "Because `*` only returns 5 columns",
          "Because `SELECT *` deletes all columns",
          "SQL forbids `*` in all queries"
        ],
        "correctIndex": 0,
        "explanation": "`SELECT *` is handy for quick 5-second table peeks (with `LIMIT 10`), but explicit column lists belong in real reports."
      }
    ]
  },
  "L2": {
    "zeroAssumption": "Think of a **Database Schema** like a clean filing cabinet, **Tables** like individual folders (`students`, `orders`, `courses`), and a **Primary Key (PK)** like a unique National Identity Number (`student_id`) so two people named 'John Musa' can NEVER get mixed up!",
    "extraConcept": "Every professional database table obeys two ironclad Primary Key rules: (1) **UNIQUE** — no two rows can ever share the exact same `student_id`, and (2) **NOT NULL** — no row can be blank or missing its ID.\n\nWhy never use a person's Name or Email as a Primary Key? Because two different customers can easily be named 'Blessing Okafor', and customers change their email addresses when they switch jobs! A clean, permanent surrogate ID like `STU-1001` or `1001` never changes and anchors every order, certificate, and support ticket cleanly to the exact right human being.",
    "workedExample": {
      "title": "Rotimi Prevents a Billing Mix-Up Between Two Customers Named 'Ibrahim Bello'",
      "scenario": "A small clinic stored patient visits using only `Full_Name`. When a second 'Ibrahim Bello' registered, the billing system accidentally merged both men's lab bills together.",
      "walkthrough": "Rotimi designed a proper relational `patients` table with `patient_id INTEGER PRIMARY KEY` (`1001` vs `1002`), ensuring every visit referenced the unique numeric ID instead of a text name.",
      "result": "Zero patient billing mix-ups ever occurred again, even when three more customers shared identical surnames."
    },
    "extraQuizzes": [
      {
        "q": "What two strict rules MUST every **Primary Key (PK)** column obey in a relational database?",
        "options": [
          "Every value must be strictly UNIQUE (no duplicates) and NOT NULL (never blank)",
          "Values must always be text words longer than 20 letters",
          "Values must change every Monday",
          "At least half the rows must be NULL"
        ],
        "correctIndex": 0,
        "explanation": "Uniqueness and non-nullability guarantee that every single row in a table can be pinpointed with 100% certainty."
      },
      {
        "q": "Why is `full_name` a TERRIBLE choice for a table's Primary Key?",
        "options": [
          "Multiple real people share the exact same name, and people legally change their names (e.g. after marriage)",
          "SQL cannot store letters",
          "Names are always numeric",
          "Names sort alphabetically"
        ],
        "correctIndex": 0,
        "explanation": "Good Primary Keys are immutable and guaranteed unique — like `student_id` or `order_id`."
      },
      {
        "q": "In relational database terminology, what is a **Row** (also called a Record or Tuple) vs a **Column** (also called a Field or Attribute)?",
        "options": [
          "A Row represents ONE single entity instance (e.g. one student or one order); a Column represents ONE attribute measured across all rows (e.g. `city` or `amount`)",
          "A Row is always a formula; a Column is always a chart",
          "Rows and Columns mean the exact same thing",
          "Columns hold individual people while Rows hold headings"
        ],
        "correctIndex": 0,
        "explanation": "Understanding rows (observations) vs columns (attributes) is the foundation of every SQL query."
      }
    ]
  },
  "L3": {
    "zeroAssumption": "Just like you wouldn't pour soup into a paper envelope, a database assigns every column a strict **Data Type** (`INTEGER`, `NUMERIC`, `TEXT`, `DATE`, `BOOLEAN`) so you can never accidentally type `'twenty thousand'` inside a `fee` column and crash financial totals!",
    "extraConcept": "Knowing SQL Data Types saves you from silent analytical bugs:\n- **`TEXT` / `VARCHAR`**: Words, cities, names, AND phone numbers (`'0803...'` — ALWAYS store phone numbers and zip codes as TEXT so the leading zero isn't wiped out!).\n- **`INTEGER` (`INT`)**: Whole numbers with no decimals (quantity, age, IDs).\n- **`NUMERIC` / `DECIMAL(12,2)`**: Exact money amounts — ALWAYS prefer `DECIMAL`/`NUMERIC` over `FLOAT` for Naira or Dollar financials so binary floating-point rounding never drops ₦0.01!\n- **`DATE` (`'YYYY-MM-DD'`)**: ISO dates sort cleanly both chronologically AND alphabetically!\n- **`BOOLEAN`**: Pure `TRUE` / `FALSE` flags.",
    "workedExample": {
      "title": "Efe Fixes Broken Revenue Sorting Caused by Storing Amounts as TEXT",
      "scenario": "Efe sorted an exported payments table `ORDER BY amount DESC`, and mysteriously `'9500'` showed up ABOVE `'120000'`!",
      "walkthrough": "Efe checked the column data type and discovered `amount` had been imported as `TEXT` instead of `NUMERIC` — so SQL sorted alphabetically (`'9'` comes after `'1'`)! Using `CAST(amount AS NUMERIC)` fixed both sorting and `SUM()` immediately.",
      "result": "Checking data types first became Efe's automatic Day-1 habit on every new database table."
    },
    "extraQuizzes": [
      {
        "q": "Why should a Nigerian phone number like `'08031234567'` be stored as `TEXT` / `VARCHAR` instead of `INTEGER`?",
        "options": [
          "Storing it as an `INTEGER` strips off the leading `0` (turning it into `8031234567`), and you never do arithmetic like adding two phone numbers together",
          "Because `INTEGER` cannot hold digits",
          "Because `TEXT` sorts faster than numbers",
          "SQL forbids 11-digit numbers"
        ],
        "correctIndex": 0,
        "explanation": "Rule of thumb: only store values as numeric types if math (SUM, AVG) makes logical sense on them."
      },
      {
        "q": "Which SQL date format sorts identically in BOTH chronological order AND alphabetical order across every global database?",
        "options": [
          "ISO-8601 format: `'YYYY-MM-DD'` (e.g. `'2026-03-14'`)",
          "`'14/03/2026'`",
          "`'March 14, 2026'`",
          "`'03-14-26'`"
        ],
        "correctIndex": 0,
        "explanation": "`'YYYY-MM-DD'` eliminates US (`MM/DD`) vs UK/Nigeria (`DD/MM`) date ambiguity forever."
      },
      {
        "q": "Why do financial databases store currency columns as `DECIMAL(12,2)` or `NUMERIC` rather than `FLOAT`?",
        "options": [
          "`DECIMAL`/`NUMERIC` stores exact base-10 kobo/cents without binary floating-point rounding drift (e.g., `0.1 + 0.2 = 0.30000000000000004`)",
          "`FLOAT` only stores whole numbers",
          "`DECIMAL` automatically converts Naira to Pounds",
          "`FLOAT` cannot be summed"
        ],
        "correctIndex": 0,
        "explanation": "Exact decimal arithmetic ensures accounting ledgers balance to the exact kobo/cent."
      }
    ]
  },
  "L4": {
    "zeroAssumption": "Why doesn't a company shove customer address, course description, and invoice price into one gigantic messy table? Because if a student buys 5 courses and later moves house, you'd have to fix their address in 5 places! **Foreign Keys** keep each topic in its own clean table and link them with IDs.",
    "extraConcept": "Look at how cleanly our Greach Academy database connects:\n- `students` holds each person ONCE (`student_id` = Primary Key).\n- `courses` holds each course ONCE (`course_id` = Primary Key).\n- `orders` holds each payment (`order_id` = Primary Key) and points back using TWO **Foreign Keys (`FK`)**: `student_id` (linking to `students`) and `course_id` (linking to `courses`)!\n\nThat creates a clean **One-to-Many (1:N)** relationship: ONE student can place MANY orders, and ONE course can appear on MANY orders — zero duplicated addresses, zero conflicting prices, and **Referential Integrity** stops anyone from recording an order for a fake non-existent `student_id = 99999`!",
    "workedExample": {
      "title": "Chidi Stops Price Discrepancies Across 12,000 Orders Using Normalized Foreign Keys",
      "scenario": "A training startup stored `course_title` and `course_fee` as plain text inside every order row. Half the rows spelled `'Excel Advanced'` while others said `'Excel Adv.'` or `'excel advanced'`, splitting their revenue reports into three messy rows.",
      "walkthrough": "Chidi created a dedicated `courses` lookup table (`course_id` PK) and linked `orders.course_id` as a Foreign Key.",
      "result": "Renaming a course title once in `courses` updated every historical report cleanly, and typos became mathematically impossible."
    },
    "extraQuizzes": [
      {
        "q": "In our `orders` table, `order_id` is the Primary Key, while `student_id` points to the `students` table. What is `student_id` called inside `orders`?",
        "options": [
          "A Foreign Key (FK) — it links each order row back to its parent student row in `students`",
          "A Duplicate Key",
          "A Sorting Alias",
          "A Wildcard"
        ],
        "correctIndex": 0,
        "explanation": "A Foreign Key is a column in a child table that references the Primary Key of a parent table."
      },
      {
        "q": "Can the exact same `student_id` (for example `student_id = 101`) appear **multiple times** inside the `orders` table?",
        "options": [
          "YES! Because `student_id` is a Foreign Key in `orders` (One student can place Many orders — a 1-to-Many relationship)",
          "No, Foreign Keys can never repeat",
          "Only if you delete the student first",
          "Only on weekends"
        ],
        "correctIndex": 0,
        "explanation": "Primary Keys must be unique in their home table (`students`), while Foreign Keys naturally repeat in the Many-side table (`orders`)."
      },
      {
        "q": "What does **Referential Integrity** protect a company database from?",
        "options": [
          "'Orphan records' — preventing an order from referencing a non-existent `student_id` or deleting a student who still has linked financial orders",
          "Users typing in lowercase",
          "Slow internet connections",
          "Too many columns in a SELECT query"
        ],
        "correctIndex": 0,
        "explanation": "Referential integrity guarantees every Foreign Key link points to a real, valid parent record."
      }
    ]
  },
  "L5": {
    "zeroAssumption": "Database engineers love ugly internal column names like `amt_ngn_net` or `stu_fname`. **Aliases (`AS`)** let you rename columns right inside your query output so your manager sees crisp headings like `Revenue_NGN` and `Student_Name` — without touching the real database!",
    "extraConcept": "You can alias both **columns** (`SELECT amount AS total_paid_ngn`) and **tables** (`FROM orders AS o JOIN students AS s ON o.student_id = s.student_id`) — and table aliases become your best friend the moment you start joining 2 or 3 tables!\n\nOne crucial SQL execution rule every pro knows: SQL evaluates `WHERE` **BEFORE** `SELECT`! That means you CAN use a `SELECT` column alias inside `ORDER BY` (which runs AFTER `SELECT`), but you CANNOT use a `SELECT` alias inside `WHERE` (repeat the real expression in `WHERE` instead!).",
    "workedExample": {
      "title": "Yetunde Delivers Self-Explanatory SQL Exports Straight to the Finance Team",
      "scenario": "Yetunde exported raw query results with column headings like `SUM(o.amount)` and `COUNT(o.order_id)`. Finance kept emailing back asking what `expr_1` and `expr_2` meant.",
      "walkthrough": "Yetunde added clean `AS` aliases (`SUM(o.amount) AS gross_revenue_ngn`, `COUNT(o.order_id) AS paid_orders`) and short table aliases (`o`, `s`, `c`) across her query.",
      "result": "Her CSV exports dropped straight into Finance's monthly pack with zero manual header renaming."
    },
    "extraQuizzes": [
      {
        "q": "When you write `SELECT fee * 0.9 AS discounted_fee FROM courses;`, does it permanently rename the column inside the `courses` table?",
        "options": [
          "No — an alias ONLY labels the output column for the duration of that query result",
          "Yes, it permanently alters the database schema",
          "Yes, it deletes the original `fee` column",
          "It creates a new table on disk"
        ],
        "correctIndex": 0,
        "explanation": "Aliases are temporary display labels that make query results clean and readable without mutating the database."
      },
      {
        "q": "Why does `SELECT amount * 0.9 AS net_amt FROM orders WHERE net_amt > 10000;` throw an error in most SQL databases?",
        "options": [
          "Because SQL executes `WHERE` BEFORE `SELECT`, so the alias `net_amt` does not exist yet when `WHERE` runs!",
          "Because SQL cannot multiply by `0.9`",
          "Because aliases can never contain underscores",
          "Because `WHERE` only accepts text"
        ],
        "correctIndex": 0,
        "explanation": "Logical execution order (`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`) is one of the highest-value SQL fundamentals to master."
      },
      {
        "q": "How should you write an alias if you really want spaces in the displayed column header (though snake_case like `total_sales` is cleaner)?",
        "options": [
          "Wrap it in double quotes: `AS \"Total Sales\"`",
          "Leave it bare with spaces: `AS Total Sales`",
          "Put it inside parentheses: `AS (Total Sales)`",
          "Prefix it with `#`: `AS #Total Sales`"
        ],
        "correctIndex": 0,
        "explanation": "Unquoted spaces cause syntax errors; use snake_case (`total_sales`) or double quotes (`\"Total Sales\"`)."
      }
    ]
  },
  "L6": {
    "zeroAssumption": "You rarely want all 500,000 rows from a table! The `WHERE` clause works just like clicking a filter dropdown in Excel — it inspects each row one by one and keeps ONLY the rows that pass your test.",
    "extraConcept": "Keep three beginner gotchas in mind when writing `WHERE` filters:\n1. **Text needs single quotes**: `WHERE city = 'Lagos'` (NEVER double quotes for text literals in standard SQL — double quotes are for column identifiers!).\n2. **Numbers do NOT get quotes**: `WHERE amount >= 25000` (no commas inside numbers either!).\n3. **Testing blank/missing cells (`NULL`)**: NEVER write `WHERE email = NULL` — it returns ZERO rows because `NULL` means 'unknown', and unknown does not equal unknown! Always write `WHERE email IS NULL` or `WHERE email IS NOT NULL`!",
    "workedExample": {
      "title": "Samson Audits Unpaid Invoices Above ₦20,000 in 4 Lines of SQL",
      "scenario": "Finance needed an immediate list of every pending order worth at least ₦20,000 so customer care could send reminder calls before month-end close.",
      "walkthrough": "Samson ran `SELECT order_id, student_id, amount FROM orders WHERE status <> 'Paid' AND amount >= 20000;` — catching 19 high-value pending invoices instantly.",
      "result": "Follow-up calls recovered ₦480,000 in delayed transfers before the Friday accounting cutoff."
    },
    "extraQuizzes": [
      {
        "q": "Which SQL comparison correctly finds all orders where the `status` is NOT equal to `'Paid'`?",
        "options": [
          "`WHERE status <> 'Paid'` (or `WHERE status != 'Paid'`)",
          "`WHERE status NOT 'Paid'`",
          "`WHERE status ==! 'Paid'`",
          "`WHERE status = NOT Paid`"
        ],
        "correctIndex": 0,
        "explanation": "`<>` is the universal ANSI SQL 'not equal' operator (and `!=` is widely supported too)."
      },
      {
        "q": "You want to find all students who left their `phone` column blank (`NULL`). Which `WHERE` clause works?",
        "options": [
          "`WHERE phone IS NULL`",
          "`WHERE phone = NULL`",
          "`WHERE phone == ''`",
          "`WHERE phone = 'NULL'`"
        ],
        "correctIndex": 0,
        "explanation": "`NULL` represents an unknown/missing value, so `=` fails; you must always use `IS NULL` or `IS NOT NULL`."
      },
      {
        "q": "What is wrong with writing `WHERE amount >= 25,000` in SQL?",
        "options": [
          "Commas are syntax separators in SQL, NEVER put commas inside numeric literals — write `25000`",
          "`>=` is not a valid SQL operator",
          "`amount` must be wrapped in quotes",
          "SQL cannot compare numbers over 10,000"
        ],
        "correctIndex": 0,
        "explanation": "Raw numbers in SQL are always plain digits (with optional decimal point), e.g., `25000` or `25000.50`."
      }
    ]
  },
  "L7": {
    "zeroAssumption": "Real business questions almost always stack multiple filters: *'Show me Paid orders from Lagos OR Abuja placed between January and March.'* Combining `AND`, `OR`, `IN`, and `BETWEEN` cleanly — especially with **parentheses** — prevents the #1 silent SQL logic bug!",
    "extraConcept": "Watch out for **Operator Precedence** (`AND` binds tighter than `OR`, just like multiplication beats addition in math!):\n- **BUGGY**: `WHERE city = 'Lagos' OR city = 'Abuja' AND status = 'Paid'` -> SQL reads this as `(city = 'Lagos') OR (city = 'Abuja' AND status = 'Paid')` — leaking UNPAID Lagos orders into your finance report!\n- **SAFE**: `WHERE (city = 'Lagos' OR city = 'Abuja') AND status = 'Paid'` — or even cleaner, use **`IN`**: `WHERE city IN ('Lagos', 'Abuja') AND status = 'Paid'`!\n\nAlso remember **`BETWEEN a AND b` is INCLUSIVE** of both endpoints (`>= a AND <= b`), making date and price ranges crisp and readable.",
    "workedExample": {
      "title": "Damilola Catches an Unpaid-Order Leak Caused by Missing Parentheses Around OR",
      "scenario": "A marketing report filtered `WHERE city = 'Lagos' OR city = 'Abuja' AND status = 'Paid'`, accidentally overstating Paid Lagos revenue by ₦1.2M because unpaid Lagos orders slipped past the `AND`!",
      "walkthrough": "Damilola rewrote the filter using `WHERE city IN ('Lagos', 'Abuja') AND status = 'Paid'` — both shorter to read and completely immune to `AND`/`OR` precedence bugs.",
      "result": "Revenue reconciliation matched bank settlement statements to the exact Naira."
    },
    "extraQuizzes": [
      {
        "q": "Why is `WHERE city IN ('Lagos', 'Abuja', 'Enugu') AND status = 'Paid'` safer and cleaner than chaining three `OR` clauses?",
        "options": [
          "It is much easier to read AND prevents `AND`/`OR` precedence bugs where missing parentheses accidentally leak unpaid rows",
          "`OR` is not supported in SQL",
          "`IN` automatically sorts the table",
          "`IN` ignores `status = 'Paid'`"
        ],
        "correctIndex": 0,
        "explanation": "`IN (...)` groups multiple equality choices cleanly into a single unambiguous test."
      },
      {
        "q": "Does `WHERE amount BETWEEN 10000 AND 25000` include orders of EXACTLY `10000` and `25000`?",
        "options": [
          "YES — `BETWEEN` is inclusive on both ends (`amount >= 10000 AND amount <= 25000`)",
          "No, it strictly excludes 10000 and 25000",
          "It includes 10000 but excludes 25000",
          "It only works on text names"
        ],
        "correctIndex": 0,
        "explanation": "Inclusive boundary behavior is standard across PostgreSQL, MySQL, SQL Server, and SQLite."
      },
      {
        "q": "How will SQL evaluate `WHERE a = 1 OR b = 2 AND c = 3` if you do NOT add parentheses?",
        "options": [
          "`a = 1 OR (b = 2 AND c = 3)` because `AND` has higher precedence than `OR`",
          "`(a = 1 OR b = 2) AND c = 3`",
          "SQL ignores `c = 3`",
          "SQL throws a crash error"
        ],
        "correctIndex": 0,
        "explanation": "Always wrap mixed `OR` conditions inside parentheses `(...)` so your intent is crystal clear to both SQL and human teammates."
      }
    ]
  },
  "L8": {
    "zeroAssumption": "Need to find every customer whose email ends in `@gmail.com`, or every course containing the word `'Excel'` anywhere in its title? `LIKE` with the `%` wildcard is SQL's supercharged Ctrl+F search!",
    "extraConcept": "SQL gives you two handy pattern wildcards inside `LIKE`:\n- **`%` (Percent)**: Matches ZERO, ONE, or MANY characters of anything!\n  - `'Excel%'` -> Starts with Excel (`Excel Beginners`, `Excel Advanced`)\n  - `'%@gmail.com'` -> Ends with `@gmail.com`\n  - `'%Data%'` -> Contains `Data` anywhere inside!\n- **`_` (Underscore)**: Matches EXACTLY ONE single character (e.g. `'TXN-___'` matches `TXN-101` but NOT `TXN-1001`).\n\nWatch out for case sensitivity! SQLite `LIKE` is case-insensitive for ASCII letters, while PostgreSQL `LIKE` IS case-sensitive (use `ILIKE` in Postgres or `LOWER(col) LIKE '%excel%'` so your query works identically on EVERY database!).",
    "workedExample": {
      "title": "Kelechi Finds Corporate Domain Leads Across 6,000 Signups Using NOT LIKE",
      "scenario": "A B2B sales manager wanted a list of corporate work emails (excluding free Gmail and Yahoo accounts) from Greach Academy's signup database.",
      "walkthrough": "Kelechi ran `SELECT name, email FROM students WHERE LOWER(email) NOT LIKE '%@gmail.com' AND LOWER(email) NOT LIKE '%@yahoo.com';`.",
      "result": "In 10 milliseconds, sales received 420 verified corporate leads from banks, telecoms, and oil & gas firms."
    },
    "extraQuizzes": [
      {
        "q": "Which `LIKE` pattern matches ANY course title that contains the word `Analytics` anywhere (beginning, middle, or end)?",
        "options": [
          "`WHERE title LIKE '%Analytics%'`",
          "`WHERE title LIKE 'Analytics%'`",
          "`WHERE title LIKE '%Analytics'`",
          "`WHERE title LIKE '_Analytics_'`"
        ],
        "correctIndex": 0,
        "explanation": "Putting `%` on BOTH sides matches zero or more characters before and after `Analytics`."
      },
      {
        "q": "What does the underscore `_` wildcard match inside a SQL `LIKE` pattern?",
        "options": [
          "Exactly ONE single character in that exact position",
          "Any number of characters from 0 to 1,000",
          "Only spaces",
          "Only negative numbers"
        ],
        "correctIndex": 0,
        "explanation": "`_` is a strict 1-character placeholder, ideal for fixed-length codes like `'GRC-____'`."
      },
      {
        "q": "How do you make a `LIKE` search reliably case-insensitive across PostgreSQL, MySQL, Oracle, and SQLite?",
        "options": [
          "Normalize with `LOWER(column) LIKE '%lagos%'` (or `ILIKE` specifically in PostgreSQL)",
          "Use double quotes around the pattern",
          "Add `CASE=OFF` at the end",
          "Use `=` instead of `LIKE`"
        ],
        "correctIndex": 0,
        "explanation": "`LOWER(col) LIKE '%term%'` is universal ANSI SQL that behaves consistently everywhere."
      }
    ]
  },
  "L9": {
    "zeroAssumption": "Managers rarely want a list of 1,000 individual orders — they want ONE headline answer: *'How many orders did we get? What is total revenue? What is our average order size?'* SQL's 5 Aggregate Functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) collapse thousands of rows into executive KPIs in a heartbeat!",
    "extraConcept": "One crucial nuance separates junior from senior SQL analysts: **`COUNT(*)` vs `COUNT(column)` vs `COUNT(DISTINCT column)`**!\n- `COUNT(*)`: Counts EVERY row in the table (including rows with `NULL`s).\n- `COUNT(phone)`: Counts ONLY rows where `phone IS NOT NULL` (handy to spot missing values!).\n- `COUNT(DISTINCT student_id)`: Counts how many **unique** people ordered (if Ada ordered 3 times, `COUNT(*)` says 3 orders while `COUNT(DISTINCT student_id)` says 1 unique student!).\n\nLikewise, `AVG(amount)` automatically ignores `NULL` rows in the denominator — if you want missing values treated as `0`, wrap with `AVG(COALESCE(amount, 0))`!",
    "workedExample": {
      "title": "Nadia Catches Double-Counted Customers With COUNT(DISTINCT student_id)",
      "scenario": "A growth dashboard proudly reported '840 active students' using `SELECT COUNT(*) FROM orders WHERE status = 'Paid';` — even though many students bought 2 or 3 courses!",
      "walkthrough": "Nadia added `COUNT(DISTINCT student_id) AS unique_students` alongside `COUNT(*) AS total_orders` and computed `ROUND(1.0 * COUNT(*) / COUNT(DISTINCT student_id), 2) AS courses_per_student`.",
      "result": "Leadership immediately saw the honest 510 unique students AND discovered an impressive 1.65 repeat-course rate!"
    },
    "extraQuizzes": [
      {
        "q": "A student placed 4 separate paid orders in `orders`. What do `COUNT(*)` and `COUNT(DISTINCT student_id)` return for that student's rows?",
        "options": [
          "`COUNT(*) = 4` (total order rows) while `COUNT(DISTINCT student_id) = 1` (unique buyer)",
          "Both return `4`",
          "Both return `1`",
          "`COUNT(*)` returns `0`"
        ],
        "correctIndex": 0,
        "explanation": "`COUNT(DISTINCT ...)` deduplicates before counting — essential for unique users, unique customers, and active accounts."
      },
      {
        "q": "How do `SUM(amount)` and `AVG(amount)` handle `NULL` cells inside the `amount` column?",
        "options": [
          "They ignore `NULL` values automatically (so `AVG` divides ONLY by the count of non-NULL rows)",
          "They crash with a `#VALUE!` error",
          "They treat `NULL` as `-1`",
          "They return `0` for the entire table"
        ],
        "correctIndex": 0,
        "explanation": "Aggregate functions skip `NULL`s; wrap in `COALESCE(col, 0)` whenever missing rows should count as zero in an average."
      },
      {
        "q": "Which single SQL query returns total orders, total revenue, average order value, and largest single order for Paid transactions?",
        "options": [
          "`SELECT COUNT(*), SUM(amount), AVG(amount), MAX(amount) FROM orders WHERE status = 'Paid';`",
          "`SELECT ALL(amount) FROM orders;`",
          "`SELECT SUM(status) FROM orders;`",
          "`SELECT MAX(*) FROM orders;`"
        ],
        "correctIndex": 0,
        "explanation": "You can compute multiple aggregate KPIs side-by-side in one single fast pass over the filtered rows."
      }
    ]
  },
  "L10": {
    "zeroAssumption": "If you have ever built a PivotTable in Excel ('Revenue by City' or 'Orders by Course'), `GROUP BY` is literally SQL's PivotTable! It sorts your rows into buckets by category and runs `SUM`/`COUNT`/`AVG` on each bucket separately.",
    "extraConcept": "Follow the **Golden Rule of `GROUP BY`** and you will never hit a grouping syntax error again:\n> Every single non-aggregated column listed in your `SELECT` clause MUST also appear inside your `GROUP BY` clause!\n\nFor example, if you write `SELECT city, status, SUM(amount) FROM orders GROUP BY city, status;`, SQL creates one bucket for each unique `(city, status)` combination (`Lagos-Paid`, `Lagos-Pending`, `Abuja-Paid`, etc.) and adds up `amount` cleanly inside every bucket!",
    "workedExample": {
      "title": "Chukwudi Replaces 5 Manual Excel PivotTables With One 6-Line GROUP BY Query",
      "scenario": "Every Monday, Chukwudi summarized revenue, order count, and average ticket size across 6 cities and 3 payment statuses.",
      "walkthrough": "He wrote `SELECT s.city, o.status, COUNT(*) AS orders, SUM(o.amount) AS total_rev FROM orders o JOIN students s ON o.student_id = s.student_id GROUP BY s.city, o.status;`.",
      "result": "One 5-millisecond query delivered the entire regional breakdown cleanly, ready for dashboards or Slack executive summaries."
    },
    "extraQuizzes": [
      {
        "q": "What is the Golden Rule when combining regular columns with aggregate functions like `SUM(amount)` in a `SELECT` query?",
        "options": [
          "Every non-aggregated column in `SELECT` MUST also be listed in `GROUP BY`",
          "You can never select more than 1 column",
          "`GROUP BY` must always come before `FROM`",
          "You must put `SUM(amount)` inside `GROUP BY`"
        ],
        "correctIndex": 0,
        "explanation": "Listing every grouping dimension in `GROUP BY` tells SQL unambiguously how to collapse rows into summary buckets."
      },
      {
        "q": "If `students` has 3 distinct cities (`Lagos`, `Abuja`, `Enugu`), how many rows will `SELECT city, COUNT(*) FROM students GROUP BY city;` return?",
        "options": [
          "3 rows (one summary row per unique city)",
          "1 grand-total row",
          "One row per student",
          "0 rows"
        ],
        "correctIndex": 0,
        "explanation": "`GROUP BY city` outputs exactly one aggregated row per distinct group value."
      },
      {
        "q": "Can you `GROUP BY` two columns at once (e.g., `GROUP BY city, cohort`)?",
        "options": [
          "Yes — SQL creates one distinct summary bucket for every unique `(city, cohort)` pair",
          "No, `GROUP BY` only accepts one column",
          "Only if both columns are numbers",
          "Only when `WHERE` is omitted"
        ],
        "correctIndex": 0,
        "explanation": "Multi-column grouping mirrors placing two fields into Excel PivotTable Rows."
      }
    ]
  },
  "L11": {
    "zeroAssumption": "This is the #1 most famous SQL interview question on Earth — and once you hear the kitchen analogy, you will NEVER forget it: **`WHERE` filters raw ingredients BEFORE cooking (`GROUP BY`); `HAVING` filters the finished dishes AFTER cooking!**",
    "extraConcept": "Look at BOTH clauses working together in ONE real query:\n```sql\nSELECT student_id, SUM(amount) AS total_spent\nFROM orders\nWHERE status = 'Paid'          -- Step 1: Toss out Unpaid rows BEFORE grouping\nGROUP BY student_id            -- Step 2: Sum each student's Paid orders\nHAVING SUM(amount) >= 25000;   -- Step 3: Keep ONLY VIP students totaling >= 25k!\n```\nNotice why `WHERE SUM(amount) >= 25000` ALWAYS crashes: when `WHERE` runs, SQL hasn't grouped or summed anything yet! Only `HAVING` knows each group's `SUM()`, `COUNT()`, or `AVG()`!",
    "workedExample": {
      "title": "Kemi Aces Her First SQL Technical Interview Explaining WHERE vs HAVING",
      "scenario": "An interviewer asked Kemi: 'Find every city whose PAID order revenue exceeds ₦50,000.' Most junior candidates accidentally put `SUM(amount) > 50000` inside `WHERE`.",
      "walkthrough": "Kemi calmly put `WHERE o.status = 'Paid'` (row-level filter before grouping) and `HAVING SUM(o.amount) > 50000` (group-level filter after grouping), explaining the exact SQL execution order out loud.",
      "result": "The interviewer nodded immediately and moved her straight to the final offer stage."
    },
    "extraQuizzes": [
      {
        "q": "Why does `SELECT city, COUNT(*) FROM students WHERE COUNT(*) >= 3 GROUP BY city;` produce a SQL syntax error?",
        "options": [
          "`WHERE` filters individual rows BEFORE `GROUP BY` runs, so aggregate functions like `COUNT(*)` are forbidden in `WHERE` — use `HAVING COUNT(*) >= 3` after `GROUP BY`!",
          "Because `COUNT(*)` cannot be compared to `3`",
          "Because `city` cannot be grouped",
          "Because `SELECT` must come last"
        ],
        "correctIndex": 0,
        "explanation": "Row-level conditions belong in `WHERE`; aggregate/group-level conditions belong in `HAVING`."
      },
      {
        "q": "Can a single SQL query legally contain BOTH a `WHERE` clause AND a `HAVING` clause?",
        "options": [
          "YES! `WHERE` filters raw rows first (e.g., `status = 'Paid'`), then `GROUP BY` aggregates them, then `HAVING` filters the grouped results (e.g., `SUM(amount) >= 30000`)",
          "No, you must pick only one",
          "Only if `HAVING` comes before `FROM`",
          "Only in Excel, not SQL"
        ],
        "correctIndex": 0,
        "explanation": "Combining `WHERE` (pre-group filtering) and `HAVING` (post-group filtering) is fast, idiomatic production SQL."
      },
      {
        "q": "Why should you put `status = 'Paid'` in `WHERE` instead of `HAVING` whenever possible?",
        "options": [
          "Filtering unwanted rows early in `WHERE` shrinks the data BEFORE the database does the heavy work of grouping and summing",
          "`WHERE` makes text uppercase",
          "`HAVING` cannot compare text strings",
          "There is zero difference in performance or clarity"
        ],
        "correctIndex": 0,
        "explanation": "Discarding irrelevant rows before `GROUP BY` makes large database queries dramatically faster."
      }
    ]
  },
  "L12": {
    "zeroAssumption": "Databases store rows in whatever order is fastest on disk — NEVER assume your query results come out sorted! `ORDER BY` + `LIMIT` turns any table into a crisp 'Top 5 Best-Selling Courses' executive leaderboard.",
    "extraConcept": "Remember two effortless details about sorting:\n- **`ASC`** (Ascending: A->Z, 1->100, oldest->newest) is the default if you omit direction.\n- **`DESC`** (Descending: Z->A, biggest->smallest, newest->oldest) is what you want for Top-N revenue leaderboards.\n- **Tie-breakers**: Add a second sort column like `ORDER BY total_rev DESC, city ASC` so tied cities always appear in predictable alphabetical order.\n- **`LIMIT 5`** (or `TOP 5` in SQL Server) slices off ONLY the top 5 rows AFTER sorting — running at the very end of SQL's execution order!",
    "workedExample": {
      "title": "Tolu Builds a Weekly 'Top 3 Revenue Courses' Leaderboard in 5 Lines",
      "scenario": "Every Friday at 4 PM, Tolu's director asked for the top 3 revenue-earning courses of the week.",
      "walkthrough": "Tolu wrote `SELECT course_id, SUM(amount) AS rev FROM orders WHERE status = 'Paid' GROUP BY course_id ORDER BY rev DESC LIMIT 3;`.",
      "result": "Notice how `ORDER BY rev DESC` cleanly used the `SELECT` alias `rev` because `ORDER BY` executes AFTER `SELECT`!"
    },
    "extraQuizzes": [
      {
        "q": "You want to find the 3 MOST EXPENSIVE courses in the `courses` table. Which clause goes at the end of your query?",
        "options": [
          "`ORDER BY fee DESC LIMIT 3;`",
          "`ORDER BY fee ASC LIMIT 3;`",
          "`LIMIT 3 ORDER BY fee DESC;`",
          "`GROUP BY fee LIMIT 3;`"
        ],
        "correctIndex": 0,
        "explanation": "`ORDER BY` always comes BEFORE `LIMIT`, and `DESC` puts the highest fees at the top."
      },
      {
        "q": "If you write `ORDER BY city` without specifying `ASC` or `DESC`, which direction does SQL sort by default?",
        "options": [
          "Ascending (`ASC`: A -> Z, smallest -> largest)",
          "Descending (`DESC`: Z -> A)",
          "Random order",
          "SQL throws an error"
        ],
        "correctIndex": 0,
        "explanation": "`ASC` is SQL's default sort order, though writing `ASC` explicitly makes multi-column sorts extra clear."
      },
      {
        "q": "In what logical order does SQL execute `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`?",
        "options": [
          "`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT`",
          "`SELECT -> FROM -> WHERE -> ORDER BY -> GROUP BY -> HAVING -> LIMIT`",
          "`LIMIT -> SELECT -> FROM -> WHERE`",
          "`ORDER BY -> FROM -> SELECT`"
        ],
        "correctIndex": 0,
        "explanation": "Knowing the exact 7-step execution pipeline unlocks every SQL debugging puzzle!"
      }
    ]
  },
  "L13": {
    "zeroAssumption": "If you have ever used `VLOOKUP` or `XLOOKUP` in Excel to pull a customer's Name from Sheet 2 onto an order on Sheet 1, you already understand a **SQL JOIN**! A JOIN stitches two separate tables together horizontally wherever their matching ID keys line up.",
    "extraConcept": "Look at how clean and logical the syntax is:\n```sql\nSELECT o.order_id, s.name, s.city, o.amount\nFROM orders AS o\nINNER JOIN students AS s\n  ON o.student_id = s.student_id;\n```\nWhy do we write `o.student_id = s.student_id`? Because BOTH tables have a column named `student_id`! Prefixing with short table aliases (`o.` and `s.`) tells SQL unambiguously which table owns which column — preventing the classic `'ambiguous column name'` error.",
    "workedExample": {
      "title": "Seun Combines Raw Order IDs With Human Student Names & Cities in 1 Second",
      "scenario": "The `orders` table only showed numeric `student_id = 104` and `amount = 25000` — useless for the Lagos regional manager who wanted names and cities.",
      "walkthrough": "Seun wrote an `INNER JOIN` connecting `orders o` to `students s` on `o.student_id = s.student_id`.",
      "result": "Every numeric ID immediately gained its matching human name, email, and city without copying or pasting a single row."
    },
    "extraQuizzes": [
      {
        "q": "What happens if you accidentally forget the `ON o.student_id = s.student_id` condition in a JOIN (creating a Cross Join / Cartesian Product between 1,000 orders and 500 students)?",
        "options": [
          "Every order pairs with EVERY student, exploding into `1,000 × 500 = 500,000` nonsensical duplicate rows!",
          "SQL guesses the join column automatically and works cleanly",
          "It returns 0 rows",
          "It deletes both tables"
        ],
        "correctIndex": 0,
        "explanation": "Always specify your exact `ON` key match — accidental Cartesian explosions are the #1 cause of astronomically inflated revenue totals!"
      },
      {
        "q": "Why do we prefix columns with table aliases like `o.student_id` and `s.name` inside a JOIN query?",
        "options": [
          "To prevent `'ambiguous column name'` errors when both tables share a column name, and to make complex queries instantly readable",
          "Because SQL forbids column names longer than 3 letters",
          "Aliases permanently rename the database tables",
          "Aliases are required to enable `SUM()`"
        ],
        "correctIndex": 0,
        "explanation": "Qualifying columns with clean aliases (`o.`, `s.`, `c.`) is mandatory best practice in every multi-table query."
      },
      {
        "q": "Which Excel function is the closest mental cousin to a SQL `JOIN`?",
        "options": [
          "`XLOOKUP` / `VLOOKUP` (matching a key ID in Table A to pull related attributes from Table B)",
          "`ROUND`",
          "`TODAY()`",
          "`PROPER`"
        ],
        "correctIndex": 0,
        "explanation": "Thinking of JOINs as super-powered multi-column XLOOKUPs across millions of rows makes relational SQL click instantly."
      }
    ]
  },
  "L14": {
    "zeroAssumption": "Choosing between `INNER JOIN` and `LEFT JOIN` is one of the highest-impact analytical skills you will ever learn! An `INNER JOIN` shows ONLY matches; a `LEFT JOIN` keeps EVERY row from your main left table — which is the ONLY way to catch people who signed up and NEVER bought anything!",
    "extraConcept": "Picture 100 registered students in `students` (left table), where 70 have placed an order in `orders` (right table) and 30 have NOT ordered yet:\n- **`INNER JOIN`**: Returns ONLY the 70 matching buyers — the 30 non-buyers vanish completely!\n- **`LEFT JOIN`**: Keeps ALL 100 students, filling `order_id` and `amount` with **`NULL`** for the 30 non-buyers!\n\nNow add ONE magic line: **`WHERE o.order_id IS NULL`** right after a `LEFT JOIN` — that 'Anti-Join' pattern isolates the exact 30 signups who never purchased so marketing can send them a targeted nudge!",
    "workedExample": {
      "title": "Ireti Recovers ₦640,000 in Unconverted Signups Using a LEFT JOIN Anti-Join",
      "scenario": "Ireti's academy had 250 registered portal accounts, but nobody knew which specific students had signed up without paying for a course yet because their old `INNER JOIN` report hid them!",
      "walkthrough": "Ireti ran `SELECT s.name, s.email FROM students s LEFT JOIN orders o ON s.student_id = o.student_id WHERE o.order_id IS NULL;`.",
      "result": "The query surfaced 64 warm unconverted signups immediately; a personal WhatsApp follow-up converted 28 of them into paid students!"
    },
    "extraQuizzes": [
      {
        "q": "You want to find all products in the `products` catalog that have NEVER been sold (zero matching rows in `order_items`). Which SQL pattern finds them?",
        "options": [
          "`FROM products p LEFT JOIN order_items oi ON p.product_id = oi.product_id WHERE oi.product_id IS NULL`",
          "`FROM products p INNER JOIN order_items oi ON p.product_id = oi.product_id`",
          "`FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id`",
          "`SELECT * FROM products WHERE product_id = NULL`"
        ],
        "correctIndex": 0,
        "explanation": "The `LEFT JOIN ... WHERE right_table.id IS NULL` pattern (Anti-Join) is the gold-standard way to find missing or inactive records."
      },
      {
        "q": "Watch this subtle trap! You run `FROM students s LEFT JOIN orders o ON s.student_id = o.student_id WHERE o.status = 'Paid';`. What accidentally just happened to your `LEFT JOIN`?",
        "options": [
          "Filtering `o.status = 'Paid'` in `WHERE` discards all the `NULL` non-buyer rows — silently turning your `LEFT JOIN` back into an `INNER JOIN`! Put `AND o.status = 'Paid'` inside the `ON` clause instead!",
          "It tripled the number of students",
          "It deleted all Paid orders",
          "Nothing changed at all"
        ],
        "correctIndex": 0,
        "explanation": "Moving right-table filters into the `ON` clause preserves unmatched left-table rows — a classic senior SQL interview catch!"
      },
      {
        "q": "In `FROM A LEFT JOIN B ON A.id = B.id`, what appears in columns coming from Table `B` when a row in `A` has NO match in `B`?",
        "options": [
          "`NULL`",
          "`0`",
          "`'N/A'`",
          "The row from `A` is deleted"
        ],
        "correctIndex": 0,
        "explanation": "`LEFT JOIN` preserves every left row and fills unmatched right columns with `NULL`."
      }
    ]
  },
  "L15": {
    "zeroAssumption": "Real company databases almost never stop at 2 tables — an invoice connects `orders` (the transaction) to `students` (WHO bought it) AND `courses` (WHAT they bought). Chaining a 3rd JOIN is simply adding one more `JOIN ... ON ...` line right underneath the first!",
    "extraConcept": "Think of `orders` as the central bridge (Fact Table) with Foreign Keys pointing outward to `students` and `courses` (Dimension Tables):\n```sql\nSELECT o.order_id, s.name AS student, s.city, c.title AS course, o.amount\nFROM orders o\nINNER JOIN students s ON o.student_id = s.student_id\nINNER JOIN courses c  ON o.course_id  = c.course_id\nWHERE o.status = 'Paid';\n```\nPro audit habit every senior analyst runs after chaining 3+ JOINs: compare `COUNT(*)` BEFORE the JOIN vs AFTER the JOIN! If `orders` had 120 rows and your 3-table JOIN suddenly outputs 240 rows, one of your lookup tables had duplicate keys — silently doubling your revenue!",
    "workedExample": {
      "title": "Derrick Builds a Complete 3-Table Executive Revenue Extract With Zero Duplication",
      "scenario": "Management wanted a single clean table showing Student City, Course Title, Cohort, and Paid Amount — fields scattered across 3 separate normalized tables.",
      "walkthrough": "Derrick started from `orders o`, chained `JOIN students s` and `JOIN courses c`, verified row count stayed identical to paid orders (zero fan-out), and grouped by `s.city, c.title`.",
      "result": "Executives immediately saw that `Lagos + Complete Analytics Suite` generated 41% of total academy revenue."
    },
    "extraQuizzes": [
      {
        "q": "After chaining a 3-table JOIN starting from `orders` (which has 500 rows), your query suddenly returns 1,000 rows and `SUM(amount)` doubled! What most likely went wrong?",
        "options": [
          "One of the joined tables had duplicate matching keys (a Many-to-Many fan-out), multiplying order rows — always audit row counts before and after JOINs!",
          "SQL multiplied every amount by 2 for inflation",
          "You forgot `ORDER BY`",
          "3-table JOINs always double numbers"
        ],
        "correctIndex": 0,
        "explanation": "Join fan-out is the #1 silent data bug in SQL analytics; checking row counts catches it in 2 seconds."
      },
      {
        "q": "In a 3-table query joining `orders` -> `students` -> `courses`, which table makes the cleanest starting anchor right after `FROM`?",
        "options": [
          "`orders` (the central transactional Fact table containing both `student_id` and `course_id` Foreign Keys)",
          "Any random unrelated table",
          "You must put all three tables in `SELECT` without `FROM`",
          "SQL only supports 2 tables per query"
        ],
        "correctIndex": 0,
        "explanation": "Anchoring on the central fact table (`orders`) makes multi-table JOIN chains intuitive and crystal clear."
      },
      {
        "q": "Can you mix an `INNER JOIN` and a `LEFT JOIN` inside the same 3-table SQL query?",
        "options": [
          "Yes — for example, `FROM orders o INNER JOIN students s ... LEFT JOIN coupons cp ...` keeps orders even when no discount coupon was used",
          "No, every JOIN in a query must be the exact same type",
          "Only if you write two separate databases",
          "Only when using `LIMIT 1`"
        ],
        "correctIndex": 0,
        "explanation": "Using `LEFT JOIN` for optional tables (like coupons or referrals) ensures you never lose orders that didn't use a coupon."
      }
    ]
  },
  "L16": {
    "zeroAssumption": "In SQL, `NULL` is contagious! Add `50000 + NULL` and the answer is NOT `50000` — it turns the whole expression into `NULL`! `COALESCE()` is SQL's super-clean safety net that swaps `NULL` for a sensible fallback like `0` or `'Unassigned'`.",
    "extraConcept": "`COALESCE(val1, val2, val3, ...)` scans its arguments left to right and returns the **very first non-NULL value** it finds:\n- `COALESCE(discount_ngn, 0)` -> turns missing discounts into `0` so `amount - COALESCE(discount_ngn, 0)` calculates cleanly for every row!\n- `COALESCE(SUM(o.amount), 0)` -> turns a non-buyer's `LEFT JOIN` total from ugly `NULL` into `0`!\n- `COALESCE(work_phone, mobile_phone, 'No Phone')` -> picks work phone if present, else mobile phone, else `'No Phone'`!\n\nWhy prefer `COALESCE()` over MySQL's `IFNULL()` or SQL Server's `ISNULL()`? Because `COALESCE()` is 100% ANSI standard and works identically in PostgreSQL, SQLite, MySQL, BigQuery, Snowflake, and SQL Server!",
    "workedExample": {
      "title": "Sola Fixes Broken Net-Revenue Formulas Across 1,400 Non-Discounted Orders",
      "scenario": "Sola wrote `SELECT amount - discount AS net_revenue FROM orders;` — and 85% of rows came back completely blank (`NULL`) because full-price orders had `discount = NULL`!",
      "walkthrough": "Sola updated the formula to `SELECT amount - COALESCE(discount, 0) AS net_revenue FROM orders;`.",
      "result": "Every single full-price order immediately calculated its true net revenue, fixing a ₦28M reporting gap."
    },
    "extraQuizzes": [
      {
        "q": "What does `SELECT 25000 - NULL;` return in standard SQL?",
        "options": [
          "`NULL` (arithmetic with `NULL` propagates `NULL` unless guarded with `COALESCE`)",
          "`25000`",
          "`0`",
          "`-25000`"
        ],
        "correctIndex": 0,
        "explanation": "Because `NULL` means 'unknown', `25000 minus unknown` is still `unknown (NULL)`."
      },
      {
        "q": "What does `COALESCE(NULL, NULL, 'Lagos', 'Abuja')` return?",
        "options": [
          "`'Lagos'` (the VERY FIRST non-NULL value from left to right)",
          "`'Abuja'`",
          "`NULL`",
          "`'LagosAbuja'`"
        ],
        "correctIndex": 0,
        "explanation": "`COALESCE` stops at the first non-NULL value it encounters."
      },
      {
        "q": "Why do data analysts prefer `COALESCE(col, 0)` over `IFNULL(col, 0)` or `ISNULL(col, 0)`?",
        "options": [
          "`COALESCE` is universal ANSI SQL across all major databases AND supports 3+ fallback values in a single call",
          "`COALESCE` works without a `SELECT` clause",
          "`IFNULL` deletes rows",
          "`COALESCE` turns text into dates"
        ],
        "correctIndex": 0,
        "explanation": "Portable ANSI SQL runs seamlessly whether your company uses Postgres, Snowflake, BigQuery, SQL Server, or SQLite."
      }
    ]
  },
  "L17": {
    "zeroAssumption": "Need to tag customers as `'VIP'`, `'Standard'`, or `'Starter'` based on how much they spent — just like an Excel `=IF()` formula? SQL's `CASE WHEN ... THEN ... ELSE ... END` lets you build custom business tiers and even conditional sums right inside your query!",
    "extraConcept": "Read `CASE WHEN` like a clean top-to-bottom checklist — SQL stops at the **VERY FIRST** `WHEN` condition that evaluates to true:\n```sql\nCASE\n  WHEN amount >= 25000 THEN 'VIP Suite'\n  WHEN amount >= 10000 THEN 'Standard Track'\n  ELSE 'Starter'\nEND AS buyer_tier\n```\nWatch out for two pro details: (1) Always include `ELSE` (without `ELSE`, unmatched rows silently become `NULL`!). (2) **Conditional Aggregation**: `SUM(CASE WHEN status = 'Paid' THEN amount ELSE 0 END)` lets you pivot Paid Revenue vs Pending Revenue side-by-side in TWO separate columns in ONE single query — a superpower executives LOVE!",
    "workedExample": {
      "title": "Tope Builds a Side-by-Side Paid vs Pending Revenue Report in One Query",
      "scenario": "Finance wanted one row per City showing `Paid_Revenue` in Column 2 and `Pending_Revenue` in Column 3 — side by side instead of stacked vertically.",
      "walkthrough": "Tope combined `SUM(CASE WHEN o.status = 'Paid' THEN o.amount ELSE 0 END) AS paid_rev` and `SUM(CASE WHEN o.status <> 'Paid' THEN o.amount ELSE 0 END) AS pending_rev` grouped by `s.city`.",
      "result": "That single pivot-style SQL query gave Finance an instant collection-rate dashboard by city."
    },
    "extraQuizzes": [
      {
        "q": "In a `CASE WHEN` block, what happens if a row does NOT match any `WHEN` condition and you forgot to write an `ELSE` branch?",
        "options": [
          "SQL returns `NULL` for that row",
          "SQL returns `0` automatically",
          "SQL deletes the row from the table",
          "SQL repeats the first `THEN` value"
        ],
        "correctIndex": 0,
        "explanation": "Always add an explicit `ELSE` fallback (e.g. `ELSE 'Other'` or `ELSE 0`) so unexpected rows never silently turn into `NULL`."
      },
      {
        "q": "Look at the order: `CASE WHEN amount >= 5000 THEN 'Mid' WHEN amount >= 25000 THEN 'VIP' ELSE 'Low' END`. What label does a `₦30,000` order mistakenly receive?",
        "options": [
          "`'Mid'`! Because `30000 >= 5000` is true FIRST, SQL stops immediately and never reaches `'VIP'` — always put the highest/strictest threshold FIRST!",
          "`'VIP'`",
          "`'Low'`",
          "`NULL`"
        ],
        "correctIndex": 0,
        "explanation": "`CASE WHEN` short-circuits on the first true condition; order numeric thresholds cleanly from highest to lowest (or lowest to highest with `<`)."
      },
      {
        "q": "What does `SUM(CASE WHEN status = 'Paid' THEN 1 ELSE 0 END)` calculate?",
        "options": [
          "The exact count of rows where `status = 'Paid'` (Conditional Counting / Pivoting)",
          "The total Naira value of all orders",
          "The average order price",
          "The number of cities in the database"
        ],
        "correctIndex": 0,
        "explanation": "Summing `1` for matching rows and `0` for non-matching rows is the cleanest way to compute conditional counts and conversion rates inside SQL."
      }
    ]
  },
  "L18": {
    "zeroAssumption": "Real-world customer data is ALWAYS messy: `'  lagos '`, `'LAGOS'`, `'Lagos'`. If you `GROUP BY city` on dirty text, SQL splits Lagos into 3 separate rows! SQL String Functions (`TRIM`, `UPPER`, `LOWER`, `SUBSTR`, `||`) clean messy text on the fly before grouping.",
    "extraConcept": "Keep these 5 everyday text cleaners in your SQL pocket:\n- **`TRIM(col)`**: Strips invisible leading and trailing spaces (`'  Lagos '` -> `'Lagos'`).\n- **`UPPER(col)` / `LOWER(col)`**: Standardizes letter casing so `'lagos'` and `'LAGOS'` merge cleanly into ONE group.\n- **`REPLACE(col, '-', '')`**: Strips unwanted punctuation from phone numbers or IDs.\n- **`SUBSTR(email, INSTR(email, '@') + 1)`**: Extracts the email domain (`gmail.com`, `gtbank.com`) for B2B lead segmentation!\n- **`||` (or `CONCAT()` in MySQL/Postgres)**: Joins first name + `' '` + last name cleanly.",
    "workedExample": {
      "title": "Bisi Merges 4 Fragmented 'Lagos' Spellings Before Presenting Regional Totals",
      "scenario": "Bisi's regional signup chart showed four separate bars: `'Lagos'` (140), `'lagos'` (22), `'Lagos '` (19), and `'LAGOS'` (11) — understating Lagos by 52 students!",
      "walkthrough": "Bisi grouped by `UPPER(TRIM(city))` instead of raw `city`.",
      "result": "All 192 Lagos students consolidated immediately into one accurate bar without waiting for engineers to rewrite the signup form."
    },
    "extraQuizzes": [
      {
        "q": "Why does `GROUP BY UPPER(TRIM(city))` fix fragmented category totals in dirty CRM tables?",
        "options": [
          "`TRIM` strips invisible extra spaces and `UPPER` unifies mixed casing so `' lagos'`, `'Lagos'`, and `'LAGOS'` all collapse into ONE clean `'LAGOS'` group",
          "It deletes rows that have lowercase letters",
          "It converts city names into ZIP codes",
          "It sorts rows by revenue"
        ],
        "correctIndex": 0,
        "explanation": "Normalizing whitespace and case before grouping is one of the fastest ways to rescue messy human-entered text."
      },
      {
        "q": "What does `TRIM('   Excel   ')` return?",
        "options": [
          "`'Excel'` (removes leading and trailing spaces only)",
          "`'   Excel'`",
          "`'Excl'`",
          "`''`"
        ],
        "correctIndex": 0,
        "explanation": "`TRIM()` removes spaces at the start and end of a string without damaging interior characters."
      },
      {
        "q": "How can you cleanly extract the 4-digit Year from an ISO text date `'2026-08-19'` in SQLite/standard SQL?",
        "options": [
          "`SUBSTR(order_date, 1, 4)` (or `EXTRACT(YEAR FROM order_date)` in Postgres)",
          "`SUM(order_date)`",
          "`UPPER(order_date)`",
          "`COUNT(order_date)`"
        ],
        "correctIndex": 0,
        "explanation": "ISO `'YYYY-MM-DD'` dates always place the 4-digit year in characters 1–4 and month in characters 6–7 (`SUBSTR(d, 1, 7)` for `'YYYY-MM'`)."
      }
    ]
  },
  "L19": {
    "zeroAssumption": "Sometimes you can't answer a question in ONE step — like *'Show me every order whose amount is ABOVE the company's overall average order value!'* You need the average FIRST, then compare every row to it. A **Subquery** simply nests Step 1 inside parentheses `(SELECT ...)` right inside Step 2!",
    "extraConcept": "SQL evaluates the **inner subquery first**, drops its answer into the outer query, and finishes cleanly:\n```sql\nSELECT order_id, amount\nFROM orders\nWHERE amount > (SELECT AVG(amount) FROM orders WHERE status = 'Paid');\n```\nRecognize the 3 handy shapes of Subqueries:\n1. **Scalar Subquery** (returns 1 single number, used with `>`, `=`, `<`).\n2. **List Subquery** (returns 1 column of IDs, used with `WHERE student_id IN (SELECT student_id FROM orders WHERE amount >= 25000)`).\n3. **Derived Table** (a subquery inside `FROM (...) AS sub`) — super helpful, though when nesting gets more than 1 level deep, switch to a clean **CTE (`WITH`)** in Lesson 20!",
    "workedExample": {
      "title": "Femi Flags High-Value Above-Average Orders Dynamically Without Hardcoding Numbers",
      "scenario": "Femi used to run `SELECT AVG(amount) FROM orders`, copy `14500` on sticky paper, and paste `WHERE amount > 14500` — which went stale the next week when prices rose!",
      "walkthrough": "Femi replaced `14500` with `(SELECT AVG(amount) FROM orders WHERE status = 'Paid')`.",
      "result": "His high-value order alert stayed 100% self-updating every single month with zero manual edits."
    },
    "extraQuizzes": [
      {
        "q": "When SQL executes `SELECT * FROM orders WHERE amount > (SELECT AVG(amount) FROM orders);`, which query runs FIRST?",
        "options": [
          "The inner subquery `(SELECT AVG(amount) FROM orders)` runs first to compute the single average value, then the outer `WHERE` filters every row against it",
          "The outer query runs first and ignores the inner query",
          "Both return separate tables side by side",
          "SQL refuses to run nested SELECT statements"
        ],
        "correctIndex": 0,
        "explanation": "Non-correlated subqueries evaluate from the inside out, replacing hardcoding with live computed benchmarks."
      },
      {
        "q": "What happens if a subquery used with `WHERE amount > (SELECT ...)` accidentally returns **5 rows** instead of 1 single value?",
        "options": [
          "SQL throws an error (a scalar comparison like `>` expects 1 value; use `IN (...)` when matching against a multi-row list!)",
          "SQL automatically averages the 5 rows",
          "SQL picks the 3rd row randomly",
          "SQL turns `>` into `LIKE`"
        ],
        "correctIndex": 0,
        "explanation": "Match operator to shape: `=`, `>`, `<` require a 1-value scalar subquery; `IN` accepts a 1-column list of many values."
      },
      {
        "q": "Watch out for `NOT IN` with `NULL`s! Why is `NOT EXISTS` (or filtering `IS NOT NULL` inside the subquery) safer than `WHERE id NOT IN (SELECT id FROM ...)`?",
        "options": [
          "If the subquery list contains even ONE `NULL`, `NOT IN` evaluates to UNKNOWN and unexpectedly returns ZERO rows!",
          "`NOT IN` is invalid SQL syntax",
          "`NOT IN` deletes rows",
          "`NOT IN` only works on dates"
        ],
        "correctIndex": 0,
        "explanation": "Because `x != NULL` is unknown, a single `NULL` poisons `NOT IN` — a famous senior SQL edge case!"
      }
    ]
  },
  "L20": {
    "zeroAssumption": "Ever stared at a 40-line nested SQL query full of triple parentheses `(((SELECT ...)))` and felt dizzy? A **CTE (Common Table Expression — `WITH ... AS (...)`)** breaks a complex problem into clean, named, top-to-bottom steps — like reading a neat recipe instead of tangled spaghetti!",
    "extraConcept": "Compare reading a CTE top-to-bottom:\n```sql\nWITH student_totals AS (\n  SELECT student_id, SUM(amount) AS total_spent\n  FROM orders WHERE status = 'Paid'\n  GROUP BY student_id\n)\nSELECT s.name, st.total_spent,\n       RANK() OVER (ORDER BY st.total_spent DESC) AS spend_rank\nFROM student_totals st\nJOIN students s ON st.student_id = s.student_id;\n```\nNotice how you ALSO unlock **Window Functions (`RANK() OVER (...)`, `SUM() OVER (ORDER BY ...)`, `LAG()`)** cleanly right on top of a CTE! Unlike `GROUP BY` (which collapses rows), Window Functions let you keep every detail row while adding rankings, running totals, and % of total right beside it!",
    "workedExample": {
      "title": "Olamide Rewrites a Tangled 3-Level Nested Query Into Readable CTEs + RANK()",
      "scenario": "A legacy revenue-ranking query had 4 nested subqueries that nobody on the analytics team dared edit because one misplaced parenthesis broke everything.",
      "walkthrough": "Olamide refactored it into two named CTEs (`paid_orders` -> `city_revenue`) followed by `RANK() OVER (ORDER BY total_rev DESC)` and `% of total` (`100.0 * total_rev / SUM(total_rev) OVER ()`).",
      "result": "New junior hires understood the logic in 60 seconds, and adding a Q4 filter took 10 seconds instead of an hour."
    },
    "extraQuizzes": [
      {
        "q": "What is the biggest practical advantage of writing a **CTE (`WITH step_one AS (...)`)** instead of deeply nested subqueries?",
        "options": [
          "Top-to-bottom human readability, easy step-by-step debugging, and the ability to reference the named CTE cleanly in the final query",
          "CTEs permanently save new tables to the server disk forever",
          "CTEs skip `WHERE` filters",
          "CTEs eliminate the need for `SELECT`"
        ],
        "correctIndex": 0,
        "explanation": "CTEs exist only for the duration of that query and turn complex multi-stage analytics into clear, modular building blocks."
      },
      {
        "q": "How does a **Window Function** like `SUM(amount) OVER (ORDER BY order_date)` differ from `GROUP BY`?",
        "options": [
          "`GROUP BY` collapses rows into one summary row per group; a Window Function preserves EVERY original row while computing a running total, rank, or moving average beside it",
          "Window Functions delete detail rows",
          "Window Functions only work without `FROM`",
          "`GROUP BY` cannot compute `SUM`"
        ],
        "correctIndex": 0,
        "explanation": "Window functions (`OVER (PARTITION BY ... ORDER BY ...)`) are the single biggest leap from intermediate to senior analytics SQL."
      },
      {
        "q": "What is the difference between `RANK()` and `DENSE_RANK()` when two students tie for 1st place?",
        "options": [
          "`RANK()` outputs `1, 1, 3` (skips 2); `DENSE_RANK()` outputs `1, 1, 2` (no gaps in rank numbers)",
          "They are identical",
          "`DENSE_RANK()` ignores ties completely",
          "`RANK()` sorts ascending only"
        ],
        "correctIndex": 0,
        "explanation": "Use `DENSE_RANK()` whenever you want 'Top 3 Revenue Tiers' with zero skipped numbers on ties."
      }
    ]
  },
  "L21": {
    "zeroAssumption": "Total signups going up feels good — until you realize nobody comes back after Month 1! **Cohort Analysis** groups customers by WHEN they first joined (e.g., `'2026-01 Cohort'` vs `'2026-02 Cohort'`) so you can see honestly whether retention and repeat purchases are getting stronger or weaker over time.",
    "extraConcept": "Building a Cohort table in pure SQL takes just two clean CTE steps:\n1. **`first_purchase` CTE**: Find each customer's very first order date (`MIN(order_date)`) and trim it to year-month (`SUBSTR(MIN(order_date), 1, 7) AS cohort_month`).\n2. **Join back to `orders`**: Compare every subsequent order against the customer's `cohort_month` to measure repeat buyers, enrollment velocity, and Customer Lifetime Value (LTV) per cohort!\n\nWhy do investors and product leaders obsess over cohorts? Because a sudden ad surge can hide terrible churn in total monthly revenue — cohorts expose retention truth instantly!",
    "workedExample": {
      "title": "Ebun Discovers February Batch Students Had 2.4× Higher Repeat Course Purchases",
      "scenario": "Overall repeat enrollments looked flat at 18%. Nobody knew whether recent onboarding improvements were actually helping.",
      "walkthrough": "Ebun grouped students by signup month (`cohort_month`) in a SQL CTE and calculated 60-day repeat purchase rate per cohort: January = 12%, February (after adding the interactive studio!) = 29%!",
      "result": "Cohort analysis proved the new interactive studio more than doubled repeat learning — justifying full rollout across all tracks."
    },
    "extraQuizzes": [
      {
        "q": "How do you identify each customer's **Acquisition Cohort Month** from an `orders` table in SQL?",
        "options": [
          "Group by `student_id` and extract the year-month of their EARLIEST order: `SUBSTR(MIN(order_date), 1, 7)`",
          "Use `MAX(order_date)`",
          "Count all rows without `GROUP BY`",
          "Sort alphabetically by student name"
        ],
        "correctIndex": 0,
        "explanation": "A customer's cohort is anchored permanently to their very first signup or purchase date (`MIN(date)`)."
      },
      {
        "q": "Why can high total monthly revenue hide a dangerous retention problem that **Cohort Analysis** catches immediately?",
        "options": [
          "Heavy spending on brand-new ads can mask the fact that older cohorts are churning away and never buying a second time",
          "Total revenue cannot be calculated with `SUM()`",
          "Cohort analysis removes all new customers",
          "SQL cannot add monthly revenue"
        ],
        "correctIndex": 0,
        "explanation": "Separating brand-new acquisition from existing-cohort repeat behavior reveals true product-market health."
      },
      {
        "q": "What metric measures the total cumulative revenue generated by an average customer in a cohort over time?",
        "options": [
          "Customer Lifetime Value (LTV = Cohort Total Revenue / Cohort Unique Customers)",
          "Standard Error",
          "Primary Key Length",
          "Index Cardinality"
        ],
        "correctIndex": 0,
        "explanation": "Tracking LTV per cohort lets marketing know the exact maximum Customer Acquisition Cost (CAC) they can safely afford."
      }
    ]
  },
  "L22": {
    "zeroAssumption": "Finance teams LOVE data analysts who can write **Reconciliation Queries**! Reconciliation simply compares what your order system *expected* to collect (`SUM(course.fee)`) against what actually landed in the bank (`SUM(order.amount)`) to spot underpayments, discounts, or missing settlements to the exact kobo.",
    "extraConcept": "Look at how crisp a SQL Financial Reconciliation Audit is:\n- Join `orders o` to `courses c` on `o.course_id = c.course_id`.\n- Compute `c.fee - o.amount AS variance_ngn`.\n- Flag any `status = 'Paid'` row where `o.amount < c.fee` (unauthorized discount or partial transfer!) AND sum all `status = 'Pending'` rows as `At-Risk Receivables`.\n- Calculate **Collection Efficiency %** = `100.0 * Paid_Revenue / (Paid_Revenue + Pending_Revenue)`!\n\nRemember integer division in SQLite/Postgres: `4 / 5` gives `0` unless you multiply by `1.0` (`100.0 * paid / total`) — ALWAYS use `100.0` for clean decimal percentages!",
    "workedExample": {
      "title": "Gbenga Catches ₦310,000 in Unmatched Partial Transfers Before Quarter Close",
      "scenario": "During Q3 reconciliation, the accounting ledger was ₦310,000 short of catalog course revenue and Finance spent two days searching spreadsheets manually.",
      "walkthrough": "Gbenga wrote a 9-line SQL reconciliation query comparing `o.amount` vs `c.fee` across every paid order and sorting by largest variance.",
      "result": "In 15 milliseconds, SQL pinpointed 7 orders where students paid an older promo fee without a discount code — closing the audit in 10 minutes instead of 2 days."
    },
    "extraQuizzes": [
      {
        "q": "In SQLite and PostgreSQL, what does `SELECT 3 / 4;` return if both numbers are `INTEGER`s, and how do you fix it to get `0.75`?",
        "options": [
          "Integer division truncates `3 / 4` to `0`! Multiply by `1.0` (`3.0 / 4` or `1.0 * paid / total`) to force decimal floating division (`0.75`)",
          "It automatically returns `0.75`",
          "It returns `75%`",
          "It crashes with `#DIV/0!`"
        ],
        "correctIndex": 0,
        "explanation": "Integer division silently turns conversion rates and margins into `0` — multiplying by `100.0` or `1.0` avoids this classic bug!"
      },
      {
        "q": "What is the purpose of a SQL **Payment Reconciliation Audit**?",
        "options": [
          "To verify that actual collected payments (`orders.amount`) match expected catalog fees (`courses.fee`) and isolate pending receivables, underpayments, or duplicate charges",
          "To delete all pending orders",
          "To change student names to uppercase",
          "To slow down checkout speed"
        ],
        "correctIndex": 0,
        "explanation": "Automated SQL reconciliation catches revenue leakage and accounting discrepancies in milliseconds."
      },
      {
        "q": "How do you safely guard a SQL division like `paid_rev / total_rev` against a divide-by-zero crash when a newly launched region has `total_rev = 0`?",
        "options": [
          "Use `paid_rev * 100.0 / NULLIF(total_rev, 0)` (turns `0` denominator safely into `NULL` instead of crashing!)",
          "Add `1000` to every denominator",
          "Delete the region",
          "Divide by `status`"
        ],
        "correctIndex": 0,
        "explanation": "`NULLIF(x, 0)` is SQL's cleanest divide-by-zero shield — wrap in `COALESCE(..., 0)` if you want `0%` displayed!"
      }
    ]
  },
  "L23": {
    "zeroAssumption": "Imagine looking for one word inside a 900-page textbook. Without the **Index** at the back, you'd have to flip all 900 pages one by one (a **Full Table Scan**)! A **Database Index** works the exact same way — letting SQL jump straight to matching rows in 2 milliseconds instead of 20 seconds!",
    "extraConcept": "Even as an analyst (not a DBA), knowing 4 query-performance rules makes you a hero to engineering teams:\n1. **Never wrap an indexed column inside a function in `WHERE`!** Writing `WHERE YEAR(order_date) = 2026` forces a slow Full Table Scan because SQL can't use the date index! Write a **SARGable** range instead: `WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'`!\n2. **Filter early in `WHERE`** before joining or grouping millions of rows.\n3. **Select only the columns you need** (avoid `SELECT *` on wide 80-column tables).\n4. **Inspect `EXPLAIN QUERY PLAN`** to verify whether your query uses `SEARCH USING INDEX` vs slow `SCAN TABLE`!",
    "workedExample": {
      "title": "Damilare Speeds Up a 42-Second Dashboard Query to 0.18 Seconds With One SARGable Fix",
      "scenario": "A BI dashboard backed by 6 million order rows took 42 seconds to load every morning because the query filtered `WHERE SUBSTR(order_date, 1, 4) = '2026'`.",
      "walkthrough": "Damilare ran `EXPLAIN`, saw a Full Table Scan ignoring the `order_date` index, and rewrote the filter as `WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'`.",
      "result": "The query immediately switched to an Index Range Scan — slashing dashboard load time from 42 seconds to 180 milliseconds (230× faster)!"
    },
    "extraQuizzes": [
      {
        "q": "Why is `WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'` much faster on a 10-million-row indexed table than `WHERE SUBSTR(order_date, 1, 4) = '2026'`?",
        "options": [
          "Wrapping an indexed column inside a function disables the index and forces a slow Full Table Scan; a clean range filter lets SQL use the index directly ('SARGable')",
          "Because `SUBSTR` only works on 100 rows",
          "Because `<` is faster than `=`",
          "Range filters return fewer columns"
        ],
        "correctIndex": 0,
        "explanation": "Writing SARGable (Search ARGument-able) predicates is one of the highest-leverage production SQL skills."
      },
      {
        "q": "Why shouldn't engineers simply slap a Database Index onto EVERY single column of a table?",
        "options": [
          "Every extra index takes extra disk space AND slows down `INSERT`, `UPDATE`, and `DELETE` writes because the database must update all indexes on every new row",
          "SQL only allows 1 index per database",
          "Indexes make `SELECT` queries slower",
          "Indexes delete `NULL` values"
        ],
        "correctIndex": 0,
        "explanation": "Indexes accelerate reads (`SELECT`) at a small cost to writes and storage — index primary keys, foreign keys, and frequent `WHERE`/`JOIN` columns."
      },
      {
        "q": "Which SQL command lets you preview HOW the database engine plans to execute your query (Index Search vs Full Table Scan)?",
        "options": [
          "`EXPLAIN` / `EXPLAIN QUERY PLAN`",
          "`DESCRIBE COLOR`",
          "`ORDER BY SPEED`",
          "`LIMIT FAST`"
        ],
        "correctIndex": 0,
        "explanation": "`EXPLAIN` reveals bottlenecks objectively so you optimize with proof instead of guesswork."
      }
    ]
  },
  "L24": {
    "zeroAssumption": "You now hold every real-world SQL skill used by data analysts at banks, fintechs, e-commerce companies, and global tech teams! This Capstone pulls `JOIN`, `CTE`, `CASE WHEN`, `COALESCE`, `Window Functions`, and Reconciliation together into one impressive portfolio audit.",
    "extraConcept": "Every great SQL Portfolio Audit on GitHub or in a technical interview answers 4 executive questions cleanly inside ONE well-commented `.sql` script:\n1. **Revenue & Growth Health**: Paid vs Pending revenue, collection rate %, and monthly velocity.\n2. **Geographic & Product Concentration**: Multi-table `JOIN` + `GROUP BY` + `RANK() OVER (...)` showing top cities and courses + `% of Total`.\n3. **Funnel & Leakage Audit**: `LEFT JOIN ... WHERE order_id IS NULL` surfacing unconverted leads + `fee - amount` reconciliation variances.\n4. **Actionable Executive Memo**: 3 crisp bullet takeaways turning query outputs into real business priorities!",
    "workedExample": {
      "title": "Chiamaka Publishes Her SQL Database Audit on GitHub and Lands 3 Analyst Interviews",
      "scenario": "Chiamaka wanted proof of real SQL fluency beyond listing 'SQL' on her resume.",
      "walkthrough": "She ran all 6 Greach SQL Studio Capstone queries in SQLite, documented her business questions, CTE pipeline, reconciliation checks, and 3 concrete revenue recommendations in a clean GitHub repository.",
      "result": "Recruiters cited her clean CTEs, `LEFT JOIN` anti-join, and Window Function `% of total` audit directly in three interview invitations."
    },
    "extraQuizzes": [
      {
        "q": "In a professional Executive SQL Database Audit, which combination proves true senior-level SQL mastery?",
        "options": [
          "Clean named CTEs (`WITH`), accurate multi-table `JOIN`s with verified row counts, `COALESCE`/`NULLIF` safety guards, Window Function rankings/`% of total`, and clear business recommendations",
          "One gigantic unreadable 80-line `SELECT *` with zero comments",
          "Hardcoding calculated totals manually inside Excel",
          "Using `INNER JOIN` to hide unconverted customers"
        ],
        "correctIndex": 0,
        "explanation": "Readable, defensive, accurately audited SQL paired with business storytelling is the gold standard worldwide."
      },
      {
        "q": "Before handing your Capstone SQL report numbers to an executive, what 30-second sanity check should you ALWAYS run?",
        "options": [
          "Compare total `SUM(amount)` from your multi-table joined CTE against a simple `SELECT SUM(amount) FROM orders WHERE status = 'Paid'` to guarantee zero join fan-out duplication!",
          "Delete all comments from the SQL file",
          "Remove `ORDER BY` so rows look random",
          "Change `Paid` to `Pending`"
        ],
        "correctIndex": 0,
        "explanation": "Reconciling your joined output total back to the raw fact table total guarantees 100% mathematical accuracy."
      },
      {
        "q": "How does SQL fit together with Excel, Power BI, and Python in a modern Data Analyst's daily workflow?",
        "options": [
          "SQL extracts, joins, cleans, and aggregates large database tables accurately at the source -> then feeds clean summary datasets into Excel, Power BI, or Python for dashboards and modeling",
          "SQL replaces Excel, Power BI, and Python completely",
          "SQL is only used after charts are printed",
          "SQL cannot export data to CSV or Power BI"
        ],
        "correctIndex": 0,
        "explanation": "SQL is the universal backbone that powers downstream Excel dashboards, Power BI star schemas, and Python pipelines."
      }
    ]
  }
};
  CURRICULUM.forEach(function (mod) {
    (mod.lessons || []).forEach(function (l) {
      const e = SQL_ENRICHMENT[l.id];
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
      "id": "L25",
      "title": "25. Combining Datasets With UNION vs UNION ALL & Self-Joins",
      "duration": "17 min self-paced",
      "zeroAssumption": "Need to stack two separate regional sales tables vertically (`Lagos_2025` + `Lagos_2026`), OR compare an employee's salary directly against their own manager sitting in the EXACT SAME table? `UNION ALL` and **Self-Joins** handle both in 4 clean lines!",
      "concept": "Know the crucial speed & accuracy difference between **`UNION`** and **`UNION ALL`**:\n- **`UNION ALL`**: Simply stacks Table A on top of Table B at blazing speed, keeping EVERY row (including duplicates). Use `UNION ALL` 90% of the time when stacking distinct quarters (`Q1` + `Q2`) because it skips an expensive sorting deduplication pass!\n- **`UNION`**: Stacks Table A + Table B AND automatically deletes exact duplicate rows (handy when merging two overlapping email lists!). Both queries MUST have the **exact same number of columns** in matching order.\n\nMeanwhile, a **Self-Join** joins a table back onto *itself* using two different aliases (`FROM employees e LEFT JOIN employees m ON e.manager_id = m.employee_id`) — letting you display every employee right beside their own manager's name, or pair customers living in the same city!\n\nWhen writing a Self-Join on an employee hierarchy or customer referral table, draw two quick mini-tables side by side labeled `e (Employee)` and `m (Manager)` on scratch paper first — visualizing which foreign key points to which primary key prevents reversed-join confusion immediately.",
      "workedExample": {
        "title": "Rotimi Merges Historical Archive & Live Orders Safely With UNION ALL",
        "scenario": "Orders from 2025 lived in `orders_archive` while 2026 orders lived in `orders_live`. A junior analyst used `UNION`, which accidentally dropped 14 legitimate identical-amount cash orders on the same day!",
        "walkthrough": "Rotimi switched to `UNION ALL` (preserving every legitimate transaction AND running 4× faster!) and added a `'2025'` vs `'2026'` source tag column.",
        "result": "Full 2-year financial history reconciled to the exact Naira with zero dropped rows."
      },
      "glossary": [
        {
          "term": "UNION ALL",
          "meaning": "Stacks two matching `SELECT` results vertically keeping ALL rows — faster and safer for financial transactions."
        },
        {
          "term": "UNION",
          "meaning": "Stacks two matching `SELECT` results vertically and automatically removes exact duplicate rows."
        },
        {
          "term": "Self-Join",
          "meaning": "Joining a table to itself using two distinct aliases (`e` and `m`) to compare rows within the same table (hierarchies, org charts, duplicates)."
        }
      ],
      "steps": [
        {
          "title": "Verify matching column count & order",
          "detail": "Ensure both `SELECT` queries output the exact same number of columns in compatible types (e.g., `order_id, amount, 'Archive' AS src`).",
          "result": "Zero column-mismatch errors."
        },
        {
          "title": "Stack cleanly with UNION ALL",
          "detail": "Place `UNION ALL` between the two `SELECT` statements and put a single `ORDER BY` at the very bottom of the combined query.",
          "result": "One unified multi-period result set."
        },
        {
          "title": "Practice a Self-Join alias pattern",
          "detail": "Join `students a JOIN students b ON a.city = b.city AND a.student_id < b.student_id` to find study-partner pairs in the same city without pairing anyone with themselves!",
          "result": "Clean unique peer pairs inside one table."
        }
      ],
      "formula": "SELECT student_id, amount, 'Paid' AS bucket FROM orders WHERE status = 'Paid'\nUNION ALL\nSELECT student_id, amount, 'Pending' AS bucket FROM orders WHERE status <> 'Paid'\nORDER BY amount DESC;",
      "syntax": "SELECT student_id, amount, 'Paid' AS bucket FROM orders WHERE status = 'Paid'\nUNION ALL\nSELECT student_id, amount, 'Pending' AS bucket FROM orders WHERE status <> 'Paid'\nORDER BY amount DESC;",
      "code": "SELECT student_id, amount, 'Paid' AS bucket FROM orders WHERE status = 'Paid'\nUNION ALL\nSELECT student_id, amount, 'Pending' AS bucket FROM orders WHERE status <> 'Paid'\nORDER BY amount DESC;",
      "breakdown": [
        "`UNION ALL` stacks rows vertically without wasting CPU scanning for duplicates.",
        "`ORDER BY` belongs ONCE at the very end of the combined `UNION` query.",
        "Using `<` (`a.id < b.id`) in a Self-Join avoids pairing a row with itself AND avoids mirror duplicates `(A,B)` + `(B,A)`!"
      ],
      "proTip": "In SQL interviews, ALWAYS explain WHY you chose `UNION ALL` over `UNION` (faster performance + prevents accidentally deleting legitimate identical transactions!).",
      "commonMistake": "Using `UNION` instead of `UNION ALL` on financial transaction tables — silently erasing two real orders that happened to share the same date, product, and amount!",
      "practiceTask": "Try running the `UNION ALL` example above in our Live SQLite Studio to see Paid and Pending buckets stacked into one unified view.",
      "quizzes": [
        {
          "q": "What is the key difference between `UNION` and `UNION ALL` in SQL?",
          "options": [
            "`UNION` removes duplicate rows (slower sort/dedup pass); `UNION ALL` keeps EVERY row from both queries (faster and safer for transactions!)",
            "`UNION ALL` joins tables horizontally like `INNER JOIN`",
            "`UNION` deletes the second table",
            "They are 100% identical"
          ],
          "correctIndex": 0,
          "explanation": "Default to `UNION ALL` unless you explicitly want SQL to deduplicate identical rows."
        },
        {
          "q": "What strict requirement must two `SELECT` statements obey to be combined with `UNION` or `UNION ALL`?",
          "options": [
            "Both `SELECT` lists must have the exact same number of columns in compatible data-type order",
            "Both tables must have identical row counts",
            "Both must use `GROUP BY`",
            "Neither can contain a `WHERE` clause"
          ],
          "correctIndex": 0,
          "explanation": "Vertical stacking aligns columns by position, so column counts and compatible types must match."
        },
        {
          "q": "When is a **SQL Self-Join** (`FROM employees e LEFT JOIN employees m ON e.manager_id = m.emp_id`) used?",
          "options": [
            "When rows inside a SINGLE table reference other rows in that exact same table (like Employee -> Manager hierarchies or finding same-city pairs)",
            "When deleting duplicate databases",
            "When exporting to Excel",
            "When creating Primary Keys"
          ],
          "correctIndex": 0,
          "explanation": "Two distinct table aliases let SQL treat one table as two logical copies during a join."
        },
        {
          "q": "Why should you write `LEFT JOIN` (rather than `INNER JOIN`) when joining `employees e` to `employees m` to list every worker alongside their manager?",
          "options": [
            "So the CEO (whose `manager_id IS NULL`) isn't accidentally dropped from the company directory!",
            "`INNER JOIN` doesn't support aliases",
            "`LEFT JOIN` doubles everyone's salary",
            "SQL forbids `INNER JOIN` on self-joins"
          ],
          "correctIndex": 0,
          "explanation": "A `LEFT JOIN` preserves the top executive (`manager = NULL`) cleanly while matching everyone else."
        }
      ],
      "quiz": {
        "q": "What is the key difference between `UNION` and `UNION ALL` in SQL?",
        "options": [
          "`UNION` removes duplicate rows (slower sort/dedup pass); `UNION ALL` keeps EVERY row from both queries (faster and safer for transactions!)",
          "`UNION ALL` joins tables horizontally like `INNER JOIN`",
          "`UNION` deletes the second table",
          "They are 100% identical"
        ],
        "correctIndex": 0,
        "explanation": "Default to `UNION ALL` unless you explicitly want SQL to deduplicate identical rows."
      }
    }
  ],
  "mod5": [
    {
      "id": "L26",
      "title": "26. Window Functions Deep-Dive: ROW_NUMBER, RANK, DENSE_RANK & Top-N Per Group",
      "duration": "20 min self-paced",
      "zeroAssumption": "This single SQL pattern appears in **7 out of 10 global Data Analyst technical interviews**: *'Find the Top 2 highest-paying orders INSIDE EACH COURSE (or EACH CITY)!'* Plain `LIMIT 2` only gives 2 rows total — **Window Functions (`PARTITION BY`)** solve 'Top-N Per Group' cleanly in 6 lines!",
      "concept": "Look at the magic anatomy of a Window Function: `FUNC() OVER (PARTITION BY group_col ORDER BY sort_col DESC)`:\n- **`PARTITION BY course_id`**: Think of `PARTITION BY` as 'reset the counter cleanly for EVERY single course!' (just like slicing the deck into separate mini-leaderboards per course without collapsing rows!).\n- **`ROW_NUMBER()`**: Always assigns unique sequential numbers `1, 2, 3, 4` even on ties (best for deduplicating latest row per customer: `WHERE rn = 1`!).\n- **`RANK()`**: Ties share the same rank and skip the next number (`1, 1, 3`).\n- **`DENSE_RANK()`**: Ties share the same rank with NO skipped gap (`1, 1, 2` — best for 'Top 3 Salary Tiers per Department'!).\n\nRemember: you CANNOT write `WHERE ROW_NUMBER() OVER (...) <= 2` directly because Window Functions run AFTER `WHERE`! Simply wrap the Window Function inside a clean **CTE (`WITH ranked AS (...)`)** and filter `WHERE rnk <= 2` in the outer query!",
      "workedExample": {
        "title": "Amaka Solves the Classic 'Latest Order Per Customer' Interview Problem in 45 Seconds",
        "scenario": "During a live SQL screen for a senior analyst role, Amaka was asked: 'Pull the exact MOST RECENT paid order (order_id, date, amount) for EVERY single student — no duplicate students!'",
        "walkthrough": "Amaka wrote a CTE using `ROW_NUMBER() OVER (PARTITION BY student_id ORDER BY order_date DESC, order_id DESC) AS rn`, then selected `WHERE rn = 1`.",
        "result": "Clean, zero-duplicate, deterministic tie-breaking — the interviewer immediately gave her full marks and praised her `order_id DESC` tie-breaker!"
      },
      "glossary": [
        {
          "term": "PARTITION BY",
          "meaning": "Splits the window calculation into independent groups (e.g., per city or per course) WITHOUT collapsing detail rows like `GROUP BY`."
        },
        {
          "term": "ROW_NUMBER() = 1",
          "meaning": "The gold-standard SQL deduplication & 'Latest Record Per Customer' pattern."
        },
        {
          "term": "DENSE_RANK()",
          "meaning": "Ranks items with ties receiving the same rank and zero gaps (`1, 1, 2, 3`)."
        }
      ],
      "steps": [
        {
          "title": "Write the Window Function inside a CTE",
          "detail": "Add `ROW_NUMBER() OVER (PARTITION BY course_id ORDER BY amount DESC) AS rn` inside `WITH ranked AS (...)`.",
          "result": "Every order receives a clean 1, 2, 3 rank scoped inside its own course!"
        },
        {
          "title": "Filter the CTE cleanly in the outer SELECT",
          "detail": "Write `SELECT * FROM ranked WHERE rn <= 2;` right below the CTE.",
          "result": "Exact Top 2 orders per course returned cleanly with zero syntax errors."
        },
        {
          "title": "Test live in our SQLite 3.45 WASM Studio",
          "detail": "Click 'Try in Lab' — our real browser SQLite engine executes `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` natively!",
          "result": "Instant live proof in under 10 milliseconds."
        }
      ],
      "formula": "WITH ranked_orders AS (\n  SELECT order_id, course_id, amount,\n         ROW_NUMBER() OVER (PARTITION BY course_id ORDER BY amount DESC) AS rn,\n         DENSE_RANK() OVER (PARTITION BY course_id ORDER BY amount DESC) AS drnk\n  FROM orders\n  WHERE status = 'Paid'\n)\nSELECT * FROM ranked_orders WHERE rn <= 2;",
      "syntax": "WITH ranked_orders AS (\n  SELECT order_id, course_id, amount,\n         ROW_NUMBER() OVER (PARTITION BY course_id ORDER BY amount DESC) AS rn,\n         DENSE_RANK() OVER (PARTITION BY course_id ORDER BY amount DESC) AS drnk\n  FROM orders\n  WHERE status = 'Paid'\n)\nSELECT * FROM ranked_orders WHERE rn <= 2;",
      "code": "WITH ranked_orders AS (\n  SELECT order_id, course_id, amount,\n         ROW_NUMBER() OVER (PARTITION BY course_id ORDER BY amount DESC) AS rn,\n         DENSE_RANK() OVER (PARTITION BY course_id ORDER BY amount DESC) AS drnk\n  FROM orders\n  WHERE status = 'Paid'\n)\nSELECT * FROM ranked_orders WHERE rn <= 2;",
      "breakdown": [
        "`PARTITION BY course_id` restarts ranking at `1` for every distinct course.",
        "Wrapping in a CTE lets you filter `WHERE rn <= 2` cleanly (avoiding 'window function not allowed in WHERE').",
        "Use `ROW_NUMBER()` when you want strictly 1 row per group (deduplication); use `DENSE_RANK()` when tied winners should both appear!"
      ],
      "proTip": "Whenever using `ROW_NUMBER()` to grab a customer's latest event, add a unique tie-breaker like `ORDER BY order_date DESC, order_id DESC` so two same-day orders always pick deterministically!",
      "commonMistake": "Trying to filter `WHERE ROW_NUMBER() OVER (...) = 1` directly inside the same query — always wrap the Window Function inside a CTE first (or use `QUALIFY` in Snowflake/BigQuery/DuckDB).",
      "practiceTask": "Run the CTE above in our Live SQLite Studio, then modify `PARTITION BY course_id` to `PARTITION BY student_id` to pull each student's single biggest order!",
      "quizzes": [
        {
          "q": "How do you retrieve the **Top 2 highest orders PER COURSE** in standard SQL?",
          "options": [
            "Compute `ROW_NUMBER()` (or `DENSE_RANK()`) `OVER (PARTITION BY course_id ORDER BY amount DESC)` inside a CTE, then filter `WHERE rn <= 2` outside",
            "Write `ORDER BY amount DESC LIMIT 2`",
            "Put `ROW_NUMBER()` inside `WHERE` directly",
            "Use `GROUP BY amount`"
          ],
          "correctIndex": 0,
          "explanation": "`LIMIT 2` only returns 2 rows globally; `PARTITION BY` + CTE cleanly returns Top-N inside every group!"
        },
        {
          "q": "Two orders tie for #1 highest amount (`₦25,000` each), followed by `₦15,000`. What ranks do `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` assign?",
          "options": [
            "`ROW_NUMBER: 1, 2, 3` | `RANK: 1, 1, 3` | `DENSE_RANK: 1, 1, 2`",
            "All three assign `1, 1, 2`",
            "All three assign `1, 2, 3`",
            "`RANK` assigns `1, 2, 2`"
          ],
          "correctIndex": 0,
          "explanation": "Mastering the exact tie behavior of all three ranking functions is a staple SQL interview question."
        },
        {
          "q": "Why does `SELECT *, ROW_NUMBER() OVER (ORDER BY amount DESC) AS rn FROM orders WHERE rn = 1;` fail in SQLite, PostgreSQL, and SQL Server?",
          "options": [
            "Because `WHERE` executes BEFORE Window Functions — wrap the Window Function inside a CTE (`WITH ...`) and filter `WHERE rn = 1` in the outer query!",
            "Because `rn` is a reserved keyword",
            "Because `ROW_NUMBER` only works with `ASC`",
            "Because `orders` has too many rows"
          ],
          "correctIndex": 0,
          "explanation": "Window functions run right before `SELECT` / `ORDER BY`, strictly after `WHERE` and `HAVING`."
        },
        {
          "q": "Which ranking function is the safest choice for **deduplicating** a table to keep strictly ONE latest row per `customer_id`?",
          "options": [
            "`ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC, id DESC)` with `WHERE rn = 1`",
            "`RANK()` without tie-breakers",
            "`COUNT(*)`",
            "`SUM()`"
          ],
          "correctIndex": 0,
          "explanation": "`ROW_NUMBER()` guarantees strictly 1 single `rn = 1` row per partition even if timestamps tie."
        }
      ],
      "quiz": {
        "q": "How do you retrieve the **Top 2 highest orders PER COURSE** in standard SQL?",
        "options": [
          "Compute `ROW_NUMBER()` (or `DENSE_RANK()`) `OVER (PARTITION BY course_id ORDER BY amount DESC)` inside a CTE, then filter `WHERE rn <= 2` outside",
          "Write `ORDER BY amount DESC LIMIT 2`",
          "Put `ROW_NUMBER()` inside `WHERE` directly",
          "Use `GROUP BY amount`"
        ],
        "correctIndex": 0,
        "explanation": "`LIMIT 2` only returns 2 rows globally; `PARTITION BY` + CTE cleanly returns Top-N inside every group!"
      }
    },
    {
      "id": "L27",
      "title": "27. Time-Series SQL: LAG, LEAD, Running Totals & Month-over-Month (MoM) Growth %",
      "duration": "20 min self-paced",
      "zeroAssumption": "How do you compare THIS month's revenue against LAST month's revenue in SQL when they sit on two DIFFERENT rows? **`LAG()`** reaches neatly up to the previous row — letting you calculate Month-over-Month `%` growth and cumulative Running Totals in ONE fast query!",
      "concept": "Before Window Functions existed, calculating Month-over-Month (MoM) growth in SQL required ugly, slow self-joins on date math! Today, two clean Window Functions make time-series analytics a breeze:\n1. **Running Total (Cumulative Revenue)**: `SUM(monthly_rev) OVER (ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` adds every month from January up through the current row!\n2. **Prior-Period Comparison (`LAG` & `LEAD`)**: `LAG(monthly_rev, 1) OVER (ORDER BY month)` grabs the exact previous month's revenue cleanly right beside the current month — so MoM Growth % is literally one readable line: `ROUND(100.0 * (monthly_rev - prev_rev) / NULLIF(prev_rev, 0), 1)`!\n\nAlways aggregate to ONE clean row per month inside a CTE (`monthly_sales`) FIRST, and THEN run `LAG()` and Running `SUM()` on top of that monthly CTE so your window walks cleanly month-by-month!\n\nRemember that `LAG()` and `LEAD()` can also accept a `PARTITION BY` clause — for instance, `LAG(rev) OVER (PARTITION BY city ORDER BY ym)` computes separate independent Month-over-Month growth rates for Lagos, Abuja, and Enugu simultaneously inside one clean table!",
      "workedExample": {
        "title": "Olamide Automates Executive MoM Growth & Cumulative Run-Rate Directly in SQL",
        "scenario": "Every month, Olamide exported monthly SQL totals into Excel just to type `=(B3-B2)/B2` for MoM growth and `=SUM($B$2:B3)` for cumulative revenue.",
        "walkthrough": "Olamide built a `monthly` CTE grouped by `SUBSTR(order_date, 1, 7)` and added `LAG(rev) OVER (ORDER BY ym)` plus `SUM(rev) OVER (ORDER BY ym)` directly in SQL.",
        "result": "His BI dashboard pulled ready-to-plot MoM % growth and Running YTD Totals directly from SQL with zero manual Excel middleman!"
      },
      "glossary": [
        {
          "term": "LAG(col, 1) OVER (ORDER BY date)",
          "meaning": "Peeks 1 row BACKWARD in chronological order to pull the previous period's value onto the current row (returns `NULL` on Row 1)."
        },
        {
          "term": "LEAD(col, 1) OVER (ORDER BY date)",
          "meaning": "Peeks 1 row FORWARD in chronological order (great for calculating days until a customer's NEXT repeat purchase!)."
        },
        {
          "term": "Running Total Window",
          "meaning": "`SUM(rev) OVER (ORDER BY ym)` accumulates revenue chronologically from Row 1 up through the current row."
        }
      ],
      "steps": [
        {
          "title": "Aggregate to monthly totals in a CTE first",
          "detail": "Group Paid orders by `SUBSTR(order_date, 1, 7) AS ym` to get one clean row per month.",
          "result": "A crisp chronological monthly time series."
        },
        {
          "title": "Pull prior month with LAG() and compute Running SUM()",
          "detail": "Select `ym, rev, LAG(rev) OVER (ORDER BY ym) AS prev_rev, SUM(rev) OVER (ORDER BY ym) AS running_rev`.",
          "result": "Current month, previous month, and cumulative YTD appear side by side!"
        },
        {
          "title": "Compute safe MoM Growth % with NULLIF",
          "detail": "Add `ROUND(100.0 * (rev - prev_rev) / NULLIF(prev_rev, 0), 1) AS mom_pct`.",
          "result": "Exact MoM % growth with clean `NULL` on Month 1 and zero divide-by-zero crashes."
        }
      ],
      "formula": "WITH monthly AS (\n  SELECT SUBSTR(order_date, 1, 7) AS ym, SUM(amount) AS rev\n  FROM orders WHERE status = 'Paid'\n  GROUP BY SUBSTR(order_date, 1, 7)\n)\nSELECT ym, rev,\n       LAG(rev) OVER (ORDER BY ym) AS prev_rev,\n       SUM(rev) OVER (ORDER BY ym) AS cumulative_rev,\n       ROUND(100.0 * (rev - LAG(rev) OVER (ORDER BY ym)) / NULLIF(LAG(rev) OVER (ORDER BY ym), 0), 1) AS mom_growth_pct\nFROM monthly\nORDER BY ym;",
      "syntax": "WITH monthly AS (\n  SELECT SUBSTR(order_date, 1, 7) AS ym, SUM(amount) AS rev\n  FROM orders WHERE status = 'Paid'\n  GROUP BY SUBSTR(order_date, 1, 7)\n)\nSELECT ym, rev,\n       LAG(rev) OVER (ORDER BY ym) AS prev_rev,\n       SUM(rev) OVER (ORDER BY ym) AS cumulative_rev,\n       ROUND(100.0 * (rev - LAG(rev) OVER (ORDER BY ym)) / NULLIF(LAG(rev) OVER (ORDER BY ym), 0), 1) AS mom_growth_pct\nFROM monthly\nORDER BY ym;",
      "code": "WITH monthly AS (\n  SELECT SUBSTR(order_date, 1, 7) AS ym, SUM(amount) AS rev\n  FROM orders WHERE status = 'Paid'\n  GROUP BY SUBSTR(order_date, 1, 7)\n)\nSELECT ym, rev,\n       LAG(rev) OVER (ORDER BY ym) AS prev_rev,\n       SUM(rev) OVER (ORDER BY ym) AS cumulative_rev,\n       ROUND(100.0 * (rev - LAG(rev) OVER (ORDER BY ym)) / NULLIF(LAG(rev) OVER (ORDER BY ym), 0), 1) AS mom_growth_pct\nFROM monthly\nORDER BY ym;",
      "breakdown": [
        "Aggregating into a `monthly` CTE FIRST guarantees `LAG()` compares month-to-month rather than order-to-order.",
        "`NULLIF(prev_rev, 0)` protects against divide-by-zero crashes.",
        "`100.0 * (...)` prevents SQLite/Postgres integer division from truncating percentages to `0`."
      ],
      "proTip": "Want to measure **Days Between Repeat Purchases** per customer? Use `LAG(order_date) OVER (PARTITION BY student_id ORDER BY order_date)` — instantly revealing your customer reorder cycle!",
      "commonMistake": "Running `LAG(amount)` directly on raw ungrouped `orders` when trying to calculate Monthly Growth — that only compares one individual order to the previous order instead of month-to-month!",
      "practiceTask": "Run the `monthly` CTE query in our Live SQLite WASM Studio right now and inspect `prev_rev`, `cumulative_rev`, and `mom_growth_pct` live!",
      "quizzes": [
        {
          "q": "Which SQL Window Function lets you pull the **previous month's revenue** directly onto the current month's row to compute MoM Growth %?",
          "options": [
            "`LAG(rev, 1) OVER (ORDER BY ym)`",
            "`SUM(rev)`",
            "`GROUP BY ym`",
            "`COALESCE(rev, 0)`"
          ],
          "correctIndex": 0,
          "explanation": "`LAG()` accesses a prior row at a specified offset without needing a self-join."
        },
        {
          "q": "What value does `LAG(rev, 1) OVER (ORDER BY ym)` return on the very FIRST chronological row (January)?",
          "options": [
            "`NULL` (unless you supply an optional 3rd default argument like `LAG(rev, 1, 0)`)",
            "`0` automatically",
            "December's revenue",
            "A syntax error"
          ],
          "correctIndex": 0,
          "explanation": "There is no row before Row 1, so `LAG()` cleanly returns `NULL` (preventing bogus growth % on Month 1!)."
        },
        {
          "q": "How would you compute a **3-Month Moving Average** directly in SQLite/PostgreSQL?",
          "options": [
            "`AVG(rev) OVER (ORDER BY ym ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`",
            "`AVERAGE(rev)`",
            "`LAG(rev, 3)`",
            "`SUM(rev) / 3`"
          ],
          "correctIndex": 0,
          "explanation": "`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` defines an exact sliding 3-row window (2 prior + current)!"
        },
        {
          "q": "If you want to find each customer's **NEXT order date** right beside their current order, which Window Function should you use?",
          "options": [
            "`LEAD(order_date, 1) OVER (PARTITION BY student_id ORDER BY order_date)`",
            "`LAG(order_date, 1)`",
            "`MIN(order_date)`",
            "`DENSE_RANK()`"
          ],
          "correctIndex": 0,
          "explanation": "`LEAD()` looks forward in the partition, making customer journey and retention-gap analysis effortless."
        }
      ],
      "quiz": {
        "q": "Which SQL Window Function lets you pull the **previous month's revenue** directly onto the current month's row to compute MoM Growth %?",
        "options": [
          "`LAG(rev, 1) OVER (ORDER BY ym)`",
          "`SUM(rev)`",
          "`GROUP BY ym`",
          "`COALESCE(rev, 0)`"
        ],
        "correctIndex": 0,
        "explanation": "`LAG()` accesses a prior row at a specified offset without needing a self-join."
      }
    }
  ],
  "mod6": [
    {
      "id": "L28",
      "title": "28. SQL Views, Materialized Thinking & Aceing Global Technical SQL Interviews",
      "duration": "18 min self-paced",
      "zeroAssumption": "Ever written a gorgeous 25-line joined CTE revenue query and dreaded having to paste it into 5 different Power BI and Python reports? Saving it as a **SQL View (`CREATE VIEW`)** lets every tool simply run `SELECT * FROM vw_paid_revenue;` — AND sets you up to breeze through global SQL interviews!",
      "concept": "A **SQL View** is simply a saved, named virtual table backed by a `SELECT` query (`CREATE VIEW vw_clean_orders AS SELECT ...`). It takes zero extra disk storage and always reflects live underlying data whenever anyone queries it! When business rules change (for example, excluding test accounts from revenue), you update the View in ONE single place and every downstream Excel, Power BI, and Python dashboard updates accurately overnight.\n\nAnd when you step into a real **Global SQL Technical Interview** (at fintechs, remote US/UK/EU companies, or top consulting firms), follow this 5-Step Interview Playbook calmly out loud:\n1. **Clarify the Grain & Edge Cases First** (*'Can one customer place multiple orders? Should we include NULLs or pending orders?'*).\n2. **Inspect Primary & Foreign Keys** before writing a single `JOIN`.\n3. **Draft Clean Modular CTEs** (`WITH base AS (...), ranked AS (...)`) instead of tangled nested subqueries.\n4. **Guard Against Classic Traps**: `COUNT(DISTINCT)`, `100.0 *` float division, `NULLIF(denom, 0)`, `COALESCE`, and `LEFT JOIN` right-table filters inside `ON`.\n5. **State Your Sanity Check** (*'I would verify the summed revenue matches raw `orders` to confirm zero join fan-out.'*).",
      "workedExample": {
        "title": "Seun Passes a 45-Minute Live SQL Interview for a Remote European Analytics Team",
        "scenario": "Seun faced two timed live SQL problems: (1) Monthly Retention Cohort % using `LEFT JOIN` + `COUNT(DISTINCT)`, and (2) Top 2 Products per Region with ties using `DENSE_RANK()`.",
        "walkthrough": "Before typing a character, Seun spent 60 seconds clarifying edge cases (ties, NULL dates, cancelled orders), structured clean named CTEs, guarded division with `100.0 / NULLIF(..., 0)`, and narrated his grain check out loud.",
        "result": "The hiring lead hired him on the spot, noting that his structured thinking and defensive edge-case guards stood out above dozens of applicants."
      },
      "glossary": [
        {
          "term": "SQL View (`CREATE VIEW`)",
          "meaning": "A saved virtual table storing a reusable `SELECT` query so analysts and BI tools share one single source of truth."
        },
        {
          "term": "Materialized View",
          "meaning": "A physical cached snapshot of a heavy View refreshed on a schedule (PostgreSQL/Snowflake/BigQuery) for instant BI speed."
        },
        {
          "term": "Grain Check",
          "meaning": "Explicitly verifying what ONE row represents before and after every `JOIN` or `GROUP BY`."
        }
      ],
      "steps": [
        {
          "title": "Create a clean reusable View",
          "detail": "Wrap your vetted 3-table paid-orders query inside `CREATE VIEW vw_paid_sales AS SELECT ...;`.",
          "result": "Any downstream report or BI tool can now query `vw_paid_sales` in one clean line."
        },
        {
          "title": "Drill the 5-Step SQL Interview Checklist",
          "detail": "Practice verbalizing Grain -> Keys -> CTE stages -> Edge-case guards (`NULLIF`, `COALESCE`, `100.0`) before writing code.",
          "result": "Calm, structured problem-solving under live interview pressure."
        },
        {
          "title": "Solve 10 timed problems on PostgreSQL Exercises / DataLemur",
          "detail": "Use the curated links in the Module 6 Resource Hub below to test your skills on real company interview prompts!",
          "result": "True global job readiness in SQL."
        }
      ],
      "formula": "CREATE VIEW vw_paid_sales AS\nSELECT o.order_id, o.order_date, s.name AS student, s.city, c.title AS course, o.amount\nFROM orders o\nINNER JOIN students s ON o.student_id = s.student_id\nINNER JOIN courses c  ON o.course_id  = c.course_id\nWHERE o.status = 'Paid';",
      "syntax": "CREATE VIEW vw_paid_sales AS\nSELECT o.order_id, o.order_date, s.name AS student, s.city, c.title AS course, o.amount\nFROM orders o\nINNER JOIN students s ON o.student_id = s.student_id\nINNER JOIN courses c  ON o.course_id  = c.course_id\nWHERE o.status = 'Paid';",
      "code": "CREATE VIEW vw_paid_sales AS\nSELECT o.order_id, o.order_date, s.name AS student, s.city, c.title AS course, o.amount\nFROM orders o\nINNER JOIN students s ON o.student_id = s.student_id\nINNER JOIN courses c  ON o.course_id  = c.course_id\nWHERE o.status = 'Paid';",
      "breakdown": [
        "Views centralize business logic (`status = 'Paid'`, excluding test emails) so Finance, Marketing, and Power BI always see identical numbers.",
        "Views run live against underlying tables — zero stale CSV exports.",
        "Clear CTEs + defensive edge-case guards win SQL technical interviews worldwide."
      ],
      "proTip": "Keep a personal 1-page SQL Interview Pattern Sheet containing 5 templates: `Anti-Join (LEFT JOIN IS NULL)`, `Conditional Pivot (SUM CASE WHEN)`, `Top-N Per Group (ROW_NUMBER CTE)`, `MoM Growth (LAG + NULLIF)`, and `Cohort Retention`!",
      "commonMistake": "Jumping straight into typing SQL during an interview without clarifying whether duplicates, ties, or NULLs exist in the tables.",
      "practiceTask": "Open our End-of-Module Resource Hub below, launch **DataLemur** or **PgExercises**, and solve 3 real interview questions timed at 10 minutes each!",
      "quizzes": [
        {
          "q": "What is the primary architectural benefit of creating a **SQL View (`CREATE VIEW vw_paid_sales AS ...`)** for a company's analytics team?",
          "options": [
            "It defines trusted business logic (`Paid` filter, clean joins, standard aliases) ONCE so Excel, Power BI, and Python all query the exact same consistent numbers",
            "It deletes the underlying raw tables",
            "It converts SQL into Python",
            "It disables database indexes"
          ],
          "correctIndex": 0,
          "explanation": "Views act as a clean semantic layer — update one business rule in the View and every dashboard stays aligned."
        },
        {
          "q": "How does a **Materialized View** differ from a standard **View**?",
          "options": [
            "A standard View runs its query live every time; a Materialized View physically stores pre-computed results on disk (refreshed on schedule) for ultra-fast BI reads",
            "Standard Views cannot use `JOIN`",
            "Materialized Views cannot be queried with `SELECT`",
            "They are identical"
          ],
          "correctIndex": 0,
          "explanation": "Materialized Views trade slight refresh latency for millisecond speed on massive multi-million-row aggregations."
        },
        {
          "q": "In a live SQL technical interview, what should you do in the VERY FIRST 60 seconds after reading the prompt?",
          "options": [
            "Clarify table grain, primary/foreign keys, tie-breaking rules, and whether NULLs or cancelled rows should be excluded before writing code",
            "Immediately write `SELECT *` without reading the schema",
            "Avoid asking any clarifying questions",
            "Hardcode sample numbers"
          ],
          "correctIndex": 0,
          "explanation": "Asking crisp clarifying questions signals real senior workplace experience."
        },
        {
          "q": "Which 3 defensive SQL guards prevent 90% of silent calculation bugs in production queries?",
          "options": [
            "`100.0 *` (prevent integer division), `NULLIF(denom, 0)` (prevent divide-by-zero), and `COALESCE(val, 0)` (prevent NULL arithmetic contagion)",
            "`SELECT *`, `UNION`, and `ORDER BY 1`",
            "Dropping all indexes",
            "Omitting `ON` clauses"
          ],
          "correctIndex": 0,
          "explanation": "Defensive SQL produces accurate, crash-proof metrics even on messy real-world production data."
        }
      ],
      "quiz": {
        "q": "What is the primary architectural benefit of creating a **SQL View (`CREATE VIEW vw_paid_sales AS ...`)** for a company's analytics team?",
        "options": [
          "It defines trusted business logic (`Paid` filter, clean joins, standard aliases) ONCE so Excel, Power BI, and Python all query the exact same consistent numbers",
          "It deletes the underlying raw tables",
          "It converts SQL into Python",
          "It disables database indexes"
        ],
        "correctIndex": 0,
        "explanation": "Views act as a clean semantic layer — update one business rule in the View and every dashboard stays aligned."
      }
    }
  ]
};
  const MOD_RESOURCES = {
  "mod1": [
    {
      "type": "Interactive Practice",
      "title": "SQLBolt: Interactive Beginner SQL Lessons (1–5)",
      "description": "Zero-setup browser SQL exercises teaching `SELECT`, tables, and core database structure step by step.",
      "url": "https://sqlbolt.com/",
      "actionLabel": "Launch SQLBolt"
    },
    {
      "type": "Official Docs",
      "title": "SQLite Official SQL Language Reference",
      "description": "Authoritative documentation for the exact SQLite 3.45 engine powering your browser lab.",
      "url": "https://www.sqlite.org/lang.html",
      "actionLabel": "SQLite Docs"
    },
    {
      "type": "Practice Script",
      "title": "Module 1 Foundations SELECT Lab (.sql)",
      "description": "Download our commented `.sql` script + companion Excel table reference to practice locally.",
      "downloadPath": "downloads/SQL_M1_Foundations_SELECT_Lab.sql",
      "downloadName": "SQL_M1_Foundations_SELECT_Lab.sql",
      "actionLabel": "Module 1 (.sql)"
    },
    {
      "type": "Quick Reference",
      "title": "W3Schools SQL Interactive Syntax Dictionary",
      "description": "Fast bookmarkable lookup for every SQL keyword, data type, and constraint.",
      "url": "https://www.w3schools.com/sql/",
      "actionLabel": "Open W3Schools"
    }
  ],
  "mod2": [
    {
      "type": "Interactive Practice",
      "title": "SQLBolt: Filtering, Sorting & Wildcard Drills",
      "description": "Interactive hands-on exercises on `WHERE`, `AND`/`OR`, `IN`, `BETWEEN`, and `LIKE`.",
      "url": "https://sqlbolt.com/",
      "actionLabel": "Practice Filtering"
    },
    {
      "type": "Analytics Guide",
      "title": "Mode SQL Tutorial: Basic SQL for Business Analysts",
      "description": "Real-world analytical explanations showing how business analysts filter real datasets.",
      "url": "https://mode.com/sql-tutorial/",
      "actionLabel": "Read Mode Guide"
    },
    {
      "type": "Practice Script",
      "title": "Module 2 Filtering & Sorting Lab (.sql)",
      "description": "Commented `.sql` practice file covering aliases, ranges, and pattern matching.",
      "downloadPath": "downloads/SQL_M2_Filtering_Sorting_WHERE_Lab.sql",
      "downloadName": "SQL_M2_Filtering_Sorting_WHERE_Lab.sql",
      "actionLabel": "Module 2 (.sql)"
    },
    {
      "type": "Dataset",
      "title": "Greach SQL Database Tables (.xlsx)",
      "description": "Inspect the full `students`, `courses`, and `orders` tables side by side in Excel.",
      "downloadPath": "downloads/SQL_Greach_Database_Tables.xlsx",
      "downloadName": "SQL_Greach_Database_Tables.xlsx",
      "actionLabel": "Tables (.xlsx)"
    }
  ],
  "mod3": [
    {
      "type": "Interactive Practice",
      "title": "PostgreSQL Exercises (PgExercises): Aggregation Drills",
      "description": "Gold-standard free interactive PostgreSQL exercises covering `GROUP BY`, `HAVING`, and `COUNT(DISTINCT)`.",
      "url": "https://pgexercises.com/",
      "actionLabel": "Open PgExercises"
    },
    {
      "type": "Analytics Guide",
      "title": "Mode Intermediate SQL: GROUP BY & HAVING Deep Dive",
      "description": "Practical walkthrough of SQL's logical execution order and executive leaderboards.",
      "url": "https://mode.com/sql-tutorial/",
      "actionLabel": "Read Guide"
    },
    {
      "type": "Practice Script",
      "title": "Module 3 Aggregations & HAVING Lab (.sql)",
      "description": "Downloadable `.sql` script drilling `COUNT`, `SUM`, `AVG`, `GROUP BY`, and `HAVING`.",
      "downloadPath": "downloads/SQL_M3_Aggregations_GROUP_BY_HAVING_Lab.sql",
      "downloadName": "SQL_M3_Aggregations_GROUP_BY_HAVING_Lab.sql",
      "actionLabel": "Module 3 (.sql)"
    },
    {
      "type": "Quick Reference",
      "title": "W3Schools SQL Aggregate Functions Reference",
      "description": "Quick examples of every standard SQL aggregate and `ORDER BY` pattern.",
      "url": "https://www.w3schools.com/sql/",
      "actionLabel": "Open Reference"
    }
  ],
  "mod4": [
    {
      "type": "Interactive Practice",
      "title": "PostgreSQL Exercises: Joins, Self-Joins & Subqueries",
      "description": "Real relational database challenges covering `INNER JOIN`, `LEFT JOIN`, Self-Joins, and `UNION ALL`.",
      "url": "https://pgexercises.com/",
      "actionLabel": "Drill Joins"
    },
    {
      "type": "Interactive Practice",
      "title": "SQLBolt: Multi-Table JOINs & NULL Handling",
      "description": "Visual step-by-step practice stitching multiple normalized tables cleanly.",
      "url": "https://sqlbolt.com/",
      "actionLabel": "Practice JOINs"
    },
    {
      "type": "Practice Script",
      "title": "Module 4 Relational JOINs Lab (.sql)",
      "description": "3-table JOIN chains, Anti-Join (`IS NULL`), and `COALESCE` practice queries.",
      "downloadPath": "downloads/SQL_M4_Relational_JOINs_Lab.sql",
      "downloadName": "SQL_M4_Relational_JOINs_Lab.sql",
      "actionLabel": "Module 4 (.sql)"
    },
    {
      "type": "Analytics Guide",
      "title": "Mode SQL Tutorial: Mastering Joins & Unions",
      "description": "Clear visual breakdown of `INNER`, `LEFT`, `FULL OUTER`, and `UNION ALL` trade-offs.",
      "url": "https://mode.com/sql-tutorial/",
      "actionLabel": "Read Tutorial"
    }
  ],
  "mod5": [
    {
      "type": "Official Docs",
      "title": "SQLite Official Window Functions Documentation",
      "description": "Complete reference for `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `LAG()`, `LEAD()`, and frame clauses.",
      "url": "https://www.sqlite.org/windowfunctions.html",
      "actionLabel": "Window Docs"
    },
    {
      "type": "Analytics Guide",
      "title": "Mode Advanced SQL: CTEs, CASE WHEN & Window Functions",
      "description": "Industry-favorite tutorial on CTEs, running totals, and Top-N per group.",
      "url": "https://mode.com/sql-tutorial/",
      "actionLabel": "Read Advanced SQL"
    },
    {
      "type": "Practice Script",
      "title": "Module 5 CASE, Subqueries & CTEs Lab (.sql)",
      "description": "Downloadable `.sql` script featuring conditional pivoting, CTEs, and Window Functions.",
      "downloadPath": "downloads/SQL_M5_CASE_Subqueries_CTEs_Lab.sql",
      "downloadName": "SQL_M5_CASE_Subqueries_CTEs_Lab.sql",
      "actionLabel": "Module 5 (.sql)"
    },
    {
      "type": "Interview Prep",
      "title": "DataLemur: Free Real Company SQL Interview Questions",
      "description": "Practice actual FAANG & fintech SQL Window Function and CTE questions in your browser!",
      "url": "https://datalemur.com/questions",
      "actionLabel": "Practice Interviews"
    }
  ],
  "mod6": [
    {
      "type": "Interview Prep",
      "title": "DataLemur: Timed SQL Interview Challenges",
      "description": "Sharpen cohort analysis, MoM growth, reconciliation, and Window Function speed.",
      "url": "https://datalemur.com/questions",
      "actionLabel": "Open DataLemur"
    },
    {
      "type": "Interactive Practice",
      "title": "PostgreSQL Exercises: Advanced Analytics & Views",
      "description": "Test your complete end-to-end SQL fluency on complex multi-step business schemas.",
      "url": "https://pgexercises.com/",
      "actionLabel": "Solve Challenges"
    },
    {
      "type": "Practice Script",
      "title": "Module 6 Executive Capstone Audit (.sql)",
      "description": "Full production-grade Executive SQL Audit & Reconciliation script ready for GitHub.",
      "downloadPath": "downloads/SQL_M6_Executive_Capstone_Audit.sql",
      "downloadName": "SQL_M6_Executive_Capstone_Audit.sql",
      "actionLabel": "Capstone (.sql)"
    },
    {
      "type": "Official Docs",
      "title": "SQLite Query Optimizer & EXPLAIN QUERY PLAN Guide",
      "description": "Deep technical reference on B-Tree indexes and SARGable query performance.",
      "url": "https://www.sqlite.org/lang.html",
      "actionLabel": "Optimizer Docs"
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
  const COURSE_PDF_CARD = {"type": "PDF Cheat Sheet", "title": "Greach Production SQL & Interview Cheat Sheet (.pdf)", "description": "Downloadable printable PDF covering SQL Execution Order, JOINs, Anti-Joins, CTEs, Window Functions (ROW_NUMBER/LAG) & SARGable Indexes.", "downloadPath": "downloads/Greach_SQL_CheatSheet.pdf", "downloadName": "Greach_SQL_CheatSheet.pdf", "actionLabel": "PDF Cheat Sheet"};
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

  window.GreachSqlCurriculum = {
    MODULE_META: MODULE_META,
    MODULE_TOURS: MODULE_TOURS,
    CURRICULUM: CURRICULUM
  };
})();
