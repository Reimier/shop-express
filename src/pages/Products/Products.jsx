
import { useEffect, useState } from "react"
import "./products.css"
import ProductCard from "../../components/ProductCard/ProductCard";

export default function Products(){

    const [products, setProducts] = useState([]);

    useEffect(()=>{

        fetch("https://dummyjson.com/products")
        .then((res)=>res.json())
        .then((data) => setProducts(data.products))

    },[]);

    return(
        <>


        <div className="products" >
        <div className="product-container">

        {products.map((product)=>{

            return(

                <>

                <ProductCard {...product}/>
                
                </>   

            )

        })}


        </div>
        </div>
        
        </>
    )
}