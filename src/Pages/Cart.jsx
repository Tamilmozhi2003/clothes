import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { FiTrash2 } from 'react-icons/fi';

const Cart = () => {
  const { products, cartItems, removeFromCart, getTotalCartAmount, updateCartItemCount } = useContext(ShopContext);
  const totalAmount = getTotalCartAmount();

  return (
    <div className="container-custom" style={{ padding: '60px 5%' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '40px' }}>Your Cart</h1>
      
      {totalAmount > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {/* Desktop Layout split */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
            
            {/* Cart Items List */}
            <div style={{ flex: '2', minWidth: '300px' }}>
              <div style={{ display: 'flex', borderBottom: '1px solid #e0e0e0', paddingBottom: '16px', marginBottom: '24px', fontWeight: 'bold' }}>
                <div style={{ flex: 3 }}>Product</div>
                <div style={{ flex: 1, textAlign: 'center' }}>Price</div>
                <div style={{ flex: 1, textAlign: 'center' }}>Quantity</div>
                <div style={{ flex: 1, textAlign: 'right' }}>Total</div>
              </div>
              
              {products.map((product) => {
                if (cartItems[product.id] > 0) {
                  return (
                    <div key={product.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid #f0f0f0' }}>
                      <div style={{ flex: 3, display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <img src={product.images[0]} alt={product.name} style={{ width: '80px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                        <div>
                          <p style={{ fontWeight: '500' }}>{product.name}</p>
                          <button 
                            onClick={() => updateCartItemCount(0, product.id)} 
                            style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px' }}
                          >
                            <FiTrash2 /> Remove
                          </button>
                        </div>
                      </div>
                      <div style={{ flex: 1, textAlign: 'center' }}>₹{product.price}</div>
                      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                        <div style={{ display: 'flex', border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
                          <button style={{ padding: '4px 12px', border: 'none', background: '#f9f9f9', cursor: 'pointer' }} onClick={() => removeFromCart(product.id)}>-</button>
                          <input 
                            type="number" 
                            style={{ width: '40px', textAlign: 'center', border: 'none', borderLeft: '1px solid #ddd', borderRight: '1px solid #ddd' }} 
                            value={cartItems[product.id]} 
                            onChange={(e) => updateCartItemCount(Number(e.target.value), product.id)}
                          />
                          <button style={{ padding: '4px 12px', border: 'none', background: '#f9f9f9', cursor: 'pointer' }} onClick={() => updateCartItemCount(cartItems[product.id] + 1, product.id)}>+</button>
                        </div>
                      </div>
                      <div style={{ flex: 1, textAlign: 'right', fontWeight: '600' }}>₹{product.price * cartItems[product.id]}</div>
                    </div>
                  );
                }
                return null;
              })}
            </div>

            {/* Cart Summary */}
            <div style={{ flex: '1', minWidth: '300px', backgroundColor: '#f9f9f9', padding: '32px', borderRadius: '8px', height: 'fit-content' }}>
              <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Order Summary</h2>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <p>Subtotal</p>
                <p>₹{totalAmount}</p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <p>Shipping</p>
                <p>Free</p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #ddd', paddingTop: '16px', marginBottom: '32px', fontWeight: 'bold', fontSize: '18px' }}>
                <p>Total</p>
                <p>₹{totalAmount}</p>
              </div>
              <Link to="/checkout" className="btn-primary-custom" style={{ width: '100%', display: 'block', textAlign: 'center' }}>
                PROCEED TO CHECKOUT
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <p style={{ fontSize: '18px', color: '#777', marginBottom: '24px' }}>Your cart is currently empty.</p>
          <Link to="/" className="btn-primary-custom">
            CONTINUE SHOPPING
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
