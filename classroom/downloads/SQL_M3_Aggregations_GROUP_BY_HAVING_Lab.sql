-- ============================================================
-- GREACH IMPACT ACADEMY | SQL MODULE 3: GROUP BY, HAVING & SORT
-- Execution Order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY
-- ============================================================

-- Exercise 3.1: Executive KPI totals across all Completed orders
SELECT
  COUNT(*) AS total_orders,
  SUM(amount) AS total_revenue_ngn,
  AVG(amount) AS avg_order_value,
  MAX(amount) AS largest_order
FROM orders
WHERE status = 'Completed';

-- Exercise 3.2: Student headcount per course track (GROUP BY + ORDER BY)
SELECT course, COUNT(*) AS student_count
FROM students
GROUP BY course
ORDER BY student_count DESC;

-- Exercise 3.3: WHERE vs HAVING — filter groups with >= ₦40,000 collected!
SELECT course_id, COUNT(*) AS paid_orders, SUM(amount) AS collected_revenue
FROM orders
WHERE status = 'Completed'
GROUP BY course_id
HAVING SUM(amount) >= 40000
ORDER BY collected_revenue DESC;
