USE shopsync;

DELIMITER //

CREATE PROCEDURE GetCustomerOrders(
    IN p_customer_id INT
)
BEGIN
    SELECT
        o.order_id,
        c.name AS customer_name,
        o.total_amount,
        o.order_status,
        o.created_at
    FROM orders o
    JOIN customers c
        ON o.customer_id = c.customer_id
    WHERE o.customer_id = p_customer_id
    ORDER BY o.created_at DESC;
END //

DELIMITER ;

-- Example execution
CALL GetCustomerOrders(3);