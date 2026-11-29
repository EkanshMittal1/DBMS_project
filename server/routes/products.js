
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all products
router.get("/", async (req, res) => {
    try {
        const [products] = await db.query(`
            SELECT
                p.product_id,
                p.product_name,
                p.description,
                p.price,
                c.category_name,
                i.stock_quantity
            FROM products p
            JOIN categories c
                ON p.category_id = c.category_id
            JOIN inventory i
                ON p.product_id = i.product_id
        `);

        res.json(products);

    } catch (error) {
        console.error("Product fetch error:", error);

        res.status(500).json({
            message: "Failed to fetch products"
        });
    }
});

module.exports = router;
