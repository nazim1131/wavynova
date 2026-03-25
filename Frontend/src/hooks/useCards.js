import { useState, useCallback } from 'react';
import { cardsAPI } from '../api/cards.api';

export function useCards() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await cardsAPI.getOrders();
      // data is { success, data: [...] } — extract the inner array
      const ordersArray = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
      setOrders(ordersArray);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch card orders');
    } finally {
      setLoading(false);
    }
  }, []);

  const createOrder = async (orderData) => {
    try {
      const { data } = await cardsAPI.createOrder(orderData);
      const newOrder = data?.data ?? data;
      setOrders(prev => [...prev, newOrder]);
      return { success: true, data };
    } catch (err) {
      return { success: false, error: err.response?.data?.message || 'Failed to create card order' };
    }
  };

  return {
    orders,
    loading,
    error,
    fetchOrders,
    createOrder
  };
}
