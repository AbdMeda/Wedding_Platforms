import type { Variants } from "framer-motion";

/**
 * "Velvet Reveal" — the shared Framer Motion vocabulary.
 * Slow, confident, graceful. Every entrance has a direction and a reason.
 */

export const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;
export const EASE_LUXURY = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_EXPO = [0.7, 0, 0.84, 0] as const;

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_LUXURY,
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.3, ease: EASE_IN_EXPO },
  },
};

export const sectionReveal: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_SMOOTH },
  },
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.07, delayChildren: 0.15 },
  },
};

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 24, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.2 },
  },
};

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6, ease: EASE_SMOOTH } },
};

export const fadeUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_SMOOTH } },
};

export const modalVariants: Variants = {
  initial: { opacity: 0, scale: 0.96, y: 16 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    y: 8,
    transition: { duration: 0.25, ease: EASE_IN_EXPO },
  },
};

export const backdropVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const drawerRight: Variants = {
  initial: { x: "100%" },
  animate: { x: 0, transition: { duration: 0.45, ease: EASE_SMOOTH } },
  exit: { x: "100%", transition: { duration: 0.35, ease: EASE_IN_EXPO } },
};

export const drawerBottom: Variants = {
  initial: { y: "100%" },
  animate: { y: 0, transition: { duration: 0.4, ease: EASE_SMOOTH } },
  exit: { y: "100%", transition: { duration: 0.3, ease: EASE_IN_EXPO } },
};

export const wordReveal: Variants = {
  initial: { opacity: 0, y: 60 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_SMOOTH, delay: i * 0.06 },
  }),
};

export const cardHover = {
  y: -6,
  boxShadow: "0 24px 64px rgba(26,23,20,0.14)",
  transition: { duration: 0.3, ease: EASE_LUXURY },
};

export const buttonTap = {
  scale: 0.97,
  transition: { duration: 0.1 },
};
