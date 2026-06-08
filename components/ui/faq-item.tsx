"use client";

import { motion } from "framer-motion";
import type { FaqItem as FaqItemType } from "@/lib/data";
import { reveal } from "@/lib/motion";

/** A single FAQ pair: bold question + body answer. */
export function FaqItem({ item }: { item: FaqItemType }) {
  return (
    <motion.div variants={reveal} className="space-y-2">
      <h3 className="text-base font-bold leading-snug tracking-tight text-navy">
        {item.question}
      </h3>
      <p className="t-body text-navy/80">{item.answer}</p>
    </motion.div>
  );
}
