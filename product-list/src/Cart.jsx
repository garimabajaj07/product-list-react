import { use, useContext, useState } from "react"
import { cartContext } from "./contexts/CartProvider"
import "./Home.css"
import ProductQuantity from "./productQuantity";

function Cart() {

    const { addToCart } = useContext(cartContext)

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
                         <ProductQuantity product={product} />
                    </li>


                })}
              
            </ul>
        </div>
    )
}
export default Cart