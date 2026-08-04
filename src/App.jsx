import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductCatalog from './components/ProductCatalog';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-layout">
      {/* Header & Nav */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Welcome Section */}
        <Hero />
        
        {/* About RCM Info */}
        <About />

        {/* Dynamic Products Catalog */}
        <ProductCatalog />
      </main>

      {/* Footer Contact Details */}
      <Footer />
    </div>
  );
}

export default App;
