"use client";

import { motion } from "framer-motion";
import { TYPOLOGIES } from "@/lib/data";
import { TypologyCard } from "@/components/ui/typology-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { inViewOnce, staggerContainer } from "@/lib/motion";

export function Typologies() {
  return (
    <section
      id="plantas"
      className="flex min-h-svh w-full flex-col justify-center px-5 py-20 md:px-10"
    >
      <SectionHeading text="Plantas e tipologias" />

      <motion.div
        className="mt-12 grid auto-rows-fr grid-cols-2 gap-4 md:mt-16 md:grid-cols-4 md:gap-5"
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={inViewOnce}
      >
        {TYPOLOGIES.map((typology) => (
          <TypologyCard key={typology.name} typology={typology} />
        ))}
      </motion.div>
    </section>
  );
}
