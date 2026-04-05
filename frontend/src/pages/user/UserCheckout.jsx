// src/pages/user/UserCheckout.jsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../api/config'

export default function UserCheckout() {
    const { state } = useLocation(); // { cart, cartTotal }
    const navigate = useNavigate();
    const [tableNumber, setTableNumber] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const cart = state?.cart || [];
    const total = state?.cartTotal || 0;

    const handlePlaceOrder = async () => {
        if (!tableNumber) return alert("Please enter your Table Number!");
        
        setIsProcessing(true);
        try {
            // We use your backend 'createOrder' route
            // Note: For a 'User' role, the backend should auto-assign the 'Draft' status
            const orderData = {
                tableNumber, 
                items: cart.map(item => ({
                    productId: item._id, // Backend will use this to find the product
                    quantity: item.qty
                })),
                totalAmount: total
            };

            const res = await api.post('/orders/create', orderData);
            
            // On success, take them to the "Track My Order" page
            navigate('/my-orders', { state: { orderId: res.data.order._id } });
        } catch (err) {
            alert("Checkout failed: " + err.message);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="user-checkout-wrapper">
            <header className="checkout-header">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back to Menu</button>
                <h2>Review Order</h2>
            </header>

            <main className="checkout-body">
                {/* 1. TABLE SELECTION */}
                <section className="checkout-section">
                    <h3>Where are you sitting?</h3>
                    <div className="table-input">
                        <span>Table</span>
                        <input 
                            type="number" 
                            placeholder="e.g. 05" 
                            value={tableNumber}
                            onChange={(e) => setTableNumber(e.target.value)}
                        />
                    </div>
                </section>

                {/* 2. ORDER SUMMARY */}
                <section className="checkout-section">
                    <h3>Order Summary</h3>
                    <div className="order-items">
                        {cart.map(item => (
                            <div key={item._id} className="summary-item">
                                <span className="qty">{item.qty}x</span>
                                <span className="name">{item.productName}</span>
                                <span className="price">${(item.price * item.qty).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* 3. STICKY FOOTER */}
            <footer className="checkout-footer">
                <div className="total-box">
                    <span className="label">Total Amount</span>
                    <span className="amount">${total.toFixed(2)}</span>
                </div>
                <button 
                    className="place-order-btn" 
                    onClick={handlePlaceOrder}
                    disabled={isProcessing || cart.length === 0}
                >
                    {isProcessing ? 'Processing...' : 'Place Order & Pay'}
                </button>
            </footer>
        </div>
    );
}