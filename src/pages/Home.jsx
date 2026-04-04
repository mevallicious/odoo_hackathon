import React, { useState, useEffect, useRef } from 'react';
import './Home.scss';

const Home = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsPopupOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="home-container">
      <nav className="top-nav">
        <div className="nav-left">
          <a href="#orders" className="nav-link">Orders</a>
          <a href="#products" className="nav-link">Products</a>
          <a href="#reporting" className="nav-link">Reporting</a>
        </div>
        <div className="nav-right" ref={popupRef}>
          <button 
            className="action-btn" 
            onClick={() => setIsPopupOpen(!isPopupOpen)}
          >
            Actions {isPopupOpen ? '▲' : '▼'}
          </button>
          
          {isPopupOpen && (
            <div className="action-popup">
              <button className="popup-item">Reload Data</button>
              <button className="popup-item">Go to Back-end</button>
              <button className="popup-item close-item">Close Register</button>
            </div>
          )}
        </div>
      </nav>

      <main className="dashboard-area">
        <div className="terminal-card">
          <h2 className="terminal-title">Odoo POS Cafe</h2>
          
          <div className="terminal-data">
            <div className="data-row">
              <span className="data-label">Last open session</span>
              <span className="data-value">Oct 24, 2026, 08:30 AM</span>
            </div>
            <div className="data-row">
              <span className="data-label">Last closing sale amount</span>
              <span className="data-value">$4,250.75</span>
            </div>
          </div>
          
          <button className="start-session-btn">
            Start Session
          </button>
        </div>
      </main>
    </div>
  );
};

export default Home;
