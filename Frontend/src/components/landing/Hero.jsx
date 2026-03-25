import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Button from "../common/Button";

const CardScene = lazy(() => import("../../three/CardScene"));

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* ── Ambient glow orbs ─────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/3 h-[700px] w-[700px] rounded-full bg-[var(--color-accent)] opacity-[0.07] blur-[200px]" />
        <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-purple-600 opacity-[0.06] blur-[180px]" />
        <div className="absolute top-1/2 left-0 h-[300px] w-[300px] rounded-full bg-indigo-500 opacity-[0.04] blur-[140px]" />
      </div>

      {/* ── Grid texture overlay ──────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-7xl w-full px-6 grid lg:grid-cols-2 gap-16 items-center py-24">
        {/* ── Copy column ─────────────────────────────── */}
        <motion.div initial="hidden" animate="visible" className="space-y-8 max-w-xl">
          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.08]"
          >
            Turn Every Tap
            <br />
            Into a{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-[var(--color-accent)] via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Lead
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M2 8 C50 2, 150 2, 198 8"
                  stroke="url(#hero-underline)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="hero-underline" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6d5ff5" />
                    <stop offset="1" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            .
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-lg sm:text-xl text-[var(--color-text-secondary)] leading-relaxed"
          >
            NFC-powered digital business cards that capture leads seamlessly on contact.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} custom={3} className="flex flex-wrap items-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="text-base px-8 py-3.5 shadow-lg shadow-[var(--color-accent)]/20 hover:shadow-[var(--color-accent)]/40 transition-shadow">
                Create Your Digital Card
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button variant="ghost" size="lg" className="text-base gap-2 group">
                See How It Works
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* ── 3D card column ──────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative h-[420px] lg:h-[520px]"
        >
          {/* Glow behind card */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="h-64 w-64 rounded-full bg-[var(--color-accent)] opacity-[0.12] blur-[100px]" />
          </div>
          <Suspense fallback={null}>
            <CardScene />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
}
