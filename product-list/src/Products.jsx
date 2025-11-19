export default function Products({ data }) {
    return (
        <>
            <div className="container">
                {data.map((obj) => {
                    return <div className="box" key={obj.id}>
                        <img src={obj.image} alt="" />
                        <div className="details">Title:{obj.title}</div>
                        <div className="details">Price:{obj.price}</div>
                    </div>
                })}
            </div>
        </>
    )
}