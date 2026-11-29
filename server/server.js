
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Import routes
const productRoutes = require("./routes/products");

// Register routes
app.use("/api/products", productRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("ShopSync API is running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`ShopSync server running on port ${PORT}`);
});
