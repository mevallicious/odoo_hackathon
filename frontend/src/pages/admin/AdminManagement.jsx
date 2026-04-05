// src/pages/admin/AdminStaffManagement.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import AdminProducts from './AdminProducts';
import AdminStaffManagement from './AdminStaff';
import AdminKitchen from './AdminKitchen';

export default function AdminDashboard() {
    const [tab, setTab] = useState('staff');
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (err) {
            console.error('Logout failed', err);
        }
    };

    return (
        <div className="admin-dashboard">
            <div className="admin-top">
                <nav className="admin-nav">
                <button className={tab === 'staff' ? 'active' : ''} onClick={() => setTab('staff')}>Staff</button>
                <button className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}>Products</button>
                <button className={tab === 'kitchen' ? 'active' : ''} onClick={() => setTab('kitchen')}>Kitchen</button>
                </nav>
                <div className="admin-logout">
                    <button onClick={handleLogout}>Sign Out</button>
                </div>
            </div>

            <div className="admin-action-buttons">
                <button className="action-card" onClick={() => setTab('products')}>
                    <div className="icon">🍽️</div>
                    <div className="label">Products</div>
                </button>
                <button className="action-card" onClick={() => setTab('staff')}>
                    <div className="icon">👥</div>
                    <div className="label">Staff</div>
                </button>
                <button className="action-card" onClick={() => setTab('kitchen')}>
                    <div className="icon">🔥</div>
                    <div className="label">Kitchen</div>
                </button>
            </div>

            <main className="admin-content">
                {tab === 'staff' && <AdminStaffManagement />}
                {tab === 'products' && <AdminProducts />}
                {tab === 'kitchen' && <AdminKitchen />}
            </main>
        </div>
    );
}