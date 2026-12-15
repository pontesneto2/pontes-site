"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage, tr } from "@/lib/language-context";
import { useGithubActivity, type ContributionDay } from "@/lib/use-github-contributions";

const GITHUB_USER = "pontesneto2";
const WEEKS = 26;

// Do dia sem contribuição ao mais ativo.
const LEVEL_CLASS = [
  "bg-white/[0.06]",
  "bg-violet-900/70",
  "bg-violet-700/80",
  "bg-violet-500",
  "bg-violet-300",
];

function AnimatedNumber({ value, locale }: { value: number; locale: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: reduceMotion ? 0 : 1.2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, reduceMotion, value]);

  return <span ref={ref}>{display.toLocaleString(locale)}</span>;
}

/**
 * Níveis por quartil dos dias ativos. A escala da API é relativa ao dia de pico, e um único dia
 * fora da curva deixaria o mapa inteiro com a mesma cor.
 */
function levelScale(days: ContributionDay[]) {
  const active = days.map((d) => d.count).filter((c) => c > 0).sort((a, b) => a - b);
  const quartile = (q: number) => active[Math.floor((active.length - 1) * q)] ?? 0;
  const cuts = [quartile(0.25), quartile(0.5), quartile(0.75)];
  return (count: number) => (count === 0 ? 0 : 1 + cuts.filter((cut) => count > cut).length);
}

function Heatmap({ days, locale, label }: { days: ContributionDay[]; locale: string; label: string }) {
  const levelOf = levelScale(days);
  const month = (date: string) =>
    new Date(date).toLocaleDateString(locale, { month: "short", timeZone: "UTC" }).replace(".", "");

  // Cada coluna é uma semana; o mês aparece na semana em que o dia 1º cai.
  const months = days.flatMap((d, i) =>
    d.date.endsWith("-01") && Math.floor(i / 7) < WEEKS - 1
      ? [{ name: month(d.date), column: Math.floor(i / 7) + 1 }]
      : []
  );
  const columns = { gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` };

  return (
    <div role="img" aria-label={label}>
      <div className="grid grid-flow-col grid-rows-7 gap-[3px]" style={columns}>
        {days.map((d) => (
          <span
            key={d.date}
            title={`${new Date(d.date).toLocaleDateString(locale, { timeZone: "UTC" })}: ${d.count}`}
            className={`aspect-square rounded-[3px] ${LEVEL_CLASS[levelOf(d.count)]}`}
          />
        ))}
      </div>
      <div className="mt-2 grid gap-[3px] text-[12px] leading-none text-zinc-400" style={columns}>
        {months.map((m) => (
          <span key={m.column} className="row-start-1 whitespace-nowrap" style={{ gridColumnStart: m.column }}>
            {m.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function GithubStats() {
  const { lang } = useLanguage();
  const t = (pt: string, en: string) => tr(lang, { pt, en });
  const locale = lang === "en" ? "en-US" : "pt-BR";
  const activity = useGithubActivity();
  const currentYear = new Date().getFullYear();

  return (
    <div className="font-[family-name:var(--font-space-grotesk)]">
      <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
        <h3 className="text-[18px] font-semibold text-[#fafafa]">GitHub</h3>
        <a
          href={`https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="-my-3 inline-flex items-center gap-1 py-3 text-sm font-medium text-violet-300 transition-colors hover:text-violet-200"
        >
          @{GITHUB_USER}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>

      {activity === undefined && <div className="mt-6 h-[210px] animate-pulse rounded-lg bg-white/[0.03]" />}

      {activity && (
        <>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[40px] font-semibold leading-none tabular-nums text-[#fafafa]">
              <AnimatedNumber value={activity.total} locale={locale} />
            </span>
            <span className="text-[15px] text-zinc-400">
              {t(`contribuições em ${currentYear}`, `contributions in ${currentYear}`)}
            </span>
          </p>
          {activity.days.length > 0 && (
            <div className="mt-6">
              <Heatmap
                days={activity.days}
                locale={locale}
                label={t(
                  "Mapa de contribuições no GitHub nos últimos seis meses",
                  "GitHub contribution map for the last six months"
                )}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
