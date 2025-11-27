import { useContext } from "react"
import { Link } from "react-router-dom"
import { cartContext } from "./contexts/CartProvider"
function Products({ data }) {
    const { handleAddToCart } = useContext(cartContext)
    return (
        <>
            <div className="container">
                {data.map((obj) => {
                    return <div className="box" key={obj.id}>
                        <Link to={`/product/${obj.id}`}><img src={obj.image} alt="" /></Link>
                        <div className="details">{obj.title}</div>
                        <div className="details">${obj.price}</div>
                        <div className="addToCart">
                            <button onClick={() => handleAddToCart(obj)}>Add to Cart</button>
                        </div>
                    </div>
                })}
            </div>
        </>
    )
}
export default Products