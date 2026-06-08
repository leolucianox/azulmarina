"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GALLERY } from "@/lib/data";
import { GalleryCard } from "@/components/ui/gallery-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { inViewOnce, reveal } from "@/lib/motion";

export function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.6;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section
      id="galeria"
      className="flex w-full flex-col justify-center py-16 sm:py-20 lg:min-h-svh"
    >
      <div className="px-5 md:px-10">
        <SectionHeading text="A galeria" />
      </div>

      {/* horizontal gallery */}
      <motion.div
        className="mt-12 md:mt-16"
        initial="hidden"
        whileInView="visible"
        viewport={inViewOnce}
        variants={reveal}
      >
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 scroll-px-5 md:gap-5 md:px-10 md:scroll-px-10"
        >
          {GALLERY.map((item) => (
            <div
              key={item.title}
              className="w-[44vw] shrink-0 snap-start sm:w-[30vw] md:w-[19vw] lg:w-[15.5vw]"
            >
              <GalleryCard item={item} />
            </div>
          ))}
        </div>

        {/* nav arrows */}
        <div className="mt-6 flex gap-3 px-5 md:px-10">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Imagens anteriores"
            className="grid h-10 w-10 place-items-center rounded-full border border-navy/70 transition-colors hover:bg-navy hover:text-off-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Próximas imagens"
            className="grid h-10 w-10 place-items-center rounded-full border border-navy/70 transition-colors hover:bg-navy hover:text-off-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
