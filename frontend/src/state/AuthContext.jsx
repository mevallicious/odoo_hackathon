import React, { createContext, useState, useMemo, useEffect } from 'react';
import { getMe } from '../api/auth.api';

export const AuthContext = createContext();

export function AuthProvider({children}) {
    const [user, setUser] = useState(null); // { id, username, role }
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Check session on app load
    useEffect(() => {
        const checkSession = async () => {
            try {
                const data = await getMe();
                setUser(data.user);
                setIsAuthenticated(true);
            } catch (_error) {
                setUser(null);
                setIsAuthenticated(false);
            } finally {
                setIsLoading(false);
            }
        };
        checkSession();
    }, []);

    const value = useMemo(function() {
        return {
            user: user,
            setUser: setUser,
            isAuthenticated: isAuthenticated,
            setIsAuthenticated: setIsAuthenticated,
            isLoading: isLoading,
            setIsLoading: setIsLoading
        };
    }, [user, isAuthenticated, isLoading]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}