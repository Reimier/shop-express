import { useParams } from "react-router";
import "./product-view.css";
import { useEffect, useState } from "react";
import Products from "../Products/Products";

export default function ProductView() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        if (data.images && data.images.length > 0) {
          setSelectedImage(data.images[0]);
        }
      });
  }, [id]);

  return (
    <div className="product-view-wrapper">
      {product ? (
        <div id="product-view">
          <div id="left">
            <div className="main-image-container">
              <img
                id="main-image"
                src={selectedImage || product.thumbnail}
                alt={product.title}
              />
            </div>

            {product.images && product.images.length > 1 && (
              <div id="image-container">
                {product.images.map((imgUrl, index) => (
                  <img
                    key={index}
                    src={imgUrl}
                    alt={`${product.title} view ${index + 1}`}
                    className={selectedImage === imgUrl ? "active-thumb" : ""}
                    onClick={() => setSelectedImage(imgUrl)}
                  />
                ))}
              </div>
            )}
          </div>

          <div id="right">
            <h2>{product.title}</h2>
            <div className="product-meta">
              <span className="meta-tag">Brand: {product.brand || "Generic"}</span>
              <span className="meta-tag">Category: {product.category}</span>
            </div>

            <p className="product-desc">{product.description}</p>

            <div className="product-details-list">
              <p><span>SKU:</span> {product.sku || "N/A"}</p>
              <p><span>Shipping:</span> {product.shippingInformation || "Free standard shipping"}</p>
              <p><span>Return Policy:</span> {product.returnPolicy || "30 days return"}</p>
            </div>

            <div className="price-block">
              <h1 id="off">${product.price}</h1>
              {product.discountPercentage && (
                <span className="discount-badge">-{product.discountPercentage}% OFF</span>
              )}
            </div>

            <div className="button-group">
              <button id="buyBtn" className="action-btn">Buy Now</button>
              <button id="orange" className="action-btn">Add to Cart</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="loading-container">
          <h2>Loading product details...</h2>
        </div>
      )}

      <div className="related-section">
        <h3 className="section-title">You Might Also Like</h3>
        <Products />
      </div>
    </div>
  );
}