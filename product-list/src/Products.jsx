
 function Products({ data }) {
    return (
        <>
       
            
            <div className="container">
                {data.map((obj) => {
                    return <div className="box" key={obj.id}>
                        <a href={`/product/${obj.id}`}><img src={obj.image} alt="" /></a>
                        <div className="details">{obj.title}</div>
                        <div className="details">${obj.price}</div>
                        <div className="addToCart">
                            <button><a href="">Add to Cart</a></button>
                        </div>
                    </div>
                })}
            </div>

          
        </>
    )
}
export default Products