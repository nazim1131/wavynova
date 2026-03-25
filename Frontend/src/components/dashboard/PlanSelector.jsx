import { motion } from "framer-motion";
import SubscriptionCard from "./SubscriptionCard";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: 199,
    description: "Perfect for individuals looking to modernize their digital business card.",
    features: [
      "Digital Profile Card",
      "QR Code Generation",
      "Max 20 Profile Updates per month",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: 299,
    description: "Unlock lead capture and unlimited profile updates.",
    features: [
      "Everything in Starter",
      "Unlimited Profile Updates",
      "Lead Capture (auto-delete after 6 hours)",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 499,
    description: "Full power with CRM integration and unlimited networking.",
    features: [
      "Everything in Professional",
      "CRM Integration",
    ],
  },
];

export default function PlanSelector({ currentPlanId = "starter", onPlanSelect }) {
  const displayPlans = currentPlanId === "Free Tier" 
    ? [
        {
          id: "Free Tier",
          name: "Free Tier",
          price: 0,
          description: "Basic functionality for expired subscriptions.",
          features: [
            "Dashboard access",
            "Maximum 20 profile updates per month",
            "Digital card disabled",
            "QR code disabled",
            "NFC tap disabled",
          ],
        },
        ...PLANS,
      ]
    : PLANS;

  return (
    <div className={`grid md:grid-cols-2 ${displayPlans.length === 4 ? 'xl:grid-cols-4 lg:grid-cols-2' : 'lg:grid-cols-3'} gap-6 w-full max-w-7xl mx-auto`}>
      {displayPlans.map((plan, i) => (
        <motion.div
          key={plan.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
          className="h-full"
        >
          <SubscriptionCard
            plan={plan}
            current={currentPlanId === plan.id}
            onUpgrade={onPlanSelect}
          />
        </motion.div>
      ))}
    </div>
  );
}
