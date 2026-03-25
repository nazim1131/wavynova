import { motion } from "framer-motion";
import { slideUp, scaleIn, fadeIn } from "./variants";
import { easeOutQuad } from "./transitions";

const variantMap = {
  slideUp,
  scaleIn,
  fadeIn
};

export default function ScrollReveal({ 
  children, 
  variant = "slideUp", 
  delay = 0, 
  className = "", 
  amount = 0.15, 
  once = true 
}) {
  const selectedVariant = variantMap[variant] || slideUp;

  const customizedVariant = {
    ...selectedVariant,
    visible: {
      ...selectedVariant.visible,
      transition: { ...easeOutQuad, delay }
    }
  };

  return (
    <motion.div
      variants={customizedVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
