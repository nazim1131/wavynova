import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

const CARDS = [
  {
    name: "Classic Midnight",
    gradient: "from-zinc-900 to-black",
    border: "border-zinc-800",
  },
  {
    name: "Frost White",
    gradient: "from-white to-zinc-200",
    border: "border-zinc-300",
  },
  {
    name: "Pro Accent",
    gradient: "from-[var(--color-accent)] to-indigo-900",
    border: "border-indigo-500",
  },
];

export default function CardShowcase() {
  return (
    <motion.section
      id="card-showcase"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="relative mx-auto max-w-7xl px-6 py-28"
    >
      {/* Header */}
      <motion.div variants={fadeUp} custom={0} className="text-center mb-20">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
          Beautiful card designs
        </h2>
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Premium physical cards that reflect your brand.
        </p>
      </motion.div>

      {/* Card grid */}
      <div className="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {CARDS.map((card, i) => (
          <motion.div
            key={card.name}
            variants={fadeUp}
            custom={i + 1}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="group cursor-pointer"
          >
            {/* Mock card component */}
            <div
              className={`relative aspect-[1.6/1] rounded-2xl bg-gradient-to-br ${card.gradient} border ${card.border} shadow-xl max-w-sm mx-auto flex flex-col justify-end p-6`}
            >
              {/* NFC Logo hint */}
              <div className="absolute top-6 left-6 opacity-30">
                 <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
                 </svg>
              </div>

              <div>
                <div className={`h-2 w-16 mb-2 rounded-full ${card.name === 'Frost White' ? 'bg-zinc-800' : 'bg-white/70'}`} />
                <div className={`h-2 w-24 rounded-full ${card.name === 'Frost White' ? 'bg-zinc-800/50' : 'bg-white/30'}`} />
              </div>
            </div>

            {/* Label */}
            <p className="text-center text-sm font-medium text-[var(--color-text-secondary)] mt-6">
              {card.name}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
