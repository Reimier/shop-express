import { useParams } from "react-router";
import { useEffect, useState } from "react";
import "./category-page.css"
import ProductCard from "../../components/ProductCard/ProductCard";
import Products from "../Products/Products";

export default function CategoryPage() {

  const { category } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, [category]);

  return (

    <>
    <h3 id="result-title">Results for the category "{category}"</h3>
    <div className="products-cat">
        <div className="products-cat-container">
        
            {products.map(product => 
            <ProductCard key={product.id} {...product} 
            />)}  
        
        </div>
    </div>

    <Products></Products>

    </>

  );
}
