import { Outlet, Link } from 'react-router-dom';
import { Wine, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Cart from './Cart';
import './Layout.css';

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartTotalInfo, toggleCart } = useCart();

  return (
    <div className="layout">
      <header className="header">
        <div className="container header-container">
          <Link to="/" className="logo">
            <Wine size={28} color="var(--primary)" />
            <span>VinTage</span>
          </Link>
          
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>Wines</Link>
            <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</Link>
          </nav>
          
          <div className="header-actions">
            <Link to="/login" className="icon-btn" aria-label="User Account">
              <User size={22} />
            </Link>
            <button className="icon-btn cart-btn" aria-label="Shopping Cart" onClick={toggleCart}>
              <ShoppingCart size={22} />
              {cartTotalInfo.count > 0 && (
                <span className="cart-badge">{cartTotalInfo.count}</span>
              )}
            </button>
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Shopping Cart Sidebar */}
      <Cart />

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-container">
          <div className="footer-col">
            <div className="logo footer-logo">
              <Wine size={24} color="var(--secondary)" />
              <span style={{ color: 'var(--secondary)'}}>VinTage</span>
            </div>
            <p style={{ marginTop: '15px' }}>Premium wines from the best vineyards around the world. Taste the elegance and tradition in every glass.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Shop</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/login">Account</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <p>Email: hello@vintage.com</p>
            <p>Phone: +994 50 123 45 67</p>
            <p>Baku, Azerbaijan</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} VinTage Boutique. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
