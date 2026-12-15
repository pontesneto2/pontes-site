"use client";

import CaseHero from "@/components/case/CaseHero";
import CaseContent from "@/components/case/CaseContent";
import DiagramScroll from "@/components/case/DiagramScroll";
import CaseCTA from "@/components/case/CaseCTA";
import ClickableImage from "@/components/case/ClickableImage";
import StandardSiteHeader from "@/components/StandardSiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getCaseStudy } from "@/lib/case-studies";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";

/* ═══════════════════════════════════════════
   DADOS DO ESTUDO DE CASO: Ucopiloto
   ═══════════════════════════════════════════ */

const facts = getCaseStudy("ucopiloto");

const heroData = {
  title: {
    pt: "Ucopiloto: Conectando Motoristas e Oficinas",
    en: "Ucopiloto: Connecting Drivers and Repair Shops",
  },
  subtitle: {
    pt: "Aplicativo de Gestão Automotiva Inteligente",
    en: "Smart Automotive Management App",
  },
  description: facts.description,
  metrics: facts.metrics,
};

const summaryData: Array<{ label: Bilingual; value: Bilingual }> = [
  { label: { pt: "Tipo de projeto", en: "Project type" }, value: { pt: "App Mobile + Web/Admin", en: "Mobile App + Web/Admin" } },
  { label: { pt: "Papel exercido", en: "Role" }, value: { pt: "Full-Stack / DevOps solo", en: "Full-Stack / Solo DevOps" } },
  facts.owner,
  { label: { pt: "Plataformas", en: "Platforms" }, value: { pt: "iOS + Android + Web", en: "iOS + Android + Web" } },
  { label: { pt: "Status", en: "Status" }, value: { pt: "Em produção", en: "In production" } },
  { label: { pt: "Duração", en: "Duration" }, value: { pt: "5 meses até o lançamento", en: "5 months to launch" } },
];

const challengesData = {
  title: { pt: "Principais Desafios Enfrentados", en: "Key Challenges Faced" },
  intro: {
    pt: "Conectar motoristas e oficinas, os dois lados de um mercado fragmentado, exigia confiabilidade operacional desde o primeiro agendamento.",
    en: "Connecting drivers and repair shops, the two sides of a fragmented market, required operational reliability from the very first booking.",
  },
  items: [
    {
      pt: "Sincronizar agendamentos e orçamentos em tempo real entre app, painel web e admin",
      en: "Syncing bookings and quotes in real time across app, web panel and admin",
    },
    {
      pt: "Garantir uptime alto operando como DevOps solo, sem equipe de infraestrutura dedicada",
      en: "Ensuring high uptime while operating as a solo DevOps, with no dedicated infrastructure team",
    },
    {
      pt: "Reduzir o tempo de agendamento sem sacrificar a integridade dos dados de veículos e serviços",
      en: "Reducing scheduling time without sacrificing the integrity of vehicle and service data",
    },
  ] as Bilingual[],
};

const kpisData: Array<{ text: Bilingual }> = [
  { text: { pt: "Três produtos (app, painel web e admin) sobre uma única API", en: "Three products (app, web panel and admin) on a single API" } },
  { text: { pt: "Todos os serviços em containers Docker, com healthcheck e restart automático", en: "All services in Docker containers, with healthcheck and automatic restart" } },
  { text: { pt: "Deploy versionado, com rollback em minutos", en: "Versioned deploys, with rollback in minutes" } },
  { text: { pt: "Backups do PostgreSQL agendados e testados", en: "Scheduled and tested PostgreSQL backups" } },
];

/* ═══════════════════════════════════════════
   ILUSTRAÇÕES (SVG desenhadas à mão para o case)
   ═══════════════════════════════════════════ */

function SketchDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <filter id="ucopiloto-sketch" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" />
      </filter>
    </svg>
  );
}

