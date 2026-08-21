const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

const PORT = 5000;

app.use(cors());

// =========================
// HEALTH CHECK
// =========================

app.get("/", (req, res) => {
  res.json({
    service: "Pizzeria API Gateway",
    status: "running",
  });
});

// =========================
// PIZZA SERVICE
// =========================

app.use(
  "/api/pizzas",
  createProxyMiddleware({
    target: "http://localhost:5001",
    changeOrigin: true,
  })
);

// =========================
// INGREDIENT SERVICE
// =========================

app.use(
  "/api/ingredients",
  createProxyMiddleware({
    target: "http://localhost:5002",
    changeOrigin: true,
  })
);

// =========================
// CART SERVICE
// =========================

app.use(
  "/api/cart",
  createProxyMiddleware({
    target: "http://localhost:5003/api/cart",
    changeOrigin: true,

    onProxyReq: (proxyReq, req) => {
      console.log(
        `CART: ${req.method} ${req.originalUrl}`
      );
    },

    onError: (error, req, res) => {
      console.error(
        "CART PROXY ERROR:",
        error.message
      );
    },
  })
);

// =========================
// ORDER SERVICE
// =========================

app.use(
  "/api/orders",
  createProxyMiddleware({
    target: "http://localhost:5004/api/orders",
    changeOrigin: true,
  })
);

// =========================
// START SERVER
// =========================

app.listen(PORT, () => {
  console.log(
    `API Gateway running on http://localhost:${PORT}`
  );
});