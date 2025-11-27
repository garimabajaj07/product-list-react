import { use, useContext, useState } from "react"
import { cartContext } from "./contexts/CartProvider"
import "./Home.css"
import { MdDeleteForever } from "react-icons/md";
import { FaRegSquareMinus } from "react-icons/fa6";
import { FaRegSquarePlus } from "react-icons/fa6";

function Cart() {

    const { addToCart } = useContext(cartContext)
    const { handleDelete } = useContext(cartContext)
    const {handleDecrease}= useContext(cartContext)
    const {handleIncrease}= useContext(cartContext)

    if (addToCart.length == 0) {
        return <div className="cart-empty">You haven't add anything yet!</div>
    }
    return (
        <div className="cart-container">
            <ul className="cart-list">
                {addToCart.map((product) => {
                    return <li className="cart-item" key={product.id}>
                        <div><img src={product.img} alt="" /></div>
                        <div>{product.title}</div>
                        <div>${product.price}</div>
                        <span className="decQty"><FaRegSquareMinus onClick={() => handleDecrease(product.id)} /></span>
                        <span className="productQty">{product.quantity}</span>
                        <span className="incQty"><FaRegSquarePlus onClick={() => handleIncrease(product.id)} /></span>
                        <span className="deleteProduct"><MdDeleteForever onClick={() => handleDelete(product.id)} /></span>
                    </li>


                })}
            </ul>
        </div>
    )
}
export default Cart