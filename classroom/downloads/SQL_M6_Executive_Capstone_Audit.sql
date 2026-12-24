-- ============================================================
-- GREACH IMPACT ACADEMY | SQL MODULE 6: EXECUTIVE CAPSTONE AUDIT
-- Complete end-to-end business audit ready for your SQL Portfolio!
-- ============================================================

-- Capstone Query 1: Payment Audit (Collected Cash Flow vs Pending Receivables)
SELECT
  status,
  COUNT(*) AS order_count,
  SUM(amount) AS total_ngn,
  AVG(amount) AS avg_ticket_ngn
FROM orders
GROUP BY status
ORDER BY total_ngn DESC;

-- Capstone Query 2: Course Enrollment & Collected Revenue Leaderboard
SELECT
  c.name AS course_name,
  COUNT(o.order_id) AS total_enrollments,
  SUM(CASE WHEN o.status = 'Completed' THEN o.amount ELSE 0 END) AS collected_revenue
FROM courses c
LEFT JOIN orders o ON c.course_id = o.course_id
GROUP BY c.name
ORDER BY collected_revenue DESC;

-- Capstone Query 3: Cohort Demand Breakdown
SELECT cohort, course, COUNT(*) AS students_enrolled
FROM students
GROUP BY cohort, course
ORDER BY students_enrolled DESC;
