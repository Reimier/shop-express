import { NavLink } from "react-router";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>Contact Us</h3>
            <ul>
              <li><i className="fa-solid fa-location-dot"></i> Calumpit, Bulacan, Philippines</li>
              <li><i className="fa-solid fa-envelope"></i> reimierreyes0221@gmail.com</li>
              <li><i className="fa-solid fa-phone"></i> +63 961 945 3262</li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Sitemap</h3>
            <ul>
              <li><NavLink to="/home">Home</NavLink></li>
              <li><NavLink to="/cart">Cart</NavLink></li>
              <li><NavLink to="/contact">Contact Us</NavLink></li>
              <li><NavLink to="/profile">Profile</NavLink></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Partners</h3>
            <ul>
              <li>Dummy JSON</li>
              <li>Firebase</li>
              <li>UIverse</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 shopexpress.reimier.dev | Terms of Service | Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}