// src/pages/user/UserPayment.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react'; // Standard library for React

export default function UserPayment() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const order = state?.order;

    if (!order) return <div className="error">Order data not found.</div>;

    // This is the URL or data the QR code will contain
    // For a real app, this might be a UPI link or a Stripe Checkout URL
    const paymentValue = `http://localhost:5173/pay-confirm/${order._id}`;

    return (
        <div className="payment-receipt-wrapper">
            <header className="receipt-header">
                <button onClick={() => navigate(-1)}>← Back</button>
                <h2>Order Receipt</h2>
            </header>

            <div className="receipt-card">
                <div className="qr-section">
                    <h3>Scan to Pay</h3>
                    <div className="qr-container">
                        <QRCodeCanvas 
                            value={paymentValue} 
                            size={200}
                            bgcolor={"#ffffff"}
                            fgcolor={"#5c3b53"} // Matches your Plum primary color!
                            level={"H"}
                            includeMargin={true}
                        />
                    </div>
                    <p className="order-id">Order ID: {order.orderNumber}</p>
                </div>

                <hr />

                <div className="bill-details">
                    {order.items.map((item, idx) => (
                        <div key={idx} className="bill-row">
                            <span>{item.quantity}x {item.product?.name || 'Item'}</span>
                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <div className="bill-total">
                        <strong>Total Amount</strong>
                        <strong>${order.totalAmount.toFixed(2)}</strong>
                    </div>
                </div>

                <p className="footer-msg">Please show this QR to the staff after payment.</p>
            </div>
        </div>
    );
}