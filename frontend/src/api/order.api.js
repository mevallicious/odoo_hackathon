import api from './apiConfig';

export const createOrder = async (orderData) => {
    const response = await api.post('/orders/create', orderData);
    return response.data;
};

export const getOrderDetails = async (orderId) => {
    // Using template literals for a clean URL
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
};

export const updateOrderStatus = async (orderId, status) => {
    // Using object shorthand for { status }
    const response = await api.patch(`/orders/status/${orderId}`, { status });
    return response.data;
};

export const processPayment = async (orderId, paymentData) => {
    const response = await api.post(`/orders/pay/${orderId}`, paymentData);
    return response.data;
};