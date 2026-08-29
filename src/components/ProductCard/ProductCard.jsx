import { NavLink } from "react-router";
import "./product-card.css";

export default function ProductCard(product) {
  return (
    <NavLink to={`/products/${product.id}`} className="product-card">
      <div className="product-image-wrap">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage && (
          <span className="discount-tag">-{Math.round(product.discountPercentage)}%</span>
        )}
      </div>
      <div className="product-card-info">
        <h5 className="product-card-title">{product.title}</h5>
        <div className="product-card-bottom">
          <p className="product-card-price">${product.price}</p>
          {product.rating && (
            <span className="product-card-rating">
              <i className="fa-solid fa-star"></i> {product.rating}
            </span>
          )}
        </div>
      </div>
    </NavLink>
  );
}