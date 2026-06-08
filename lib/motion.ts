import type { Variants } from "framer-motion";

/** Signature ease — sharp deceleration (mirrors the GSAP feel of the original). */
export const EASE_OUT_EXPO: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

/** Container that staggers its children (used by split headings). */
export const staggerContainer = (stagger = 0.04, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** A single letter/word sliding up from behind its clip mask. */
export const slideUpChild: Variants = {
  hidden: { y: "115%" },
  visible: {
    y: "0%",
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

/** Generic soft reveal for blocks of content. */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

/** Fade only (portrait, etc). */
export const fadeIn: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: EASE_OUT_EXPO },
  },
};

/** Default viewport config — animate once, slightly before fully in view. */
export const inViewOnce = { once: true, margin: "-10% 0px -10% 0px" } as const;
