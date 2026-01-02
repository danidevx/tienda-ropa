import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu, X, Trash2 } from 'lucide-react';
import './Header.css';

const Header = ({ cartCount, isCartOpen, toggleCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSearch = () => setIsSearchOpen(!isSearchOpen);

  return (
    <>
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <div className="logo">
            <h1>MODA</h1>
          </div>

          <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <ul>
              <li><a href="#hero">Inicio</a></li>
              <li><a href="#new-arrivals">Novedades</a></li>
              <li><a href="#categories">Colecciones</a></li>
              <li><a href="#story">Nosotros</a></li>
              <li><a href="#newsletter">Blog</a></li>
            </ul>
          </nav>

          <div className="header-icons">
            <button aria-label="Buscar" onClick={toggleSearch}>
              {isSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
            <button aria-label="Cuenta" onClick={() => alert("Funcionalidad de cuenta próximamente")}>
              <User size={20} />
            </button>
            <button aria-label="Carrito" className="cart-btn" onClick={toggleCart}>
              <ShoppingBag size={20} />
              <span className="cart-count">{cartCount}</span>
            </button>
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar Overlay */}
        <div className={`search-overlay ${isSearchOpen ? 'active' : ''}`}>
          <div className="container">
            <input type="text" placeholder="Buscar productos..." autoFocus={isSearchOpen} />
            <Search className="search-icon" size={20} />
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <div className={`cart-drawer-overlay ${isCartOpen ? 'active' : ''}`} onClick={toggleCart}></div>
      <div className={`cart-drawer ${isCartOpen ? 'active' : ''}`}>
        <div className="cart-header">
          <h3>Tu Carrito</h3>
          <button onClick={toggleCart}><X size={24} /></button>
        </div>
        <div className="cart-content">
          {cartCount === 0 ? (
            <p className="empty-cart">Tu carrito está vacío.</p>
          ) : (
            <div className="cart-items">
              {Array.from({ length: cartCount }).map((_, i) => (
                <div className="cart-item" key={i}>
                  <div className="item-image" style={{ backgroundColor: '#e5e5e5' }}></div>
                  <div className="item-details">
                    <h4>Producto Demo {i + 1}</h4>
                    <p>$129.00</p>
                  </div>
                  <button className="remove-item"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span>${(cartCount * 129).toFixed(2)}</span>
          </div>
          <button className="btn btn-primary btn-block">Proceder al Pago</button>
        </div>
      </div>
    </>
  );
};

export default Header;
