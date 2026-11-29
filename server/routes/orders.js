
const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/checkout", async (req, res) => {
    const { customer_id, cart } = req.body;

    if (!customer_id || !Array.isArray(cart) || cart.length === 0) {
        return res.status(400).json({
            message: "Invalid checkout request"
        });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        let total = 0;
        const items = [];

        // Lock inventory rows and verify stock
        for (const item of cart) {
            const [products] = await connection.execute(
                `SELECT product_id, price, stock_quantity
                 FROM products
                 WHERE product_id = ?
                 FOR UPDATE`,
                [item.product_id]
            );

            if (
                products.length === 0 ||
                !Number.isInteger(item.quantity) ||
                item.quantity <= 0 ||
                products[0].stock_quantity < item.quantity
            ) {
                throw new Error("Insufficient stock or invalid product");
            }

            const price = Number(products[0].price);

            total += price * item.quantity;

            items.push({
                product_id: item.product_id,
                quantity: item.quantity,
                price
            });
        }

        // Create order
        const [order] = await connection.execute(
            `INSERT INTO orders
             (customer_id, total_amount, order_status)
             VALUES (?, ?, 'PENDING')`,
            [customer_id, total]
        );

        const orderId = order.insertId;

        // Insert order items and reduce inventory
        for (const item of items) {
            await connection.execute(
                `INSERT INTO order_items
                 (order_id, product_id, quantity, price)
                 VALUES (?, ?, ?, ?)`,
                [
                    orderId,
                    item.product_id,
                    item.quantity,
                    item.price
                ]
            );

            await connection.execute(
                `UPDATE products
                 SET stock_quantity = stock_quantity - ?
                 WHERE product_id = ?`,
                [item.quantity, item.product_id]
            );
        }

        await connection.commit();

        res.status(201).json({
            message: "Order placed successfully",
            order_id: orderId,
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

