
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Checkout API
router.post("/checkout", async (req, res) => {
    const { customer_id, cart } = req.body;

    // Validate request
    if (
        !Number.isInteger(Number(customer_id)) ||
        Number(customer_id) <= 0 ||
        !Array.isArray(cart) ||
        cart.length === 0
    ) {
        return res.status(400).json({
            message: "Invalid checkout request"
        });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // Verify customer exists
        const [customers] = await connection.execute(
            "SELECT customer_id FROM customers WHERE customer_id = ?",
            [customer_id]
        );

        if (customers.length === 0) {
            throw new Error("Customer not found");
        }

        let total = 0;
        const items = [];

        // Check and lock inventory
        for (const item of cart) {
            if (
                !Number.isInteger(Number(item.product_id)) ||
                !Number.isInteger(item.quantity) ||
                item.quantity <= 0
            ) {
                throw new Error("Invalid product or quantity");
            }

            const [rows] = await connection.execute(
                `SELECT p.product_id, p.price, i.stock_quantity
                 FROM products p
                 JOIN inventory i
                    ON p.product_id = i.product_id
                 WHERE p.product_id = ?
                 FOR UPDATE`,
                [item.product_id]
            );

            if (rows.length === 0) {
                throw new Error("Product not found");
            }

            if (rows[0].stock_quantity < item.quantity) {
                throw new Error(
                    `Insufficient stock for product ID ${item.product_id}`
                );
            }

            const price = Number(rows[0].price);

            total += price * item.quantity;

            items.push({
                product_id: Number(item.product_id),
                quantity: item.quantity,
                price: price
            });
        }

        total = Number(total.toFixed(2));

        // Create order
        const [order] = await connection.execute(
            `INSERT INTO orders
             (customer_id, total_amount, order_status)
             VALUES (?, ?, 'CONFIRMED')`,
            [customer_id, total]
        );

        const orderId = order.insertId;

        // Insert order items and update inventory
        for (const item of items) {

            await connection.execute(
                `INSERT INTO order_items
                 (order_id, product_id, quantity, price_at_purchase)
                 VALUES (?, ?, ?, ?)`,
                [
                    orderId,
                    item.product_id,
                    item.quantity,
                    item.price
                ]
            );

            await connection.execute(
                `UPDATE inventory
                 SET stock_quantity = stock_quantity - ?,
                     version = version + 1
                 WHERE product_id = ?`,
                [item.quantity, item.product_id]
            );
        }

        // Commit transaction
        await connection.commit();

        res.status(201).json({
            message: "Order placed successfully",
            order_id: orderId,
            customer_id: Number(customer_id),
            total_amount: total
        });

    } catch (error) {

        await connection.rollback();

        res.status(400).json({
            message: error.message
        });

    } finally {
        connection.release();
    }
});

module.exports = router;
