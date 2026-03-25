import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import Button from "../../components/common/Button";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const PLANS = [
  {
    name: "Starter",
    price: "₹199",
    period: "/ month",
    description: "Perfect for getting started with your digital presence",
    features: [
      "Digital Profile Card",
      "QR Code Generation",
      "Max 20 Profile Updates / month",
      "Community Support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    price: "₹299",
    period: "/ month",
    description: "For professionals who network seriously",
    features: [
      "Everything in Starter",
      "Unlimited Profile Updates",
      "Lead Capture Enabled",
      "Leads visible in dashboard for 6 hours",
    ],
    cta: "Upgrade Plan",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "₹499",
    period: "/ month",
    description: "Full power with CRM integration and unlimited networking",
    features: [
      "Everything in Professional",
      "CRM Integration",
      "Advanced CRM Sync Support",
    ],
    cta: "Upgrade Plan",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <div className="bg-[var(--color-bg)] min-h-screen">
      <Navbar />

      <section className="pt-32 pb-24 px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">Simple, transparent pricing</h1>
          <p className="text-lg text-[var(--color-text-secondary)]">
            Choose the plan that fits your networking needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className={`relative rounded-2xl border p-8 flex flex-col ${
                plan.popular
                  ? "border-[var(--color-accent)] bg-[var(--color-bg-card)] shadow-lg shadow-[var(--color-accent)]/10"
                  : "border-[var(--color-border)] bg-[var(--color-bg-card)]"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--color-accent)] text-white text-xs font-medium px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
              <p className="text-sm text-[var(--color-text-muted)] mb-6">{plan.description}</p>

              <div className="mb-8">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-sm text-[var(--color-text-muted)] ml-1">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                    <svg className="w-4 h-4 text-[var(--color-success)] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <Link to="/signup">
                <Button
                  variant={plan.popular ? "primary" : "secondary"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
