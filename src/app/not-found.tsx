"use client";

import Image from "next/image";
import Link from "next/link";
import { Home } from "lucide-react";
import StandardSiteHeader from "@/components/StandardSiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useLanguage, tr } from "@/lib/language-context";
import { localizedHref } from "@/lib/localized-href";

export default function NotFound() {
  const { lang } = useLanguage();

  return (
    <>
      <StandardSiteHeader />
      <main className="min-h-[70vh] flex items-center justify-center bg-[#0a0a0d] text-zinc-200 px-6">
        <div className="text-center max-w-md">
          <Image src="/icons/icon-192.png" alt="" width={64} height={64} priority className="mx-auto mb-6 h-16 w-16" />
          <div
            className="text-6xl font-bold"
            style={{ fontFamily: "var(--font-jetbrains-mono)", color: "#e879f9" }}
          >
            404
          </div>
          <h1 className="mt-3 text-xl font-semibold text-white">
            {tr(lang, { pt: "Essa rota não existe", en: "This route doesn't exist" })}
          </h1>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            {tr(lang, {
              pt: "A página que você procura foi movida, renomeada ou nunca existiu. Volte para a home ou confira os projetos.",
              en: "The page you're looking for was moved, renamed, or never existed. Head back home or check out the projects.",
            })}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={localizedHref("/", lang === "en")}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white text-sm font-semibold shadow-lg shadow-fuchsia-700/20"
            >
              <Home className="h-4 w-4" />
              {tr(lang, { pt: "Voltar para o início", en: "Back to home" })}
            </Link>
            <Link
              href={localizedHref("/#projects", lang === "en")}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 border border-white/15 text-zinc-200 hover:bg-white/5 text-sm font-medium transition-colors"
            >
              {tr(lang, { pt: "Ver os projetos", en: "See the projects" })}
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
