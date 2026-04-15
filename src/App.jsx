import React, { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Aos from 'aos';
import 'aos/dist/aos.css';

// Context
import { ShopContextProvider } from './context/ShopContext';

// Layout
import Layout from './Components/Layout';

// Pages
import Home from './Pages/Home';
import CategoryPage from './Pages/CategoryPage';
import ProductDetails from './Pages/ProductDetails';
import Cart from './Pages/Cart';
import Checkout from './Pages/Checkout';
import Wishlist from './Pages/Wishlist';
import Auth from './Pages/Auth';

function App() {
  useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <ShopContextProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            <Route path="/product/:productId" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/login" element={<Auth />} />
            <Route path="*" element={<div style={{textAlign: 'center', padding: '100px'}}><h2>404 - Page Not Found</h2></div>} />
          </Routes>
        </Layout>
      </HashRouter>
    </ShopContextProvider>
  );
}

export default App;