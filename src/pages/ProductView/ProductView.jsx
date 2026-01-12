
import { useParams } from "react-router"
import "./product-view.css"
import { useEffect, useState } from "react"
import Products from "../Products/Products";

export default function ProductView(){

    const {id} = useParams();
    const [product, setProducts] = useState();

    useEffect(()=>{

        fetch(`https://dummyjson.com/products/${id}`)
        .then((res)=>res.json())
        .then((data) => setProducts(data))

    },[id])

    return(
        <>

        {product?

        <div id="product-view">

            <div id="left">

                <img 
                    id="main-image" 
                    src={product.images.length > 1 ? product.images[1] : product.images[0]} 
                    alt="" 
                />

                <div id="image-container">

                    {product.images.map((i, index)=>
                    <img key = {index} src={i} alt=""></img>
                    )}

                </div>

            </div>
                    
            <div id="right">

                <h2>{product.title}</h2>
                <h4>Brand: {product.brand}</h4>
                <h4>Category: {product.category}</h4>
                <p>{product.description}</p>
                <p>SKU: {product.sku}</p>
                <p>Shipping: {product.shippingInformation}</p>
                <p>{product.returnPolicy}</p>
                <h1 id="off" >${product.price}</h1>
                <p >-{product.discountPercentage}% off</p>
                <button id="buyBtn" className="full-width">Buy Now</button>
                <button id="orange" className="full-width">Add to Cart</button>

            </div>

        </div>
        :
        <h1>Loading...</h1>
        }

        <div className="reviews" >
          
        </div>

        <Products></Products>

        
        </>
    )
}