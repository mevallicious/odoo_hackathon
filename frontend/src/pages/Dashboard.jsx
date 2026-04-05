// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useSession from '../hooks/useSession';
import api from '../api/config'

export default function Dashboard() {
    const { user } = useAuth();
    const { currentSession, startShift } = useSession();
    const navigate = useNavigate();
    
    const [stats, setStats] = useState({
        totalRevenue: 0,
        orderCount: 0,
        activeTables: 0,
        recentOrders: []
    });
    const [openingBalance, setOpeningBalance] = useState('0.00');

    useEffect(() => {
        if (currentSession) {
            const fetchStats = async () => {
                const res = await api.get('/orders'); // In a real app, use a specific /stats endpoint
                const todayOrders = res.data;
                setStats({
                    totalRevenue: todayOrders.reduce((sum, o) => sum + (o.status === 'Paid' ? o.totalAmount : 0), 0),
                    orderCount: todayOrders.length,
                    activeTables: todayOrders.filter(o => o.status !== 'Paid').length,
                    recentOrders: todayOrders.slice(0, 5)
                });
            };
            fetchStats();
        }
    }, [currentSession]);

    if (!currentSession) {
        return (
            <div className="session-gateway">
                <div className="open-card">
                    <div className="icon">💰</div>
                    <h2>Start Your Shift</h2>
                    <p>Enter the opening cash drawer balance to begin.</p>
                    <div className="input-box">
                        <span>$</span>
                        <input type="number" value={openingBalance} onChange={(e) => setOpeningBalance(e.target.value)} />
                    </div>
                    <button className="primary-btn" onClick={() => startShift(openingBalance)}>Open Register</button>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            {/* 1. TOP KPI ROW */}
            <div className="stats-grid">
                <div className="stat-card">
                    <span className="label">Total Revenue</span>
                    <h2 className="value">${stats.totalRevenue.toFixed(2)}</h2>
                    <span className="trend positive">↑ 12% vs yesterday</span>
                </div>
                <div className="stat-card">
                    <span className="label">Orders Today</span>
                    <h2 className="value">{stats.orderCount}</h2>
                    <span className="trend">Across {stats.activeTables} active tables</span>
                </div>
                <div className="stat-card">
                    <span className="label">Current Session</span>
                    <h2 className="value">${currentSession.openingBalance}</h2>
                    <span className="trend">Opening Balance</span>
                </div>
            </div>

            <div className="main-grid">
                {/* 2. RECENT ACTIVITY */}
                <div className="activity-panel">
                    <div className="panel-header">
                        <h3>Recent Transactions</h3>
                        <button onClick={() => navigate('/orders')}>View All</button>
                    </div>
                    <div className="order-table">
                        {stats.recentOrders.map(order => (
                            <div key={order._id} className="order-row">
                                <span className="id">#{order.orderNumber.split('-').pop()}</span>
                                <span className="status-pill" data-status={order.status}>{order.status}</span>
                                <span className="price">${order.totalAmount}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 3. QUICK ACTIONS */}
                <div className="actions-panel">
                    <h3>Quick Actions</h3>
                    <div className="action-buttons">
                        <button onClick={() => navigate('/floor')}>🪑 Open Floor Map</button>
                        <button onClick={() => navigate('/kitchen')}>👨‍🍳 Kitchen Display</button>
                        <button className="secondary">📋 Manage Products</button>
                        <button className="secondary">👥 Staff Access</button>
                    </div>
                </div>
            </div>
        </div>
    );
}