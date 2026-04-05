// src/components/Navbar.jsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useSession from '../hooks/useSession';
import './Navbar.scss';

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout } = useAuth();
    const { closeShift } = useSession();

    // Don't show Navbar on Login/Register pages
    if (['/login', '/register'].includes(location.pathname)) return null;

    return (
        <nav className="pos-navbar">
            <div className="nav-left">
                <div className="brand" onClick={() => navigate('/dashboard')}>
                    <span className="logo">☕</span>
                    <span className="name">Cafe King</span>
                </div>
                <div className="nav-links">
                    <button 
                        className={location.pathname === '/floor' ? 'active' : ''} 
                        onClick={() => navigate('/floor')}
                    >
                        🪑 Tables
                    </button>
                    <button 
                        className={location.pathname === '/dashboard' ? 'active' : ''} 
                        onClick={() => navigate('/dashboard')}
                    >
                        💳 Register
                    </button>
                    <button 
                        className={location.pathname === '/staff' ? 'active' : ''}
                        onClick={() => navigate('/staff')}
                    >
                        👩‍💼 Staff
                    </button>
                    <button 
                        className={location.pathname === '/staff/orders' ? 'active' : ''}
                        onClick={() => navigate('/staff/orders')}
                    >
                        🧾 Orders
                    </button>
                </div>
            </div>

            <div className="nav-right">
                <button className="action-btn secondary" onClick={() => window.location.reload()}>
                    🔄 Reload
                </button>
                <button className="action-btn secondary" onClick={() => navigate('/admin')}>
                    ⚙️ Back-end
                </button>
                <button className="action-btn danger" onClick={closeShift}>
                    🚪 Close Register
                </button>
            </div>
        </nav>
    );
}