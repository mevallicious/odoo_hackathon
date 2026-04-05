import React from 'react';
import { useNavigate } from 'react-router-dom';
import useStaffOrders from '../../hooks/useStaffOrders';

export default function StaffDashboard() {
    const navigate = useNavigate();
    const { orders, loading } = useStaffOrders(30000);

    return (
        <div className="staff-dashboard">
            <header className="staff-header">
                <h2>Staff Dashboard</h2>
                <div className="actions">
                    <button onClick={() => navigate('/staff/orders')}>View Orders</button>
                    <button onClick={() => navigate('/kitchen')}>Kitchen</button>
                </div>
            </header>

            <section className="quick-stats">
                <div className="stat-card">
                    <h3>Active Orders</h3>
                    <p>{loading ? 'Loading…' : orders.length}</p>
                </div>
                <div className="stat-card">
                    <h3>Sync</h3>
                    <p>Auto-refresh every 30s</p>
                </div>
            </section>
        </div>
    );
}
