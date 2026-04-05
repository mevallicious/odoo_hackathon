// src/pages/user/MyOrders.jsx
import React, { useEffect, useState } from 'react';
import api from '../../api/config';
import { useNavigate } from 'react-router-dom'

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrders = async () => {
            const res = await api.get('/orders/my-orders');
            setOrders(res.data);
        };
        fetchOrders();
    }, []);

    return (
        <div className="my-orders-container">
            <h1>Your Orders</h1>
            <div className="orders-list">
    {/* If orders has something, show the map. Otherwise, show a message. */}
    {orders && orders.length > 0 ? (
        orders.map(order => (
            <div key={order._id} className="order-card">
                <div className="order-header">
                    <span className="order-no">#{order.orderNumber || 'N/A'}</span>
                    <span className={`status-badge ${(order.status || 'pending').toLowerCase()}`}>
                        {order.status}
                    </span>
                </div>
                <div className="order-details">
                    <p>{order.items?.length || 0} Items • Table {order.tableNumber}</p>
                    <p className="total">${Number(order.totalAmount || 0).toFixed(2)}</p>
                </div>
                <button 
                    className="view-details-btn" 
                    onClick={() => navigate(`/payment/${order._id}`, { state: { order } })}
                >
                    View Receipt & Pay
                </button>
            </div>
        ))
    ) : (
        <div className="no-orders-container">
            <p>No orders found. Maybe try placing one? 🍕</p>
            <button onClick={() => navigate('/menu')} className="go-to-menu">
                Go to Menu
            </button>
        </div>
    )}
</div>
        </div>
    );
}