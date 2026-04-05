import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../state/authContext';
import { SessionProvider } from '../state/sessionContext';
import { FloorProvider } from '../state/floorContext';
import { OrderProvider } from '../state/OrderContext';
import AppRoutes from './app.routes';

const App = () => {
    return (
        <AuthProvider>
            <SessionProvider>
                <FloorProvider>
                    <OrderProvider>
                        <BrowserRouter>
                            {/* main container handles the 100vh lock */}
                            <main className="pos-main-content">
                                <AppRoutes />
                            </main>
                        </BrowserRouter>
                    </OrderProvider>
                </FloorProvider>
            </SessionProvider>
        </AuthProvider>
    );
}

export default App;