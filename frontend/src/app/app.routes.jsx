import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Guards
import { ProtectedRoute, RoleGuard } from '../components/ProtectedRoutes';       // Role Check
import SessionGuard from '../components/SessionGuard';      // Register Open Check

// Public Pages
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';

// Staff & POS Pages
import Dashboard from '../pages/Dashboard';
import FloorView from '../pages/pos/FloorView';
import OrderScreen from '../pages/pos/OrderScreen';
import PaymentScreen from '../pages/pos/PaymentScreen';
import KitchenDisplay from '../pages/kitchen/KitchenDisplay';
import StaffOrderList from '../pages/staff/StaffOrderList';
import StaffDashboard from '../pages/staff/StaffDashboard';

// User (Customer) Pages
import UserMenu from '../pages/user/UserMenu';
import UserCheckout from '../pages/user/UserCheckout';
import MyOrders from '../pages/user/MyOrders';
import UserPayment from '../pages/user/UserPayment';

// Admin Pages
import AdminStaffManagement from '../pages/admin/AdminManagement';

export default function AppRoutes() {
    return (
        <Routes>
            {/* --- PUBLIC ROUTES --- */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />


            {/* --- STAFF & ADMIN FLOW (The POS Engine) --- */}
            <Route path="/dashboard" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['Staff', 'Admin']}>
                        <Dashboard />
                    </RoleGuard>
                </ProtectedRoute>
            } />

            <Route path="/staff" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['Staff', 'Admin']}>
                        <StaffDashboard />
                    </RoleGuard>
                </ProtectedRoute>
            } />

            <Route path="/floor" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['Staff', 'Admin']}>
                        <SessionGuard>
                            <FloorView />
                        </SessionGuard>
                    </RoleGuard>
                </ProtectedRoute>
            } />

            <Route path="/pos/:tableId" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['Staff', 'Admin']}>
                        <SessionGuard>
                            <OrderScreen />
                        </SessionGuard>
                    </RoleGuard>
                </ProtectedRoute>
            } />

            <Route path="/pos/:tableId/pay" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['Staff', 'Admin']}>
                        <SessionGuard>
                            <PaymentScreen />
                        </SessionGuard>
                    </RoleGuard>
                </ProtectedRoute>
            } />

            <Route path="/kitchen" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['Staff', 'Admin']}>
                        <KitchenDisplay />
                    </RoleGuard>
                </ProtectedRoute>
            } />

            <Route path="/staff/orders" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['Staff', 'Admin']}>
                        <StaffOrderList />
                    </RoleGuard>
                </ProtectedRoute>
            } />


            {/* --- USER (CUSTOMER) FLOW --- */}
            <Route path="/menu" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['User']}>
                        <UserMenu />
                    </RoleGuard>
                </ProtectedRoute>
            } />

            <Route path="/checkout" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['User']}>
                        <UserCheckout />
                    </RoleGuard>
                </ProtectedRoute>
            } />

            <Route path="/my-orders" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['User']}>
                        <MyOrders />
                    </RoleGuard>
                </ProtectedRoute>
            } />

            <Route path="/payment/:orderId" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['User']}>
                        <UserPayment />
                    </RoleGuard>
                </ProtectedRoute>
            } />

            {/* --- ADMIN ONLY ROUTES --- */}
            <Route path="/admin/staff" element={
                <ProtectedRoute>
                    <RoleGuard allowedRoles={['Admin']}>
                        <AdminStaffManagement />
                    </RoleGuard>
                </ProtectedRoute>
            } />


            {/* --- FALLBACKS --- */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/403" element={<div style={{padding: '2rem'}}>Access Denied (403)</div>} />
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}