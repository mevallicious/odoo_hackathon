// src/pages/pos/FloorView.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useFloor from '../../hooks/useFloor'; // Level 3 Hook


export default function FloorView() {
    const navigate = useNavigate();
    const { floors, loadLayout, selectTable } = useFloor();
    const [isLoading, setIsLoading] = useState(true);

    // 1. Load the real layout from your Backend when the component mounts
    useEffect(() => {
        async function initFloor() {
            try {
                await loadLayout();
            } catch (err) {
                console.error("Failed to load floors:", err);
            } finally {
                setIsLoading(false);
            }
        }
        initFloor();
    }, []);

    const handleTableClick = (table) => {
        // 2. Save selection to global context
        selectTable(table);
        // 3. Navigate to the Order Screen (B3)
        navigate(`/pos/${table._id || table.id}`);
    };

    if (isLoading) return <div className="floor-loader">Loading Cafe Layout...</div>;

    return (
        <div className="floor-container">
            {/* If you have multiple floors, we map through them */}
            {floors && floors.length > 0 ? (
                floors.map((floor) => (
                    <section key={floor._id || floor.id} className="floor-section">
                        <div className="floor-header">
                            <h2>{floor.name}</h2>
                            <div className="legend">
                                <span className="dot available"></span> Available
                                <span className="dot occupied"></span> Occupied
                            </div>
                        </div>

                        <div className="tables-grid">
                            {floor.tables && floor.tables.map((table) => (
                                <div 
                                    key={table._id || table.id} 
                                    className={`table-card ${table.status || 'available'}`}
                                    onClick={() => handleTableClick(table)}
                                >
                                    <div className="table-number">
                                        {table.tableNumber || table.name}
                                    </div>
                                    <div className="table-status">
                                        {(table.status || 'available').toUpperCase()}
                                    </div>
                                    {table.currentOrder && (
                                        <div className="order-badge">
                                            ${table.currentOrder.totalAmount}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                ))
            ) : (
                <div className="no-data">No floors configured in the back-end.</div>
            )}
        </div>
    );
}