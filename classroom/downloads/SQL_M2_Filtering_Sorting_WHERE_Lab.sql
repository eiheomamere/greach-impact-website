-- ============================================================
-- GREACH IMPACT ACADEMY | SQL MODULE 2: SELECT, WHERE & LIKE
-- Focus: Column Aliases, WHERE, AND/OR/IN/BETWEEN, LIKE '%...%'
-- ============================================================

-- Exercise 2.1: Use readable business column aliases (AS)
SELECT name AS student_name, course AS enrolled_track, paid AS payment_verified
FROM students;

-- Exercise 2.2: Filter strictly Completed orders above ₦20,000
SELECT order_id, student_id, amount, status, date
FROM orders
WHERE status = 'Completed' AND amount >= 20000
ORDER BY amount DESC;

-- Exercise 2.3: Pattern matching with LIKE wildcards (find all Excel students)
SELECT id, name, course, cohort
FROM students
WHERE course LIKE '%Excel%';

-- Exercise 2.4: Filter multiple values cleanly using IN (...)
SELECT * FROM courses
WHERE course_id IN ('CRS-SQL-BEG', 'CRS-PBI-BEG', 'CRS-EXC-DASH');
