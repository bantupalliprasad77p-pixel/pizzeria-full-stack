import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";

const Checkout = () => {
  const navigate = useNavigate();

  const {
    cart,
    pizzaTotal,
    ingredientTotal,
    grandTotal,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);

  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  // =========================
  // VALIDATION
  // =========================

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone =
        "Enter a valid 10-digit phone number";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode =
        "Enter a valid 6-digit pincode";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // =========================
  // PLACE ORDER
  // =========================

  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!validate()) {
      return;
    }

    try {
      // Prepare items for Order Service
      const orderItems = cart.map((item) => ({
        itemId: item.itemId || item.id,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        image: item.image || "",
        isCustom: item.isCustom || false,
        toppings: item.toppings || [],
      }));

      const orderData = {
        customer: {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          city: formData.city.trim(),
          pincode: formData.pincode.trim(),
        },

        items: orderItems,
      };

      console.log(
        "Sending order to backend:",
        orderData
      );

      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(orderData),
        }
      );

      // Safely read backend response
      const data = await response.json();

      console.log(
        "Order Service response:",
        data
      );

      // Backend returned an error
      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Failed to place order"
        );
      }

      // =========================
      // ORDER SUCCESS
      // =========================

      console.log(
        "Order created successfully:",
        data.order
      );

      // Clear backend cart
      await clearCart();

      // Show success page
      setOrderPlaced(true);

    } catch (error) {
      console.error(
        "Place order error:",
        error
      );

      alert(
        `Unable to place the order.\n\n${error.message}`
      );
    }
  };

  // =========================
  // SUCCESS PAGE
  // =========================

  if (orderPlaced) {
    return (
      <div className="checkout-success">

        <div className="success-box">

          <div className="success-icon">
            ✓
          </div>

          <h1>
            Order Placed Successfully!
          </h1>

          <p>
            Thank you for ordering from Pizzeria.
          </p>

          <p>
            Your delicious pizza will be prepared
            and delivered soon.
          </p>

          <button
            className="primary-button"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>

        </div>

      </div>
    );
  }

  // =========================
  // EMPTY CART
  // =========================

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">

        <h1>Checkout</h1>

        <p>
          Your cart is empty.
        </p>

        <button
          className="primary-button"
          onClick={() =>
            navigate("/order-pizza")
          }
        >
          Order Pizza
        </button>

      </div>
    );
  }

  // =========================
  // CHECKOUT PAGE
  // =========================

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <div className="checkout-layout">

        {/* =========================
            DELIVERY FORM
        ========================= */}

        <form
          className="checkout-form"
          onSubmit={handlePlaceOrder}
        >

          <h2>Delivery Details</h2>

          {/* NAME */}

          <div className="form-group">

            <label>
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            {errors.name && (
              <span className="form-error">
                {errors.name}
              </span>
            )}

          </div>

          {/* PHONE */}

          <div className="form-group">

            <label>
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit phone number"
              maxLength="10"
            />

            {errors.phone && (
              <span className="form-error">
                {errors.phone}
              </span>
            )}

          </div>

          {/* ADDRESS */}

          <div className="form-group">

            <label>
              Address
            </label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter delivery address"
              rows="4"
            />

            {errors.address && (
              <span className="form-error">
                {errors.address}
              </span>
            )}

          </div>

          {/* CITY + PINCODE */}

          <div className="form-row">

            <div className="form-group">

              <label>
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
              />

              {errors.city && (
                <span className="form-error">
                  {errors.city}
                </span>
              )}

            </div>

            <div className="form-group">

              <label>
                Pincode
              </label>

              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="6-digit pincode"
                maxLength="6"
              />

              {errors.pincode && (
                <span className="form-error">
                  {errors.pincode}
                </span>
              )}

            </div>

          </div>

          {/* PLACE ORDER */}

          <button
            type="submit"
            className="place-order-button"
          >
            Place Order
          </button>

        </form>

        {/* =========================
            ORDER SUMMARY
        ========================= */}

        <div className="checkout-summary">

          <h2>
            Order Summary
          </h2>

          <div className="checkout-items">

            {cart.map((item) => (

              <div
                className="checkout-item"
                key={
                  item.cartItemId ||
                  item.itemId ||
                  item.id
                }
              >

                <span>
                  {item.name} × {item.quantity}
                </span>

                <strong>
                  ₹
                  {(
                    item.price *
                    item.quantity
                  ).toFixed(2)}
                </strong>

              </div>

            ))}

          </div>

          {/* BILL */}

          <div className="checkout-bill">

            <div>

              <span>
                Pizza
              </span>

              <strong>
                ₹{pizzaTotal.toFixed(2)}
              </strong>

            </div>

            <div>

              <span>
                Ingredients
              </span>

              <strong>
                ₹{ingredientTotal.toFixed(2)}
              </strong>

            </div>

            <hr />

            <div className="checkout-total">

              <span>
                Total
              </span>

              <strong>
                ₹{grandTotal.toFixed(2)}
              </strong>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;