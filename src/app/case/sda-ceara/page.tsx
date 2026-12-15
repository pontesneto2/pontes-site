"use client";

import ClickableImage from "@/components/case/ClickableImage";
import CaseHero from "@/components/case/CaseHero";
import CaseContent from "@/components/case/CaseContent";
import DiagramScroll from "@/components/case/DiagramScroll";
import CaseCTA from "@/components/case/CaseCTA";
import StandardSiteHeader from "@/components/StandardSiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getCaseStudy } from "@/lib/case-studies";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";

/* ═══════════════════════════════════════════
   DADOS DO ESTUDO DE CASO: SDA Ceará
   ═══════════════════════════════════════════ */

const facts = getCaseStudy("sda-ceara");

const heroData = {
  title: {
    pt: "SDA Ceará: Modernizando a Gestão Agrária do Estado",
    en: "SDA Ceará: Modernizing the State's Agrarian Management",
  },
  subtitle: {
    pt: "App + Sistema Web/Admin para a Secretaria do Desenvolvimento Agrário",
    en: "App + Web/Admin System for the State Agrarian Development Secretariat",
  },
  description: facts.description,
  metrics: facts.metrics,
};

const summaryData: Array<{ label: Bilingual; value: Bilingual }> = [
  { label: { pt: "Tipo de projeto", en: "Project type" }, value: { pt: "App Mobile + Web/Admin", en: "Mobile App + Web/Admin" } },
  { label: { pt: "Papel exercido", en: "Role" }, value: { pt: "Analista de Sistemas / Mobile", en: "Systems Analyst / Mobile" } },
  facts.owner,
  { label: { pt: "Plataformas", en: "Platforms" }, value: { pt: "iOS + Android + Web", en: "iOS + Android + Web" } },
  { label: { pt: "Status", en: "Status" }, value: { pt: "Em produção", en: "In production" } },
  { label: { pt: "Duração", en: "Duration" }, value: { pt: "1,8 anos", en: "1.8 years" } },
];

const challengesData = {
  title: { pt: "Principais Desafios Enfrentados", en: "Key Challenges Faced" },
  intro: {
    pt: "O SDA Ceará já estava em produção, em uso pelos servidores, quando entrei no projeto. O trabalho foi evoluir um sistema ativo sem interromper a operação do Estado.",
    en: "SDA Ceará was already in production, in daily use by government staff, when I joined the project. The job was to evolve a live system without interrupting the State's operation.",
  },
  items: [
    {
      pt: "Migrar backend e frontend por módulos, sem downtime, com 1.000+ usuários ativos",
      en: "Migrating backend and frontend module by module, with zero downtime, serving 1,000+ active users",
    },
    {
      pt: "Sustentar 300+ logins simultâneos com estabilidade em infraestrutura orquestrada",
      en: "Sustaining 300+ concurrent logins with stability on orchestrated infrastructure",
    },
    {
      pt: "Unificar sistemas historicamente isolados (IDA, Questionário, MAPP, Ceará Sem Fome) em um único app",
      en: "Unifying historically siloed systems (IDA, Survey, MAPP, Ceará Sem Fome) into a single app",
    },
  ] as Bilingual[],
};

const kpisData: Array<{ text: Bilingual }> = [
  { text: { pt: "Backend e frontend migrados por módulos, sem parar a operação", en: "Backend and frontend migrated module by module, without stopping operations" } },
  { text: { pt: "Orquestração de containers com Kubernetes e escala automática por CPU e memória", en: "Container orchestration with Kubernetes and autoscaling by CPU and memory" } },
  { text: { pt: "Observabilidade com Prometheus, Grafana e alertas de incidentes", en: "Observability with Prometheus, Grafana and incident alerts" } },
  { text: { pt: "PostgreSQL com réplica de leitura para relatórios e backups", en: "PostgreSQL with a read replica for reports and backups" } },
];

/* ═══════════════════════════════════════════
   ILUSTRAÇÃO: ARQUITETURA
   ═══════════════════════════════════════════ */

