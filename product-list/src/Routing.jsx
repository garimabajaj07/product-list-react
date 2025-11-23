import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import About from "./About.jsx";
import Cart from "./Cart.jsx"
import Contact from "./Contact.jsx"
import ProductDetail from './ProductDetail.jsx'

const navigator = createBrowserRouter([
    {
        path: '/',
        element: <App />
    },
    {
        path: "/about",
        element: <About />
    },
    {
        path: "/cart",
        element: <Cart />
    },
    {
        path: "/contact",
        element: <Contact />
    },
    {
        path: "/product/:id",
        element: <ProductDetail />
    }
])
function Routing() {
    return (
        <>
            <RouterProvider router={navigator} />
        </>
    )

}
export default Routing