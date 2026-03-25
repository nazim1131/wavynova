import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import PlanSelector from "../components/dashboard/PlanSelector";
import { useAuth } from "../context/AuthContext";
import Card from "../components/common/Card";
import { subscriptionAPI } from "../api/subscription.api";

export default function Subscription() {
  const { user } = useAuth();
  const [currentPlan, setCurrentPlan] = useState("Free Tier");
  const [nextBillingDate, setNextBillingDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const fetchSub = async () => {
      try {
        const res = await subscriptionAPI.getSubscription();
        const sub = res.data?.data || res.data;
        console.log("[Subscription Page] API response sub:", JSON.stringify(sub));
        if (sub?.status !== "active") {
          setIsExpired(true);
          setCurrentPlan("Free Tier");
        } else if (sub?.plan) {
          setCurrentPlan(sub.plan);
        }
        // Read explicit nextBillingDate, fallback to currentPeriodEnd
        const billingDate = sub?.nextBillingDate || sub?.currentPeriodEnd;
        if (billingDate) {
          setNextBillingDate(new Date(billingDate));
        }
      } catch (err) {
        console.error("Failed to fetch subscription:", err);
      }
    };
    fetchSub();
  }, []);

  const handlePlanSelect = async (plan) => {
    setLoading(true);
    try {
      window.location.href = `/checkout?plan=${plan.id}`;
    } catch (err) {
      console.error("Upgrade failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A (Free Tier)";
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-white">Subscription Management</h1>
        <p className="text-sm text-[var(--color-text-muted)] max-w-2xl mt-2">
          Upgrade your plan to unlock advanced CRM integrations, custom domains, and premium NFC card features.
        </p>
      </div>

      <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-xl p-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-1">Current Plan Status</p>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold capitalize text-white">{currentPlan === "Free Tier" ? "Free Tier" : `${currentPlan} Plan`}</h2>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
              isExpired 
                ? "bg-red-500/10 text-red-500 border-red-500/20" 
                : "bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/20"
            }`}>
              {isExpired ? "Expired" : "Active"}
            </span>
          </div>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-sm text-[var(--color-text-muted)]">Next billing date</p>
          <p className="font-medium text-white mt-1">{formatDate(nextBillingDate)}</p>
        </div>
      </div>

      <div className="pt-4">
        <h3 className="text-xl font-semibold mb-6 text-white">Available Plans</h3>
        <PlanSelector currentPlanId={currentPlan} onPlanSelect={handlePlanSelect} />
      </div>
    </motion.div>
  );
}