function ArchitectureDiagram({ lang }: { lang: "pt" | "en" }) {
  const t = (v: Bilingual) => tr(lang, v);
  return (
    <DiagramScroll>
    <svg viewBox="0 0 800 480" className="w-full h-auto" role="img" aria-label={tr(lang, { pt: "Diagrama detalhado da arquitetura do SDA Ceará", en: "Detailed SDA Ceará architecture diagram" })}>
      <defs>
        <marker id="sda-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#8b5cf6" />
        </marker>
        <marker id="sda-arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#71717a" />
        </marker>
      </defs>

      {/* CI/CD pipeline */}
      <rect x="430" y="8" width="340" height="42" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="600" y="26" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "CI/CD: build de imagem Docker", en: "CI/CD: Docker image build" })}
      </text>
      <text x="600" y="40" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Push no registry e rollout gradual no cluster", en: "Registry push and gradual cluster rollout" })}
      </text>
      <line x1="600" y1="50" x2="600" y2="74" stroke="#71717a" strokeWidth="1.4" strokeDasharray="3 3" markerEnd="url(#sda-arrow-dim)" />

      {/* Client */}
      <rect x="8" y="112" width="150" height="56" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="83" y="134" textAnchor="middle" fontSize="11" fill="#e4e4e7" fontWeight="600">React Native + Web</text>
      <text x="83" y="150" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Servidores em todo o Ceará", en: "Staff across all of Ceará" })}
      </text>

      <line x1="158" y1="140" x2="192" y2="140" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#sda-arrow)" />

      {/* Ingress / Load balancer (outside cluster) */}
      <rect x="198" y="118" width="130" height="44" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="263" y="136" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Load Balancer", en: "Load Balancer" })}
      </text>
      <text x="263" y="150" textAnchor="middle" fontSize="9" fill="#a1a1aa">TLS</text>

      <line x1="328" y1="140" x2="358" y2="140" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#sda-arrow)" />

      {/* Kubernetes boundary */}
      <rect x="356" y="76" width="436" height="374" rx="16" fill="none" stroke="rgba(139,92,246,0.35)" strokeDasharray="5 5" />
      <text x="372" y="70" fontSize="9.5" fill="#a78bfa" letterSpacing="0.08em">KUBERNETES CLUSTER</text>

      {/* Ingress controller inside cluster */}
      <rect x="372" y="112" width="150" height="46" rx="10" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.45)" />
      <text x="447" y="132" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Ingress Controller", en: "Ingress Controller" })}
      </text>
      <text x="447" y="146" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Roteia por módulo/domínio", en: "Routes per module/domain" })}
      </text>

      <line x1="447" y1="158" x2="447" y2="182" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#sda-arrow)" />

      {/* Service replicas row */}
      {[
        {
          x: 372,
          title: "IDA · .NET",
          sub: t({ pt: "3 réplicas · HPA 2–6", en: "3 replicas · HPA 2–6" }),
        },
        {
          x: 508,
          title: t({ pt: "Atividades / MAPP · C#", en: "Activities / MAPP · C#" }),
          sub: t({ pt: "2 réplicas · HPA 2–4", en: "2 replicas · HPA 2–4" }),
        },
        {
          x: 644,
          title: t({ pt: "Questionário · PHP", en: "Survey · PHP" }),
          sub: t({ pt: "2 réplicas (legado)", en: "2 replicas (legacy)" }),
        },
      ].map((svc) => (
        <g key={svc.title}>
          {/* stacked "replica" shadow rects to convey horizontal scaling */}
          <rect x={svc.x + 6} y="196" width="120" height="60" rx="9" fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.2)" />
          <rect x={svc.x + 3} y="192" width="120" height="60" rx="9" fill="rgba(139,92,246,0.07)" stroke="rgba(139,92,246,0.28)" />
          <rect x={svc.x} y="188" width="120" height="60" rx="9" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.45)" />
          <text x={svc.x + 60} y="210" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">
            {svc.title}
          </text>
          <text x={svc.x + 60} y="226" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
            {svc.sub}
          </text>
        </g>
      ))}

      <text x="588" y="278" fontSize="9" fill="#a1a1aa">
        {t({ pt: "HPA ajusta réplicas por CPU/memória", en: "HPA scales replicas by CPU/memory" })}
      </text>

      <line x1="574" y1="248" x2="574" y2="300" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#sda-arrow)" />

      {/* Database tier */}
      <rect x="450" y="300" width="140" height="56" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="520" y="322" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "PostgreSQL primário", en: "PostgreSQL primary" })}
      </text>
      <text x="520" y="337" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Leitura e escrita", en: "Read and write" })}
      </text>

      <line x1="590" y1="328" x2="618" y2="328" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#sda-arrow)" />

      <rect x="624" y="300" width="140" height="56" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="694" y="322" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "PostgreSQL réplica", en: "PostgreSQL replica" })}
      </text>
      <text x="694" y="337" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Réplica de leitura e backups", en: "Read replica and backups" })}
      </text>

      {/* Observability tier */}
      <line x1="410" y1="258" x2="410" y2="382" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#sda-arrow-dim)" />

      <rect x="372" y="386" width="130" height="52" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="437" y="406" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">Prometheus</text>
      <text x="437" y="420" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Coleta métricas dos pods", en: "Scrapes pod metrics" })}
      </text>

      <line x1="502" y1="412" x2="514" y2="412" stroke="#71717a" strokeWidth="1.2" markerEnd="url(#sda-arrow-dim)" />

      <rect x="518" y="386" width="122" height="52" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="579" y="406" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">Grafana</text>
      <text x="579" y="420" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Dashboards operacionais", en: "Operational dashboards" })}
      </text>

      <line x1="640" y1="412" x2="652" y2="412" stroke="#71717a" strokeWidth="1.2" markerEnd="url(#sda-arrow-dim)" />

      <rect x="656" y="386" width="130" height="52" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="721" y="406" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">Alertmanager</text>
      <text x="721" y="420" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Alertas de incidentes", en: "Incident alerts" })}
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
          src="/images/capa-sda-app-v2.png"
          alt={{ pt: "Aplicativo SDA Ceará em uso", en: "SDA Ceará app in use" }}
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            {t({ pt: "SDA Ceará · app mobile", en: "SDA Ceará · mobile app" })}
          </span>
        </div>
      </div>
    </div>
  );
}

