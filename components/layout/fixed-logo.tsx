"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * Fixed monogram, top-left — a navy tile with gold "AM" initials over a wave,
 * the AZUL MARINA mark. Stays crisp at any size; links back to the top.
 */
export function FixedLogo() {
  return (
    <motion.a
      href="#top"
      aria-label="AZUL MARINA — início"
      className="fixed left-4 top-4 z-50 block h-14 w-14 md:left-6 md:top-6 md:h-[68px] md:w-[68px]"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.1 }}
      whileHover={{ scale: 1.05 }}
    >
      <svg viewBox="0 0 80 80" className="h-full w-full">
        <rect width="80" height="80" rx="16" fill="#0c1330" />
        <text
          x="40"
          y="38"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Anton, 'Arial Narrow', sans-serif"
          fontSize="30"
          fontWeight="400"
          fill="#f7f9fc"
          letterSpacing="-1"
        >
          AM
        </text>
        {/* gold wave underline */}
        <path
          d="M20 56 q6 -7 12 0 t12 0 t12 0"
          stroke="#a8854f"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </motion.a>
  );
}
