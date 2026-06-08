"use client";

import { Instagram, MessageCircle, Mail } from "lucide-react";
import { COPYRIGHT, SOCIALS, BRAND } from "@/lib/data";

const ICONS = [
  { href: SOCIALS.instagram, label: "Instagram", Icon: Instagram },
  { href: SOCIALS.whatsapp, label: "WhatsApp", Icon: MessageCircle },
  { href: SOCIALS.email, label: "E-mail", Icon: Mail },
];

export function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-6 border-t border-navy/15 px-5 py-12 md:flex-row md:items-center md:px-10 md:py-16">
      <div className="flex flex-col gap-4">
        <span className="t-display text-2xl tracking-tight">{BRAND}</span>
        <div className="flex items-center gap-3">
          {ICONS.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid h-11 w-11 place-items-center rounded-xl text-navy/80 transition-colors hover:bg-navy hover:text-off-white"
            >
              <Icon className="h-5 w-5" strokeWidth={1.8} />
            </a>
          ))}
        </div>
      </div>

      <p className="t-mono max-w-xs text-light-grey md:text-right">{COPYRIGHT}</p>
    </footer>
  );
}
