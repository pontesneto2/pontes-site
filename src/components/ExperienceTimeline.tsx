"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronDown, MapPin } from "lucide-react";
import { EXPERIENCE } from "@/lib/experience-data";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";

const BATCH_SIZE = 3;
const easeOut = [0.16, 1, 0.3, 1] as const;

export default function ExperienceTimeline() {
  const { lang } = useLanguage();
  const t = (v: Bilingual) => tr(lang, v);
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const rootRef = useRef<HTMLDivElement>(null);

  const hasMore = visibleCount < EXPERIENCE.length;

  const collapse = () => {
    setVisibleCount(1);
    setOpenIndex(0);
    // The list shrinks a lot: bring the section back into view once it has re-rendered.
    requestAnimationFrame(() => rootRef.current?.scrollIntoView({ block: "start" }));
  };

  return (
    <div ref={rootRef} className="relative scroll-mt-60">
      <div className="absolute left-[9px] top-4 bottom-4 w-px bg-gradient-to-b from-violet-400/50 via-violet-400/15 to-transparent" />

      <div className="space-y-4">
        {EXPERIENCE.map((exp, index) => {
          const isLatest = index === 0;
          const isOpen = openIndex === index;

          return (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOut, delay: 0.15 + (index % BATCH_SIZE) * 0.25 }}
              className={`relative pl-8 ${index >= visibleCount ? "hidden" : ""}`}
            >
              <span className="absolute left-0 top-5 flex h-[19px] w-[19px] items-center justify-center">
                {isLatest ? (
                  <>
                    <span className="absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-60 animate-ping" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-400" />
                  </>
                ) : (
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full border transition-colors duration-300 ${
                      isOpen ? "bg-violet-400 border-violet-400" : "bg-transparent border-violet-400/50"
                    }`}
                  />
                )}
              </span>

              <div
                className={`rounded-2xl border bg-white/[0.03] transition-colors duration-300 ${
                  isOpen ? "border-violet-500/40 bg-violet-500/[0.04]" : "border-white/10"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-4 py-3.5 sm:px-5 text-left sm:flex sm:items-center sm:gap-3"
                  aria-expanded={isOpen}
                >
                  {/* Mobile: one piece of information per line, so nothing has to be truncated */}
                  <span className="block sm:hidden">
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-base font-semibold leading-snug text-white">{exp.company}</span>
                      <ChevronDown
                        className={`mt-0.5 h-5 w-5 text-violet-400 transition-transform duration-300 shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                    <span className="mt-1.5 flex items-start gap-2 text-sm leading-snug text-violet-300/80">
                      <Briefcase className="mt-[3px] h-3.5 w-3.5 shrink-0" />
                      <span className="text-pretty">{t(exp.role)}</span>
                    </span>
                    <span className="mt-1 flex items-start gap-2 text-sm leading-snug text-zinc-400">
                      <MapPin className="mt-[3px] h-3.5 w-3.5 shrink-0" />
                      <span>{exp.location}</span>
                    </span>
                    <span className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="text-xs text-zinc-400 bg-white/[0.03] px-2 py-0.5 rounded-full border border-white/[0.06] font-medium whitespace-nowrap">
                        {typeof exp.period === "string" ? exp.period : t(exp.period)}
                      </span>
                      {isLatest ? (
                        <span className="text-xs text-violet-300/70 bg-violet-500/[0.06] px-2 py-0.5 rounded-full border border-violet-500/10 font-medium whitespace-nowrap">
                          {t({ pt: "Mais recente", en: "Most recent" })}
                        </span>
                      ) : null}
                    </span>
                  </span>

                  {/* Desktop: single row, left column truncates */}
                  <span className="hidden sm:block flex-1 min-w-0">
                    <span className="block font-semibold text-sm text-white truncate">{exp.company}</span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] lg:text-xs text-violet-300/80">
                      <span className="inline-flex items-center gap-1 truncate">
                        <Briefcase className="h-3 w-3 shrink-0" />
                        <span className="truncate">{t(exp.role)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 truncate text-zinc-400">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">{exp.location}</span>
                      </span>
                    </span>
                  </span>
                  <span className="hidden sm:flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="text-xs lg:text-[10px] lg:tracking-wide text-zinc-400 bg-white/[0.03] px-1.5 py-0.5 rounded-full border border-white/[0.06] font-medium whitespace-nowrap">
                      {typeof exp.period === "string" ? exp.period : t(exp.period)}
                    </span>
                    {isLatest ? (
                      <span className="hidden xs:inline text-xs lg:text-[10px] lg:tracking-wide text-violet-300/70 bg-violet-500/[0.06] px-1.5 py-0.5 rounded-full border border-violet-500/10 font-medium whitespace-nowrap">
                        {t({ pt: "Mais recente", en: "Most recent" })}
                      </span>
                    ) : null}
                    <ChevronDown
                      className={`h-4 w-4 text-violet-400 transition-transform duration-300 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: easeOut }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 py-4 border-t border-white/[0.06]">
                        <p className="text-[15px] lg:text-sm text-zinc-400 leading-relaxed">{t(exp.description)}</p>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={hasMore ? () => setVisibleCount((c) => Math.min(c + BATCH_SIZE, EXPERIENCE.length)) : collapse}
          className="inline-flex min-h-[44px] items-center gap-1.5 px-4 text-sm lg:text-xs font-medium text-violet-400 hover:text-violet-300 transition-colors"
        >
          {hasMore
            ? t({ pt: "Ver mais experiências", en: "Show more experience" })
            : t({ pt: "Ver menos experiências", en: "Show less experience" })}
          <ChevronDown aria-hidden="true" className={`h-4 w-4 ${hasMore ? "" : "rotate-180"}`} />
        </button>
      </div>
    </div>
  );
}
