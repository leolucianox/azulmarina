"use client";

import { motion } from "framer-motion";
import {
  inViewOnce,
  slideUpChild,
  staggerContainer,
} from "@/lib/motion";

type AnimatedHeadingProps = {
  /** Latin text — split per character and animated. */
  text: string;
  className?: string;
  as?: "h1" | "h2";
  stagger?: number;
  delay?: number;
};

/**
 * Recreates the original "letters-slide-up" effect (SplitType + GSAP) using
 * Framer Motion: each glyph rides up from behind a clip mask, staggered.
 * The masks carry bottom padding so descenders (g, j, y, Q) are never clipped.
 */
export function AnimatedHeading({
  text,
  className = "",
  as = "h2",
  stagger = 0.035,
  delay = 0,
}: AnimatedHeadingProps) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  const words = text.split(" ");

  return (
    <Tag
      className={`flex flex-wrap items-end ${className}`}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
      aria-label={text}
    >
      {words.map((word, wi) => (
        <span key={wi} className="mr-[0.22em] flex">
          {word.split("").map((char, ci) => (
            <span key={ci} className="overflow-hidden pb-[0.18em]">
              <motion.span
                className="inline-block"
                variants={slideUpChild}
                aria-hidden
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
