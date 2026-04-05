import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

// --- 1. THE AUTH CHECK (ProtectedRoute) ---
// Just checks if the user is logged in.
export function ProtectedRoute({ children }) {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) return <div>Authenticating...</div>;
    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return children;
}

// --- 2. THE ROLE CHECK (RoleGuard) ---
// Checks if the logged-in user has the right rank.
export function RoleGuard({ children, allowedRoles = [] }) {
    const { user, isLoading } = useAuth();

    if (isLoading) return <div>Verifying Role...</div>;

    if (allowedRoles.length === 0) {
        console.error("CRITICAL: RoleGuard used without allowedRoles prop!");
    }

    if (!allowedRoles.includes(user?.role)) {
        console.warn(`Access Denied. User: ${user?.role}, Required:`, allowedRoles);
        return <Navigate to="/403" replace />;
    }

    return children;
}