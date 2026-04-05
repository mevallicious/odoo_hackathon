// src/pages/kitchen/KitchenDisplay.jsx
import React, { useEffect, useState } from 'react';
import api from '../../api/config'

export default function KitchenDisplay() {
    const [orders, setOrders] = useState([]);

    const fetchKitchenOrders = async () => {
        try {
            const res = await api.get('/orders'); 
            // Filter orders that aren't 'Paid' yet or are in cooking stages
            const activeOrders = res.data.filter(o => 
                ['Draft', 'Preparing', 'Ready'].includes(o.status)
            );
            setOrders(activeOrders);
        } catch (err) {
            console.error("KDS Fetch Error:", err);
        }
    };

    useEffect(() => {
        fetchKitchenOrders();
        const interval = setInterval(fetchKitchenOrders, 10000); // Auto-refresh every 10s
        return () => clearInterval(interval);
    }, []);

    const moveStage = async (orderId, currentStatus) => {
        let nextStatus = '';
        if (currentStatus === 'Draft') nextStatus = 'Preparing';
        else if (currentStatus === 'Preparing') nextStatus = 'Ready';
        else return;

        try {
            await api.patch(`/orders/status/${orderId}`, { status: nextStatus });
            fetchKitchenOrders(); // Refresh UI
        } catch (err) {
            alert("Stage update failed");
        }
    };

    const renderColumn = (title, status, btnText, btnClass) => (
        <div className="kds-column">
            <div className="column-header">
                <h2>{title} <span>({orders.filter(o => o.status === status).length})</span></h2>
            </div>
            <div className="ticket-list">
                {orders.filter(o => o.status === status).map(order => (
                    <div key={order._id} className={`ticket-card ${status.toLowerCase()}`}>
                        <div className="ticket-header">
                            <span className="order-num">#{order.orderNumber.split('-').pop()}</span>
                            <span className="table-num">T-{order.table?.tableNumber || 'Takeout'}</span>
                        </div>
                        <div className="ticket-items">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="item-row">
                                    <span className="qty">{item.quantity}x</span>
                                    <span className="name">{item.name}</span>
                                </div>
                            ))}
                        </div>
                        {btnText && (
                            <button className={`action-btn ${btnClass}`} onClick={() => moveStage(order._id, status)}>
                                {btnText}
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="kds-wrapper">
            {renderColumn('TO COOK', 'Draft', 'START PREPARING', 'start')}
            {renderColumn('PREPARING', 'Preparing', 'MARK AS READY', 'ready')}
            {renderColumn('COMPLETED', 'Ready', null, null)}
        </div>
    );
}