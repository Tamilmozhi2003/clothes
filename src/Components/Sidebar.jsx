import React from 'react';
import { Link } from 'react-router-dom';
import { FiX, FiHeart, FiShoppingCart, FiChevronRight } from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`sidebar-overlay ${isOpen ? 'active' : ''}`} 
        onClick={toggleSidebar}
      ></div>

      {/* Sidebar Panel */}
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Menu</h2>
          <button className="close-btn" onClick={toggleSidebar}>
            <FiX />
          </button>
        </div>

        <div className="sidebar-content">
          <ul className="nav-links">
            <li>
              <Link to="/category/men-t-shirts" onClick={toggleSidebar}>
                Men T-Shirts <FiChevronRight />
              </Link>
            </li>
            <li>
              <Link to="/category/women-shirts" onClick={toggleSidebar}>
                Women Shirts <FiChevronRight />
              </Link>
            </li>
            <li>
              <Link to="/category/women-t-shirts" onClick={toggleSidebar}>
                Women T-Shirts <FiChevronRight />
              </Link>
            </li>
            <li>
              <Link to="/category/sneakers" onClick={toggleSidebar}>
                Sneakers <FiChevronRight />
              </Link>
            </li>
          </ul>

          <div className="sidebar-divider"></div>

          <ul className="nav-links">
            <li>
              <Link to="/wishlist" onClick={toggleSidebar}>
                <FiHeart /> Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" onClick={toggleSidebar}>
                <FiShoppingCart /> Cart
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
