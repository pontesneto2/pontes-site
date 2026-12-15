"use client";

import { motion } from "framer-motion";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";

interface CaseHeroProps {
  title: Bilingual;
  subtitle: Bilingual;
  description: Bilingual;
  metrics?: Array<{ value: Bilingual; label: Bilingual }>;
}

export default function CaseHero({
  title,
  subtitle,
  description,
  metrics,
}: CaseHeroProps) {
  const { lang } = useLanguage();

  return (
    <section className="relative overflow-hidden pt-14 pb-10 md:pt-24 lg:pt-32 md:pb-16">
      {/* Gradiente de fundo */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-950/50 via-indigo-950/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_50%_0%,rgba(124,58,237,0.25),transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-violet-400"
        >
          {tr(lang, { pt: "Estudo de Caso", en: "Case Study" })}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[28px] sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1] text-balance"
        >
          <span className="text-white">{tr(lang, title)}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 text-base sm:text-lg text-zinc-200 font-medium"
        >
          {tr(lang, subtitle)}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-5 text-base text-zinc-400 max-w-3xl mx-auto leading-relaxed"
        >
          {tr(lang, description)}
        </motion.p>

        {metrics && (
          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-9 flex flex-wrap justify-center gap-y-7"
          >
            {metrics.map((metric) => (
              <div
                key={metric.label.pt}
                className="flex w-1/2 flex-col-reverse justify-end border-white/10 px-1 sm:w-auto sm:px-3 lg:px-4 sm:min-w-[10rem] sm:max-w-[14rem] sm:flex-1 sm:border-l sm:first:border-l-0"
              >
                <dt className="mt-1.5 text-[13px] leading-snug text-zinc-400">{tr(lang, metric.label)}</dt>
                <dd
                  className="text-[22px] max-[359px]:text-xl font-bold leading-none tracking-tight text-white lg:text-[1.75rem]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {tr(lang, metric.value)}
                </dd>
              </div>
            ))}
          </motion.dl>
        )}
      </div>
    </section>
  );
}
