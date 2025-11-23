import { useEffect, useState } from 'react'
import axios from 'axios'
import Products from './Products'
import Header from './Header'
import Footer from './Footer'
import './App.css'

function App() {
  useEffect(() => {
    fetchProducts()
  }, [])
  const [data, setData] = useState([])
  async function fetchProducts() {
    try {
      const temp = await axios.get('https://fakestoreapi.com/products')
      const response = temp.data
      console.log(response)
      setData(response)
    }
    catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <Header />
      <Products data={data} />
      <Footer />
    </>
  )
}
export default App