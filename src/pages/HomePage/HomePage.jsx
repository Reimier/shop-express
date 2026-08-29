import Products from "../Products/Products";
import "./home-page.css";

export default function HomePage() {
  return (
    <div className="home-container">
      <div className="home-banners">
        <div className="home-header">
          <div className="left-head">
            <h2>Payday Sale</h2>
            <p>Save up to 90% every Payday sale!</p>
          </div>
          <img
            className="pic-sale"
            src="https://img.freepik.com/premium-vector/pay-day-sale-text-effect-discount-banner-promotion-background_680479-75.jpg"
            alt="Payday Sale Banner"
          />
        </div>

        <div className="home-header">
          <div className="left-head">
            <h2>Up to 30% off</h2>
            <p>Buy now and save money!</p>
          </div>
          <img
            className="pic-sale"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWdXaDf2lU2XNyRBZiimewYkIuiVXFfHndaQ&s"
            alt="Discount Banner"
          />
        </div>
      </div>

      <Products />
    </div>
  );
}
