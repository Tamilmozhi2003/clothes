import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, title }) => {
  return (
    <div className="container-custom" style={{ padding: '60px 5%' }}>
      {title && (
        <h2 style={{ fontSize: '28px', marginBottom: '32px', textAlign: 'center' }}>
          {title}
        </h2>
      )}
      
      <div className="product-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '30px',
      }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {products.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#777' }}>
          <p>No products found.</p>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
