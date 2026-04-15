import React, { useContext, useState, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  const { products, cartItems, getTotalCartAmount } = useContext(ShopContext);
  const navigate = useNavigate();
  const subTotal = getTotalCartAmount();
  const deliveryCharge = subTotal > 0 && subTotal < 2000 ? 150 : 0; // ₹150 delivery if under ₹2000
  const discount = subTotal > 3000 ? subTotal * 0.1 : 0; // 10% discount if over ₹3000
  const totalAmount = subTotal + deliveryCharge - discount;

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Simulate order placement
    alert('🎉 Order Placed Successfully!');
    // In a real app we'd clear cart and navigate to a success page
    navigate('/');
  };

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  if (subTotal === 0) {
    return (
      <div className="checkout-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div className="checkout-overlay"></div>
        <div className="checkout-glass-card" style={{ textAlign: 'center', zIndex: 1, padding: '60px 40px' }}>
          <h2 style={{ marginBottom: '20px' }}>Your Cart is Empty</h2>
          <p style={{ color: '#555', marginBottom: '30px' }}>Add some items before proceeding to checkout.</p>
          <button className="place-order-btn" onClick={() => navigate('/')} style={{ width: 'auto', padding: '14px 30px' }}>
            Go Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-overlay"></div>
      
      <div className="checkout-wrapper">
        
        {/* LEFT SIDE: Order Summary */}
        <div className="checkout-glass-card" data-aos="fade-right">
          <h2 className="summary-title">Order Summary</h2>
          
          <div className="summary-items">
            {products.map((product) => {
              if (cartItems[product.id] > 0) {
                return (
                  <div key={product.id} className="summary-item">
                    <img src={product.images[0]} alt={product.name} />
                    <div className="summary-item-details">
                      <h4>{product.name}</h4>
                      <p>Size: L {/* Hardcoded placeholder for demo */}</p>
                      <p>Qty: {cartItems[product.id]} × ₹{product.price}</p>
                    </div>
                    <div style={{ marginLeft: 'auto', fontWeight: '600' }}>
                      ₹{product.price * cartItems[product.id]}
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>

          <div className="price-breakdown">
            <div className="price-row">
              <span>Subtotal</span>
              <span>₹{subTotal.toFixed(2)}</span>
            </div>
            <div className="price-row">
              <span>Delivery Charges</span>
              <span>{deliveryCharge === 0 ? 'Free' : `₹${deliveryCharge.toFixed(2)}`}</span>
            </div>
            {discount > 0 && (
              <div className="price-row discount">
                <span>Discount (10%)</span>
                <span>- ₹{discount.toFixed(2)}</span>
              </div>
            )}
            <div className="price-row total">
              <span>Total Amount</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: form */}
        <div className="checkout-glass-card" data-aos="fade-left">
          <h2 className="summary-title">Shipping Details</h2>
          
          <form onSubmit={handlePlaceOrder}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="fullName" className="form-input" placeholder="Enter your full name" required value={formData.fullName} onChange={handleInputChange}/>
            </div>
            
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" name="phone" className="form-input" placeholder="Enter your phone number" required value={formData.phone} onChange={handleInputChange}/>
            </div>

            <div className="form-group">
              <label>Delivery Address</label>
              <input type="text" name="address" className="form-input" placeholder="House/Flat No., Street Name" required value={formData.address} onChange={handleInputChange}/>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input type="text" name="city" className="form-input" placeholder="City" required value={formData.city} onChange={handleInputChange}/>
              </div>
              <div className="form-group">
                <label>State</label>
                <input type="text" name="state" className="form-input" placeholder="State" required value={formData.state} onChange={handleInputChange}/>
              </div>
            </div>

            <div className="form-group">
              <label>Pincode</label>
              <input type="text" name="pincode" className="form-input" placeholder="Pincode" required value={formData.pincode} onChange={handleInputChange}/>
            </div>

            <h2 className="summary-title" style={{ marginTop: '40px' }}>Payment Method</h2>
            
            <div className="payment-options">
              <label className={`payment-option ${paymentMethod === 'cod' ? 'active' : ''}`}>
                <input type="radio" value="cod" checked={paymentMethod === 'cod'} onChange={(e) => setPaymentMethod(e.target.value)} />
                Cash on Delivery (COD)
              </label>
              <label className={`payment-option ${paymentMethod === 'upi' ? 'active' : ''}`}>
                <input type="radio" value="upi" checked={paymentMethod === 'upi'} onChange={(e) => setPaymentMethod(e.target.value)} />
                UPI ID / QR Code
              </label>
              <label className={`payment-option ${paymentMethod === 'card' ? 'active' : ''}`}>
                <input type="radio" value="card" checked={paymentMethod === 'card'} onChange={(e) => setPaymentMethod(e.target.value)} />
                Credit / Debit Card
              </label>
            </div>

            <button type="submit" className="place-order-btn">
              Place Order — ₹{totalAmount.toFixed(2)}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
