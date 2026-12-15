"use client";

import type { ReactNode } from "react";
import { MoveHorizontal } from "lucide-react";
import { useLanguage, tr } from "@/lib/language-context";

/** Keeps wide architecture diagrams at a readable size on small screens: they scroll sideways. */
export default function DiagramScroll({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();

  return (
    <>
      <p className="mb-3 flex items-center gap-2 text-[13px] leading-snug text-zinc-400 lg:hidden">
        <MoveHorizontal aria-hidden="true" className="h-4 w-4 shrink-0 text-violet-300" />
        {tr(lang, { pt: "Arraste para o lado para ver o diagrama", en: "Swipe sideways to see the diagram" })}
      </p>
      <div
        tabIndex={0}
        role="group"
        aria-label={tr(lang, { pt: "Diagrama com rolagem horizontal", en: "Horizontally scrollable diagram" })}
        className="overflow-x-auto overscroll-x-contain pb-2 lg:overflow-visible lg:pb-0"
      >
        <div className="w-[840px] lg:w-auto">{children}</div>
      </div>
    </>
  );
}
