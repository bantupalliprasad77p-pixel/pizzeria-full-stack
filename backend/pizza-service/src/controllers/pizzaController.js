const Pizza = require("../models/Pizza");
const pizzas = require("../data/pizzas");

const getPizzas = async (req, res) => {
  try {
    const count = await Pizza.countDocuments();

    if (count === 0) {
      await Pizza.insertMany(pizzas);
    }

    const allPizzas = await Pizza.find().sort({ id: 1 });

    res.status(200).json(allPizzas);
  } catch (error) {
    console.error("Error fetching pizzas:", error);

    res.status(500).json({
      message: "Failed to fetch pizzas",
      error: error.message,
    });
  }
};

const getPizzaById = async (req, res) => {
  try {
    const pizza = await Pizza.findOne({
      id: req.params.id,
    });

    if (!pizza) {
      return res.status(404).json({
        message: "Pizza not found",
      });
    }

    res.status(200).json(pizza);
  } catch (error) {
    console.error("Error fetching pizza:", error);

    res.status(500).json({
      message: "Failed to fetch pizza",
      error: error.message,
    });
  }
};

module.exports = {
  getPizzas,
  getPizzaById,
};