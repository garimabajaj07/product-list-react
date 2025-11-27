import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Cart from "./Cart.jsx"
import Contact from "./Contact.jsx"
import ProductDetail from './ProductDetail.jsx'
import Layout from './Layout'
import PageNotFound from "./PageNotFound.jsx";
import CartProvider from "./contexts/CartProvider.jsx";

const navigator = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true, //default child route for its parent
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "cart",
                element: <Cart />
            },
            {
                path: "contact",
                element: <Contact />
            },
            {
                path: "product/:id",
                element: <ProductDetail />
            },
            {
                path: "*",
                element: <PageNotFound />
            }
        ]
    }


])
function Routing() {
    return (
        <>
            <CartProvider>
                <RouterProvider router={navigator} />
            </CartProvider>
        </>
    )

}
export default Routing