import { useEffect, useState } from "react";
import CartContext from "./CartContext";

const CART_ID = "pizzeria-user-cart";
const API_URL = "http://localhost:5000";

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // =========================
  // LOAD CART FROM BACKEND
  // =========================

  const loadCart = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/cart/${CART_ID}`
      );

      if (!response.ok) {
        throw new Error("Failed to load cart");
      }

      const data = await response.json();

      const items = (data.items || []).map((item) => ({
        ...item,
        id: item.itemId || item.item_id,
        cartItemId: item._id || item.item_id,
      }));

      setCartItems(items);
    } catch (error) {
      console.error("Load cart error:", error);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // INITIAL CART LOAD
  // =========================

  useEffect(() => {
    let cancelled = false;

    const fetchInitialCart = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_URL}/api/cart/${CART_ID}`
        );

        if (!response.ok) {
          throw new Error("Failed to load cart");
        }

        const data = await response.json();

        if (cancelled) {
          return;
        }

        const items = (data.items || []).map((item) => ({
          ...item,
          id: item.itemId || item.item_id,
          cartItemId: item._id || item.item_id,
        }));

        setCartItems(items);
      } catch (error) {
        if (!cancelled) {
          console.error("Load cart error:", error);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchInitialCart();

    return () => {
      cancelled = true;
    };
  }, []);

  // =========================
  // ADD NORMAL PIZZA
  // =========================

  const addPizza = async (pizza) => {
    try {
      const response = await fetch(
        `${API_URL}/api/cart/${CART_ID}/items`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            itemId: pizza.id,
            name: pizza.name,
            price: pizza.price,
            image: pizza.image,
            quantity: 1,
            isCustom: false,
            toppings: [],
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add pizza");
      }

      await loadCart();
    } catch (error) {
      console.error("Add pizza error:", error);
    }
  };

  // =========================
  // ADD CUSTOM PIZZA
  // =========================

  const addCustomPizza = async (pizza) => {
    try {
      const response = await fetch(
        `${API_URL}/api/cart/${CART_ID}/items`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            itemId: pizza.id || `custom-${Date.now()}`,
            name: pizza.name || "Custom Pizza",
            price: pizza.price,
            image: pizza.image || "",
            quantity: pizza.quantity || 1,
            isCustom: true,
            toppings: pizza.toppings || [],
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add custom pizza");
      }

      await loadCart();
    } catch (error) {
      console.error("Add custom pizza error:", error);
    }
  };

  // =========================
  // UPDATE QUANTITY
  // =========================

  const updateQuantity = async (id, quantity) => {
    const item = cartItems.find(
      (cartItem) =>
        cartItem.id === id ||
        cartItem.cartItemId === id
    );

    if (!item) {
      return;
    }

    if (quantity <= 0) {
      await removeFromCart(item.cartItemId);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/cart/${CART_ID}/items/${item.cartItemId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            quantity,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update quantity");
      }

      await loadCart();
    } catch (error) {
      console.error("Update quantity error:", error);
    }
  };

  // =========================
  // REMOVE ITEM
  // =========================

  const removeFromCart = async (cartItemId) => {
    try {
      const response = await fetch(
        `${API_URL}/api/cart/${CART_ID}/items/${cartItemId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to remove item");
      }

      await loadCart();
    } catch (error) {
      console.error("Remove cart item error:", error);
    }
  };

  // =========================
  // CLEAR CART
  // =========================

  const clearCart = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/cart/${CART_ID}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to clear cart");
      }

      setCartItems([]);
    } catch (error) {
      console.error("Clear cart error:", error);
    }
  };

  // =========================
  // TOTALS
  // =========================

  const pizzaTotal = cartItems
    .filter((item) => !item.isCustom)
    .reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );

  const ingredientTotal = cartItems
    .filter((item) => item.isCustom)
    .reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );

  const grandTotal =
    pizzaTotal + ingredientTotal;

  // =========================
  // CART COUNT
  // =========================

  const cartCount = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart: cartItems,
        cartItems,

        addPizza,
        addCustomPizza,

        updateQuantity,
        removeFromCart,
        clearCart,

        pizzaTotal,
        ingredientTotal,
        grandTotal,

        cartCount,

        loading,
        loadCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};