import { useContext, useState } from "react"
import { Link } from "react-router-dom"
import { cartContext } from "./contexts/CartProvider"
import ProductQuantity from "./productQuantity"

function Products({ data }) {
  const { addToCart, addProduct } = useContext(cartContext)

  return (
    <div className="container">
      {data.map((obj) => {

        const inCart = addToCart.find(p => p.id === obj.id)

        return (
          <div className="box" key={obj.id}>

            <Link to={`/product/${obj.id}`}>
              <img src={obj.image} alt="" />
            </Link>

            <div className="details">{obj.title}</div>
            <div className="details">${obj.price}</div>

            {!inCart && (
                <div className="addToCart">
              <button onClick={() => addProduct(obj.id)}>
                Add to Cart
              </button>
                </div>
            )}

            {inCart && (
              <ProductQuantity product={inCart} />
            )}

          </div>
        )
      })}
    </div>
  )
}

export default Products