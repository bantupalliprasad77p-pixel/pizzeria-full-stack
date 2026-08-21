const Ingredient = require("../models/Ingredient");
const ingredients = require("../data/ingredients");

const getIngredients = async (req, res) => {
  try {
    const count = await Ingredient.countDocuments();

    if (count === 0) {
      await Ingredient.insertMany(ingredients);
    }

    const allIngredients = await Ingredient.find().sort({ id: 1 });

    res.status(200).json(allIngredients);
  } catch (error) {
    console.error("Error fetching ingredients:", error);

    res.status(500).json({
      message: "Failed to fetch ingredients",
      error: error.message,
    });
  }
};

const getIngredientById = async (req, res) => {
  try {
    const ingredient = await Ingredient.findOne({
      id: Number(req.params.id),
    });

    if (!ingredient) {
      return res.status(404).json({
        message: "Ingredient not found",
      });
    }

    res.status(200).json(ingredient);
  } catch (error) {
    console.error("Error fetching ingredient:", error);

    res.status(500).json({
      message: "Failed to fetch ingredient",
      error: error.message,
    });
  }
};

module.exports = {
  getIngredients,
  getIngredientById,
};