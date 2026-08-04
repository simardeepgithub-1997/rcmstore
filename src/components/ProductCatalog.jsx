import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { products } from '../data/productsData';

export const ProductCatalog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'grocery', label: 'Food & Grocery' },
    { id: 'personal', label: 'Personal Care' }
  ];

  // Filter products based on search term and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="products" className="section-padding" style={{ background: 'var(--bg-slate)' }}>
      <div className="container">
        {/* Catalog Header */}
        <div className="catalog-header">
          <h2 className="catalog-title">Explore Our RCM Products</h2>
          <p className="catalog-subtitle">
            Browse through our wide selection of high-quality daily essentials, food items, and personal care products available at our Pick Up Center.
          </p>
        </div>

        {/* Catalog Toolbar */}
        <div className="catalog-toolbar">
          <div className="toolbar-top">
            {/* Search Input */}
            <div className="search-box">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder="Search products (tea, oil, soap...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            {/* Category tabs */}
            <div className="categories-bar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              return (
                <div key={product.id} className="product-card">
                  {/* Category Tag Badge */}
                  <span className={`product-badge badge-${product.category}`}>
                    {product.category === 'grocery' ? 'Grocery' : 'Personal'}
                  </span>

                  {/* Product Image Container */}
                  <div className="product-img-box">
                    <img 
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="product-img"
                      loading="lazy"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="product-details" style={{ textAlign: 'center', justifyContent: 'center' }}>
                    <span className="product-cat" style={{ color: 'var(--rcm-blue)', fontWeight: '600' }}>
                      {product.category === 'grocery' ? 'Food & Grocery' : 'Personal Care'}
                    </span>
                    <h3 className="product-title" style={{ margin: '8px 0 0 0', height: 'auto', minHeight: '44px' }} title={product.name}>
                      {product.name}
                    </h3>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="no-results">
              <h3>No products found</h3>
              <p>Try searching for another keyword or change the filter category.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductCatalog;
