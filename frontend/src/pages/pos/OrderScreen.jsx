// src/pages/pos/OrderScreen.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/config' 


export default function OrderScreen() {
    const { tableId } = useParams();
    const navigate = useNavigate();
    
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    // 1. Fetch Products from your Backend
    useEffect(() => {
        const fetchProducts = async () => {
            const res = await api.get('/products');
            setProducts(res.data);
        };
        fetchProducts();
    }, []);

    // 2. Add/Remove Item Logic
    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.productId === product._id);
            if (existing) {
                return prev.map(item => 
                    item.productId === product._id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { 
                productId: product._id, 
                name: product.productName, 
                price: product.price, 
                quantity: 1 
            }];
        });
    };

    const updateQty = (id, delta) => {
        setCart(prev => prev.map(item => 
            item.productId === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        ).filter(item => item.quantity > 0));
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const categories = ['All', ...new Set(products.map(p => p.category))];
    const filteredProducts = products.filter(p => 
        (activeCategory === 'All' || p.category === activeCategory) &&
        p.productName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="order-screen-wrapper">
            {/* LEFT: Product Browser */}
            <div className="product-column">
                <div className="browser-header">
                    <input 
                        type="text" 
                        placeholder="Search products..." 
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="category-bar">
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
                </div>

                <div className="product-grid">
                    {filteredProducts.map(product => (
                        <div key={product._id} className="product-card" onClick={() => addToCart(product)}>
                            <div className="img-holder">
                                <img src={product.image} alt={product.productName} />
                                <span className="price">${product.price}</span>
                            </div>
                            <p>{product.productName}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT: Cart Control */}
            <div className="cart-column">
                <div className="cart-header">
                    <h3>Table {tableId} Order</h3>
                    <button onClick={() => navigate('/floor')}>Change Table</button>
                </div>

                <div className="order-lines">
                    {cart.length === 0 ? (
                        <div className="empty-cart">🛒 Cart is empty</div>
                    ) : (
                        cart.map(item => (
                            <div key={item.productId} className="order-line">
                                <div className="details">
                                    <span className="name">{item.name}</span>
                                    <span className="unit-price">${item.price}</span>
                                </div>
                                <div className="qty-controls">
                                    <button onClick={() => updateQty(item.productId, -1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQty(item.productId, 1)}>+</button>
                                </div>
                                <div className="subtotal">${(item.price * item.quantity).toFixed(2)}</div>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    <div className="total-row">
                        <span>Total Due</span>
                        <strong>${total.toFixed(2)}</strong>
                    </div>
                    <button 
                        className="pay-btn" 
                        disabled={cart.length === 0}
                        onClick={() => navigate(`/pos/${tableId}/pay`, { state: { cart, total } })}
                    >
                        Review Payment →
                    </button>
                </div>
            </div>
        </div>
    );
}