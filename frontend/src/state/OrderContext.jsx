import React, { createContext, useState, useMemo } from 'react';

export const OrderContext = createContext();

export function OrderProvider({children}) {
    const [cartItems, setCartItems] = useState([]); // [ { productId, name, price, quantity } ]
    const [orderTotal, setOrderTotal] = useState(0);

    // Helper to calculate total whenever cartItems changes
    const calculateTotal = function(items) {
        var total = 0;
        for (var i = 0; i < items.length; i++) {
            total += items[i].price * items[i].quantity;
        }
        setOrderTotal(total);
    };

    const value = useMemo(function() {
        return {
            cartItems: cartItems,
            setCartItems: function(newItems) {
                setCartItems(newItems);
                calculateTotal(newItems);
            },
            orderTotal: orderTotal,
            clearCart: function() {
                setCartItems([]);
                setOrderTotal(0);
            }
        };
    }, [cartItems, orderTotal]);

    return (
        <OrderContext.Provider value={value}>
            {children}
        </OrderContext.Provider>
    );
}