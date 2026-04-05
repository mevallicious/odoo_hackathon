// src/pages/user/UserMenu.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/config'
import useAuth from '../../hooks/useAuth';

export default function UserMenu() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    useEffect(() => {
        const fetchMenu = async () => {
            const res = await api.get('/products');
            setProducts(res.data.filter(p => p.active));
        };
        fetchMenu();
    }, []);

    const addToCart = (product) => {
        setCart(prev => {
            const exists = prev.find(item => item._id === product._id);
            if (exists) {
                return prev.map(item => item._id === product._id ? { ...item, qty: item.qty + 1 } : item);
            }
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const categories = ['All', ...new Set(products.map(p => p.category))];

    return (
        <div className="user-menu-wrapper">
            {/* 1. Header & Branding */}
            <header className="menu-header">
                <div className="brand">
                    <h1>Cafe King</h1>
                    <span>Freshly Brewed Excellence</span>
                </div>
                <div className="user-actions">
                    <button className="order-history-btn" onClick={() => navigate('/my-orders')}>📋 Orders</button>
                    <button className="logout-btn" onClick={handleLogout}>Sign Out</button>
                </div>
            </header>

            {/* 2. Horizontal Category Picker */}
            <div className="category-scroll">
                {categories.map(cat => (
                    <button 
                        key={cat} 
                        className={activeCategory === cat ? 'active' : ''}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* 3. Visual Product Grid */}
            <main className="menu-content">
                <div className="menu-grid">
                    {products
                        .filter(p => activeCategory === 'All' || p.category === activeCategory)
                        .map(product => (
                            <div key={product._id} className="menu-card" onClick={() => addToCart(product)}>
                                <div className="image-box">
                                    <img src={product.image} alt={product.productName} />
                                    <div className="add-overlay">+</div>
                                </div>
                                <div className="info">
                                    <h4>{product.productName}</h4>
                                    <span className="price">${product.price.toFixed(2)}</span>
                                </div>
                            </div>
                        ))}
                </div>
            </main>

            {/* 4. Floating Cart Button */}
            {cart.length > 0 && (
                <div className="floating-cart" onClick={() => navigate('/checkout', { state: { cart, cartTotal } })}>
                    <div className="cart-details">
                        <span className="count">{cartCount} items</span>
                        <span className="total">Total: ${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="view-cart-btn">View Cart →</button>
                </div>
            )}
        </div>
    );
}