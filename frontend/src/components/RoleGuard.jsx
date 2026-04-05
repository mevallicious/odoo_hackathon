// src/components/RoleGuard.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

// Setting allowedRoles = [] as a default prevents the 'undefined' crash!
export default function RoleGuard({ children, allowedRoles = [] }) {
    const { user, isAuthenticated, isLoading } = useAuth();

    // 1. Wait for Auth to finish loading (fetching user from cookie/state)
    if (isLoading) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <h3>Verifying Permissions...</h3>
            </div>
        );
    }

    // 2. If not logged in, kick to login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // 3. The Bouncer Logic:
    // We check if the user's role exists and is in the allowed list
    const userRole = user?.role;

    if (!allowedRoles.includes(userRole)) {
        console.warn(`🛑 Access Denied. Role "${userRole}" is not allowed. Expected one of:`, allowedRoles);
        return <Navigate to="/403" replace />;
    }

    // 4. Everything is good! Render the page.
    return children;
}