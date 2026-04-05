// src/pages/pos/PaymentScreen.jsx
import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import api from '../../api/config'

export default function PaymentScreen() {
    const { tableId } = useParams();
    const navigate = useNavigate();
    const { state } = useLocation(); // Getting { cart, total } from OrderScreen
    const [paymentMethod, setPaymentMethod] = useState(null);
    const [showQR, setShowQR] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const orderTotal = state?.total || 0;

    const handlePayment = async (method) => {
        if (method === 'UPI') {
            setShowQR(true);
            return;
        }
        
        // Direct flow for Cash/Card
        processFinalPayment(method);
    };

    const processFinalPayment = async (method) => {
        setIsProcessing(true);
        try {
            // Your Backend B4/B5 route: api/orders/pay/:orderId
            // Note: In a real flow, you'd first 'createOrder' then 'pay'
            // For now, we assume the order is already in 'Draft' on the backend
            await api.post(`/orders/pay/${state.orderId}`, {
                paymentMethod: method,
                amount: orderTotal
            });

            // Success Confirmation
            alert("Payment Successful! Table is now available.");
            navigate('/floor');
        } catch (err) {
            alert("Payment failed: " + err.message);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="payment-wrapper">
            <div className="payment-card">
                <header>
                    <button className="back-btn" onClick={() => navigate(-1)}>← Back to Order</button>
                    <h2>Finalize Payment</h2>
                    <p>Table {tableId} • {state?.cart?.length} Items</p>
                </header>

                <div className="amount-display">
                    <span>Total Amount Due</span>
                    <h1>${orderTotal.toFixed(2)}</h1>
                </div>

                <div className="method-grid">
                    <button className="method-btn" onClick={() => handlePayment('Cash')}>
                        <span className="icon">💵</span> Cash
                    </button>
                    <button className="method-btn" onClick={() => handlePayment('Card')}>
                        <span className="icon">💳</span> Digital / Card
                    </button>
                    <button className="method-btn upi" onClick={() => handlePayment('UPI')}>
                        <span className="icon">📱</span> UPI QR
                    </button>
                </div>
            </div>

            {/* B5: Special UPI QR Flow Overlay */}
            {showQR && (
                <div className="qr-overlay">
                    <div className="qr-modal">
                        <div className="qr-header">
                            <h3>UPI QR Payment</h3>
                            <p>Scan to pay <strong>${orderTotal.toFixed(2)}</strong></p>
                        </div>
                        
                        <div className="qr-placeholder">
                            {/* In a real app, use a library like qrcode.react here */}
                            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=yourvpa@upi&am=${orderTotal}`} alt="QR Code" />
                        </div>

                        <div className="qr-actions">
                            <button className="cancel-btn" onClick={() => setShowQR(false)}>Cancel</button>
                            <button 
                                className="confirm-btn" 
                                onClick={() => processFinalPayment('UPI')}
                                disabled={isProcessing}
                            >
                                {isProcessing ? 'Verifying...' : 'Payment Confirmed'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}