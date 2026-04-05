import { useEffect, useState, useRef } from 'react';
import api from '../api/config';

export default function useStaffOrders(pollInterval = 30000) {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const timerRef = useRef(null);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            // Staff should call the admin endpoint that returns all orders
            const res = await api.get('/orders/all');
            // API returns an array directly
            setOrders(res.data.filter(o => o.status !== 'Paid'));
            setError(null);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
        timerRef.current = setInterval(fetchOrders, pollInterval);
        return () => clearInterval(timerRef.current);
    }, [pollInterval]);

    return { orders, loading, error, refresh: fetchOrders };
}
