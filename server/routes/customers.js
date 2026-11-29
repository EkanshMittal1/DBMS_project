
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all customers
router.get("/", async (req, res) => {
    try {
        const [customers] = await db.query(`
            SELECT customer_id, name, email
            FROM customers
            ORDER BY name
        `);

        res.json(customers);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to fetch customers"
        });
    }
});

module.exports = router;
