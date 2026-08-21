import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">

      {/* LEFT SIDE */}
      <div className="navbar-left">

        <Link to="/" className="brand-name">
          Pizzeria
        </Link>

        <Link to="/" className="brand-logo">
  <img
    src="/images/pizzeria-logo.jpeg"
    alt="Pizzeria Logo"
  />
</Link>

        <Link to="/order-pizza" className="nav-item">
          Order Pizza
        </Link>

        <Link to="/build-pizza" className="nav-item">
          Build Ur Pizza
        </Link>

      </div>


      {/* RIGHT SIDE */}
      <Link to="/cart" className="cart-button">

        <span className="cart-icon">🛒</span>

        <span>Shopping cart</span>

        {cartCount > 0 && (
          <span className="cart-count">
            {cartCount}
          </span>
        )}

      </Link>

    </nav>
  );
};

export default Navbar;