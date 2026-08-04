import React from 'react';

export const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Brand / Logo */}
        <a href="/" className="brand-link" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <img src="/rcm-logo.png" alt="RCM Logo" className="brand-logo" />
          <div className="brand-text">
            <span className="brand-name">RCM Store</span>
            <span className="brand-tagline">PICK UP CENTER</span>
          </div>
        </a>

        {/* Navigation links */}
        <nav className="nav-links">
          <a href="#products" onClick={(e) => { e.preventDefault(); scrollToSection('products'); }} className="nav-item-link">
            Our Products
          </a>
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="nav-item-link">
            About RCM
          </a>
          <a href="#location" onClick={(e) => { e.preventDefault(); scrollToSection('location'); }} className="nav-item-link">
            Location & Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
