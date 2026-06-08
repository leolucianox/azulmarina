"use client";

import { motion } from "framer-motion";
import { FEATURES } from "@/lib/data";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { inViewOnce, staggerContainer } from "@/lib/motion";

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="flex min-h-svh w-full flex-col justify-center px-5 py-20 md:px-10"
    >
      <SectionHeading text="Diferenciais" />

      <motion.div
        className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-16 md:gap-5"
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={inViewOnce}
      >
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </motion.div>
    </section>
  );
}
