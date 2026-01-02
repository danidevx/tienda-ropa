import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import Categories from './components/Categories';
import BrandStory from './components/BrandStory';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => setIsCartOpen(!isCartOpen);
  const addToCart = () => {
    setCartCount(prev => prev + 1);
    setIsCartOpen(true); // Open cart when item is added
  };

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        isCartOpen={isCartOpen}
        toggleCart={toggleCart}
      />
      <main>
        <Hero />
        <FeaturedCollections addToCart={addToCart} />
        <Categories />
        <BrandStory />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
