-- ============================================================
-- GREACH IMPACT ACADEMY | SQL MODULE 5: CASE WHEN, SUBQUERIES & CTEs
-- Build executive tiers and multi-step analytical queries cleanly
-- ============================================================

-- Exercise 5.1: Classify every order into Enterprise / Mid-Tier / Standard using CASE WHEN
SELECT
  order_id,
  student_id,
  amount,
  CASE
    WHEN amount >= 50000 THEN 'VIP Bundle'
    WHEN amount >= 25000 THEN 'Pro Track'
    ELSE 'Starter Track'
  END AS revenue_tier
FROM orders
ORDER BY amount DESC;

-- Exercise 5.2: Subquery — Find orders priced ABOVE the overall average order value
SELECT order_id, student_id, amount, status
FROM orders
WHERE amount > (SELECT AVG(amount) FROM orders);

-- Exercise 5.3: Readable Common Table Expression (CTE with WITH)
WITH completed_orders AS (
  SELECT student_id, amount
  FROM orders
  WHERE status = 'Completed'
)
SELECT student_id, SUM(amount) AS total_paid
FROM completed_orders
GROUP BY student_id
ORDER BY total_paid DESC;