/** Protótipo de baixa fidelidade da tela de agendamento: sketch desenhado para este case. */
function LowFiWireframe() {
  const { lang } = useLanguage();
  return (
    <svg viewBox="0 0 300 560" className="w-full h-auto" role="img" aria-label={tr(lang, { pt: "Wireframe de baixa fidelidade da tela de agendamento", en: "Low-fidelity wireframe of the booking screen" })}>
      <g style={{ filter: "url(#ucopiloto-sketch)" }} fill="none" stroke="#a8a29e" strokeWidth="1.6" strokeLinecap="round">
        <rect x="8" y="8" width="284" height="544" rx="30" stroke="#d6d3d1" strokeWidth="2" />
        <line x1="40" y1="38" x2="260" y2="38" stroke="#78716c" />
        <rect x="28" y="58" width="130" height="16" rx="3" stroke="#d6d3d1" strokeWidth="1.8" />
        <rect x="28" y="90" width="244" height="36" rx="18" stroke="#d6d3d1" strokeWidth="1.8" />
        <path d="M46 108 l6 6 10 -12" stroke="#78716c" />

        <rect x="28" y="142" width="244" height="96" rx="12" stroke="#d6d3d1" strokeWidth="1.8" />
        <circle cx="56" cy="170" r="14" />
        <line x1="80" y1="164" x2="170" y2="164" stroke="#78716c" />
        <line x1="80" y1="182" x2="220" y2="182" />
        <line x1="46" y1="210" x2="130" y2="210" stroke="#78716c" />
        <rect x="200" y="200" width="56" height="24" rx="12" stroke="#c4b5fd" strokeWidth="2" />

        <rect x="28" y="252" width="244" height="96" rx="12" stroke="#d6d3d1" strokeWidth="1.8" />
        <circle cx="56" cy="280" r="14" />
        <line x1="80" y1="274" x2="160" y2="274" stroke="#78716c" />
        <line x1="80" y1="292" x2="210" y2="292" />
        <line x1="46" y1="320" x2="130" y2="320" stroke="#78716c" />
        <rect x="200" y="310" width="56" height="24" rx="12" stroke="#c4b5fd" strokeWidth="2" />

        <rect x="28" y="378" width="244" height="52" rx="26" stroke="#c4b5fd" strokeWidth="2.2" />
        <line x1="110" y1="404" x2="190" y2="404" stroke="#c4b5fd" strokeWidth="2.2" />

        <line x1="28" y1="486" x2="272" y2="486" stroke="#57534e" />
        <circle cx="80" cy="512" r="11" />
        <circle cx="150" cy="512" r="11" stroke="#c4b5fd" strokeWidth="2" />
        <circle cx="220" cy="512" r="11" />
      </g>
    </svg>
  );
}

