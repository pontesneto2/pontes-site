"use client";

import { motion } from "framer-motion";
import { Fragment, type ReactNode } from "react";
import { Code } from "lucide-react";
import { SKILL_ICON_PATHS, SKILL_ICON_VIEWBOX } from "@/components/skills/icons.generated";
import { getTechIconSlug } from "@/lib/tech-icon-slug";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";

/* ── animation variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

function TechGlyph({ tag }: { tag: string }) {
  const slug = getTechIconSlug(tag);
  const path = slug ? SKILL_ICON_PATHS[slug] : undefined;

  return (
    <span className="inline-flex items-center justify-center h-5 w-5 rounded-md bg-white/[0.06] border border-white/[0.10] text-zinc-100">
      {path ? (
        <svg
          viewBox={SKILL_ICON_VIEWBOX}
          aria-hidden="true"
          focusable="false"
          className="h-3.5 w-3.5"
          style={{ color: "currentColor" }}
          dangerouslySetInnerHTML={{ __html: path }}
        />
      ) : (
        <Code className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </span>
  );
}

/* ── sub‑components ── */

interface SummaryItem {
  label: Bilingual;
  value: Bilingual;
}

interface SectionProps {
  title: Bilingual;
  /** The technical highlights are rendered right before the section marked "impact". */
  kind?: "impact";
  children: ReactNode;
}

interface BulletSectionProps {
  title: Bilingual;
  intro?: Bilingual;
  items: Bilingual[];
}

interface KpiCard {
  text: Bilingual;
}

interface CaseContentProps {
  summary: SummaryItem[];
  sections: SectionProps[];
  challenges: BulletSectionProps;
  kpis: KpiCard[];
  stack: string[];
}

/* ── section wrapper ── */
function Section({ title, children }: Omit<SectionProps, "kind">) {
  const { lang } = useLanguage();
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0 }}
      className="mb-12 sm:mb-16"
    >
      <h2 className="text-[22px] leading-snug sm:text-2xl font-bold text-white mb-2 sm:mb-1">{tr(lang, title)}</h2>
      <div className="w-12 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 mb-6" />
      <div className="text-base text-zinc-400 leading-[1.7] sm:leading-[1.85] space-y-4 [&>p]:max-w-[75ch]">
        {children}
      </div>
    </motion.section>
  );
}

export default function CaseContent({ summary, sections, challenges, kpis, stack }: CaseContentProps) {
  const { lang } = useLanguage();

  const challengesBlock = (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0 }}
      className="mb-12 sm:mb-16"
    >
      <h2 className="text-[22px] leading-snug sm:text-2xl font-bold text-white mb-2 sm:mb-1">{tr(lang, challenges.title)}</h2>
      <div className="w-12 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 mb-6" />
      {challenges.intro && (
        <p className="max-w-[75ch] text-base text-zinc-400 leading-[1.7] sm:leading-[1.85] mb-5">
          {tr(lang, challenges.intro)}
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {challenges.items.map((item, idx) => (
          <div
            key={item.pt}
            className="group rounded-2xl bg-white/[0.025] border border-white/[0.06] p-5 hover:border-violet-500/30 hover:bg-violet-500/[0.04] transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center h-7 w-7 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-200 text-xs font-bold">
                {idx + 1}
              </span>
              <span className="text-[13px] uppercase tracking-[0.22em] text-zinc-400">
                {tr(lang, { pt: "Desafio", en: "Challenge" })}
              </span>
            </div>
            <p className="text-[15px] sm:text-sm text-zinc-300 leading-relaxed group-hover:text-zinc-200 transition-colors">
              {tr(lang, item)}
            </p>
          </div>
        ))}
      </div>
    </motion.section>
  );

  const kpisBlock = (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0 }}
      className="mb-12 sm:mb-16"
    >
      <h2 className="text-[22px] leading-snug sm:text-2xl font-bold text-white mb-2 sm:mb-1">
        {tr(lang, { pt: "Destaques Técnicos", en: "Technical Highlights" })}
      </h2>
      <div className="w-12 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 mb-6" />
      <ul className="space-y-3">
        {kpis.map((kpi) => (
          <li key={kpi.text.pt} className="flex items-start gap-3">
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
            <span className="text-base text-zinc-300 leading-relaxed">
              {tr(lang, kpi.text)}
            </span>
          </li>
        ))}
      </ul>
    </motion.section>
  );

  return (
    <div className="mx-auto max-w-7xl 2xl:max-w-8xl px-6 sm:px-8 lg:px-12 pb-12 pt-4 md:pb-16 md:pt-6">
      {/* ── Resumo Executivo ── */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0 }}
        className="mb-14"
      >
        <div className="grid grid-cols-2 max-[359px]:grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {summary.map((item) => (
            <div
              key={item.label.pt}
              className="rounded-2xl bg-white/[0.03] border border-white/[0.06] px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <span className="block text-[13px] text-zinc-400 mb-1 sm:uppercase sm:tracking-[0.18em]">
                {tr(lang, item.label)}
              </span>
              <span className="block text-sm font-semibold leading-snug text-zinc-200 text-balance">{tr(lang, item.value)}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
          <h2 className="shrink-0 text-[13px] sm:leading-[34px] uppercase tracking-[0.18em] text-zinc-400">
            {tr(lang, { pt: "Tecnologias", en: "Technologies" })}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <li
                key={tech}
                className="inline-flex items-center gap-2 text-[13px] pl-2.5 pr-3 py-1.5 rounded-full bg-white/[0.05] text-zinc-100 border border-white/[0.10] font-semibold"
              >
                <TechGlyph tag={tech} />
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* ── Seções narrativas ── */}
      {sections.map((sec, index) => (
        <Fragment key={sec.title.pt}>
          {sec.kind === "impact" && kpisBlock}
          <Section title={sec.title}>{sec.children}</Section>
          {/* Context first, then the challenges it created, then how they were solved. */}
          {index === 0 && challengesBlock}
        </Fragment>
      ))}
    </div>
  );
}
