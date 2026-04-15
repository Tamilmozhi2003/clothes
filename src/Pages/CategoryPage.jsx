import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductGrid from '../Components/ProductGrid';
import { ShopContext } from '../context/ShopContext';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const { products } = useContext(ShopContext);
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    // Map URL param to actual category names in the mock data
    let catName = "";
    let displayTitle = "";
    
    switch (categoryId) {
      case 'women-shirts':
        catName = "Women Shirts";
        displayTitle = "Women's Shirts";
        break;
      case 'women-t-shirts':
        catName = "Women T-Shirts";
        displayTitle = "Women's T-Shirts";
        break;
      case 'men-t-shirts':
        catName = "Men T-Shirts";
        displayTitle = "Men's T-Shirts";
        break;
      case 'sneakers':
        catName = "Sneakers";
        displayTitle = "Sneakers";
        break;
      default:
        catName = "";
        displayTitle = "All Products";
    }

    if (catName) {
      const filtered = products.filter(item => item.category === catName);
      // Ensure we only show maximum 12 products per page as per requirement
      setCategoryProducts(filtered.slice(0, 12));
    } else {
      setCategoryProducts(products.slice(0, 12));
    }
    
    setTitle(displayTitle);
    window.scrollTo(0, 0);
  }, [categoryId, products]);

  return (
    <div style={{ minHeight: '60vh' }}>
      <div style={{ backgroundColor: '#738cc3ff', padding: '40px 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px' }}>{title}</h1>
       
        <p style={{ color: '#f9f7f7ff', marginTop: '8px' }}>Showing {categoryProducts.length} items</p>
      </div>
      <ProductGrid products={categoryProducts} />
    </div>
  );
};

export default CategoryPage;
