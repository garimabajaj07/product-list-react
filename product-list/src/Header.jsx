import { useContext } from "react"
import { cartContext } from "./contexts/CartProvider"
import { Link } from "react-router-dom"

function Header() {
  const { addToCart } = useContext(cartContext)
  return (
    <>
      <div className="header">
        <h1>Ecommerce</h1>
        <div className="navbar">
          <ul>
            <Link to=""><li>Home</li></Link>
            <li>Men</li>
            <li>Women</li>
            <li>Wishlist</li>
            <li>Login</li>
           <Link to="cart"><li>Cart {addToCart.length}</li></Link> 
          </ul>
        </div>

      </div>
    </>
  )
}

export default Header