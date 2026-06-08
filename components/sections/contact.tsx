"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Check } from "lucide-react";
import { CONTACT } from "@/lib/data";
import { inViewOnce, reveal, staggerContainer } from "@/lib/motion";

const INFO = [
  { Icon: Phone, label: CONTACT.phone, href: CONTACT.whatsapp },
  { Icon: Mail, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { Icon: MapPin, label: CONTACT.address, href: null },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demonstração: nenhum dado é enviado a um servidor.
    setSent(true);
  };

  return (
    <section
      id="contato"
      className="w-full px-5 py-24 md:px-10"
    >
      <motion.div
        className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16"
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={inViewOnce}
      >
        {/* ---- left — pitch + contact info ---- */}
        <div>
          <motion.span variants={reveal} className="t-mono mb-6 block text-goldenrod">
            Contato
          </motion.span>
          <motion.h2
            variants={reveal}
            className="t-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.9]"
          >
            {CONTACT.headline}
          </motion.h2>
          <motion.p
            variants={reveal}
            className="t-body mt-6 max-w-md text-navy/75"
          >
            {CONTACT.subline}
          </motion.p>

          <motion.ul variants={reveal} className="mt-10 space-y-4">
            {INFO.map(({ Icon, label, href }) => {
              const content = (
                <span className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy text-off-white">
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <span className="t-body text-navy/85">{label}</span>
                </span>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-link-hover"
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* ---- right — visit form ---- */}
        <motion.div variants={reveal}>
          {sent ? (
            <div className="flex min-h-[24rem] flex-col items-start justify-center rounded-3xl bg-off-yellow p-8 md:p-10">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-off-white">
                <Check className="h-6 w-6" strokeWidth={2} />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-navy">
                Solicitação recebida
              </h3>
              <p className="t-body mt-2 max-w-sm text-navy/70">
                Obrigado pelo interesse no AZUL MARINA. Um consultor entrará em
                contato em breve para agendar a sua visita.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="rounded-3xl bg-off-yellow p-6 md:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Nome" name="nome" placeholder="Seu nome completo" />
                <Field
                  label="Telefone"
                  name="telefone"
                  type="tel"
                  placeholder="(00) 00000-0000"
                />
              </div>
              <div className="mt-5">
                <Field
                  label="E-mail"
                  name="email"
                  type="email"
                  placeholder="voce@email.com"
                />
              </div>
              <div className="mt-5">
                <label className="t-label block text-navy/70">Mensagem</label>
                <textarea
                  name="mensagem"
                  rows={4}
                  placeholder="Tenho interesse na cobertura duplex..."
                  className="mt-2 w-full resize-none rounded-2xl border border-navy/15 bg-off-white px-4 py-3 text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-navy/50"
                />
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-navy px-6 py-4 text-sm font-semibold uppercase tracking-wide text-off-white transition-colors hover:bg-goldenrod sm:w-auto"
              >
                Agendar visita
              </button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="t-label block text-navy/70">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-navy/15 bg-off-white px-4 py-3 text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-navy/50"
      />
    </div>
  );
}
