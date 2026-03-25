import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

const HOW_CARDS = [
  {
    emoji: "📝",
    title: "Create your profile",
    text: "Build your digital business card with your contact details and social links.",
  },
  {
    emoji: "📱",
    title: "Tap your NFC card",
    text: "Tap your smart NFC card on any smartphone to instantly share your profile.",
  },
  {
    emoji: "🎯",
    title: "Capture leads",
    text: "Visitors can submit their contact details which appear directly in your WavyNova dashboard.",
  },
];

const WHY_ITEMS = [
  "Instant contact sharing",
  "NFC + QR technology",
  "Lead capture and CRM integration",
  "Eco-friendly digital alternative to paper cards",
  "Built for professionals, founders, and teams",
];

export default function AboutPage() {
  return (
    <div className="bg-[var(--color-bg)] min-h-screen">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────── */}
      <motion.section
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 text-center"
      >
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-15%] left-[-8%] h-[60vw] w-[60vw] rounded-full bg-[var(--color-accent)] opacity-[0.05] blur-[150px]" />
          <div className="absolute bottom-[-20%] right-[-10%] h-[40vw] w-[40vw] rounded-full bg-purple-600 opacity-[0.04] blur-[120px]" />
        </div>

        <div className="relative max-w-3xl mx-auto">
          <motion.h1
            variants={fadeUp}
            custom={0}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
          >
            About WavyNova
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={1}
            className="text-lg sm:text-xl text-[var(--color-text-secondary)] mb-4 leading-relaxed"
          >
            WavyNova helps professionals and teams share their contact information instantly using smart NFC digital business cards.
          </motion.p>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-base text-[var(--color-text-muted)] leading-relaxed max-w-2xl mx-auto"
          >
            We are building the next generation of networking tools that combine digital business cards, NFC technology, and CRM-powered lead capture.
          </motion.p>
        </div>
      </motion.section>

      {/* ── OUR MISSION ──────────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-8"
          >
            Our Mission
          </motion.h2>
          <motion.div
            variants={fadeUp}
            custom={1}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-8 sm:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-[var(--color-accent)] opacity-[0.06] rounded-bl-full pointer-events-none" />
            <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed relative">
              Our mission is to simplify professional networking by replacing traditional paper business cards with smart, modern digital identities. With WavyNova, professionals can share their information instantly using NFC or QR technology while capturing leads directly into their dashboard.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* ── HOW WAVYNOVA WORKS ────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <motion.h2
          variants={fadeUp}
          custom={0}
          className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-center mb-14"
        >
          How WavyNova Works
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {HOW_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              custom={i + 1}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-8 relative overflow-hidden group hover:border-[var(--color-accent)]/40 transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <span className="text-4xl mb-5 block">{card.emoji}</span>
                <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {card.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── WHY WAVYNOVA ─────────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="max-w-3xl mx-auto">
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-center mb-12"
          >
            Why WavyNova
          </motion.h2>

          <motion.div
            variants={fadeUp}
            custom={1}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-8 sm:p-10 space-y-5"
          >
            {WHY_ITEMS.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm sm:text-base text-[var(--color-text-primary)]">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── CALL TO ACTION ───────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-6 pt-10 pb-28"
      >
        <motion.div
          variants={fadeUp}
          custom={0}
          className="max-w-2xl mx-auto text-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-10 sm:p-14 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/10 to-transparent pointer-events-none" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Start Networking Smarter
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
              Create your digital business card today and share your profile instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="rounded-xl bg-[var(--color-accent)] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--color-accent)]/20 hover:brightness-110 active:scale-[0.97] transition-all"
              >
                Get Started
              </Link>
              <Link
                to="/pricing"
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-8 py-3 text-sm font-semibold text-white hover:border-[var(--color-accent)] active:scale-[0.97] transition-all"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.section>

      <Footer />
    </div>
  );
}
