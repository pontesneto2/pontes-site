"use client";

import { motion } from "framer-motion";
import { Mail, ArrowLeft, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";
import { localizedHref } from "@/lib/localized-href";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

interface CaseCTAProps {
  description?: Bilingual;
}

export default function CaseCTA({ description }: CaseCTAProps) {
  const { lang } = useLanguage();

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0 }}
      className="mx-auto max-w-4xl px-6 sm:px-8 pt-6 pb-20"
    >
      <div className="relative rounded-3xl overflow-hidden">
        {/* Fundo com glow sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.08] via-fuchsia-500/[0.05] to-transparent" />
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-violet-500/10 rounded-full blur-3xl" />

        <div className="relative border border-white/[0.07] rounded-3xl px-6 py-10 sm:px-12 sm:py-14 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {tr(lang, { pt: "Gostou? Fale comigo!", en: "Liked it? Get in touch!" })}
          </h2>
          {description && (
            <p className="mx-auto max-w-2xl text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
              {tr(lang, description)}
            </p>
          )}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={localizedHref("/#about", lang === "en")}
              className="group inline-flex w-full justify-center sm:w-auto items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white text-sm font-semibold shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.03] transition-all duration-300"
            >
              <Mail className="h-4 w-4" />
              {tr(lang, { pt: "Me envie uma mensagem", en: "Send me a message" })}
            </Link>
            <Link
              href={localizedHref("/#projects", lang === "en")}
              className="inline-flex w-full justify-center sm:w-auto items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 text-sm font-medium hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300"
            >
              <ArrowLeft className="h-4 w-4" />
              {tr(lang, { pt: "Ver outros projetos", en: "See other projects" })}
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center gap-1">
            <a
              href="https://github.com/pontesneto2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-11 w-11 items-center justify-center text-zinc-400 hover:text-white transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/fcopts"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center text-zinc-400 hover:text-white transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
