"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** Full-bleed hairline that draws itself from 0 → 100% width on scroll-in. */
export function SectionDivider() {
  return (
    <div className="w-full overflow-hidden">
      <motion.div
        className="h-px origin-left bg-black/25"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
      />
    </div>
  );
}
