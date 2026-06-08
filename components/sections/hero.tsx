"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HERO } from "@/lib/data";
import {
  EASE_OUT_EXPO,
  inViewOnce,
  slideUpChild,
  staggerContainer,
} from "@/lib/motion";

/** Split a single word into clip-masked, slide-up glyphs (descender-safe). */
function SlideWord({ word }: { word: string }) {
  return (
    <span className="flex">
      {word.split("").map((char, i) => (
        <span key={i} className="overflow-hidden pb-[0.16em]">
          <motion.span className="inline-block" variants={slideUpChild}>
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative grid min-h-svh grid-cols-1 md:grid-cols-2"
    >
      {/* ---- Left half ---- */}
      <div className="relative flex flex-col px-5 pb-20 pt-28 md:px-10 md:pb-16 md:pt-12">
        {/* Centered title block */}
        <div className="flex flex-1 flex-col justify-center">
          <motion.div
            variants={staggerContainer(0.03)}
            initial="hidden"
            animate="visible"
          >
            {/* brand eyebrow */}
            <motion.span
              className="t-mono mb-5 block text-goldenrod"
              variants={slideUpChild}
            >
              Residências à beira-mar
            </motion.span>

            {/* AZUL / MARINA + blurb — stacks on mobile, side-by-side on desktop */}
            <div className="flex flex-col md:flex-row md:items-start md:gap-7">
              <div>
                <h1 className="t-display text-[clamp(4rem,15vw,15rem)] leading-[0.82] tracking-tight">
                  <SlideWord word={HERO.firstName} />
                </h1>
                {/* MARINA */}
                <h1 className="t-display mt-1 text-[clamp(4rem,15vw,15rem)] leading-[0.82] tracking-tight">
                  <SlideWord word={HERO.lastName} />
                </h1>
              </div>
              <motion.p
                className="t-body mt-5 max-w-[20rem] text-[0.95rem] leading-snug text-navy/75 md:mt-2 md:max-w-[16rem]"
                variants={slideUpChild}
              >
                {HERO.blurb}
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* Bottom meta row */}
        <motion.div
          className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-navy/15 pt-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.5 }}
        >
          <span className="t-label text-xs font-semibold uppercase tracking-wide md:text-sm">
            {HERO.location}
          </span>
          <span className="t-mono text-goldenrod">{HERO.status}</span>
          <span className="t-mono text-navy/55">{HERO.units}</span>
        </motion.div>
      </div>

      {/* ---- Right half — hero photo ---- */}
      <motion.div
        className="relative min-h-[55svh] overflow-hidden md:min-h-svh"
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="absolute inset-0"
          variants={{
            hidden: { opacity: 0, scale: 1.08 },
            visible: {
              opacity: 1,
              scale: 1,
              transition: { duration: 1.3, ease: EASE_OUT_EXPO },
            },
          }}
        >
          <Image
            src={HERO.image}
            alt={HERO.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {/* subtle navy vignette to seat the photo with the palette */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,transparent,rgba(12,19,48,0.45))]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
