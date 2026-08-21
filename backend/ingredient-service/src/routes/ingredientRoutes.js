const express = require("express");

const {
  getIngredients,
  getIngredientById,
} = require("../controllers/ingredientController");

const router = express.Router();

router.get("/", getIngredients);

router.get("/:id", getIngredientById);

module.exports = router;