import React, { createContext, useState, useMemo } from 'react';

export const SessionContext = createContext();

export function SessionProvider({children}) {
    const [currentSession, setCurrentSession] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    // useMemo prevents unnecessary re-renders of the whole app
    const value = useMemo(function() {
        return {
            currentSession: currentSession,
            setCurrentSession: setCurrentSession,
            isLoading: isLoading,
            setIsLoading: setIsLoading
        };
    }, [currentSession, isLoading]);

    return (
        <SessionContext.Provider value={value}>
            {children}
        </SessionContext.Provider>
    );
}