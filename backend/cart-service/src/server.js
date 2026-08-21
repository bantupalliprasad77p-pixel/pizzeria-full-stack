const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const cartRoutes = require("./routes/cartRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// =========================
// ROUTES
// =========================

app.use("/api/cart", cartRoutes);

// =========================
// HEALTH CHECK
// =========================

app.get("/", (req, res) => {
  res.json({
    service: "Cart Service",
    status: "running",
  });
});

// =========================
// MONGODB
// =========================

const PORT = 5003;

mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/pizzeria")
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Cart Service running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });