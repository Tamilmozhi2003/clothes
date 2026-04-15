import React, { useContext } from 'react';
import ProductGrid from '../Components/ProductGrid';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const { wishlistItems, products } = useContext(ShopContext);

  const wishlistProducts = products.filter(product => wishlistItems[product.id]);

  return (
    <div style={{ minHeight: '60vh' }}>
      <div style={{ backgroundColor: '#f9f9f9', padding: '40px 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px' }}>Your Wishlist</h1>
        <p style={{ color: '#777', marginTop: '8px' }}>{wishlistProducts.length} items saved</p>
      </div>
      
      {wishlistProducts.length > 0 ? (
        <ProductGrid products={wishlistProducts} />
      ) : (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <p style={{ color: '#777', fontSize: '18px', marginBottom: '24px' }}>You haven't saved any items yet.</p>
          <Link to="/" className="btn-primary-custom">
            DISCOVER PRODUCTS
          </Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
