import { useEffect, useState } from 'react'
import axios from 'axios'
import Products from './Products'
import './Home.css'
import Loading from './Loading'

function Home() {

  useEffect(() => {
    fetchProducts()
  }, [])
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)


  async function fetchProducts() {
    try {
      setLoading(true)
      const temp = await axios.get('https://fakestoreapi.com/products')
      const response = temp.data
      console.log(response)
      setData(response)
      setLoading(false)

    }
    catch (error) {
      console.log(error);
    }
  }
  
  if (loading)
    return <Loading loading={loading} />
  else
    return (
      <>
        <Products data={data} />
      </>

    )
}
export default Home