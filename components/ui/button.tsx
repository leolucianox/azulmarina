"use client";

import { motion } from "framer-motion";

type PillButtonProps = {
  label: string;
  href: string;
  /** primary = solid navy w/ light text · sub = outlined navy */
  variant?: "primary" | "sub";
};

/** Pill CTA used across the page (Concept, Contact, etc). */
export function PillButton({ label, href, variant = "primary" }: PillButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors";
  const styles =
    variant === "primary"
      ? "bg-navy text-off-white hover:bg-goldenrod"
      : "border border-navy/80 text-navy hover:bg-navy hover:text-off-white";

  return (
    <motion.a
      href={href}
      className={`${base} ${styles}`}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
    >
      {label}
    </motion.a>
  );
}
