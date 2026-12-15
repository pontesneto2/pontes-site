"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import LanguageSwitch from "@/components/LanguageSwitch";
import SearchBox from "@/components/SearchBox";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";
import { localizedHref } from "@/lib/localized-href";

export type SearchEntry = { label: string; href: string; group: Bilingual };

export const DEFAULT_NAV_LINKS = [
  { href: "/", label: { pt: "Início", en: "Home" } },
  { href: "/#intro", label: { pt: "Sobre", en: "About" } },
  { href: "/#skills-tools", label: { pt: "Skills & Tools", en: "Skills & Tools" } },
  { href: "/#projects", label: { pt: "Projetos", en: "Projects" } },
  { href: "/#experience", label: { pt: "Trajetória", en: "Journey" } },
  { href: "/#about", label: { pt: "Contato", en: "Contact" } },
];

function goTo(href: string) {
  const [path, id] = href.split("#");
  const samePage = (path.replace(/\/$/, "") || "/") === window.location.pathname;
  const target = id && samePage ? document.getElementById(id) : null;
  if (target) target.scrollIntoView();
  else window.location.href = href;
}

// Home sections in page order, each with the menu link it belongs to (null: no link of its own).
const HOME_SECTIONS: Array<{ id: string; navHref: string | null }> = [
  { id: "intro", navHref: "/#intro" },
  { id: "skills-tools", navHref: "/#intro" },
  { id: "projects", navHref: "/#projects" },
  { id: "experience", navHref: null },
  { id: "testimonials", navHref: null },
  { id: "about", navHref: "/#about" },
];

/** Menu link of the home section being read, so the highlight follows the scroll. */
function useActiveHomeLink(enabled: boolean) {
  const [activeHref, setActiveHref] = useState<string | null>("/");

  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      const readingLine = window.innerHeight * 0.4;
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current: string | null = "/";
      for (const { id, navHref } of HOME_SECTIONS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && (atBottom || top <= readingLine)) current = navHref;
      }
      setActiveHref(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [enabled]);

  return enabled ? activeHref : null;
}

export default function SiteHeader({
  navLinks = DEFAULT_NAV_LINKS,
  searchIndex = [],
}: {
  navLinks?: Array<{ href: string; label: Bilingual }>;
  searchIndex?: SearchEntry[];
}) {
  const { lang, setLang } = useLanguage();
  const t = (v: Bilingual) => tr(lang, v);
  const pathname = usePathname();
  const isEn = pathname === "/en" || (pathname?.startsWith("/en/") ?? false);

  const activeHomeLink = useActiveHomeLink(pathname === "/" || pathname === "/en");

  // "Início" sempre presente e sempre leva à home; evita duplicar caso já venha nos navLinks.
  const desktopNavLinks = navLinks.some((l) => l.href === "/")
    ? navLinks
    : [{ href: "/", label: { pt: "Início", en: "Home" } as Bilingual }, ...navLinks];

  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [headerBlurred, setHeaderBlurred] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 10) setHeaderBlurred(false);
      else if (currentY > lastY) setHeaderBlurred(true);
      else if (currentY < lastY) setHeaderBlurred(false);
      lastY = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-search-box]")) setSearchOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [searchOpen]);

  const searchResults =
    searchQuery.trim().length > 0
      ? searchIndex
          .filter((entry) => entry.label.toLowerCase().includes(searchQuery.trim().toLowerCase()))
          .slice(0, 7)
      : [];

  const handleSearchSelect = (href: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    goTo(localizedHref(href, isEn));
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        headerBlurred
          ? "border-white/10 bg-[#0a0a0d]/95 backdrop-blur-xl shadow-lg shadow-black/30"
          : "border-white/5 bg-black/80"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 xs:px-7 sm:px-8 lg:px-12 2xl:max-w-8xl">
        <div className="flex items-center justify-between py-3 md:py-0 md:h-16">
          <Link href={localizedHref("/", isEn)} className="flex items-center gap-2 sm:gap-3 py-2 sm:py-0">
            <Image
              src="/images/logo-fcopontes.png"
              alt="fcopontes"
              width={1200}
              height={210}
              priority
              className="h-6 sm:h-10 w-auto"
            />
          </Link>

          {/* Navegação inline — apenas desktop; telas menores usam o hamburger. */}
          <nav className="hidden lg:flex items-center gap-1 ml-auto mr-4">
            {desktopNavLinks.map((link) => {
              const href = localizedHref(link.href, isEn);
              const active = activeHomeLink === link.href;
              return (
                <Link
                  key={link.href}
                  href={href}
                  aria-current={active ? (link.href === "/" ? "page" : "location") : undefined}
                  className={`group relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active ? "text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {t(link.label)}
                  <span
                    className={`pointer-events-none absolute inset-x-3 -bottom-px h-px origin-left rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400 transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <div className="hidden sm:flex items-center gap-2.5">
              <LanguageSwitch lang={lang} setLang={setLang} compact />
            </div>
            <div className="sm:hidden">
              <LanguageSwitch lang={lang} setLang={setLang} size="sm" />
            </div>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-black/25 hover:bg-black/35 p-[11px] transition-colors"
              onClick={() => setNavOpen(!navOpen)}
              aria-expanded={navOpen}
              aria-controls="site-nav-menu"
            >
              <span className="sr-only">{navOpen ? t({ pt: "Fechar menu", en: "Close menu" }) : t({ pt: "Abrir menu", en: "Open menu" })}</span>
              {navOpen ? <X className="h-5 w-5 text-zinc-200" /> : <Menu className="h-5 w-5 text-zinc-200" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="site-nav-menu"
        className={`overflow-y-auto overflow-x-hidden border-t border-white/5 bg-[#131316] backdrop-blur-xl transition-[max-height,opacity,visibility] duration-300 ease-out ${
          navOpen ? "max-h-[85vh] opacity-100" : "invisible max-h-0 opacity-0 border-t-0"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-6 xs:px-7 sm:px-8 lg:px-12 2xl:max-w-8xl py-5 sm:py-6">
          <div className="mb-3">
            <SearchBox
              searchOpen={searchOpen}
              setSearchOpen={setSearchOpen}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              searchResults={searchResults}
              onSelect={handleSearchSelect}
              t={t}
              align="left"
              variant="full"
            />
          </div>
          <ul className="grid sm:grid-cols-2 sm:gap-x-10 divide-y divide-white/5 sm:divide-y-0">
            {navLinks.map((link, i) => {
              const href = localizedHref(link.href, isEn);
              const active = activeHomeLink === link.href;
              return (
                <li key={link.href} className="sm:border-b sm:border-white/5">
                  <Link
                    href={href}
                    onClick={() => setNavOpen(false)}
                    className={`group -mx-3 flex items-center gap-3 rounded-xl px-3 py-3.5 sm:py-4 transition-colors ${
                      active ? "bg-white/[0.06]" : "hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="font-mono text-xs tabular-nums text-violet-400 transition-colors group-hover:text-violet-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-lg sm:text-xl font-medium tracking-tight text-white">
                      {t(link.label)}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-violet-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
