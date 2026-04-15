import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { FiHeart, FiMinus, FiPlus } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa'; // For filled heart
import './ProductDetails.css';

const ProductDetails = () => {
  const { productId } = useParams();
  const { products, addToCart, wishlistItems, toggleWishlist } = useContext(ShopContext);
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const item = products.find(p => p.id === Number(productId));
    if (item) {
      setProduct(item);
      if (item.sizes && item.sizes.length > 0) {
        setSelectedSize(item.sizes[0]);
      }
    } else {
      navigate('/not-found');
    }
    window.scrollTo(0, 0);
  }, [productId, products, navigate]);

  if (!product) return <div style={{height: '100vh', display: 'flex', alignItems:'center', justifyContent:'center'}}>Loading...</div>;

  const isWishlisted = wishlistItems[product.id];

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    // Could add a toast notification here
    alert("Added to cart successfully!");
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
  };

  return (
    <div className="container-custom" style={{ padding: '60px 5%' }}>
      <div className="product-details-container">
        {/* Left Side: Images */}
        <div className="product-gallery">
          {product.images.map((img, idx) => (
            <img key={idx} src={img} alt={`${product.name} view ${idx+1}`} className="gallery-img" />
          ))}
        </div>

        {/* Right Side: Info */}
        <div className="product-info-panel">
          <h1 className="pd-title">{product.name}</h1>
          <p className="pd-price">₹{product.price}</p>
          
          <div className="pd-description">
            <p>{product.description}</p>
          </div>

          <div className="pd-sizes">
            <h4>Select Size</h4>
            <div className="size-buttons">
              {product.sizes && product.sizes.map(size => (
                <button 
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="pd-quantity">
            <h4>Quantity</h4>
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><FiMinus/></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}><FiPlus/></button>
            </div>
          </div>

          <div className="pd-actions">
            <button className="btn-primary-custom add-to-cart-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button 
              className={`btn-outline-custom add-to-wishlist-btn ${isWishlisted ? 'active' : ''}`} 
              onClick={handleToggleWishlist}
            >
              {isWishlisted ? <FaHeart color="#e74c3c" /> : <FiHeart />}
              <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
