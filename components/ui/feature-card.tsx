"use client";

import { motion } from "framer-motion";
import {
  Waves,
  Ruler,
  TreePalm,
  ShieldCheck,
  Dumbbell,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { Feature } from "@/lib/data";
import { reveal } from "@/lib/motion";

const ICONS: Record<Feature["icon"], LucideIcon> = {
  waves: Waves,
  ruler: Ruler,
  palm: TreePalm,
  shield: ShieldCheck,
  dumbbell: Dumbbell,
  sparkles: Sparkles,
};

/**
 * Differential card — sits on the pale surface, lifts to white + scales on hover
 * so the inspected card pops (mirrors the original interaction).
 */
export function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = ICONS[feature.icon];

  return (
    <motion.div
      variants={reveal}
      whileHover={{ scale: 1.03, backgroundColor: "#ffffff" }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      style={{ backgroundColor: "var(--color-off-yellow)" }}
      className="group relative grid min-h-[230px] grid-rows-[auto_1fr_auto] rounded-3xl p-6 md:p-8"
    >
      {/* icon — top left */}
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-off-white">
        <Icon className="h-5 w-5" strokeWidth={1.8} />
      </span>

      {/* title + detail — center */}
      <div className="mt-6 flex flex-col justify-center">
        <h3 className="text-xl font-semibold tracking-tight text-navy md:text-2xl">
          {feature.title}
        </h3>
        <p className="t-body mt-2 text-navy/70">{feature.detail}</p>
      </div>

      {/* tag — bottom */}
      <p className="t-mono mt-4 text-goldenrod">{feature.tag}</p>
    </motion.div>
  );
}
