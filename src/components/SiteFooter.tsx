"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";
import { localizedHref } from "@/lib/localized-href";
import AnimatedCounter from "./AnimatedCounter";

export default function SiteFooter({
  impactStats,
}: {
  impactStats?: Array<{ value: string; label: Bilingual }>;
}) {
  const { lang } = useLanguage();
  const t = (v: Bilingual) => tr(lang, v);

  return (
    <footer
      className="py-10 border-t border-white/5 text-[13px] text-zinc-400"
      style={{ backgroundColor: "#0a0a0d" }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 xs:px-7 sm:px-8 2xl:max-w-8xl lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="flex flex-col items-center gap-4 text-center lg:flex-row lg:text-left">
          <Link
            href={localizedHref("/", lang === "en")}
            aria-label={t({ pt: "Voltar para o início", en: "Back to home" })}
            className="shrink-0 rounded-[11px] transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
          >
            <Image src="/icons/icon-192.png" alt="" width={44} height={44} className="h-11 w-11" />
          </Link>
          <div>
            <div>© 2026 Francisco Pontes</div>
            <Link
              href={localizedHref("/privacidade", lang === "en")}
              className="inline-block py-2 text-zinc-400 transition-colors hover:text-zinc-200"
            >
              {t({ pt: "Privacidade", en: "Privacy" })}
            </Link>
          </div>
        </div>

        {impactStats && impactStats.length > 0 && (
          <div className="flex flex-wrap items-start justify-center gap-x-5 gap-y-3 max-[359px]:gap-x-3 sm:gap-x-8">
            {impactStats.map((stat) => (
              <div key={stat.label.pt} className="text-center">
                <div
                  className="text-lg font-bold text-fuchsia-400"
                  style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                  <AnimatedCounter value={stat.value} lang={lang} />
                </div>
                <div className="mt-0.5 max-w-[120px] mx-auto whitespace-pre-line text-[11px] uppercase leading-snug max-[359px]:text-[10px] sm:tracking-wide text-zinc-400">
                  {t(stat.label)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
