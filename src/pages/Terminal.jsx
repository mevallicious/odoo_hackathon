import React, { useState } from 'react';
import './Terminal.scss';

const Terminal = () => {
    const [activeTab, setActiveTab] = useState('Tables');

    // Generate 15 tables matching the exact card design of the reference image
    const generateTables = () => {
        const tables = [];
        for (let i = 1; i <= 15; i++) {
            let status = '';
            if (i <= 5) status = 'TO COOK';
            else if (i <= 10) status = 'PREPARING';
            else status = 'COMPLETED';

            tables.push({
                id: i,
                orderNumber: 100 + i,
                time: `12:${(15 + i).toString().padStart(2, '0')} PM`,
                    status: status,
                        timer: status === 'TO COOK' ? '00:05:45' : status === 'PREPARING' ? '00:10:15' : '00:00:00',
                            timerColor: status === 'TO COOK' ? '#c82829' : status === 'PREPARING' ? '#eab700' : '#278f40',
                                items: [
                                    { name: i % 2 === 0 ? 'Classic Burger' : 'Margherita Pizza', qty: (i % 2) + 1 },
                                    { name: 'Garden Salad', qty: 1 }
                                ]
    });
}
return tables;
  };

const [tables] = useState(generateTables());

const columns = ['TO COOK', 'PREPARING', 'COMPLETED'];

return (
    <div className="terminal-kds">
        <header className="kds-header">
            <div className="header-left">
                <h1>Odoo POS Café KDS</h1>
            </div>
            <div className="header-right">
                <nav className="kds-nav">
                    {['Tables', 'Register', 'Orders'].map(tab => (
                        <button
                            key={tab}
                            className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
              >
                    {tab}
                </button>
            ))}
            </nav>
            <div className="user-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            </div>
    </div>
      </header >

    <main className="kds-content">
        {activeTab === 'Tables' && (
            <div className="kanban-board">
                {columns.map(col => (
                    <div key={col} className="kanban-column">
                        <div className="column-header">
                            {col}
                        </div>
                        <div className="column-body">
                            {tables.filter(t => t.status === col).map(table => (
                                <div key={table.id} className="kds-card">
                                    <div className="card-header">
                                        <div className="card-title">Card {table.id} - Order #{table.orderNumber}</div>
                                        <div className="card-subtitle">
                                            <span>Table {table.id}</span>
                                            <span>Time: {table.time}</span>
                                        </div>
                                    </div>
                                    <div className="card-items">
                                        {table.items.map((item, idx) => (
                                            <div key={idx} className="item-row">
                                                <span>{item.name}</span>
                                                <span className="item-qty">x{item.qty}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="card-footer">
                                        <span>Timer</span>
                                        <span style={{ color: table.timerColor }}>{table.timer}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        )}

        {activeTab === 'Register' && (
            <div className="placeholder">
                <h2>Register View</h2>
            </div>
        )}

        {activeTab === 'Orders' && (
            <div className="placeholder">
                <h2>Orders View</h2>
            </div>
        )}
    </main>
    </div >
  );
};

export default Terminal;