import { useEffect, useState } from "react";
import axios from "axios";

import IngredientCard from "../components/IngredientCard";
import { useCart } from "../context/useCart";

const BuildPizza = () => {

  const [ingredients, setIngredients] = useState([]);

  const [selectedIngredients, setSelectedIngredients] =
    useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const { addCustomPizza } = useCart();


  useEffect(() => {

    const fetchIngredients = async () => {

      try {

        const response = await axios.get(
          "http://localhost:5002/api/ingredients"
        );

        setIngredients(response.data);

      } catch (err) {

        console.error(err);

        setError("Unable to load ingredients.");

      } finally {

        setLoading(false);

      }

    };

    fetchIngredients();

  }, []);


  const toggleIngredient = (ingredient) => {

    const alreadySelected =
      selectedIngredients.some(
        (item) => item.id === ingredient.id
      );

    if (alreadySelected) {

      setSelectedIngredients(
        selectedIngredients.filter(
          (item) => item.id !== ingredient.id
        )
      );

    } else {

      setSelectedIngredients([
        ...selectedIngredients,
        ingredient
      ]);

    }
  };


  const basePrice = 250;

  const toppingsPrice =
    selectedIngredients.reduce(
      (total, ingredient) =>
        total + ingredient.price,
      0
    );

  const totalPrice = basePrice + toppingsPrice;


  const handleAddToCart = () => {

    const customPizza = {

      id: `custom-${Date.now()}`,

      name: "Build Your Pizza",

      price: totalPrice,

      quantity: 1,

      image:
        selectedIngredients[0]?.image ||
        "/images/ingredients.jpeg",

      ingredients: selectedIngredients.map(
        (item) => item.tname
      ),

      isCustom: true

    };

    addCustomPizza(customPizza);

  };


  if (loading) {

    return (
      <div className="loading">
        Loading ingredients...
      </div>
    );

  }


  if (error) {

    return (
      <div className="error-message">
        {error}
      </div>
    );

  }


  return (

    <div className="build-page">

      <div className="build-header">

        <h1>Build Ur Pizza</h1>

        <p>
          Create your own pizza by selecting
          your favorite ingredients.
        </p>

      </div>


      <div className="build-layout">

        {/* INGREDIENTS */}

        <div className="ingredients-container">

          <h2>Choose Your Ingredients</h2>

          <div className="ingredient-grid">

            {ingredients.map((ingredient) => (

              <IngredientCard
                key={ingredient.id}
                ingredient={ingredient}
                selected={
                  selectedIngredients.some(
                    (item) =>
                      item.id === ingredient.id
                  )
                }
                onToggle={toggleIngredient}
              />

            ))}

          </div>

        </div>


        {/* SUMMARY */}

        <div className="pizza-summary">

          <h2>Your Pizza</h2>

          <div className="summary-section">

            {selectedIngredients.length === 0 ? (

              <p className="empty-selection">
                No ingredients selected.
              </p>

            ) : (

              selectedIngredients.map(
                (ingredient) => (

                  <div
                    className="summary-item"
                    key={ingredient.id}
                  >

                    <span>
                      {ingredient.tname}
                    </span>

                    <span>
                      ₹{ingredient.price}
                    </span>

                  </div>

                )
              )

            )}

          </div>


          <div className="price-summary">

            <div>
              <span>Base Pizza</span>
              <strong>₹{basePrice}</strong>
            </div>

            <div>
              <span>Toppings</span>
              <strong>₹{toppingsPrice}</strong>
            </div>

            <hr />

            <div className="total-row">
              <span>Total</span>
              <strong>₹{totalPrice}</strong>
            </div>

          </div>


          <button
            className="build-cart-button"
            onClick={handleAddToCart}
          >
            Add Pizza to Cart
          </button>

        </div>

      </div>

    </div>

  );
};

export default BuildPizza;