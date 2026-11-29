USE shopsync;

CREATE VIEW order_summary AS
SELECT
    o.order_id,
    c.name AS customer_name,
    c.email,
    o.total_amount,
    o.order_status,
    o.created_at
FROM orders o
JOIN customers c
    ON o.customer_id = c.customer_id;


CREATE VIEW inventory_summary AS
SELECT
    p.product_id,
    p.product_name,
    c.category_name,
    p.price,
    i.stock_quantity,
    i.version
FROM products p
JOIN categories c
    ON p.category_id = c.category_id
JOIN inventory i
    ON p.product_id = i.product_id;