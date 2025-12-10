import { useContext } from "react";
import { cartContext } from "./contexts/CartProvider";
import { Link } from "react-router-dom";

function Header() {
  const { addToCart } = useContext(cartContext);

  return (
    <>
      <header className="header">
        <div className="logo">Ecommerce</div>

        <nav className="navbar">
          <ul>
            <li><Link to="">Home</Link></li>
            <li><Link to="/men">Men</Link></li>
            <li><Link to="/women">Women</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li>
              <Link to="/cart">
                Cart <span>{addToCart.length}</span>
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
