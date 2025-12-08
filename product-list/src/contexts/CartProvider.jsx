import { createContext, useState } from "react"
export const cartContext = createContext();

function CartProvider({ children }) {
    const [data, setData] = useState([])
    const [addToCart, setAddToCart] = useState([])
    const [btnDisable, SetBtnDisable] = useState([])

    function addProduct(id) {
        const findId = data.find((obj) => {
            return id === obj.id
        })
        console.log(findId);

        if (findId) {
            handleAddToCart(findId)
            SetBtnDisable((a) => [...a, id])
        }
    }

    // Adding to cart
    function handleAddToCart(product) {
        setAddToCart([...addToCart, { id: product.id, title: product.title, img: product.image, price: product.price, quantity: 1 }])
    }

    // delete cart item
    function handleDelete(idToDelete) {
        setAddToCart(
            addToCart.filter((product) => {
                return product.id != idToDelete
            })
        )
    }
    //decrease product qty
    function handleDecrease(idToDecrease) {
        setAddToCart(
            addToCart.map((product) => {
                if (product.id == idToDecrease) {
                    if (product.quantity > 1) {
                        return { ...product, quantity: product.quantity - 1 }
                    }
                    else
                        return { ...product, quantity: 1 }
                }
                else
                    return product
            })
        )
    }
    //increase product qty
    function handleIncrease(idToIncrease)// on which user is clicking// 
    {
        setAddToCart(
            addToCart.map((product) => {
                if (product.id == idToIncrease) {
                    return { ...product, quantity: product.quantity + 1 }
                }
                else
                    return product
            })
        )
    }
    return (
        <cartContext.Provider value={{ data, addToCart, setData, setAddToCart, handleDelete, handleDecrease, handleIncrease, handleAddToCart, addProduct, btnDisable }}>
            {children}
        </cartContext.Provider>
    )
}

export default CartProvider