// src/pages/user/UserPayment.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../api/config';

export default function UserPayment() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const order = state?.order;
    const paypalRef = useRef();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!order) return;

        const load = async () => {
            try {
                const cfg = await api.get('/paypal/config');
                const clientId = cfg.data.clientId;
                const currency = cfg.data.currency || 'USD';

                // inject script
                const script = document.createElement('script');
                script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=${currency}`;
                script.async = true;
                script.onload = () => renderButtons();
                document.body.appendChild(script);
            } catch (err) {
                console.error('Failed loading PayPal SDK', err);
            }
        };

        const renderButtons = () => {
            if (!window.paypal) return;

            window.paypal.Buttons({
                createOrder: async () => {
                    const res = await api.post('/paypal/create-order', { total: order.totalAmount });
                    return res.data.orderId;
                },
                onApprove: async (data) => {
                    try {
                        // Notify backend to process the payment (will capture PayPal and update order)
                        await api.post(`/payments/process/${order._id}`, {
                            paymentMethod: 'PayPal',
                            paypalOrderId: data.orderID,
                            amount: order.totalAmount
                        });
                        navigate('/my-orders');
                    } catch (err) {
                        console.error('Payment processing failed', err);
                        alert('Payment succeeded but server processing failed. Contact support.');
                    }
                },
                onCancel: () => {
                    alert('Payment canceled');
                },
                onError: (err) => {
                    console.error('PayPal error', err);
                    alert('Payment failed');
                }
            }).render(paypalRef.current);

            setLoading(false);
        };

        load();
    }, [order, navigate]);

    if (!order) return <div className="error">Order data not found.</div>;

    return (
        <div className="payment-receipt-wrapper">
            <header className="receipt-header">
                <button onClick={() => navigate(-1)}>← Back</button>
                <h2>Order Receipt</h2>
            </header>

            <div className="receipt-card">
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

                <hr />

                <div className="paypal-section">
                    <h3>Pay with PayPal</h3>
                    <div ref={paypalRef} />
                    {loading && <p>Loading payment options...</p>}
                </div>

                <div className="cash-section" style={{ marginTop: 16 }}>
                    <h3>Or pay with Cash</h3>
                    <button
                        onClick={async () => {
                            if (!confirm('Confirm you will pay with cash at pickup/collection?')) return;
                            try {
                                await api.post(`/payments/process/${order._id}`, {
                                    paymentMethod: 'Cash',
                                    amount: order.totalAmount
                                });
                                navigate('/my-orders');
                            } catch (err) {
                                console.error('Cash payment processing failed', err);
                                alert('Failed to register cash payment.');
                            }
                        }}
                        style={{ padding: '0.6rem 1rem', borderRadius: 8, background: '#f6f6f6', border: '1px solid #ddd', cursor: 'pointer' }}
                    >
                        Confirm Cash Payment
                    </button>
                </div>
            </div>
        </div>
    );
}