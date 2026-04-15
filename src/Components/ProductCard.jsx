import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card group" data-aos="fade-up">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-container">
           <img 
              src={product.images[0]} 
              alt={`${product.name} primary`} 
              className="product-img primary"
            />
          {product.images[1] && (
            <img 
              src={product.images[1]} 
              alt={`${product.name} alternate`} 
              className="product-img secondary"
            />
          )}
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-price">₹{product.price}</p>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
