"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/data";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * Floating WhatsApp CTA, bottom-right. Opens a pre-filled conversation with the
 * sales team — the primary conversion action for the development.
 */
export function WhatsappButton() {
  return (
    <motion.a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-navy p-2 text-off-white shadow-lg sm:py-3 sm:pl-3 sm:pr-5 md:bottom-8 md:right-8"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.2 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-goldenrod">
        <MessageCircle className="h-5 w-5" strokeWidth={2} />
      </span>
      <span className="hidden text-sm font-semibold uppercase tracking-wide sm:inline">
        Fale conosco
      </span>
    </motion.a>
  );
}