/** Diagrama detalhado da arquitetura: CI/CD -> reverse proxy -> containers Docker (API, banco, jobs) -> observabilidade. */
function ArchitectureDiagram({ lang }: { lang: "pt" | "en" }) {
  const t = (v: Bilingual) => tr(lang, v);
  return (
    <DiagramScroll>
    <svg viewBox="0 0 800 372" className="w-full h-auto" role="img" aria-label={tr(lang, { pt: "Diagrama detalhado da arquitetura do Ucopiloto", en: "Detailed Ucopiloto architecture diagram" })}>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#8b5cf6" />
        </marker>
        <marker id="arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#71717a" />
        </marker>
      </defs>

      {/* CI/CD */}
      <rect x="430" y="8" width="340" height="42" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="600" y="26" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Deploy automatizado: build de imagem Docker", en: "Automated deploy: Docker image build" })}
      </text>
      <text x="600" y="40" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Rolling restart do stack, sem downtime perceptível", en: "Rolling restart of the stack, no noticeable downtime" })}
      </text>
      <line x1="600" y1="50" x2="600" y2="74" stroke="#71717a" strokeWidth="1.4" strokeDasharray="3 3" markerEnd="url(#arrow-dim)" />

      {/* Clients */}
      <rect x="8" y="94" width="150" height="52" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="83" y="115" textAnchor="middle" fontSize="11" fill="#e4e4e7" fontWeight="600">React Native</text>
      <text x="83" y="130" textAnchor="middle" fontSize="9" fill="#a1a1aa">{t({ pt: "App do motorista", en: "Driver app" })}</text>

      <rect x="8" y="164" width="150" height="52" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="83" y="185" textAnchor="middle" fontSize="11" fill="#e4e4e7" fontWeight="600">Next.js</text>
      <text x="83" y="200" textAnchor="middle" fontSize="9" fill="#a1a1aa">{t({ pt: "Painel da oficina + admin", en: "Shop + admin panel" })}</text>

      <line x1="158" y1="120" x2="192" y2="160" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#arrow)" />
      <line x1="158" y1="190" x2="192" y2="170" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#arrow)" />

      {/* Reverse proxy */}
      <rect x="198" y="150" width="130" height="46" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="263" y="169" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Reverse Proxy", en: "Reverse Proxy" })}
      </text>
      <text x="263" y="183" textAnchor="middle" fontSize="9" fill="#a1a1aa">TLS + routing</text>

      <line x1="328" y1="173" x2="360" y2="173" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#arrow)" />

      {/* Docker host boundary */}
      <rect x="358" y="76" width="434" height="280" rx="16" fill="none" stroke="rgba(139,92,246,0.35)" strokeDasharray="5 5" />
      <text x="374" y="70" fontSize="9.5" fill="#a78bfa" letterSpacing="0.08em">
        {t({ pt: "SERVIÇOS EM CONTAINERS DOCKER", en: "SERVICES IN DOCKER CONTAINERS" })}
      </text>

      {/* API */}
      <rect x="374" y="150" width="180" height="66" rx="10" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.45)" />
      <text x="464" y="172" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "API (Node · Express · Nest)", en: "API (Node · Express · Nest)" })}
      </text>
      <text x="464" y="187" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Módulos: Agendamento · Orçamento", en: "Modules: Booking · Quoting" })}
      </text>
      <text x="464" y="200" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Veículos · Histórico · Notificações", en: "Vehicles · History · Notifications" })}
      </text>

      <text x="474" y="237" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "healthcheck + restart automático em falha", en: "healthcheck + automatic restart on failure" })}
      </text>

      <line x1="554" y1="183" x2="588" y2="183" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#arrow)" />

      {/* DB */}
      <rect x="592" y="150" width="180" height="66" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="682" y="172" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">PostgreSQL</text>
      <text x="682" y="187" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Modelagem relacional via Prisma", en: "Relational modeling via Prisma" })}
      </text>
      <text x="682" y="200" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Backups automatizados e testados", en: "Automated, tested backups" })}
      </text>

      {/* Jobs / background */}
      <rect x="374" y="252" width="180" height="56" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="464" y="272" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Jobs assíncronos", en: "Background jobs" })}
      </text>
      <text x="464" y="286" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Notificações e backups agendados", en: "Notifications and scheduled backups" })}
      </text>

      <line x1="464" y1="216" x2="464" y2="252" stroke="#71717a" strokeWidth="1.2" strokeDasharray="2 2" markerEnd="url(#arrow-dim)" />

      {/* Observability */}
      <rect x="592" y="252" width="180" height="56" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="682" y="272" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Logs + alertas básicos", en: "Logs + basic alerting" })}
      </text>
      <text x="682" y="286" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Observabilidade mínima viável", en: "Minimum viable observability" })}
      </text>

      <line x1="682" y1="216" x2="682" y2="252" stroke="#71717a" strokeWidth="1.2" strokeDasharray="2 2" markerEnd="url(#arrow-dim)" />

      <text x="583" y="336" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Cada container tem sua própria restart policy: um serviço não derruba os demais", en: "Each container has its own restart policy: one service failing doesn't take down the others" })}
      </text>
    </svg>
    </DiagramScroll>
  );
}

/* ═══════════════════════════════════════════
   FOTOS REAIS DO PRODUTO (molduras)
   ═══════════════════════════════════════════ */

function ShowcaseHero() {
  const { lang } = useLanguage();
  const t = (v: Bilingual) => tr(lang, v);
  return (
    <div className="relative mx-auto max-w-5xl px-6 sm:px-8 -mt-4 mb-16">
      <div className="relative overflow-hidden border border-white/10">
        <ClickableImage
          src="/images/estudo-de-caso-ucopiloto.png"
          alt={{ pt: "Painel do prestador e app do motorista do Ucopiloto", en: "Ucopiloto provider panel and driver app" }}
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            {t({ pt: "Ucopiloto · painel e app", en: "Ucopiloto · panel and app" })}
          </span>
        </div>
      </div>
    </div>
  );
}

function PosterShot() {
  return (
    <div className="relative w-full max-w-[280px] mx-auto lg:mx-0 lg:ml-auto" style={{ transform: "rotate(2deg)" }}>
      <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
        <ClickableImage
          src="/images/estudo-de-caso-ucopiloto-5-mkt.png"
          alt={{ pt: "Peça de divulgação do Ucopiloto", en: "Ucopiloto promotional piece" }}
          sizes="280px"
          aspectRatio="941/1672"
        />
      </div>
      <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white text-violet-700 text-[13px] font-semibold px-3 py-2 shadow-xl">
        Luiz Mendez · Ucopiloto
      </div>
    </div>
  );
}

