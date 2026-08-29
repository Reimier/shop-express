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
    <div className="category-page-wrapper">
      <div className="category-header-wrap">
        <h3 id="result-title">
          Results for category: <span className="highlight-category">"{category}"</span>
        </h3>
      </div>

      <div className="products-cat">
        <div className="products-cat-container">
          {products && products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))
          ) : (
            <p className="no-products">No products found in this category.</p>
          )}
        </div>
      </div>

      <Products />
    </div>
  );
}
