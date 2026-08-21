const Cart = require("../models/Cart");

// =========================
// CALCULATE TOTAL
// =========================

const calculateTotal = (items) => {
  return items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};

// =========================
// GET CART
// =========================

const getCart = async (req, res) => {
  try {
    const { cartId } = req.params;

    let cart = await Cart.findOne({ cartId });

    // Create empty cart if it doesn't exist
    if (!cart) {
      cart = await Cart.create({
        cartId,
        items: [],
        totalAmount: 0,
      });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get cart",
      error: error.message,
    });
  }
};

// =========================
// ADD ITEM TO CART
// =========================

const addToCart = async (req, res) => {
  try {
    const { cartId } = req.params;

    const {
      itemId,
      name,
      price,
      image,
      quantity = 1,
      isCustom = false,
      toppings = [],
    } = req.body;

    if (!itemId || !name || price === undefined) {
      return res.status(400).json({
        message: "itemId, name and price are required",
      });
    }

    let cart = await Cart.findOne({ cartId });

    if (!cart) {
      cart = await Cart.create({
        cartId,
        items: [],
        totalAmount: 0,
      });
    }

    // Custom pizzas are always added as separate items
    if (!isCustom) {
      const existingItem = cart.items.find(
        (item) => item.itemId === itemId && !item.isCustom
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.items.push({
          itemId,
          name,
          price,
          image,
          quantity,
          isCustom,
          toppings,
        });
      }
    } else {
      cart.items.push({
        itemId,
        name,
        price,
        image,
        quantity,
        isCustom,
        toppings,
      });
    }

    cart.totalAmount = calculateTotal(cart.items);

    await cart.save();

    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({
      message: "Failed to add item to cart",
      error: error.message,
    });
  }
};

// =========================
// UPDATE QUANTITY
// =========================

const updateQuantity = async (req, res) => {
  try {
    const { cartId, itemId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1",
      });
    }

    const cart = await Cart.findOne({ cartId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.items.id(itemId);

    if (!item) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    item.quantity = quantity;

    cart.totalAmount = calculateTotal(cart.items);

    await cart.save();

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update quantity",
      error: error.message,
    });
  }
};

// =========================
// REMOVE ITEM
// =========================

const removeFromCart = async (req, res) => {
  try {
    const { cartId, itemId } = req.params;

    const cart = await Cart.findOne({ cartId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.items.id(itemId);

    if (!item) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    item.deleteOne();

    cart.totalAmount = calculateTotal(cart.items);

    await cart.save();

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({
      message: "Failed to remove item",
      error: error.message,
    });
  }
};

// =========================
// CLEAR CART
// =========================

const clearCart = async (req, res) => {
  try {
    const { cartId } = req.params;

    const cart = await Cart.findOne({ cartId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    cart.items = [];
    cart.totalAmount = 0;

    await cart.save();

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({
      message: "Failed to clear cart",
      error: error.message,
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
};