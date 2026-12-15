"use client";

import Image from "next/image";
import { useState, type SyntheticEvent } from "react";
import { spaceGrotesk, jetbrainsMono } from "@/lib/fonts";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";
import GithubStats from "@/components/GithubStats";
import { SKILL_USAGE } from "@/lib/skill-context";

interface Skill {
  name: string;
  // Arquivo em public/skills/<logo>.svg (gerado por scripts/generate-skill-logos.mjs).
  logo: string;
}

interface SkillGroup {
  title: Bilingual;
  skills: Skill[];
}

const skill = (name: string, logo: string): Skill => ({ name, logo });

const GROUPS: SkillGroup[] = [
  {
    title: { pt: "Linguagens", en: "Languages" },
    skills: [
      skill("TypeScript", "typescript"),
      skill("JavaScript", "javascript"),
      skill("C#", "csharp"),
      skill("PHP", "php"),
      skill("Python", "python"),
    ],
  },
  {
    title: { pt: "Frameworks", en: "Frameworks" },
    skills: [
      skill("React & React Native", "react"),
      skill("Next.js", "nextjs"),
      skill("Vue.js", "vuejs"),
      skill("Vite", "vitejs"),
      skill("Tailwind CSS", "tailwindcss"),
      skill("Node.js", "nodejs"),
      skill("NestJS", "nestjs"),
      skill("Express", "express"),
      skill(".NET", "dotnet"),
      skill("Angular", "angular"),
      skill("Laravel", "laravel"),
      skill("Symfony", "symfony"),
    ],
  },
  {
    title: { pt: "Dados & Ferramentas", en: "Data & Tools" },
    skills: [
      // Dados
      skill("PostgreSQL", "postgresql"),
      skill("MySQL", "mysql"),
      skill("SQL Server", "sqlserver"),
      skill("Redis", "redis"),
      skill("Prisma", "prisma"),
      skill("Sequelize", "sequelize"),
      // APIs & autenticação
      skill("OpenAPI (Swagger)", "swagger"),
      skill("JWT", "jwt"),
      skill("OAuth 2.0", "oauth"),
      skill("GraphQL", "graphql"),
      // DevOps & cloud
      skill("Docker", "docker"),
      skill("Kubernetes", "kubernetes"),
      skill("Azure", "azure"),
      skill("AWS", "aws"),
      skill("NGINX", "nginx"),
      skill("Prometheus", "prometheus"),
      skill("Grafana", "grafana"),
      // Testes
      skill("Playwright", "playwright"),
      skill("Cypress", "cypress"),
      skill("Selenium", "selenium"),
      skill("Jest", "jest"),
      skill("E2E", "e2e"),
      skill("cURL", "curl"),
      skill("Smoke tests", "smoke"),
      // Gestão & design
      skill("Jira", "jira"),
      skill("Notion", "notion"),
      skill("Trello", "trello"),
      skill("Adobe XD", "adobexd"),
    ],
  },
];

export const SKILL_NAMES = GROUPS.flatMap((group) => group.skills.map((s) => s.name));

// Metade da largura máxima do tooltip (220px) + folga: mais perto da borda que isso,
// ele alinha pelo lado do ícone em vez de centralizar, pra não ser cortado no celular.
const TOOLTIP_EDGE = 120;

const TOOLTIP_ALIGN = {
  left: "left-0",
  center: "left-1/2 -translate-x-1/2",
  right: "right-0",
} as const;

function SkillLogo({ skill, t }: { skill: Skill; t: (v: Bilingual) => string }) {
  const [align, setAlign] = useState<keyof typeof TOOLTIP_ALIGN | null>(null);
  const usedIn = SKILL_USAGE[skill.name];

  const show = (e: SyntheticEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const viewport = document.documentElement.clientWidth;
    setAlign(center < TOOLTIP_EDGE ? "left" : viewport - center < TOOLTIP_EDGE ? "right" : "center");
  };
  const hide = () => setAlign(null);

  return (
    <li
      tabIndex={0}
      className="relative inline-flex h-11 w-11 cursor-default items-center justify-center rounded-lg outline-none transition-colors duration-200 hover:bg-white/[0.06] focus-visible:bg-white/[0.06] focus-visible:ring-1 focus-visible:ring-white/20"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <Image
        src={`/skills/${skill.logo}.svg`}
        alt={skill.name}
        width={28}
        height={28}
        unoptimized
        draggable={false}
        className="h-7 w-7 object-contain"
      />
      {align && (
        <span
          role="tooltip"
          className={`pointer-events-none absolute bottom-full z-20 mb-2 w-max max-w-[220px] whitespace-normal rounded-lg border border-white/10 bg-[#141418] px-2.5 py-1.5 text-center text-[13px] leading-snug text-zinc-300 shadow-xl shadow-black/40 font-[family-name:var(--font-space-grotesk)] ${TOOLTIP_ALIGN[align]}`}
        >
          <span className="block font-semibold text-zinc-100">{skill.name}</span>
          {usedIn && (
            <span className="block">
              <span className="text-fuchsia-300 font-semibold">
                {t({ pt: "Usado em: ", en: "Used in: " })}
              </span>
              {usedIn.join(", ")}
            </span>
          )}
        </span>
      )}
    </li>
  );
}

function SkillBlock({ group, t }: { group: SkillGroup; t: (v: Bilingual) => string }) {
  return (
    <div>
      <h3 className="border-b border-white/10 pb-3 text-[18px] font-semibold text-[#fafafa] font-[family-name:var(--font-space-grotesk)]">
        {t(group.title)}
      </h3>
      {/* -ml-2: alinha o desenho do ícone (28px numa área de 44px) com o título. */}
      <ul className="-ml-2 flex flex-wrap gap-1.5 pt-4">
        {group.skills.map((s) => (
          <SkillLogo key={s.name} skill={s} t={t} />
        ))}
      </ul>
    </div>
  );
}

export default function SkillsTools() {
  const { lang } = useLanguage();
  const t = (v: Bilingual) => tr(lang, v);

  return (
    // Continua a seção "Sobre" (sem título visível e sem respiro no topo). overflow-x-clip em vez de
    // hidden: hidden também cortaria os tooltips na vertical.
    <section
      id="skills-tools"
      aria-label="Skills & Tools"
      className={`relative scroll-mt-24 overflow-x-clip ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <div className="mx-auto max-w-7xl px-6 xs:px-7 sm:px-8 lg:px-12 2xl:max-w-8xl pb-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="grid content-start gap-10 md:grid-cols-2 md:gap-x-12">
            {GROUPS.map((group, i) => (
              <div key={group.title.en} className={i === 2 ? "md:col-span-2" : undefined}>
                <SkillBlock group={group} t={t} />
              </div>
            ))}
          </div>

          <div className="w-full max-w-[420px]">
            <GithubStats />
          </div>
        </div>
      </div>
    </section>
  );
}
