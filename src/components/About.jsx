import React from 'react';
import { Award, Leaf, BadgePercent } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="section-padding" style={{ background: 'var(--bg-white)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="catalog-header" style={{ marginBottom: '40px' }}>
          <h2 className="catalog-title">Why Shop at RCM Store?</h2>
          <p className="catalog-subtitle">
            RCM is one of India's leading direct selling networks, committed to bringing high-quality daily essentials 
            and clinically tested health supplements directly to consumers.
          </p>
        </div>

        {/* Highlight Grid */}
        <div className="features-grid" style={{ marginTop: '20px' }}>
          {/* Card 1 */}
          <div className="feature-card">
            <div className="feature-icon-box icon-green">
              <Leaf size={24} />
            </div>
            <h3 className="feature-title">100% Pure & Organic</h3>
            <p className="feature-desc">
              All items are sourced directly from RCM factories with high-quality ingredients, avoiding adulterants and middlemen.
            </p>
          </div>

          {/* Card 2 */}
          <div className="feature-card">
            <div className="feature-icon-box icon-blue">
              <Award size={24} />
            </div>
            <h3 className="feature-title">Premium Brand Quality</h3>
            <p className="feature-desc">
              Carefully processed daily products and tea blends crafted to support a healthy lifestyle.
            </p>
          </div>

          {/* Card 3 */}
          <div className="feature-card">
            <div className="feature-icon-box icon-orange">
              <BadgePercent size={24} />
            </div>
            <h3 className="feature-title">Distributor Discounts</h3>
            <p className="feature-desc">
              Provide your RCM Direct Seller ID at the counter to purchase products at reduced Distributor Prices (DP) and save 10-20%.
            </p>
          </div>

          {/* Card 4 */}
          <div className="feature-card">
            <div className="feature-icon-box icon-green">
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>⚡</span>
            </div>
            <h3 className="feature-title">Earn Purchase Volume</h3>
            <p className="feature-desc">
              Every purchase you make at our Pick Up Center automatically accumulates Purchase Volume (PV) credited directly to your RCM ID.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