function PhoneShot() {
  return (
    <div className="relative w-full max-w-[220px] mx-auto" style={{ transform: "rotate(-2deg)" }}>
      <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
        <ClickableImage
          src="/images/estudo-de-caso-ucopiloto-2.png"
          alt={{ pt: "Tela de dashboard do app do motorista", en: "Driver app dashboard screen" }}
          sizes="220px"
          aspectRatio="1066/2175"
        />
      </div>
    </div>
  );
}

function OnboardingShot() {
  const { lang } = useLanguage();
  return (
    <div className="relative w-full max-w-[260px] mx-auto lg:mx-0" style={{ transform: "rotate(1.5deg)" }}>
      <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
        <ClickableImage
          src="/images/estudo-de-caso-ucopiloto-4.png"
          alt={{ pt: "Tela de cadastro do motorista", en: "Driver sign-up screen" }}
          sizes="260px"
          aspectRatio="853/1844"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
      </div>
      <div className="absolute -top-3 -right-3 rounded-full bg-[#2b1b4d] border border-violet-400/40 text-violet-100 text-[13px] font-semibold px-3 py-1.5 backdrop-blur">
        {tr(lang, { pt: "1/3 · Cadastro", en: "1/3 · Sign-up" })}
      </div>
    </div>
  );
}

function AppGalleryShot({
  src,
  alt,
  label,
  rotate,
}: {
  src: string;
  alt: string | Bilingual;
  label: Bilingual;
  rotate: string;
}) {
  const { lang } = useLanguage();
  return (
    <div className="relative w-full max-w-[210px] mx-auto" style={{ transform: `rotate(${rotate})` }}>
      <div className="relative rounded-[1.75rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
        <ClickableImage src={src} alt={alt} sizes="210px" aspectRatio="1320/2868" />
      </div>
      <p className="mt-3 text-center text-xs text-zinc-400">{tr(lang, label)}</p>
    </div>
  );
}

function ProductGallery() {
  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
      <AppGalleryShot
        src="/images/ucopiloto-estudo-caso.png"
        alt={{ pt: "Painel inicial do motorista com resumo financeiro do dia", en: "Driver home panel with the day's financial summary" }}
        label={{ pt: "Painel do motorista: lucro, faturamento e km do dia", en: "Driver dashboard: daily profit, revenue and mileage" }}
        rotate="-1.5deg"
      />
      <AppGalleryShot
        src="/images/ucopiloto-estudo-caso-2.png"
        alt={{ pt: "Menu de ações do veículo ativo", en: "Active vehicle actions menu" }}
        label={{ pt: "Gestão do veículo: abastecimento, manutenção e despesas", en: "Vehicle management: fueling, maintenance and expenses" }}
        rotate="1deg"
      />
      <AppGalleryShot
        src="/images/ucopiloto-estudo-de-caso-3.png"
        alt={{ pt: "Mapa com oficinas próximas ao motorista", en: "Map with repair shops near the driver" }}
        label={{ pt: "Busca de oficinas próximas em tempo real", en: "Real-time nearby repair shop search" }}
        rotate="-1deg"
      />
    </div>
  );
}

/* ═══════════════════════════════════════════
   SEÇÕES NARRATIVAS (JSX)
   ═══════════════════════════════════════════ */

