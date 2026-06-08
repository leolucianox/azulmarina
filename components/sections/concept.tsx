"use client";

import { motion } from "framer-motion";
import { CONCEPT } from "@/lib/data";
import { PillButton } from "@/components/ui/button";
import { inViewOnce, reveal, staggerContainer } from "@/lib/motion";

export function Concept() {
  const [before, after] = CONCEPT.intro.split(CONCEPT.linkWord);

  return (
    <section
      id="conceito"
      className="flex min-h-svh w-full flex-col justify-center px-5 py-24 md:px-10"
    >
      <motion.div
        className="max-w-3xl"
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={inViewOnce}
      >
        <motion.span variants={reveal} className="t-mono mb-6 block text-goldenrod">
          O conceito
        </motion.span>

        <motion.p
          variants={reveal}
          className="text-[clamp(1.5rem,3.4vw,2.25rem)] font-medium leading-[1.32] tracking-tight text-navy"
        >
          {before}
          <a
            href={CONCEPT.linkHref}
            target="_blank"
            rel="noreferrer"
            className="relative whitespace-nowrap underline decoration-link-hover decoration-2 underline-offset-4 transition-colors hover:text-link-hover"
          >
            {CONCEPT.linkWord}
          </a>
          {after}
        </motion.p>

        <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-3">
          <PillButton
            label={CONCEPT.ctaPrimary.label}
            href={CONCEPT.ctaPrimary.href}
            variant="primary"
          />
          <PillButton
            label={CONCEPT.ctaSub.label}
            href={CONCEPT.ctaSub.href}
            variant="sub"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
