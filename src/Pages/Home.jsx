import React, { useContext } from 'react';
import ProductGrid from '../Components/ProductGrid';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const Home = () => {
  const { products } = useContext(ShopContext);

  // Take a mix of products for the homepage (e.g., first 8 items overall)
  const featuredProducts = products.slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <div style={{
        position: 'relative',
        height: '80vh',
        width: '100%',
        backgroundColor: '#f5f5f5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: 'url("https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1440&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.3)'
        }}></div>
        <div style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          color: 'white',
          padding: '20px'
        }} data-aos="fade-up">
          <h1 style={{ fontSize: '48px', fontWeight: '700', marginBottom: '16px', color: 'white' }}>NEW ARRIVALS</h1>
          <p style={{ fontSize: '18px', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
            Discover the latest collection of minimal and modern fashion essentials.
          </p>
          <Link to="/category/men-t-shirts" className="btn-primary-custom" style={{ backgroundColor: 'white', color: 'black' }}>
            SHOP NOW
          </Link>
        </div>
      </div>

      {/* Featured Products */}
      <ProductGrid products={featuredProducts} title="Featured Collection" />
    </div>
  );
};

export default Home;
