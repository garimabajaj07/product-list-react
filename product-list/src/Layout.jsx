import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'
function Layout(){
    const [cart, setCart] = useState([])
    return(
        <>
        <Header/>
        <Outlet />
        <Footer/>
        </>
    )

}
export default Layout