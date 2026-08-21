import { useCart } from "../context/useCart";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const pizzaItems = cart.filter((item) => !item.isCustom);
  const customItems = cart.filter((item) => item.isCustom);

  const pizzaTotal = pizzaItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const ingredientTotal = customItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const total = pizzaTotal + ingredientTotal;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1>My Cart</h1>

        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some delicious pizzas to continue.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <h1>My Cart</h1>

      {/* CART ITEMS */}

      <div className="cart-items">

        {cart.map((item) => (

          <div className="cart-item" key={item.id}>

            {/* IMAGE */}

            <div className="cart-item-image">

              <img
                src={item.image}
                alt={item.name}
              />

            </div>


            {/* DETAILS */}

            <div className="cart-item-details">

              <div className="cart-item-title">

                <h3>{item.name}</h3>

                {item.type && (
                  <span
                    className={`cart-type ${item.type}`}
                  >
                    {item.type === "veg"
                      ? "VEG"
                      : "NON-VEG"}
                  </span>
                )}

              </div>

              {item.isCustom && (
                <p className="custom-label">
                  Custom Pizza
                </p>
              )}

              <p className="cart-item-price">
                ₹{item.price}
              </p>

            </div>


            {/* QUANTITY */}

            <div className="quantity-control">

              <button
                onClick={() =>
                  updateQuantity(
                    item.id,
                    item.quantity - 1
                  )
                }
              >
                −
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  updateQuantity(
                    item.id,
                    item.quantity + 1
                  )
                }
              >
                +
              </button>

            </div>


            {/* ITEM TOTAL */}

            <div className="cart-item-total">

              ₹{item.price * item.quantity}

            </div>


            {/* REMOVE */}

            <button
              className="remove-button"
              onClick={() => removeFromCart(item.id)}
            >
              🗑
            </button>

          </div>

        ))}

      </div>


      {/* BILL */}

      <div className="cart-bottom">

        <div className="cart-summary">

          <h2>The total amount of</h2>

          <div className="summary-row">

            <span>Pizza</span>

            <strong>
              ₹{pizzaTotal.toFixed(2)}
            </strong>

          </div>

          <div className="summary-row">

            <span>Ingredients</span>

            <strong>
              ₹{ingredientTotal.toFixed(2)}
            </strong>

          </div>

          <hr />

          <div className="summary-total">

            <span>Total</span>

            <strong>
              ₹{total.toFixed(2)}
            </strong>

          </div>

          <button
  className="pay-button"
  onClick={() => navigate("/checkout")}
>
  Checkout
</button>

          <button
            className="clear-button"
            onClick={clearCart}
          >
            Clear Cart
          </button>

        </div>

      </div>

    </div>
  );
};

export default Cart;