function PhoneShot({
  src,
  alt,
  caption,
  rotate,
  fictionalData,
}: {
  src: string;
  alt: string | Bilingual;
  caption: Bilingual;
  rotate: string;
  fictionalData?: boolean;
}) {
  const { lang } = useLanguage();
  return (
    <div className="relative w-full max-w-[220px] mx-auto" style={{ transform: `rotate(${rotate})` }}>
      <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
        <ClickableImage src={src} alt={alt} sizes="220px" aspectRatio="591/1280" />
        {fictionalData && (
          <span className="absolute top-1.5 right-1.5 z-10 rounded bg-black/60 backdrop-blur-sm px-1.5 py-[2px] text-[8px] font-medium uppercase tracking-wide text-amber-300/90 leading-none">
            {tr(lang, { pt: "Dados fictícios", en: "Sample data" })}
          </span>
        )}
      </div>
      <p className="mt-3 text-center text-xs text-zinc-400">{tr(lang, caption)}</p>
    </div>
  );
}

function PhoneGallery({
  items,
}: {
  items: Array<{ src: string; alt: string | Bilingual; caption: Bilingual; rotate: string; fictionalData?: boolean }>;
}) {
  return (
    <div
      className={`grid gap-6 ${
        items.length >= 3
          ? "grid-cols-2 sm:grid-cols-3 max-sm:[&>*:last-child:nth-child(odd)]:col-span-2 max-sm:[&>*:last-child:nth-child(odd)]:mx-auto max-sm:[&>*:last-child:nth-child(odd)]:w-[calc(50%-0.75rem)]" : "grid-cols-1 sm:grid-cols-2"
      }`}
    >
      {items.map((item) => (
        <PhoneShot key={item.src} {...item} />
      ))}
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
                  pt: "O SDA Ceará é o aplicativo oficial da Secretaria do Desenvolvimento Agrário do Governo do Ceará, usado por servidores para acompanhar indicadores de demandas e ações (sistema IDA), abrir e controlar chamados técnicos, gerenciar agenda e mensagens, e responder questionários. O app também dá visibilidade a programas vinculados, como o Ceará Sem Fome e o Projeto São José.",
                  en: "SDA Ceará is the official app of the Government of Ceará's State Agrarian Development Secretariat, used by staff to track demand and action indicators (the IDA system), open and manage technical tickets, handle agenda and messaging, and answer surveys. The app also surfaces linked programs, such as Ceará Sem Fome and Projeto São José.",
                })}
              </p>

              <div className="mt-6 rounded-2xl bg-white/[0.025] border border-white/[0.06] p-6">
                <h3 className="text-sm font-semibold text-white mb-3">
                  {t({ pt: "Módulos centralizados no app", en: "Modules centralized in the app" })}
                </h3>
                <ul className="space-y-2">
                  {[
                    { pt: "Indicadores de Demandas e Ações (IDA), com relatórios e dashboard", en: "Demand and Action Indicators (IDA), with reports and dashboard" },
                    { pt: "Chamados técnicos e burocráticos via Sistema de Atividades", en: "Technical and bureaucratic tickets via the Activity System" },
                    { pt: "Agenda, mensageria com histórico e questionários (SDA)", en: "Agenda, messaging with history, and surveys (SDA)" },
                    { pt: "Filtros cruzados por entidade, projeto, ano e município", en: "Cross filters by entity, project, year and municipality" },
                  ].map((item) => (
                    <li key={item.pt} className="flex items-start gap-3 text-sm text-zinc-300">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <PhoneGallery
              items={[
                {
                  src: "/images/01-inicio.png",
                  alt: { pt: "Tela inicial do app SDA Ceará com atalhos para Mensagem, Atividades, Sistemas e Questionário", en: "SDA Ceará app home screen with shortcuts to Messages, Activities, Systems and Survey" },
                  caption: { pt: "Início: acesso unificado a mensagens, atividades, sistemas e questionários", en: "Home: unified access to messages, activities, systems and surveys" },
                  rotate: "2deg",
                  fictionalData: true,
                },
                {
                  src: "/images/03-ceara-sem-fome.png",
                  alt: { pt: "Filtro do módulo Ceará Sem Fome x Projetos, com lista de beneficiários", en: "Ceará Sem Fome x Projects module filter, with a list of beneficiaries" },
                  caption: { pt: "Cruzamento de dados: Ceará Sem Fome x Projetos, por região, sexo e CadÚnico", en: "Cross-referencing data: Ceará Sem Fome x Projects, by region, gender and CadÚnico" },
                  rotate: "-2deg",
                  fictionalData: true,
                },
              ]}
            />
          </div>
        </>
      ),
    },
    {
      title: { pt: "Migração e Modernização por Módulos", en: "Module-by-Module Migration and Modernization" },
      children: (
        <>
          <p>
            {t({
              pt: "Como Analista de Sistemas responsável pela evolução do produto, conduzi a migração do backend e frontend por módulos: cada tela do app foi reescrita e validada sem interromper o uso pelos servidores da Secretaria, que já dependiam do sistema no dia a dia.",
              en: "As the Systems Analyst responsible for the product's evolution, I led the backend and frontend migration module by module: each screen was rewritten and validated without interrupting use by the Secretariat's staff, who already depended on the system daily.",
            })}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                title: { pt: "API (.NET / C# / PHP)", en: "API (.NET / C# / PHP)" },
                desc: { pt: "Regras de negócio dos indicadores, chamados e questionários.", en: "Business rules for indicators, tickets and surveys." },
              },
              {
                title: { pt: "Filtros e relatórios", en: "Filters and reports" },
                desc: { pt: "Consultas cruzadas por entidade, projeto, ano e município.", en: "Cross queries by entity, project, year and municipality." },
              },
              {
                title: { pt: "Mobile (React Native)", en: "Mobile (React Native)" },
                desc: { pt: "Experiência unificada dos servidores em campo e escritório.", en: "Unified experience for field and office staff." },
              },
            ].map((card) => (
              <div key={card.title.pt} className="rounded-2xl bg-white/[0.025] border border-white/[0.06] p-5">
                <h3 className="text-sm font-semibold text-white">{t(card.title)}</h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{t(card.desc)}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[13px] uppercase tracking-[0.2em] text-zinc-400">
                {t({ pt: "Módulo migrado em produção", en: "Module migrated in production" })}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {t({
                    pt: "O módulo \"Sistemas\" foi reconstruído com filtros dinâmicos por entidade, projeto, ano e município, permitindo que servidores cruzem dados de diferentes iniciativas agrárias sem depender de planilhas externas.",
                    en: "The \"Sistemas\" module was rebuilt with dynamic filters by entity, project, year and municipality, letting staff cross-reference data from different agrarian initiatives without relying on external spreadsheets.",
                  })}
                </p>
              </div>
              <PhoneGallery
                items={[
                  {
                    src: "/images/04-filtro-por-projeto.png",
                    alt: { pt: "Filtro dinâmico por Entidade, Projeto, Ano e Município no módulo Sistemas", en: "Dynamic filter by Entity, Project, Year and Municipality in the Systems module" },
                    caption: { pt: "Módulo Sistemas: filtro dinâmico por entidade, projeto, ano e município", en: "Sistemas module: dynamic filter by entity, project, year and municipality" },
                    rotate: "-2deg",
                  },
                  {
                    src: "/images/07-cadastro-beneficiario.png",
                    alt: { pt: "Cadastro de beneficiário em etapas, com validação de CPF e NIS/CadÚnico", en: "Multi-step beneficiary registration, with CPF and NIS/CadÚnico validation" },
                    caption: { pt: "Cadastro de beneficiário: formulário em etapas, com validação e rascunho automático", en: "Beneficiary registration: multi-step form with validation and autosave" },
                    rotate: "2deg",
                    fictionalData: true,
                  },
                ]}
              />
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
              pt: "O SDA Ceará é usado por servidores de uma Secretaria de Estado, com picos de acesso nos períodos de prestação de contas e de acompanhamento de projetos nos municípios cearenses. A arquitetura foi desenhada para escalar horizontalmente, tolerar falhas de instância e permitir deploys frequentes sem indisponibilidade perceptível.",
              en: "SDA Ceará is used by staff across an entire State Secretariat, with access spikes during accountability periods and project tracking in Ceará's municipalities. The architecture was designed to scale horizontally, tolerate instance failures and allow frequent deploys without noticeable downtime.",
            })}
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                title: { pt: "Containers imutáveis", en: "Immutable containers" },
                desc: { pt: "Cada módulo (.NET, C# e PHP legado) empacotado em imagens Docker versionadas, com builds reprodutíveis independentes da máquina do desenvolvedor.", en: "Each module (.NET, C# and legacy PHP) packaged into versioned Docker images, with reproducible builds independent of the developer's machine." },
              },
              {
                title: { pt: "Orquestração e auto-scaling", en: "Orchestration and auto-scaling" },
                desc: { pt: "Kubernetes com múltiplas réplicas por serviço e Horizontal Pod Autoscaler ajustando capacidade conforme CPU/memória nos picos de acesso estadual.", en: "Kubernetes with multiple replicas per service and a Horizontal Pod Autoscaler adjusting capacity by CPU/memory during statewide access spikes." },
              },
              {
                title: { pt: "Resiliência de dados", en: "Data resilience" },
                desc: { pt: "PostgreSQL primário com réplica de leitura, isolando relatórios pesados da carga transacional e servindo de base para backups.", en: "Primary PostgreSQL with a read replica, isolating heavy reporting load from transactional traffic and serving as a backup source." },
              },
              {
                title: { pt: "Rollout gradual", en: "Gradual rollout" },
                desc: { pt: "Pipeline de CI/CD publica novas versões dos módulos por rolling update, permitindo evoluir o sistema em produção sem parar o atendimento aos servidores.", en: "A CI/CD pipeline ships new module versions via rolling update, letting the system evolve in production without stopping service to staff." },
              },
              {
                title: { pt: "Observabilidade de ponta a ponta", en: "End-to-end observability" },
                desc: { pt: "Prometheus coleta métricas de cada pod, Grafana expõe dashboards operacionais e o Alertmanager dispara alertas antes que incidentes cheguem ao usuário final.", en: "Prometheus scrapes metrics from every pod, Grafana exposes operational dashboards, and Alertmanager fires alerts before incidents reach end users." },
              },
              {
                title: { pt: "Isolamento entre módulos", en: "Isolation between modules" },
                desc: { pt: "Cada domínio (IDA, Atividades/MAPP, Questionário) roda como serviço independente, permitindo escalar, atualizar ou reiniciar um módulo sem afetar os demais.", en: "Each domain (IDA, Activities/MAPP, Survey) runs as an independent service, so any module can scale, update or restart without affecting the others." },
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
                  O resultado é uma infraestrutura pensada para <span className="font-semibold text-violet-50">escala estadual</span>:
                  serviços com múltiplas réplicas atrás de um Ingress Controller, banco de dados com réplica de leitura,
                  e uma stack de observabilidade que dá visibilidade de produção antes que um problema afete
                  os servidores da Secretaria em qualquer município do Ceará.
                </>
              ) : (
                <>
                  The result is infrastructure built for <span className="font-semibold text-violet-50">statewide scale</span>:
                  multi-replica services behind an Ingress Controller, a database with a read replica,
                  and an observability stack that gives production visibility before an issue affects
                  Secretariat staff in any municipality of Ceará.
                </>
              )}
            </p>
          </div>
        </>
      ),
    },
    {
      title: { pt: "Integração de Múltiplos Módulos", en: "Integrating Multiple Modules" },
      children: (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <PhoneGallery
              items={[
                {
                  src: "/images/02-mapp.png",
                  alt: { pt: "Listagem do módulo MAPP: cadastro de projetos, dashboard, relatórios e mapa", en: "MAPP module listing: project registration, dashboard, reports and map" },
                  caption: { pt: "MAPP: sistema de acompanhamento com dashboard próprio", en: "MAPP: tracking system with its own dashboard" },
                  rotate: "1.5deg",
                },
                {
                  src: "/images/06-dashboard-mapp.png",
                  alt: { pt: "Dashboard MAPP com indicadores de projetos por região e status", en: "MAPP dashboard with project indicators by region and status" },
                  caption: { pt: "Dashboard MAPP: projetos por região e status, filtrados por ano", en: "MAPP Dashboard: projects by region and status, filtered by year" },
                  rotate: "-1.5deg",
                  fictionalData: true,
                },
                {
                  src: "/images/05-mensagens.png",
                  alt: { pt: "Lista de mensagens entre servidores, coordenação e beneficiários", en: "List of messages between staff, coordination and beneficiaries" },
                  caption: { pt: "Mensageria interna: histórico de conversas entre servidores e beneficiários", en: "Internal messaging: conversation history between staff and beneficiaries" },
                  rotate: "1deg",
                  fictionalData: true,
                },
              ]}
            />
            <div>
              <p>
                {t({
                  pt: "Além do IDA, o app integra o MAPP (Sistema de Acompanhamento) com seu próprio dashboard, o sistema de Questionários e a mensageria interna. Cada módulo mantém sua lógica de negócio própria, mas compartilha o mesmo shell de navegação e autenticação, reduzindo a curva de aprendizado para os servidores.",
                  en: "Besides IDA, the app integrates MAPP (the tracking system) with its own dashboard, the Survey system and internal messaging. Each module keeps its own business logic but shares the same navigation shell and authentication, reducing the learning curve for staff.",
                })}
              </p>

              <div className="mt-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6">
                <h3 className="text-sm font-semibold text-white mb-3">
                  {t({ pt: "Princípios de integração", en: "Integration principles" })}
                </h3>
                <ul className="grid grid-cols-1 gap-3">
                  {[
                    { pt: "Autenticação e navegação únicas para todos os módulos", en: "Single authentication and navigation across all modules" },
                    { pt: "Ingress único roteando cada domínio para seu serviço, sem acoplar módulos entre si", en: "A single ingress routes each domain to its own service, without coupling modules together" },
                    { pt: "Cada módulo migrado isoladamente, com rollback simples", en: "Each module migrated in isolation, with a simple rollback path" },
                    { pt: "Filtros e relatórios reutilizáveis entre módulos correlatos", en: "Reusable filters and reports across related modules" },
                    { pt: "Sem interrupção do uso por servidores durante a modernização", en: "No interruption to staff usage during modernization" },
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
        </>
      ),
    },
    {
      title: { pt: "Segurança, Observabilidade e Decisões Técnicas", en: "Security, Observability and Technical Decisions" },
      children: (
        <>
          <p>
            {t({
              pt: "Um sistema estadual, acessado por servidores em todo o Ceará, precisa de segurança e observabilidade desde a arquitetura. Estas são as camadas que protegem os dados e mostram o estado do sistema em produção.",
              en: "A statewide system, accessed by staff across all of Ceará, needs security and observability built into the architecture. These are the layers that protect the data and show the state of the system in production.",
            })}
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: { pt: "Segurança", en: "Security" },
                items: [
                  { pt: "Autenticação por token e acesso por perfil/setor da secretaria (RBAC)", en: "Token-based auth and access by secretariat role/sector (RBAC)" },
                  { pt: "TLS no ingress; segredos por ambiente, fora do código", en: "TLS at the ingress; secrets per environment, out of the code" },
                  { pt: "Dados administrativos sensíveis restritos por papel", en: "Sensitive administrative data restricted by role" },
                  { pt: "Isolamento de rede entre serviços dentro do cluster", en: "Network isolation between services inside the cluster" },
                ],
              },
              {
                label: { pt: "Observabilidade", en: "Observability" },
                items: [
                  { pt: "Prometheus coletando métricas de todos os pods", en: "Prometheus scraping metrics from all pods" },
                  { pt: "Grafana com dashboards operacionais em tempo real", en: "Grafana with real-time operational dashboards" },
                  { pt: "Alertmanager disparando alertas de incidente", en: "Alertmanager firing incident alerts" },
                  { pt: "Healthchecks + HPA reagindo a CPU/memória em picos estaduais", en: "Healthchecks + HPA reacting to CPU/memory during statewide spikes" },
                ],
              },
              {
                label: { pt: "Decisões e trade-offs", en: "Decisions and trade-offs" },
                items: [
                  { pt: "Refatoração incremental: serviços .NET novos convivendo com módulo PHP legado, em vez de reescrita big-bang", en: "Incremental refactor: new .NET services living alongside a legacy PHP module, instead of a big-bang rewrite" },
                  { pt: "Réplica de leitura do PostgreSQL para backups e relatórios sem pesar no primário", en: "PostgreSQL read replica for backups and reports without loading the primary" },
                  { pt: "Kubernetes + HPA pela imprevisibilidade do acesso estadual: elástico em vez de instância fixa superdimensionada", en: "Kubernetes + HPA for unpredictable statewide access: elastic instead of an oversized fixed instance" },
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
              pt: "O SDA Ceará sustenta mais de 1.000 usuários ativos e mais de 300 logins simultâneos de servidores em todo o Estado. O backend e o frontend foram migrados módulo por módulo ao longo de 1,8 anos, sem interromper o trabalho diário da Secretaria, e a infraestrutura em Kubernetes escala conforme o acesso cresce.",
              en: "SDA Ceará sustains over 1,000 active users and 300+ concurrent logins from staff across the State. The backend and frontend were migrated module by module over 1.8 years without interrupting the Secretariat's daily work, and the Kubernetes infrastructure scales as access grows.",
            })}
          </p>

          <div className="mt-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6">
            <p className="text-sm text-zinc-300 leading-relaxed">
              {t({
                pt: "Modernizar um sistema de governo em produção exigiu rigor técnico e disciplina de processo, porque cada módulo tinha que evoluir sem atrapalhar quem já dependia dele.",
                en: "Modernizing a government system in production took technical rigor and process discipline, because every module had to evolve without getting in the way of the people who already depended on it.",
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
                { pt: "Reescrever tudo de uma vez: com mais de 1.000 usuários dependendo do sistema legado todo dia, descartei essa opção. Migrar módulo por módulo levou mais tempo (1,8 anos), mas nunca interrompeu a operação da Secretaria.", en: "Rewriting everything at once: with over 1,000 users depending on the legacy system every day, I ruled this out. Migrating module by module took longer (1.8 years) but never interrupted the Secretariat's operations." },
                { pt: "Trocar o banco de dados durante a transição: mantive o PostgreSQL como fonte de verdade para não somar risco de dados a um projeto que já era arriscado.", en: "Swapping the database mid-transition: I kept PostgreSQL as the source of truth to avoid adding data risk to a project that was already risky." },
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
                pt: "Usaria feature flags desde o primeiro módulo migrado. Elas só entraram no meio do projeto. Separar deploy de release teria dado mais margem para testar cada módulo com um grupo pequeno de servidores antes de liberar para o Estado inteiro.",
                en: "I'd use feature flags from the first migrated module. They only came in partway through the project. Decoupling deploy from release would have given more room to test each module with a small group of staff before rolling it out to the whole State.",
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

export default function SdaCearaCasePage() {
  const { lang } = useLanguage();
  const sectionsData = useSectionsData(lang);

  return (
    <div className="min-h-screen font-sans relative isolate">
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
