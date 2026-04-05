import { useContext } from 'react';
import { AuthContext } from '../state/authContext'
import { 
    login as apiLogin, 
    register as apiRegister, 
    logout as apiLogout
} from '../api/auth.api'; 
    
export default function useAuth() {
    const context = useContext(AuthContext);

    // 1. The Login Action
    async function login(credentials) {
        const data = await apiLogin(credentials);
        
        // Update the global state
        context.setUser(data.user);
        context.setIsAuthenticated(true);
        
        return data; 
    }

    // 2. The Register Action (Optional, for admin/manager use)
    async function register(userData) {
        const data = await apiRegister(userData);
        
        context.setUser(data.user);
        context.setIsAuthenticated(true);
        
        return data;
    }

    // 3. The Logout Action
    async function logout() {
        await apiLogout();
        
        context.setUser(null);
        context.setIsAuthenticated(false);
    }

    return {
        user: context.user,
        isAuthenticated: context.isAuthenticated,
        isLoading: context.isLoading,
        login,
        register,
        logout
    };
}