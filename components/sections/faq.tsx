"use client";

import { motion } from "framer-motion";
import { FAQ } from "@/lib/data";
import { FaqItem } from "@/components/ui/faq-item";
import { inViewOnce, staggerContainer } from "@/lib/motion";

export function Faq() {
  return (
    <section id="faq" className="min-h-svh w-full px-5 py-24 md:px-10">
      {/* stretch (default) so the right column is as tall as the questions —
          that height is the travel range for the sticky title */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        {/* left — scrolling questions */}
        <motion.div
          className="order-2 max-w-xl space-y-9 md:order-1"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewOnce}
        >
          {FAQ.map((item) => (
            <FaqItem key={item.question} item={item} />
          ))}
        </motion.div>

        {/* right — sticky FAQ title, pinned top-right while the left scrolls */}
        <div className="order-1 h-full md:order-2">
          <div className="sticky top-10 flex justify-end">
            <span className="t-display text-right text-[clamp(5rem,16vw,15rem)] leading-[0.82]">
              FAQ
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
