import { useContext } from 'react'
import { cartContext } from './contexts/CartProvider'
import { FaRegSquareMinus } from "react-icons/fa6";
import { FaRegSquarePlus } from "react-icons/fa6";
import { MdDeleteForever } from 'react-icons/md';

export default function ProductQuantity({ product }) {
    const { handleDecrease, handleIncrease, handleDelete } = useContext(cartContext)

    return (
        <>
            <div className="product-qty-wrapper">
                <span className="decQty">
                    <FaRegSquareMinus onClick={() => handleDecrease(product.id)} />
                </span>

                <span className="productQty">{product.quantity}</span>

                <span className="incQty">
                    <FaRegSquarePlus onClick={() => handleIncrease(product.id)} />
                </span>

                <span className="deleteProduct">
                    <MdDeleteForever onClick={() => handleDelete(product.id)} />
                </span>
            </div>


        </>
    )
}


