import { useContext } from 'react';
import { SessionContext } from '../state/sessionContext';
import { openSession as apiOpenSession, closeSession as apiCloseSession } from '../api/session.api';

export default function useSession() {
    const context = useContext(SessionContext);

    // 1. Start the Shift
    async function startShift(openingBalance) {
        const data = await apiOpenSession({ openingBalance });
        context.setCurrentSession(data.session);
        return data; 
    }

    // 2. End the Shift
    async function endShift(sessionId, closingDetails) {
        await apiCloseSession(sessionId, closingDetails);
        context.setCurrentSession(null);
    }

    // 3. Expose the essentials to your UI components
    return {
        currentSession: context.currentSession,
        startShift,
        endShift
    };
}