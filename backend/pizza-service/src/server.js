const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const pizzaRoutes = require("./routes/pizzaRoutes");

const app = express();

const PORT = 5001;
const MONGO_URI = "mongodb://127.0.0.1:27017/pizzeria";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Pizza Service is running",
  });
});

app.use("/api/pizzas", pizzaRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Pizza Service running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });