import { useState, useCallback } from 'react';
import { subscriptionAPI } from '../api/subscription.api';

export function useSubscription() {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSubscription = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await subscriptionAPI.getSubscription();
      setSubscription(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch subscription details');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    subscription,
    loading,
    error,
    fetchSubscription
  };
}
