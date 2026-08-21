const express = require("express");

const {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const router = express.Router();

router.post("/", createOrder);

router.get("/", getAllOrders);

router.get("/:orderId", getOrderById);

router.put("/:orderId/status", updateOrderStatus);

module.exports = router;