USE shopsync;

START TRANSACTION;

UPDATE inventory
SET stock_quantity = stock_quantity - 2
WHERE product_id = 3;

-- Check stock before rollback
SELECT stock_quantity
FROM inventory
WHERE product_id = 3;

ROLLBACK;

-- Check stock after rollback
SELECT stock_quantity
FROM inventory
WHERE product_id = 3;