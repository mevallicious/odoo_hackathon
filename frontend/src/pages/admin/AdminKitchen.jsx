// src/pages/admin/AdminKitchen.jsx
import React, { useEffect, useState } from 'react';
import api from '../../api/config';

export default function AdminKitchen() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders/all');
            setOrders(res.data);
        } catch (err) {
            console.error('Fetch orders failed', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchOrders(); }, []);

    const updateStatus = async (orderId, status) => {
        try {
            await api.patch(`/orders/status/${orderId}`, { status });
            setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status } : o));
        } catch (err) {
            console.error('Update status failed', err);
            alert('Failed to update order status');
        }
    };

    if (loading) return <div>Loading orders...</div>;

    return (
        <div className="admin-kitchen-wrapper">
            <header className="admin-header">
                <div className="title-area">
                    <h1>Kitchen Orders</h1>
                    <p>View and update order statuses.</p>
                </div>
            </header>

            <section className="orders-list">
                {orders.map(order => (
                    <div className="order-card" key={order._id}>
                        <div className="order-header">
                            <strong>#{order.orderNumber}</strong>
                            <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                        </div>
                        <div className="order-items">
                            {order.items.map((it, idx) => (
                                <div key={idx} className="order-item">{it.quantity} x {it.name || it.product?.name}</div>
                            ))}
                        </div>
                        <div className="order-actions">
                            {order.status !== 'Preparing' && <button onClick={() => updateStatus(order._id, 'Preparing')}>Set Preparing</button>}
                            {order.status !== 'Ready' && <button onClick={() => updateStatus(order._id, 'Ready')}>Set Ready</button>}
                            {order.status !== 'Delivered' && <button onClick={() => updateStatus(order._id, 'Delivered')}>Set Delivered</button>}
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
}
