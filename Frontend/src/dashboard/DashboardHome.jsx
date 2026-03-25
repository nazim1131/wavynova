import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import StatsCard from "../components/dashboard/StatsCard";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";
import { leadsAPI } from "../api/leads.api";
import { subscriptionAPI } from "../api/subscription.api";
import { cardsAPI } from "../api/cards.api";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4 },
  }),
};

/** Capitalize a plan slug like "starter" → "Starter" */
function formatPlanName(plan) {
  if (!plan || typeof plan !== "string") return "Free Tier";
  // If it already looks like a proper name (has spaces or upper case), return as-is
  if (plan.includes(" ") || plan[0] === plan[0].toUpperCase()) return plan;
  return plan.charAt(0).toUpperCase() + plan.slice(1);
}

export default function DashboardHome() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [statsError, setStatsError] = useState(false);
  const [stats, setStats] = useState([
    { label: "Total Leads", value: "0", change: null, icon: "👥" },
    { label: "This Month Leads", value: "0", change: null, icon: "📅" },
    { label: "Active Subscription", value: "Free Tier", change: null, icon: "⭐" },
    { label: "Cards Ordered", value: "0", change: null, icon: "💳" },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setStatsError(false);

      let failCount = 0;

      // ── Leads (paginated API: { success, data, pagination }) ──
      let totalLeads = 0;
      let monthlyLeads = 0;
      try {
        // Fetch with high limit so we can also compute "this month" client-side
        const leadsRes = await leadsAPI.getAll({ params: { limit: 9999 } });
        const payload = leadsRes.data; // Axios wrapper → { success, data: [...], pagination }

        if (payload?.pagination?.total != null) {
          totalLeads = payload.pagination.total;
        }

        const leadsArray = Array.isArray(payload?.data) ? payload.data : [];
        const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
        monthlyLeads = leadsArray.filter(
          (l) => new Date(l.createdAt).getTime() > thirtyDaysAgo
        ).length;

        // If pagination wasn't present, fall back to array length
        if (!payload?.pagination) totalLeads = leadsArray.length;
      } catch {
        failCount++;
      }

      // ── Subscription ({ success, data: subscriptionDoc | null }) ──
      let planDisplay = "Free Tier";
      try {
        const subRes = await subscriptionAPI.getSubscription();
        const subDoc = subRes.data?.data ?? subRes.data; // handle both shapes

        if (subDoc && subDoc.status === "active") {
          // plan is a slug string like "starter", "professional", "enterprise"
          // OR it could be a nested object { name } in some future shape
          const rawPlan =
            typeof subDoc.plan === "object" ? subDoc.plan?.name : subDoc.plan;
          planDisplay = formatPlanName(rawPlan);
        }
      } catch {
        failCount++;
      }

      // ── Card Orders ({ success, data: [...] }) ──
      let cardsCount = 0;
      try {
        const cardsRes = await cardsAPI.getOrders();
        const cardsPayload = cardsRes.data;
        const cardsArray = Array.isArray(cardsPayload?.data)
          ? cardsPayload.data
          : Array.isArray(cardsPayload)
            ? cardsPayload
            : [];
        cardsCount = cardsArray.length;
      } catch {
        failCount++;
      }

      // If ALL three endpoints failed, show fallback notice
      if (failCount === 3) {
        setStatsError(true);
      }

      setStats([
        { label: "Total Leads", value: totalLeads.toString(), change: null, icon: "👥" },
        { label: "This Month Leads", value: monthlyLeads.toString(), change: null, icon: "📅" },
        { label: "Active Subscription", value: planDisplay, change: null, icon: "⭐" },
        { label: "Cards Ordered", value: cardsCount.toString(), change: null, icon: "💳" },
      ]);

      setLoading(false);
    };

    fetchStats();
  }, []);

  return (
    <motion.div initial="hidden" animate="visible" className="space-y-8">
      {/* ── Header ─────────────────────────────────────── */}
      <motion.div variants={fadeUp} custom={0}>
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard Overview</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Welcome back, {user?.name || "Professional"}! Here's your performance at a glance.
        </p>
      </motion.div>

      {/* ── Stats Grid ─────────────────────────────────── */}
      {statsError && (
        <motion.div variants={fadeUp} custom={0.5}>
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm">
            <span>⚠️</span>
            <span>Could not load live statistics — showing cached defaults. Please check your connection or try again later.</span>
          </div>
        </motion.div>
      )}

      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${loading ? 'opacity-50 blur-sm pointer-events-none' : ''} transition-all duration-300`}>
        {stats.map((stat, i) => (
          <StatsCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            delay={(i + 1) * 0.1}
          />
        ))}
      </div>

      {/* ── Quick Actions & Recent Activity ────────────── */}
      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div variants={fadeUp} custom={5} className="lg:col-span-2">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="flex flex-col items-center justify-center py-16 text-[var(--color-text-muted)] border-2 border-dashed border-[var(--color-border)] rounded-xl">
              <span className="text-3xl mb-3">📡</span>
              <p className="text-sm">Activity feed will populate when leads tap your card.</p>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} custom={6}>
          <Card className="h-full bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-elevated)] border-[var(--color-border)]">
            <h3 className="text-lg font-semibold text-white mb-2">Quick Actions</h3>
            <p className="text-sm text-[var(--color-text-muted)] mb-6">Manage your WavyNova profile tools instantly.</p>

            <div className="space-y-3">
              <Button id="qa-edit-profile" variant="secondary" className="w-full justify-between group" onClick={() => navigate("/dashboard/profile")}>
                Edit Digital Profile
                <span className="opacity-50 group-hover:opacity-100 transition-opacity">→</span>
              </Button>
              <Button id="qa-order-card" variant="secondary" className="w-full justify-between group" onClick={() => navigate("/dashboard/cards")}>
                Order Another Card
                <span className="opacity-50 group-hover:opacity-100 transition-opacity">→</span>
              </Button>
              <Button id="qa-export-leads" variant="secondary" className="w-full justify-between group" onClick={() => navigate("/dashboard/leads")}>
                Export Leads to CSV
                <span className="opacity-50 group-hover:opacity-100 transition-opacity">→</span>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
