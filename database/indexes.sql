USE shopsync;

-- Check existing indexes
SHOW INDEX FROM orders;

-- Check query execution plan
EXPLAIN
SELECT *
FROM orders
WHERE customer_id = 3;