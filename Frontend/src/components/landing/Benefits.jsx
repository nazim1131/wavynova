import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

const BENEFITS = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
    title: "No paper cards",
    description: "Save trees and space. Your digital card is always with you.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Real-time lead capture",
    description: "Capture contact details seamlessly the moment they visit.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.75H16.5C17.1213 3.75 17.625 4.25368 17.625 4.875V19.125C17.625 19.7463 17.1213 20.25 16.5 20.25H7.5C6.87868 20.25 6.375 19.7463 6.375 19.125V4.875C6.375 4.25368 6.87868 3.75 7.5 3.75Z" />
      </svg>
    ),
    title: "Works with NFC and QR",
    description: "Share via NFC tap or fallback QR code scan instantly.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
      </svg>
    ),
    title: "CRM ready",
    description: "Export leads or sync them directly into your existing CRM.",
  },
];

export default function Benefits() {
  return (
    <motion.section
      id="benefits"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="relative mx-auto max-w-7xl px-6 py-28"
    >
      <motion.div variants={fadeUp} custom={0} className="text-center mb-20">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
          Why choose WavyNova
        </h2>
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Stop wondering where your paper cards ended up.
        </p>
      </motion.div>

      {/* Benefits list */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {BENEFITS.map((benefit, i) => (
          <motion.div
            key={benefit.title}
            variants={fadeUp}
            custom={i + 1}
            className="flex flex-col gap-4 text-center items-center"
          >
            <div className="flex items-center justify-center h-14 w-14 rounded-full bg-[var(--color-accent-muted)] text-[var(--color-accent)]">
              {benefit.icon}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-[var(--color-text-muted)] leading-relaxed text-sm">
                {benefit.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
