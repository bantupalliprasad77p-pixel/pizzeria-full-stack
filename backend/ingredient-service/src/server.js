const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const ingredientRoutes = require("./routes/ingredientRoutes");

const app = express();

const PORT = 5002;
const MONGO_URI = "mongodb://127.0.0.1:27017/pizzeria";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Ingredient Service is running",
  });
});

app.use("/api/ingredients", ingredientRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(
        `Ingredient Service running on http://localhost:${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });