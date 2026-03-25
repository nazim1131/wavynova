import { motion } from "framer-motion";

export default function Card({ children, className = "", hover = false, ...props }) {
  const Component = hover ? motion.div : "div";
  const motionProps = hover
    ? { whileHover: { y: -4, transition: { duration: 0.2 } } }
    : {};

  return (
    <Component
      className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 ${
        hover ? "cursor-pointer hover:border-[var(--color-border-hover)] transition-all duration-200 ease-in-out" : ""
      } ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
}
