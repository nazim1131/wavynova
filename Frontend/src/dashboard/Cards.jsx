import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import CardOrderForm from "../components/dashboard/CardOrderForm";
import CardOrderList from "../components/dashboard/CardOrderList";
import { cardsAPI } from "../api/cards.api";

export default function Cards() {
  const [orders, setOrders] = useState([]);
  const [ordering, setOrdering] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch real existing orders for display
  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await cardsAPI.getOrders();
        const payload = res.data; // Axios wrapper: { success, data: [...] }
        const ordersArray = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : [];
        setOrders(ordersArray);
      } catch (err) {
        setError("Failed to fetch card orders. Please check your connection.");
        console.error("Failed to fetch card orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleOrderSubmit = async (formData) => {
    setOrdering(true);
    try {
      const res = await cardsAPI.createOrder(formData);
      const newOrder = res.data?.data ?? res.data;
      setOrders(prev => [newOrder, ...prev]);
    } catch (err) {
      console.error("Failed to create card order:", err);
    } finally {
      setOrdering(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-white">NFC Cards</h1>
        <p className="text-sm text-[var(--color-text-muted)] max-w-2xl mt-2">
          Order premium physical NFC cards linked strictly to your digital profile.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/20 text-[var(--color-danger)] text-sm">
          {error}
        </div>
      )}

      <div className={`grid lg:grid-cols-5 gap-8 ${loading ? 'opacity-50 blur-sm pointer-events-none' : ''} transition-all duration-300`}>
        <div className="lg:col-span-3">
          <h2 className="text-lg font-semibold text-white mb-4">Request New Card</h2>
          <CardOrderForm onSubmit={handleOrderSubmit} loading={ordering} />
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-white mb-4">Order History</h2>
          <CardOrderList orders={orders} />
        </div>
      </div>
    </motion.div>
  );
}
