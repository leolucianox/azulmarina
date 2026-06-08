"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { GalleryItem } from "@/lib/data";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * Vertical gallery cover with the caption pinned bottom-left — a real photo of
 * an interior / amenity / surrounding of the development.
 */
export function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <motion.div
      className="group relative block aspect-[3/4] shrink-0 overflow-hidden rounded-2xl"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 16vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />

      {/* bottom-left caption */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
        <div>
          <p className="text-sm font-semibold leading-tight text-white">
            {item.title}
          </p>
          <p className="t-mono mt-0.5 text-white/60">{item.category}</p>
        </div>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-white opacity-0 transition-opacity group-hover:opacity-100"
          strokeWidth={2.2}
        />
      </div>
    </motion.div>
  );
}
