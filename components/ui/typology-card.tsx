"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Typology } from "@/lib/data";
import { EASE_OUT_EXPO, reveal } from "@/lib/motion";

/** Floor-plan / typology cover with name, area and a short spec line. */
export function TypologyCard({ typology }: { typology: Typology }) {
  const featured = typology.featured;

  return (
    <motion.div
      variants={reveal}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
      className={`group relative block overflow-hidden rounded-2xl ${
        featured
          ? "col-span-2 aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto"
          : "aspect-square"
      }`}
    >
      <Image
        src={typology.image}
        alt={typology.alt}
        fill
        sizes={
          featured
            ? "(max-width: 768px) 100vw, 50vw"
            : "(max-width: 768px) 50vw, 25vw"
        }
        className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />

      {featured && (
        <span className="t-mono absolute left-4 top-4 rounded-full bg-goldenrod px-3 py-1 text-off-white">
          Destaque
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 p-4 md:p-6">
        <p
          className={`font-semibold leading-tight text-white ${
            featured ? "text-2xl md:text-3xl" : "text-base"
          }`}
        >
          {typology.name}
        </p>
        <p className="t-mono mt-1 text-white/70">{typology.area}</p>
        <p className="t-body mt-1 text-sm text-white/80">{typology.detail}</p>
      </div>
    </motion.div>
  );
}
