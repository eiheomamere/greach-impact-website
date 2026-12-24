-- ============================================================
-- GREACH IMPACT ACADEMY | SQL MODULE 1: FOUNDATIONS & SCHEMAS
-- Tables available: students, courses, orders
-- Paste any query below into the SQL Analytics Studio -> Run!
-- ============================================================

-- Exercise 1.1: Inspect all available courses and their fees
SELECT * FROM courses;

-- Exercise 1.2: Select only specific student columns (clean practice!)
SELECT id, name, email, course FROM students LIMIT 5;

-- Exercise 1.3: Inspect Primary Keys (order_id) & Foreign Keys (student_id, course_id)
SELECT order_id, student_id, course_id, amount, status FROM orders;
