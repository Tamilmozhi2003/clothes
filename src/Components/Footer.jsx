import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP, FaPaperPlane } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-top-wave">
        <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
          <path fill="currentColor" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"></path>
        </svg>
      </div>

      <div className="footer-content">
        <div className="footer-grid">
          
          {/* Brand Section */}
          <div className="footer-brand fade-in-up">
            <h2 className="footer-logo">SOULED</h2>
            <p className="footer-description">
              Elevate your everyday style with our premium collection of modern fashion. Designed for the bold, the elegant, and the unique.
            </p>
            <div className="social-icons">
              <a href="#" className="social-icon" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" className="social-icon" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" className="social-icon" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" className="social-icon" aria-label="Pinterest"><FaPinterestP /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h4 className="footer-heading">Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/category/men-t-shirts">Mens</Link></li>
              <li><Link to="/category/women-t-shirts">Womens</Link></li>
              <li><Link to="/category/women-shirts">Womens-shirts</Link></li>
              <li><Link to="/category/sneakers">Sneakers</Link></li>
              <li><Link to="/auth">My Account</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="footer-links fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="footer-heading">Customer Care</h4>
            <ul>
              <li><a href="#">Shipping Information</a></li>
              <li><a href="#">Returns & Exchanges</a></li>
              <li><a href="#">Size Guide</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Track Order</a></li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="footer-newsletter fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h4 className="footer-heading">Stay Connected</h4>
            <p>Subscribe to our newsletter and get 15% off your first purchase.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <div className="input-group">
                <input type="email" placeholder="Enter your email" required />
                
              
             
              </div>
            </form>
          </div>

        </div>
      </div>

      <div className="footer-bottom fade-in-up" style={{ animationDelay: '0.4s' }}>
        <p>&copy; {new Date().getFullYear()} SOULED. All Rights Reserved.</p>
        <div className="footer-legal-links">
          <a href="#">Privacy Policy</a>
          <span className="separator">|</span>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
