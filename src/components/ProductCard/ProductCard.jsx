
import { NavLink } from "react-router"
import "./product-card.css"

export default function ProductCard(product){

    return(
        <>

        <NavLink to={`/products/${product.id}`} className="product-card" key={product.id}>

            <img src={product.thumbnail}></img>
            <h5>{product.title}</h5>
            <p id="price" >${product.price}</p>
            <p>-{product.discountPercentage}% off</p>

        </NavLink>
        
        </>
    )
}