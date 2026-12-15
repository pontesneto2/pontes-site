"use client";

import FlagIcon from "@/components/FlagIcon";

export default function LanguageSwitch({
  lang,
  setLang,
  compact = false,
  size = "md",
}: {
  lang: "pt" | "en";
  setLang: (lang: "pt" | "en") => void;
  compact?: boolean;
  size?: "sm" | "md";
}) {
  const base =
    size === "sm" ? "px-2 py-2 text-xs" : compact ? "px-2.5 py-2 text-xs lg:py-1.5" : "px-2.5 py-1 text-xs";

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center rounded-lg border p-0.5 ${
        size === "sm" ? "border-white/5 bg-black/15" : "border-white/10 bg-black/25"
      }`}
    >
      {(["pt", "en"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLang(option)}
          aria-pressed={lang === option}
          className={`${base} group inline-flex items-center ${size === "sm" ? "gap-1" : "gap-1.5"} rounded-md font-bold uppercase tracking-wide transition-colors ${
            lang === option
              ? "bg-white/90 text-zinc-950"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <FlagIcon
            lang={option}
            className={`${size === "sm" ? "h-2.5 w-3.5 max-[359px]:hidden" : "h-3 w-[17px]"} transition-opacity ${
              lang === option ? "" : "opacity-50 group-hover:opacity-100"
            }`}
          />
          {option}
        </button>
      ))}
    </div>
  );
}
