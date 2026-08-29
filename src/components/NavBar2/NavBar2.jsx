import { NavLink, useNavigate } from "react-router";
import "./navbar-2.css";
import { useState } from "react";

export default function NavBar2() {
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/category/${encodeURIComponent(searchQuery.trim())}`);
      setMenuOpen(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch(e);
    }
  };

  return (
    <nav className="main-nav">
      <div className="nav-container">
        <NavLink to="/home" id="brand-container" onClick={() => setMenuOpen(false)}>
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="logo" />
        </NavLink>

        <form className="search-form" onSubmit={handleSearch} id="search">
          <input
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            value={searchQuery}
            type="text"
            placeholder="Search products..."
          />
          <button type="submit" id="searchBtn" aria-label="Search">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </form>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation"
          aria-expanded={menuOpen}
        >
          <i className={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
        </button>

        <div className={`links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
            <i className="fa-solid fa-cart-shopping"></i> Cart
          </NavLink>
          <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
            <i className="fa-solid fa-box"></i> Orders
          </NavLink>
          <NavLink to="/home" onClick={() => setMenuOpen(false)}>
            <i className="fa-solid fa-shop"></i> Home
          </NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            <i className="fa-solid fa-message"></i> Contact
          </NavLink>
          <NavLink to="/profile" onClick={() => setMenuOpen(false)}>
            <i className="fa-solid fa-circle-user"></i> Profile
          </NavLink>
        </div>
      </div>
    </nav>
  );
}