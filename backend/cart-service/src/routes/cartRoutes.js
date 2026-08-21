const express = require("express");

const {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");

const router = express.Router();

router.get("/:cartId", getCart);

router.post("/:cartId/items", addToCart);

router.put("/:cartId/items/:itemId", updateQuantity);

router.delete("/:cartId/items/:itemId", removeFromCart);

router.delete("/:cartId", clearCart);

module.exports = router;