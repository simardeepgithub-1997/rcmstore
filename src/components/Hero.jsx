import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';

export const Hero = () => {
  const scrollToCatalog = () => {
    const catalog = document.getElementById('products');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-sec">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Award size={16} />
            <span>Official RCM Pick Up Center</span>
          </div>
          
          <h1 className="hero-title">
            <span>Come Once,</span>
            <span className="gradient-text">Stay Forever!</span>
          </h1>
          
          <p className="hero-description">
            Your trusted local RCM Pick Up Center. Get premium groceries, daily essentials, and world-class Nutricharge health supplements directly from the company. 
            <strong> Health Sahi Toh... Life Sahi!</strong>
          </p>
          
          <div className="hero-ctas">
            <button onClick={scrollToCatalog} className="btn-primary">
              Browse RCM Products
            </button>
            <button 
              onClick={() => {
                const locationSection = document.getElementById('location');
                if (locationSection) locationSection.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="btn-secondary"
            >
              Get Directions
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-banner-wrapper">
            <img 
              src="/rcm-products-banner.jpg" 
              alt="RCM Products Banner" 
              className="hero-banner-img" 
            />
            
            {/* Floating badges */}
            <div className="floating-pill pill-1">
              <ShieldCheck size={16} fill="rgba(243, 129, 31, 0.1)" />
              <span>100% Pure & Authentic</span>
            </div>
            
            <div className="floating-pill pill-2">
              <span style={{ fontSize: '1.2rem' }}>🌿</span>
              <span>Health Sahi, Life Sahi</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
