# 🍕 Pizzeria

A full-stack pizza ordering application that allows users to browse pizzas, build custom pizzas, manage their cart, and place orders.

## ✨ Features

- Browse available pizzas
- Browse pizza ingredients
- Build custom pizzas
- Add pizzas and custom pizzas to cart
- Update cart quantities
- Remove items from cart
- Persistent cart using MongoDB
- Checkout with delivery details
- Place and store orders
- Manage order status

## 🏗️ Architecture

```text
                    React Frontend
                    localhost:5173
                           |
                           v
                    API Gateway
                    localhost:5000
                           |
        ┌──────────────────┼──────────────────┐
        |                  |                  |
        v                  v                  v
 Pizza Service      Ingredient Service    Cart Service
   :5001                 :5002               :5003
                                                |
                                                v
                                             MongoDB

                           |
                           v
                     Order Service
                        :5004
                           |
                           v
                        MongoDB
```

The application follows a service-based backend architecture where each service is responsible for a specific business function.

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- React Router
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- REST APIs
- Mongoose

### Database
- MongoDB

### Architecture
- API Gateway
- Service-based backend
- HTTP Proxy Middleware

## 📦 Backend Services

### Pizza Service
Handles pizza-related data and APIs.

```text
/api/pizzas
```

### Ingredient Service
Provides ingredients and their prices for building custom pizzas.

```text
/api/ingredients
```

### Cart Service
Manages the user's shopping cart and persists cart data in MongoDB.

```text
/api/cart
```

Supports:
- Add item
- Update quantity
- Remove item
- Clear cart
- Retrieve cart

### Order Service
Handles order creation and order management.

```text
/api/orders
```

Supports:
- Create order
- Get all orders
- Get order by ID
- Update order status

Order statuses:

```text
PLACED
CONFIRMED
PREPARING
OUT_FOR_DELIVERY
DELIVERED
CANCELLED
```

### API Gateway
The API Gateway provides a single entry point for the frontend and routes requests to the appropriate backend service.

```text
/api/pizzas       → Pizza Service
/api/ingredients  → Ingredient Service
/api/cart         → Cart Service
/api/orders       → Order Service
```

## 🛒 Application Flow

```text
Browse Pizzas
      ↓
Select Pizza
      ↓
Add to Cart
      ↓
Build Custom Pizza
      ↓
Cart
      ↓
Checkout
      ↓
Place Order
      ↓
Order Service
      ↓
MongoDB
```

## 🗄️ Data Persistence

MongoDB is used to persist:

- Cart data
- Order data
- Pizza data
- Ingredient data

The Order Service calculates the final order amount on the backend using:

```text
price × quantity
```

This ensures that the final order total is calculated by the backend.

## 🚀 Running Locally

### Prerequisites

- Node.js
- npm
- MongoDB

### Start Pizza Service

```bash
cd backend/pizza-service
npm install
npm run dev
```

### Start Ingredient Service

```bash
cd backend/ingredient-service
npm install
npm run dev
```

### Start Cart Service

```bash
cd backend/cart-service
npm install
npm run dev
```

### Start Order Service

```bash
cd backend/order-service
npm install
npm run dev
```

### Start API Gateway

```bash
cd backend/api-gateway
npm install
npm run dev
```

### Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## 📁 Project Structure

```text
pizzeria/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
└── backend/
    ├── pizza-service/
    ├── ingredient-service/
    ├── cart-service/
    ├── order-service/
    └── api-gateway/
```

## 🔮 Future Enhancements

- User authentication
- Online payment integration
- Order tracking
- Admin dashboard
- Inventory management
- Docker deployment
- Redis caching
- Cloud deployment
- Email/SMS notifications

## 👨‍💻 Author

**Prasad Bantupalli**

Full-Stack Development Project
