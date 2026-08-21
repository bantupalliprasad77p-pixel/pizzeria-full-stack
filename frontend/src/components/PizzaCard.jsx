import { useCart } from "../context/useCart";

const PizzaCard = ({ pizza }) => {
  const { addPizza } = useCart();

  return (
    <div className="pizza-card">

      <div className="pizza-image-wrapper">
        <img
          src={pizza.image}
          alt={pizza.name}
          className="pizza-image"
        />
      </div>

      <div className="pizza-details">

        <div className="pizza-title-row">

          <h3>{pizza.name}</h3>

          <span
            className={`pizza-type ${pizza.type}`}
          >
            {pizza.type === "veg" ? "VEG" : "NON-VEG"}
          </span>

        </div>

        <p className="pizza-description">
          {pizza.description}
        </p>

        <div className="pizza-info">

          <div>
            <strong>Ingredients</strong>

            <p>
              {pizza.ingredients.join(", ")}
            </p>
          </div>

          <div>
            <strong>Toppings</strong>

            <p>
              {pizza.topping.join(", ")}
            </p>
          </div>

        </div>

        <div className="pizza-bottom">

          <span className="pizza-price">
            ₹{pizza.price}
          </span>

          <button
            className="add-cart-button"
            onClick={() => addPizza(pizza)}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
};

export default PizzaCard;