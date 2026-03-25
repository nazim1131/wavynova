import { useState, useCallback } from 'react';
import { leadsAPI } from '../api/leads.api';

export function useLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await leadsAPI.getAll();
      // data is { success, data: [...], pagination } — extract the inner array
      const leadsArray = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
      setLeads(leadsArray);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, []);

  const captureLead = async (leadData) => {
    try {
      const { data } = await leadsAPI.create(leadData);
      return { success: true, data };
    } catch (err) {
      return { success: false, error: err.response?.data?.message || 'Failed to capture lead' };
    }
  };

  return {
    leads,
    loading,
    error,
    fetchLeads,
    captureLead
  };
}
