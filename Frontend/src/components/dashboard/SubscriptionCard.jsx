import { motion } from "framer-motion";
import Card from "../common/Card";
import Button from "../common/Button";

export default function SubscriptionCard({ plan, current = false, onUpgrade }) {
  return (
    <Card
      className={`relative p-8 flex flex-col h-full ${
        current ? "border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]" : ""
      }`}
    >
      {current && (
        <span className="absolute -top-3 left-6 px-3 py-1 bg-[var(--color-accent)] text-xs font-bold uppercase tracking-wider text-white rounded-full">
          Current Plan
        </span>
      )}

      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-extrabold text-white">₹{plan.price}</span>
          <span className="text-sm font-medium text-[var(--color-text-muted)]">/month</span>
        </div>
      </div>

      <p className="text-sm text-[var(--color-text-secondary)] mb-8 leading-relaxed">
        {plan.description}
      </p>

      <div className="flex-grow space-y-4 mb-8">
        {plan.features.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-[var(--color-success)] shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm text-[var(--color-text-primary)]">{feature}</span>
          </div>
        ))}
      </div>

      <Button
        variant={current && plan.id !== "Free Tier" ? "ghost" : "primary"}
        className="w-full mt-auto"
        onClick={() => {
          if (plan.id !== "Free Tier") onUpgrade(plan);
          else window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
        }}
        disabled={current && plan.id !== "Free Tier"}
      >
        {current && plan.id !== "Free Tier" ? "Active Plan" : "Upgrade Plan"}
      </Button>
    </Card>
  );
}
