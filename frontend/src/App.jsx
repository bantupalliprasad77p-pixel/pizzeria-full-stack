import { BrowserRouter, Routes, Route } from "react-router-dom";

import { CartProvider } from "./context/CartContext.jsx";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import OrderPizza from "./pages/OrderPizza";
import BuildPizza from "./pages/BuildPizza";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/order-pizza"
              element={<OrderPizza />}
            />

            <Route
              path="/build-pizza"
              element={<BuildPizza />}
            />

            <Route
              path="/cart"
              element={<Cart />}
            />

            <Route
  path="/checkout"
  element={<Checkout />}
/>
          </Routes>
        </main>
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;