import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiSearch, FiMic, FiUser, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { ShopContext } from '../context/ShopContext';

const Navbar = ({ toggleSidebar }) => {
  const { getCartCount, wishlistItems } = useContext(ShopContext);

  const getWishlistCount = () => {
    let count = 0;
    for (const item in wishlistItems) {
      if (wishlistItems[item]) count++;
    }
    return count;
  };

  return (
    <nav className="navbar-custom glass">
      <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
        <button className="nav-icon-btn" onClick={toggleSidebar} aria-label="Menu">
          <FiMenu />
        </button>
      </div>

      <div className="nav-logo" style={{ flex: 1, textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
        <Link to="/">
          <h2>SOULED.</h2>
        </Link>
      </div>

      <div className="nav-actions" style={{ flex: 1, justifyContent: 'flex-end' }}>
        <div className="search-bar-container">
          <FiSearch color="#777" />
          <input type="text" placeholder="Search for products, brands..." />
          <FiMic color="#777" style={{ cursor: 'pointer' }} />
        </div>

        <Link to="/login" className="nav-icon-btn">
          <FiUser />
        </Link>

        <Link to="/wishlist" className="nav-icon-btn">
          <FiHeart />
          {getWishlistCount() > 0 && <span className="cart-badge">{getWishlistCount()}</span>}
        </Link>

        <Link to="/cart" className="nav-icon-btn">
          <FiShoppingCart />
          {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
