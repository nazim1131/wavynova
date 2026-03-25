/**
 * Reusable Framer Motion Transition Configurations
 */

export const springSlow = {
  type: "spring",
  stiffness: 100,
  damping: 20,
};

export const springBounce = {
  type: "spring",
  stiffness: 300,
  damping: 15,
};

export const easeOutQuad = {
  ease: "easeOut",
  duration: 0.4,
};

export const easeInOutCubic = {
  ease: "easeInOut",
  duration: 0.6,
};

export const getDelay = (index = 0, factor = 0.1) => ({
  delay: index * factor,
});
