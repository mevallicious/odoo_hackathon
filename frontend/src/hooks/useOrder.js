import { useContext } from 'react';
import { OrderContext } from '../context/OrderContext';
import { createOrder as apiCreateOrder, processPayment as apiProcessPayment } from '../api/orderService';

export default function useOrder() {
    const context = useContext(OrderContext);

    // 1. Add an item to the local cart
    function addToCart(product) {
        // Create a copy of the current cart
        const currentItems = [...context.cartItems];
        
        // Check if the item is already in the cart
        const existingItem = currentItems.find(item => item.productId === product._id);

        if (existingItem) {
            existingItem.quantity += 1; // Increase quantity if it exists
        } else {
            // Add new item if it doesn't exist
            currentItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }

        // Update the global state (this automatically recalculates the total!)
        context.setCartItems(currentItems);
    }

    // 2. Submit the local cart to the backend database
    async function submitOrder(tableId) {
        const orderData = {
            tableId: tableId,
            items: context.cartItems,
            totalAmount: context.orderTotal
        };

        const response = await apiCreateOrder(orderData);
        
        // Once the order is sent to the kitchen, clear the Waiter's cart
        context.clearCart(); 
        
        return response.data;
    }

    // 3. Process the final payment
    async function payOrder(orderId, paymentMethod) {
        const paymentData = {
            paymentMethod: paymentMethod,
            amount: context.orderTotal
        };

        const response = await apiProcessPayment(orderId, paymentData);
        return response.data;
    }

    return {
        cartItems: context.cartItems,
        orderTotal: context.orderTotal,
        addToCart,
        submitOrder,
        payOrder,
        clearCart: context.clearCart
    };
}