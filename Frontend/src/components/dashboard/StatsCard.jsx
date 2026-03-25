import { motion } from "framer-motion";
import Card from "../common/Card";

export default function StatsCard({ label, value, change, icon, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <Card hover={false} className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-accent-muted)] text-[var(--color-accent)]">
            {icon}
          </div>
          {change && (
            <span
              className={`text-xs font-semibold px-2 py-1 rounded-full ${
                change.startsWith("+")
                  ? "bg-[var(--color-success)]/10 text-[var(--color-success)]"
                  : "bg-[var(--color-danger)]/10 text-[var(--color-danger)]"
              }`}
            >
              {change}
            </span>
          )}
        </div>
        <p className="text-3xl font-bold tracking-tight text-white mb-1">{value}</p>
        <p className="text-sm font-medium text-[var(--color-text-muted)]">{label}</p>
      </Card>
    </motion.div>
  );
}
