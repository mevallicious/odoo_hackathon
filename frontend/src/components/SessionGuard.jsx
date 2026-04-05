import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { SessionContext } from '../state/sessionContext';

export default function SessionGuard({children}) {
    var session = useContext(SessionContext);

    // If no active session is found in the state, send them to the Dashboard
    // The Dashboard is where the "Open Session" button usually lives.
    if (!session.currentSession) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}