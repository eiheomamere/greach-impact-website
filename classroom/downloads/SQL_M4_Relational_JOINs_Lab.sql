-- ============================================================
-- GREACH IMPACT ACADEMY | SQL MODULE 4: RELATIONAL JOINS & NULLs
-- Link students.id = orders.student_id AND courses.course_id = orders.course_id
-- ============================================================

-- Exercise 4.1: INNER JOIN students with their orders
SELECT o.order_id, s.name AS student_name, o.amount, o.status, o.date
FROM orders o
INNER JOIN students s ON o.student_id = s.id
ORDER BY o.amount DESC;

-- Exercise 4.2: LEFT JOIN to find students who have NOT placed an order yet!
SELECT s.id, s.name, s.course, o.order_id, o.amount
FROM students s
LEFT JOIN orders o ON s.id = o.student_id;

-- Exercise 4.3: 3-Table JOIN (students + orders + courses)
SELECT o.order_id, s.name AS student_name, c.name AS course_title, o.amount, o.status
FROM orders o
JOIN students s ON o.student_id = s.id
LEFT JOIN courses c ON o.course_id = c.course_id
ORDER BY o.date ASC;