function useSectionsData(lang: "pt" | "en") {
  const t = (v: Bilingual) => tr(lang, v);

  return [
    {
      title: { pt: "Contexto e Escopo", en: "Context and Scope" },
      children: (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
            <div>
              <p>
                {t({
                  pt: "O Ucopiloto nasceu para ajudar o motorista a encontrar uma oficina de confiança, agendar um serviço e acompanhar tudo sem depender de ligações e planilhas. A proposta da Click Software House era digitalizar essa jornada de ponta a ponta.",
                  en: "Ucopiloto was created to help drivers find a trustworthy repair shop, book a service and track everything without relying on phone calls and spreadsheets. Click Software House's proposal was to digitize that journey end to end.",
                })}
              </p>

              <div className="mt-6 rounded-2xl bg-white/[0.025] border border-white/[0.06] p-6">
                <h3 className="text-sm font-semibold text-white mb-3">
                  {t({ pt: "O que precisava funcionar desde o dia 1", en: "What needed to work from day one" })}
                </h3>
                <ul className="space-y-2">
                  {[
                    { pt: "Agendar serviços automotivos com poucos toques, do lado do motorista", en: "Booking automotive services in a few taps, from the driver's side" },
                    { pt: "Gerenciar demanda, orçamentos e histórico de veículos, do lado da oficina", en: "Managing demand, quotes and vehicle history, from the repair shop's side" },
                    { pt: "Manter os três produtos (app, web e admin) sempre em sincronia", en: "Keeping all three products (app, web and admin) always in sync" },
                  ].map((item) => (
                    <li key={item.pt} className="flex items-start gap-3 text-sm text-zinc-300">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <PosterShot />
          </div>
        </>
      ),
    },
    {
      title: { pt: "Construção do Produto", en: "Product Construction" },
      children: (
        <>
          <p>
            {t({
              pt: "Como único engenheiro no projeto, atuei em todas as frentes: modelagem de dados, APIs, aplicativo mobile, painel web, admin e infraestrutura. Tratei agendamento e orçamento como o núcleo transacional do sistema, a parte que não podia falhar, e só depois expandi para histórico de veículos e notificações.",
              en: "As the only engineer on the project, I worked on every front: data modeling, APIs, the mobile app, the web panel, admin and infrastructure. I treated booking and quoting as the system's transactional core, the part that couldn't fail, and only then expanded into vehicle history and notifications.",
            })}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                title: "API",
                desc: { pt: "Regras de agendamento, orçamento e histórico de veículos.", en: "Booking, quoting and vehicle history rules." },
              },
              {
                title: "Web + Admin (Next.js)",
                desc: { pt: "Gestão operacional das oficinas e visão consolidada do negócio.", en: "Operational management for repair shops and a consolidated business view." },
              },
              {
                title: "Mobile (React Native)",
                desc: { pt: "Experiência do motorista, do agendamento ao acompanhamento.", en: "The driver's experience, from booking to tracking." },
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl bg-white/[0.025] border border-white/[0.06] p-5">
                <h3 className="text-sm font-semibold text-white">{card.title}</h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{t(card.desc)}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[13px] uppercase tracking-[0.2em] text-zinc-400">
                {t({ pt: "Do rascunho ao produto", en: "From sketch to product" })}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
              <div className="mx-auto w-full max-w-[240px]">
                <LowFiWireframe />
                <p className="mt-3 text-center text-xs text-zinc-400">
                  {t({ pt: "Protótipo de baixa fidelidade da tela de agendamento", en: "Low-fidelity prototype of the booking screen" })}
                </p>
              </div>
              <PhoneShot />
            </div>
          </div>
        </>
      ),
    },
    {
      title: { pt: "Arquitetura e Infraestrutura", en: "Architecture and Infrastructure" },
      children: (
        <>
          <p>
            {t({
              pt: "Sem uma equipe de infraestrutura, a arquitetura precisava deixar qualquer parte do sistema falhar, reiniciar e voltar sozinha. Cada serviço roda isolado em seu próprio container, com contratos de API estáveis entre app, painel web e admin.",
              en: "Without an infrastructure team, the architecture had to let any part of the system fail, restart and come back on its own. Each service runs isolated in its own container, with stable API contracts across app, web panel and admin.",
            })}
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                title: { pt: "Domínio isolado por módulo", en: "Domain isolated by module" },
                desc: { pt: "NestJS organiza a API em módulos (agendamento, orçamento, veículos, notificações), cada um com suas próprias regras e testabilidade.", en: "NestJS organizes the API into modules (booking, quoting, vehicles, notifications), each with its own rules and testability." },
              },
              {
                title: { pt: "Dados consistentes e tipados", en: "Consistent, typed data" },
                desc: { pt: "PostgreSQL com modelagem relacional para agendamentos e orçamentos, acessado via Prisma para reduzir erros de tipo em produção.", en: "PostgreSQL with relational modeling for bookings and quotes, accessed via Prisma to reduce type errors in production." },
              },
              {
                title: { pt: "Containers que se recuperam sozinhos", en: "Self-healing containers" },
                desc: { pt: "Cada serviço roda em container próprio no Docker, com restart policy e healthcheck: uma falha não derruba o sistema inteiro.", en: "Each service runs in its own Docker container, with a restart policy and healthcheck: one failure doesn't bring down the whole system." },
              },
              {
                title: { pt: "Deploy sem parada perceptível", en: "Deploys with no noticeable downtime" },
                desc: { pt: "Imagens versionadas e deploy automatizado permitem atualizar a API em produção sem interromper agendamentos em andamento.", en: "Versioned images and automated deploys let the API be updated in production without interrupting in-progress bookings." },
              },
              {
                title: { pt: "Contrato único de API", en: "Single API contract" },
                desc: { pt: "App mobile, painel web e admin consomem a mesma API REST, eliminando divergência de regras de negócio entre plataformas.", en: "The mobile app, web panel and admin all consume the same REST API, eliminating business-rule drift between platforms." },
              },
              {
                title: { pt: "Backups e jobs assíncronos", en: "Backups and async jobs" },
                desc: { pt: "Rotinas de backup e tarefas de notificação rodam como jobs separados da API, sem competir por recursos com requisições em tempo real.", en: "Backup routines and notification tasks run as jobs separate from the API, without competing for resources with real-time requests." },
              },
            ].map((card) => (
              <div
                key={card.title.pt}
                className="group rounded-2xl bg-white/[0.025] border border-white/[0.06] p-5 hover:border-violet-500/25 hover:bg-violet-500/[0.03] transition-all duration-300"
              >
                <h3 className="text-sm font-semibold text-white">{t(card.title)}</h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{t(card.desc)}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6 overflow-x-auto">
            <ArchitectureDiagram lang={lang} />
          </div>

          <div className="mt-6 rounded-2xl bg-violet-500/[0.06] border border-violet-500/20 p-6">
            <p className="text-sm text-violet-100 leading-relaxed">
              {lang === "pt" ? (
                <>
                  Toda a stack foi escolhida para que <span className="font-semibold text-violet-50">um único
                  engenheiro</span> conseguisse manter API, banco, jobs e observabilidade em produção, todos
                  containerizados e isolados entre si, com <span className="font-semibold text-violet-50">99,9%
                  de uptime</span>, mesmo sem uma equipe de infraestrutura dedicada.
                </>
              ) : (
                <>
                  The whole stack was chosen so that <span className="font-semibold text-violet-50">a single
                  engineer</span> could keep the API, database, jobs and observability in production, all
                  containerized and isolated from each other, at <span className="font-semibold text-violet-50">99.9%
                  uptime</span>, even without a dedicated infrastructure team.
                </>
              )}
            </p>
          </div>
        </>
      ),
    },
    {
      title: { pt: "Execução e Integração", en: "Execution and Integration" },
      children: (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 items-center">
            <OnboardingShot />
            <div>
              <p>
                {t({
                  pt: "A execução cobriu o fluxo completo: cadastro de motoristas e oficinas, agendamento, orçamento, acompanhamento do serviço e histórico. O app mobile, o painel web e o admin conversavam sempre com a mesma API.",
                  en: "Execution covered the full flow: driver and repair shop onboarding, booking, quoting, service tracking and history. The mobile app, web panel and admin always talked to the same API.",
                })}
              </p>

              <div className="mt-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6">
                <h3 className="text-sm font-semibold text-white mb-3">
                  {t({ pt: "Princípios de implementação", en: "Implementation principles" })}
                </h3>
                <ul className="grid grid-cols-1 gap-3">
                  {[
                    { pt: "Um único contrato de API para app, web e admin", en: "A single API contract for app, web and admin" },
                    { pt: "Validações de agendamento centralizadas no backend", en: "Booking validations centralized in the backend" },
                    { pt: "Componentização para reduzir retrabalho entre telas", en: "Componentization to reduce rework across screens" },
                    { pt: "Monitoramento básico desde o primeiro deploy", en: "Basic monitoring from the very first deploy" },
                  ].map((item) => (
                    <li key={item.pt} className="flex items-start gap-3 text-sm text-zinc-300">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[13px] uppercase tracking-[0.2em] text-zinc-400">
                {t({ pt: "Telas reais em produção", en: "Real screens in production" })}
              </span>
            </div>
            <ProductGallery />
          </div>
        </>
      ),
    },
    {
      title: { pt: "Deploy e Operação", en: "Deploy and Operations" },
      children: (
        <>
          <p>
            {t({
              pt: "Como responsável único por DevOps, containerizei toda a aplicação com Docker: API, banco de dados, jobs assíncronos e reverse proxy rodam como serviços independentes, cada um com sua política de restart e healthcheck. Os ambientes ficam reprodutíveis, e deploys e rollbacks não dependem de acesso manual ao servidor.",
              en: "As the sole DevOps owner, I containerized the whole application with Docker: the API, database, background jobs and reverse proxy run as independent services, each with its own restart policy and healthcheck. Environments are reproducible, and deploys and rollbacks don't depend on manual server access.",
            })}
          </p>
          <p>{t({ pt: "A operação solo exigiu disciplina em:", en: "Solo operation required discipline around:" })}</p>
          <ul className="space-y-2 ml-1">
            {[
              { pt: "Automação de deploy para reduzir erro humano e permitir rollback em minutos", en: "Deploy automation to reduce human error and allow rollback in minutes" },
              { pt: "Healthcheck e restart automático por container, isolando falhas por serviço", en: "Per-container healthcheck and automatic restart, isolating failures by service" },
              { pt: "Observabilidade mínima viável desde o início: logs estruturados e alertas básicos", en: "Minimum viable observability from the start: structured logs and basic alerting" },
              { pt: "Rotinas de backup do PostgreSQL testadas e agendadas como jobs próprios", en: "PostgreSQL backup routines tested and scheduled as their own jobs" },
              { pt: "Documentação enxuta para acelerar decisões futuras sem depender de memória", en: "Lean documentation to speed up future decisions without relying on memory" },
            ].map((item) => (
              <li key={item.pt} className="flex items-start gap-3">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                {t(item)}
              </li>
            ))}
          </ul>
          <p>
            {t({
              pt: "O resultado foi 99,9% de uptime sem uma equipe de infraestrutura dedicada, graças ao isolamento entre serviços e à automação.",
              en: "The result was 99.9% uptime without a dedicated infrastructure team, thanks to service isolation and automation.",
            })}
          </p>
        </>
      ),
    },
    {
      title: { pt: "Segurança, Observabilidade e Decisões Técnicas", en: "Security, Observability and Technical Decisions" },
      children: (
        <>
          <p>
            {t({
              pt: "Mesmo com um único engenheiro na manutenção, o Ucopiloto segue as práticas de segurança e observabilidade esperadas de um sistema em produção.",
              en: "Even with a single engineer maintaining it, Ucopiloto follows the security and observability practices expected of a production system.",
            })}
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: { pt: "Segurança", en: "Security" },
                items: [
                  { pt: "Autenticação por token (JWT) e contratos de API tipados (TypeScript), eliminando classes inteiras de bug", en: "Token auth (JWT) and typed API contracts (TypeScript), eliminating whole classes of bugs" },
                  { pt: "Rate limiting e validação de entrada na borda da API", en: "Rate limiting and input validation at the API edge" },
                  { pt: "Segredos por ambiente e TLS; cada serviço isolado em seu container", en: "Secrets per environment and TLS; each service isolated in its container" },
                ],
              },
              {
                label: { pt: "Observabilidade", en: "Observability" },
                items: [
                  { pt: "Healthcheck e restart policy por container, com recuperação sem intervenção manual", en: "Per-container healthcheck and restart policy, recovering with no manual intervention" },
                  { pt: "Logs estruturados, métricas no Grafana e monitoramento de uptime", en: "Structured logs, metrics in Grafana and uptime monitoring" },
                  { pt: "Jobs assíncronos (backup, notificação) separados da API, sem competir por recursos em tempo real", en: "Async jobs (backup, notification) separate from the API, not competing for real-time resources" },
                ],
              },
              {
                label: { pt: "Decisões e trade-offs", en: "Decisions and trade-offs" },
                items: [
                  { pt: "Monólito modular em NestJS em vez de microsserviços: um engenheiro mantém tudo, com domínio isolado por módulo", en: "Modular monolith in NestJS instead of microservices: one engineer keeps it all, with domain isolated per module" },
                  { pt: "Prisma para reduzir erros de tipo em produção, abrindo mão de SQL manual, mais performático porém mais arriscado", en: "Prisma to reduce type errors in production, giving up hand-written SQL, which is faster but riskier" },
                  { pt: "Deploy versionado sem downtime perceptível, em vez da simplicidade de um deploy manual", en: "Versioned deploys with no noticeable downtime, instead of the simplicity of a manual deploy" },
                ],
              },
            ].map((col) => (
              <div key={col.label.pt} className="rounded-2xl bg-white/[0.025] border border-white/[0.06] p-5">
                <h3 className="text-sm font-semibold text-white mb-3">{t(col.label)}</h3>
                <ul className="space-y-2">
                  {col.items.map((it) => (
                    <li key={it.pt} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                      {t(it)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      ),
    },
    {
      title: { pt: "Impacto do Projeto", en: "Project Impact" },
      kind: "impact" as const,
      children: (
        <>
          <p>
            {t({
              pt: "O Ucopiloto chegou ao lançamento comercial com mais de 200 usuários ativos, 99,9% de uptime e uma redução de 35% no tempo de agendamento em relação ao processo manual anterior.",
              en: "Ucopiloto reached commercial launch with over 200 active users, 99.9% uptime and a 35% reduction in scheduling time compared to the previous manual process.",
            })}
          </p>

          <div className="mt-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6">
            <p className="text-sm text-zinc-300 leading-relaxed">
              {t({
                pt: "O projeto também mostrou que um único engenheiro, com as escolhas certas de arquitetura, consegue manter um produto multiplataforma estável em produção.",
                en: "The project also showed that a single engineer, with the right architectural choices, can keep a multi-platform product stable in production.",
              })}
            </p>
          </div>
        </>
      ),
    },
    {
      title: { pt: "Trade-offs e o que eu faria diferente", en: "Trade-offs and what I'd do differently" },
      children: (
        <>
          <div className="rounded-2xl bg-white/[0.025] border border-white/[0.06] p-6">
            <h3 className="text-sm font-semibold text-white mb-3">
              {t({ pt: "O que optei por não fazer", en: "What I chose not to build" })}
            </h3>
            <ul className="space-y-2">
              {[
                { pt: "Kubernetes: com DevOps solo e um único ambiente de produção, o Docker Compose com deploy simples entregava a mesma confiabilidade com muito menos para operar sozinho.", en: "Kubernetes: with solo DevOps and a single production environment, Docker Compose with a simple deploy delivered the same reliability with far less to operate alone." },
                { pt: "Dashboard de analytics próprio: usei o Grafana sobre as métricas já coletadas, sem construir uma tela de admin dedicada, para manter o escopo fechado nos 5 meses até o lançamento.", en: "A custom analytics dashboard: I used Grafana over the metrics already collected, without building a dedicated admin screen, to keep the scope tight for the 5 months until launch." },
              ].map((item) => (
                <li key={item.pt} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                  {t(item)}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6">
            <h3 className="text-sm font-semibold text-white mb-3">
              {t({ pt: "O que eu faria diferente hoje", en: "What I'd do differently today" })}
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {t({
                pt: "Faria testes E2E automatizados antes do primeiro release em produção. O prazo de 5 meses e a operação solo empurraram a cobertura de testes para depois do lançamento. Funcionou, mas deixou a primeira fase mais dependente de testes manuais do que eu gostaria.",
                en: "I'd have automated E2E tests before the first production release. The 5-month timeline and solo operation pushed test coverage to after launch. It worked, but left the first phase more dependent on manual testing than I'd like.",
              })}
            </p>
          </div>
        </>
      ),
    },
  ];
}

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */

export default function UcopilotoCasePage() {
  const { lang } = useLanguage();
  const sectionsData = useSectionsData(lang);

  return (
    <div className="min-h-screen font-sans relative isolate">
      <SketchDefs />
      <div className="relative z-10">
        <StandardSiteHeader />

        {/* ── HERO ── */}
        <CaseHero {...heroData} />

        {/* ── FOTO DE DESTAQUE ── */}
        <ShowcaseHero />

        {/* ── CONTEÚDO ── */}
        <CaseContent
          summary={summaryData}
          sections={sectionsData}
          challenges={challengesData}
          kpis={kpisData}
          stack={facts.stack}
        />

        {/* ── CTA ── */}
        <CaseCTA />

        <SiteFooter />
      </div>
    </div>
  );
}
