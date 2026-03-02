import React, { useState, useEffect } from "react";
import "./home.css";

import bgHome from "../../assets/bg-home.jpg";
import card1 from "../../assets/card-1.png";
import card2 from "../../assets/card-2.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Events", href: "#events" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact Us", href: "#contact" },
];

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  /* Close sidebar on ESC key */
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* Lock body scroll when sidebar is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  };

  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: `url(${bgHome})` }}
    >
      {/* ========== NAVBAR ========== */}
      <header className="navbar">

        {/* Logo */}
        <div className="logo">Logo</div>

        {/* Desktop / Tablet nav */}
        <nav className="nav-desktop">
          <ul>
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={(e) => handleNavClick(e, l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop ORDER ONLINE button */}
        <button className="order-btn nav-order-desktop">ORDER ONLINE</button>

        {/* Hamburger — mobile only */}
        <button
          className={`hamburger ${menuOpen ? "hamburger--open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* ========== MOBILE SIDEBAR OVERLAY ========== */}
      <div
        className={`sidebar-overlay ${menuOpen ? "sidebar-overlay--visible" : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* ========== MOBILE SIDEBAR ========== */}
      <aside className={`sidebar ${menuOpen ? "sidebar--open" : ""}`}>
        {/* Close button */}
        <button className="sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          &times;
        </button>

        {/* Sidebar logo */}
        <div className="sidebar-logo">Logo</div>

        {/* Nav links */}
        <nav className="sidebar-nav">
          <ul>
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={(e) => handleNavClick(e, l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Order Online inside sidebar */}
        <div className="sidebar-footer">
          <button className="order-btn sidebar-order-btn">ORDER ONLINE</button>
        </div>
      </aside>

      {/* ========== HERO TEXT ========== */}
      <div className="hero-content">
        <p className="sub-heading">Discover the Soul of</p>
        <h1> SOUTH INDIA</h1>
      </div>

      {/* ========== FOOD CARD ========== */}
      <div className="food-card">
        <span className="food-card-icon">&#x2197;</span>

        <div className="food-item">
          <img src={card1} alt="Veg Biryani" />
          <div className="food-text">
            <h3>Veg Biryani</h3>
            <p>Fragrant rice with mixed vegetables and spices.</p>
          </div>
        </div>

        <div className="food-item">
          <img src={card2} alt="Creamy Mushroom Soup" />
          <div className="food-text">
            <h3>creamy mushroom soup</h3>
            <p>Creamy, smooth mushroom soup with rich flavor.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;