// src/pages/staff/StaffOrderList.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/config'
import useStaffOrders from '../../hooks/useStaffOrders';

export default function StaffOrderList() {
    const { orders, loading, error, refresh } = useStaffOrders(30000);
    const [currentTime, setCurrentTime] = useState(new Date());
    const navigate = useNavigate();

    const fetchOrders = refresh;

    useEffect(() => {
        fetchOrders();
        const fetchInterval = setInterval(fetchOrders, 30000); // Refresh list every 30s
        const timerInterval = setInterval(() => setCurrentTime(new Date()), 60000); // Update clock every 1m
        
        return () => {
            clearInterval(fetchInterval);
            clearInterval(timerInterval);
        };
    }, []);

    const getTimeElapsed = (createdAt) => {
        const diff = Math.floor((currentTime - new Date(createdAt)) / 60000); // Difference in minutes
        return diff;
    };

    const getTimerClass = (minutes) => {
        if (minutes < 10) return 'timer-green';
        if (minutes < 20) return 'timer-yellow';
        return 'timer-red';
    };

    return (
        <div className="staff-orders-wrapper">
            <header className="list-header">
                <div className="title">
                    <h2>Live Orders</h2>
                    <span>{orders.length} Active Tables</span>
                </div>
                <button className="refresh-btn" onClick={fetchOrders}>🔄 Sync</button>
            </header>

            <div className="orders-table-header">
                <span>ORDER</span>
                <span>TABLE</span>
                <span>STATUS</span>
                <span>WAIT TIME</span>
                <span>ACTION</span>
            </div>

            <div style={{padding: '0 2rem 1rem 2rem'}}>
                <label style={{display:'flex',gap:'.5rem',alignItems:'center',marginBottom:'.5rem'}}>
                    <input type="checkbox" onChange={(e) => setShowRaw(e.target.checked)} />
                    <span style={{fontSize:'.9rem',color:'#666'}}>Show raw order JSON (debug)</span>
                </label>
            </div>

            <div className="orders-scroll-area">
                {loading ? (
                    <div className="empty-state">Loading orders…</div>
                ) : error ? (
                    <div className="empty-state">Error loading orders</div>
                ) : orders.length === 0 ? (
                    <div className="empty-state">No active orders. Relax or clean the counter! ☕</div>
                ) : (
                    orders.map(order => {
                        const waitTime = getTimeElapsed(order.createdAt);
                        return (
                            <div key={order._id} className="order-list-row">
                                <div className="order-info">
                                    <strong>#{order.orderNumber.split('-').pop()}</strong>
                                    <p>{order.items.length} items</p>
                                </div>
                                
                                <div className="table-badge">
                                    T-{order.table?.tableNumber || order.tableNumber || (order.table ? String(order.table).slice(-4) : '??')}
                                </div>

                                <div className="status-cell">
                                    <span className={`status-pill ${order.status.toLowerCase()}`}>
                                        {order.status}
                                    </span>
                                </div>

                                <div className={`time-cell ${getTimerClass(waitTime)}`}>
                                    ⏱️ {waitTime}m
                                </div>

                                <div className="action-cell">
                                    <button 
                                        className="edit-btn" 
                                        onClick={() => navigate(`/pos/${order.table?._id}`)}
                                    >
                                        Edit / Pay
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
                {showRaw && (
                    <pre style={{padding:'1rem',background:'#fff',margin:'1rem',borderRadius:8,overflowX:'auto'}}>
                        {JSON.stringify(orders, null, 2)}
                    </pre>
                )}
            </div>
        </div>
    );
}