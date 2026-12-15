"use client";

import { FileText } from "lucide-react";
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
   DADOS DO ESTUDO DE CASO: Sistema Escolar 2º CPM-CHMJ
   ═══════════════════════════════════════════ */

const facts = getCaseStudy("sistema-escolar-policia");

const heroData = {
  title: {
    pt: "2º CPM-CHMJ: Gestão Acadêmica em Nuvem para um Colégio da Polícia Militar",
    en: "2nd CPM-CHMJ: Cloud-Based Academic Management for a Military Police School",
  },
  subtitle: {
    pt: "Sistema COM3 + Portal Aluno Online (SEDUC) + Ambiente EAD",
    en: "COM3 System + Aluno Online Portal (SEDUC) + EAD Environment",
  },
  description: facts.description,
  metrics: facts.metrics,
};

const summaryData: Array<{ label: Bilingual; value: Bilingual }> = [
  { label: { pt: "Tipo de projeto", en: "Project type" }, value: { pt: "Sistema Web + Admin", en: "Web + Admin System" } },
  { label: { pt: "Papel exercido", en: "Role" }, value: { pt: "Desenvolvedor Full-Stack", en: "Full-Stack Developer" } },
  facts.owner,
  { label: { pt: "Plataformas", en: "Platforms" }, value: { pt: "Web + PWA", en: "Web + PWA" } },
  { label: { pt: "Status", en: "Status" }, value: { pt: "Em produção", en: "In production" } },
  { label: { pt: "Duração", en: "Duration" }, value: { pt: "1,2 anos", en: "1.2 years" } },
];

const challengesData = {
  title: { pt: "Principais Desafios Enfrentados", en: "Key Challenges Faced" },
  intro: {
    pt: "Um sistema escolar usado diariamente por pais, alunos, professores e a administração do colégio não pode falhar em datas críticas como fechamento de boletim. Isso trouxe desafios concretos de estabilidade, segurança e continuidade de equipe.",
    en: "A school system used daily by parents, students, teachers and the school's administration cannot fail on critical dates like report card closing. That brought concrete challenges around stability, security and team continuity.",
  },
  items: [
    {
      pt: "Manter estabilidade do sistema com a equipe reduzida de 4 para 3 desenvolvedores no meio do projeto",
      en: "Keeping the system stable after the team shrank from 4 to 3 developers mid-project",
    },
    {
      pt: "Garantir segurança de dados acadêmicos sensíveis (notas, comportamento, dados de menores) em nuvem",
      en: "Ensuring the security of sensitive academic data (grades, behavior, minors' data) in the cloud",
    },
    {
      pt: "Integrar o Sistema COM3, o portal Aluno Online da SEDUC e o ambiente EAD sob uma identidade única",
      en: "Integrating the COM3 System, SEDUC's Aluno Online portal and the distance learning environment under a single identity",
    },
  ] as Bilingual[],
};

const kpisData: Array<{ text: Bilingual }> = [
  { text: { pt: "Backend na AWS, com serviços em containers Docker separados por domínio", en: "Backend on AWS, with services in Docker containers split by domain" } },
  { text: { pt: "PostgreSQL gerenciado, com backups automáticos", en: "Managed PostgreSQL, with automated backups" } },
  { text: { pt: "Observabilidade com Grafana e alertas de indisponibilidade", en: "Observability with Grafana and downtime alerts" } },
  { text: { pt: "Log de alteração de notas para auditoria", en: "Grade change log for auditing" } },
];

/* ═══════════════════════════════════════════
   ILUSTRAÇÃO: ARQUITETURA EM NUVEM (AWS)
   ═══════════════════════════════════════════ */

function ArchitectureDiagram({ lang }: { lang: "pt" | "en" }) {
  const t = (v: Bilingual) => tr(lang, v);
  return (
    <DiagramScroll>
    <svg viewBox="0 0 800 440" className="w-full h-auto" role="img" aria-label={tr(lang, { pt: "Diagrama da arquitetura em nuvem AWS do Sistema Escolar 2º CPM-CHMJ", en: "AWS cloud architecture diagram of the 2nd CPM-CHMJ School System" })}>
      <defs>
        <marker id="esc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#8b5cf6" />
        </marker>
        <marker id="esc-arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#71717a" />
        </marker>
      </defs>

      {/* Clients */}
      <rect x="8" y="96" width="150" height="66" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="83" y="122" textAnchor="middle" fontSize="11" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Pais e Alunos", en: "Parents and Students" })}
      </text>
      <text x="83" y="138" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Boletim, comportamento, EAD", en: "Report card, behavior, EAD" })}
      </text>
      <text x="83" y="152" textAnchor="middle" fontSize="9" fill="#a1a1aa">PWA</text>

      <rect x="8" y="180" width="150" height="56" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="83" y="202" textAnchor="middle" fontSize="11" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Colégio (Admin)", en: "School (Admin)" })}
      </text>
      <text x="83" y="218" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Gestão acadêmica COM3", en: "COM3 academic management" })}
      </text>

      <line x1="158" y1="130" x2="192" y2="160" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#esc-arrow)" />
      <line x1="158" y1="205" x2="192" y2="175" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#esc-arrow)" />

      {/* AWS boundary */}
      <rect x="198" y="40" width="594" height="366" rx="16" fill="none" stroke="rgba(255,153,0,0.35)" strokeDasharray="5 5" />
      <text x="214" y="34" fontSize="9.5" fill="#fbbf24" letterSpacing="0.08em">AWS CLOUD</text>

      {/* ALB / HTTPS */}
      <rect x="228" y="140" width="150" height="52" rx="10" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.4)" />
      <text x="303" y="161" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Load Balancer (HTTPS/TLS)", en: "Load Balancer (HTTPS/TLS)" })}
      </text>
      <text x="303" y="176" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Roteia por domínio/serviço", en: "Routes by domain/service" })}
      </text>

      <line x1="378" y1="166" x2="410" y2="166" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#esc-arrow)" />

      {/* Services row */}
      {[
        { x: 410, title: "COM3 · PHP/Laravel", sub: t({ pt: "Boletim, comportamento, DAE", en: "Report card, behavior, DAE" }) },
        { x: 560, title: "API · C# / .NET", sub: t({ pt: "Regras e integrações", en: "Rules and integrations" }) },
      ].map((svc) => (
        <g key={svc.title}>
          <rect x={svc.x} y="128" width="140" height="66" rx="10" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.45)" />
          <text x={svc.x + 70} y="152" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">
            {svc.title}
          </text>
          <text x={svc.x + 70} y="168" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
            {svc.sub}
          </text>
          <text x={svc.x + 70} y="182" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
            {t({ pt: "Containers Docker", en: "Docker containers" })}
          </text>
        </g>
      ))}

      <line x1="480" y1="194" x2="480" y2="222" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#esc-arrow)" />

      {/* Frontend / Angular admin */}
      <rect x="228" y="222" width="150" height="52" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="303" y="243" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Painel Admin · Angular", en: "Admin Panel · Angular" })}
      </text>
      <text x="303" y="258" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Colégio, SEDUC e professores", en: "School, SEDUC and teachers" })}
      </text>
      <line x1="303" y1="222" x2="303" y2="194" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#esc-arrow-dim)" />

      {/* Database tier */}
      <rect x="410" y="222" width="140" height="56" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="480" y="244" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "PostgreSQL (RDS)", en: "PostgreSQL (RDS)" })}
      </text>
      <text x="480" y="259" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Backups automáticos", en: "Automated backups" })}
      </text>

      <line x1="550" y1="250" x2="578" y2="250" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#esc-arrow)" />

      <rect x="584" y="222" width="140" height="56" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="654" y="244" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Storage · EAD/Arquivos", en: "Storage · EAD/Files" })}
      </text>
      <text x="654" y="259" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Conteúdo do ambiente EAD", en: "EAD environment content" })}
      </text>

      <line x1="303" y1="274" x2="303" y2="300" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#esc-arrow-dim)" />
      <line x1="480" y1="278" x2="420" y2="300" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#esc-arrow-dim)" />

      {/* Observability + security */}
      <rect x="228" y="304" width="180" height="60" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="318" y="326" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">Grafana</text>
      <text x="318" y="341" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Monitoramento de saúde do sistema", en: "System health monitoring" })}
      </text>
      <text x="318" y="354" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Alertas antes do horário letivo", en: "Alerts ahead of school hours" })}
      </text>

      <rect x="424" y="304" width="180" height="60" rx="10" fill="rgba(34,197,94,0.06)" stroke="rgba(34,197,94,0.35)" />
      <text x="514" y="326" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Segurança e Acesso", en: "Security and Access" })}
      </text>
      <text x="514" y="341" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Controle de acesso por perfil", en: "Role-based access control" })}
      </text>
      <text x="514" y="354" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "TLS + backups isolados", en: "TLS + isolated backups" })}
      </text>

      <line x1="654" y1="278" x2="654" y2="304" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#esc-arrow-dim)" />
      <rect x="612" y="304" width="140" height="60" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="682" y="326" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Ambiente EAD", en: "EAD Environment" })}
      </text>
      <text x="682" y="341" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "cpmce.com.br/ead2cpm", en: "cpmce.com.br/ead2cpm" })}
      </text>
      <text x="682" y="354" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Acesso próprio do colégio", en: "School's own access" })}
      </text>
    </svg>
    </DiagramScroll>
  );
}

/* ═══════════════════════════════════════════
   FOTO DE DESTAQUE
   ═══════════════════════════════════════════ */

function ShowcaseHero() {
  const { lang } = useLanguage();
  const t = (v: Bilingual) => tr(lang, v);
  return (
    <div className="relative mx-auto max-w-5xl px-6 sm:px-8 -mt-4 mb-16">
      <div className="relative overflow-hidden border border-white/10">
        <ClickableImage
          src="/images/sistema-escolar-policia-redesign-hero.png"
          alt={{ pt: "Portal de sistemas do 2º CPM-CHMJ (Com3 Brasil)", en: "2nd CPM-CHMJ systems portal (Com3 Brasil)" }}
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            {t({ pt: "2º CPM-CHMJ · portal de sistemas", en: "2º CPM-CHMJ · systems portal" })}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SEÇÕES NARRATIVAS (JSX)
   ═══════════════════════════════════════════ */

function useSectionsData(lang: "pt" | "en") {
  const t = (v: Bilingual) => tr(lang, v);

  const shot = (src: string, alt: string | Bilingual, caption: Bilingual) => (
    <figure key={src} className="overflow-hidden rounded-2xl border border-white/10">
      <ClickableImage src={src} alt={alt} sizes="(max-width: 1024px) 100vw, 800px" />
      <figcaption className="px-4 py-2.5 text-xs text-zinc-400 bg-white/[0.02] border-t border-white/[0.06]">
        {t(caption)}
      </figcaption>
    </figure>
  );

  return [
    {
      title: { pt: "Contexto e Escopo", en: "Context and Scope" },
      children: (
        <>
          <p>
            {t({
              pt: "O Sistema Escolar do 2º Colégio da Polícia Militar Coronel Hervano Macêdo Júnior (2º CPM-CHMJ) é o sistema COM3 (v9) usado pelo colégio para a gestão acadêmica e administrativa: acompanhamento de boletim, selos de comportamento e emissão de DAE para pagamento de mensalidades. O sistema é complementado pelo portal Aluno Online da SEDUC, que dá visibilidade ao acompanhamento escolar, e por um ambiente EAD próprio da instituição.",
              en: "The school system of the 2nd Military Police School Coronel Hervano Macêdo Júnior (2nd CPM-CHMJ) is the COM3 system (v9) used by the school for academic and administrative management: report card tracking, behavior badges, and DAE issuance for tuition payments. The system is complemented by SEDUC's Aluno Online portal, which gives visibility into student progress, and by the school's own EAD environment.",
            })}
          </p>

          <div className="mt-6 rounded-2xl bg-white/[0.025] border border-white/[0.06] p-6">
            <h3 className="text-sm font-semibold text-white mb-3">
              {t({ pt: "Módulos do portal de sistemas", en: "Modules on the systems portal" })}
            </h3>
            <ul className="space-y-2">
              {[
                { pt: "Principal: acesso central a todos os sistemas do colégio", en: "Main: central access to all of the school's systems" },
                { pt: "Boletim Escolar Online: acompanhamento de notas por pais e alunos", en: "Online Report Card: grade tracking for parents and students" },
                { pt: "DAE: geração de guias para pagamento das mensalidades", en: "DAE: generating payment slips for tuition" },
                { pt: "Comportamento: visualização dos selos disciplinares", en: "Behavior: viewing disciplinary badges" },
              ].map((item) => (
                <li key={item.pt} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                  {t(item)}
                </li>
              ))}
            </ul>
          </div>
        </>
      ),
    },
    {
      title: { pt: "Módulos e Domínio Funcional", en: "Modules and Functional Domain" },
      children: (
        <>
          <p>
            {t({
              pt: "Por trás do portal público está o núcleo COM3, usado pela secretaria e pela coordenação do colégio. Ele se organiza em nove grupos: Administração, Financeiro, Coordenação, Comportamento, Agenda, Cadastro, Biblioteca, Notas e Relatórios. A navegação em abas mantém várias telas abertas ao mesmo tempo e evita recarregamentos durante o trabalho.",
              en: "Behind the public portal is the COM3 core, used by the school's front office and coordination team. It is organized into nine groups: Administration, Finance, Coordination, Behavior, Agenda, Registry, Library, Grades and Reports. Tabbed navigation keeps several screens open at once and avoids reloads during work.",
            })}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                title: { pt: "Administração", en: "Administration" },
                desc: { pt: "Usuários, importação de notas de anos anteriores, gabaritos, ciclo completo de notas (inserir, calcular, replicar, bloquear/liberar boletim), selos automáticos de comportamento e desempenho, e migração de turma.", en: "Users, importing prior-year grades, answer keys, the full grading cycle (enter, calculate, replicate, lock/unlock report card), automatic behavior and performance badges, and class migration." },
              },
              {
                title: { pt: "Financeiro", en: "Finance" },
                desc: { pt: "Valores e situação de pagamento, e geração/impressão de DAE (Documento de Arrecadação Estadual) para cota escolar e matrícula.", en: "Payment amounts and status, and generating/printing DAE (State Revenue Collection Document) for school fees and enrollment." },
              },
              {
                title: { pt: "Coordenação", en: "Coordination" },
                desc: { pt: "Confirmar/reabrir notas, bloquear ou alterar gabarito, lançamento em modalidades diversas (SAC, Eletiva, Trilha) e planos de acompanhamento curricular.", en: "Confirm/reopen grades, lock or change answer keys, grade entry across multiple tracks (SAC, Elective, Trail) and curricular follow-up plans." },
              },
              {
                title: { pt: "Comportamento", en: "Behavior" },
                desc: { pt: "Motor de disciplina por pontuação (CAD): tipo de ocorrência, justificativa, encaminhamento, finalização e recálculo automático da nota de comportamento.", en: "Score-based discipline engine (CAD): occurrence type, justification, referral, closure and automatic recalculation of the behavior grade." },
              },
              {
                title: { pt: "Agenda", en: "Agenda" },
                desc: { pt: "Eventos, calendário letivo e registro de atividades e conteúdo de aula por disciplina.", en: "Events, the school calendar, and logging class activities and content by subject." },
              },
              {
                title: { pt: "Cadastro", en: "Registry" },
                desc: { pt: "Repositório central de entidades: professor, aluno, turma, disciplina, responsável, monitor, psicólogo, coordenador escolar, entre outras.", en: "Central entity repository: teacher, student, class, subject, guardian, monitor, psychologist, school coordinator, among others." },
              },
              {
                title: { pt: "Biblioteca", en: "Library" },
                desc: { pt: "Ciclo de retirada e devolução de acervo, vinculado ao código SIGE do aluno e a datas previstas de entrega.", en: "Checkout and return cycle for the library collection, tied to the student's SIGE code and expected return dates." },
              },
              {
                title: { pt: "Relatórios", en: "Reports" },
                desc: { pt: "Boletins, recuperação, pré-matrícula e um log de alteração de notas para auditoria, além de recortes pedagógico, financeiro e de secretaria.", en: "Report cards, remediation, pre-enrollment and a grade-change log for auditing, plus pedagogical, financial and front-office cuts." },
              },
            ].map((card) => (
              <div key={card.title.pt} className="rounded-2xl bg-white/[0.025] border border-white/[0.06] p-5">
                <h3 className="text-sm font-semibold text-white">{t(card.title)}</h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{t(card.desc)}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-10 text-sm font-semibold text-white">
            {t({ pt: "Comportamento: disciplina como dado mensurável", en: "Behavior: discipline as measurable data" })}
          </h3>
          <p className="mt-2">
            {t({
              pt: "Como o colégio é militarizado, o módulo Comportamento trata a disciplina como uma nota: cada ocorrência tem tipo, classificação, professor que encaminhou, pontuação, fase e situação. O campo \"Data para Entrega ao Comandante\" leva a hierarquia militar para dentro do fluxo de aprovação. Um monitor acompanha reincidência e justificativas por aluno, e rotinas automáticas geram e recalculam a nota de comportamento (CAD).",
              en: "Because it is a militarized school, the Behavior module treats discipline as a grade: each occurrence has a type, classification, referring teacher, score, phase and status. The \"Date for Delivery to the Commander\" field brings the military chain of command into the approval flow. A monitor tracks recurrence and justifications per student, and automatic routines generate and recalculate the behavior grade (CAD).",
            })}
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {shot(
              "/images/sistema-escolar-policia-ocorrencia-cad.png",
              { pt: "Tela de Cadastro de Ocorrência do módulo Comportamento (CAD)", en: "Occurrence registration screen in the Behavior module (CAD)" },
              { pt: "Cadastro de Ocorrência: pontuação, fase e a \"Data p/ Entrega ao Comandante\" que reflete a hierarquia militar do colégio.", en: "Occurrence registration: score, phase, and the \"Date for Delivery to the Commander\" field reflecting the school's military chain of command." }
            )}
            {shot(
              "/images/sistema-escolar-policia-justificativa.png",
              { pt: "Tela de Consulta de Justificativa, com reincidência e situação por aluno", en: "Justification lookup screen, with recurrence and status per student" },
              { pt: "Consulta de Justificativa: reincidência, monitor responsável e status de justificativa por ocorrência.", en: "Justification Query: recurrence, responsible monitor and justification status per occurrence." }
            )}
          </div>

          <h3 className="mt-10 text-sm font-semibold text-white">
            {t({ pt: "Integrações externas: SIGE e DAE", en: "External integrations: SIGE and DAE" })}
          </h3>
          <p className="mt-2">
            {t({
              pt: "Cada aluno carrega o código do SIGE, o Sistema Integrado de Gestão Escolar da rede estadual, com uma rotina própria de correção. O módulo Financeiro emite o DAE da cota escolar e da matrícula, o mesmo documento usado na arrecadação estadual, e a pré-matrícula acompanha confirmação e pagamento lado a lado.",
              en: "Each student carries a code from SIGE, the state school network's integrated management system, with its own correction routine. The Finance module issues the DAE for school fees and enrollment, the same document used for state revenue collection, and pre-enrollment tracks confirmation and payment side by side.",
            })}
          </p>

          <h3 className="mt-10 text-sm font-semibold text-white">
            {t({ pt: "Avaliação, biblioteca e cadastro", en: "Grading, library and registry" })}
          </h3>
          <p className="mt-2">
            {t({
              pt: "A avaliação segue quatro bimestres consolidados em duas notas semestrais, com nomenclatura própria (NA, VE, MVE, VC) para compor a média final e o resultado. A Biblioteca controla empréstimos e devoluções integrados à base de alunos, e o Cadastro mantém as fichas completas de alunos, responsáveis e professores.",
              en: "Grading follows four bimesters consolidated into two semester grades, with its own nomenclature (NA, VE, MVE, VC) feeding the final average and result. The Library manages loans and returns integrated with the student base, and the Registry keeps full records of students, guardians and teachers.",
            })}
          </p>

          <h3 className="mt-10 text-sm font-semibold text-white">
            {t({ pt: "Agenda e parametrização", en: "Agenda and configuration" })}
          </h3>
          <p className="mt-2">
            {t({
              pt: "O módulo Agenda registra, por disciplina e turma, o conteúdo e as atividades de cada aula, incluindo a tarefa de casa. Os textos e as mensagens do boletim também são configuráveis por bimestre (prazos de recurso, orientações de ajuste de nota), o que evita alterações manuais a cada fechamento.",
              en: "The Agenda module logs the content and activities of each class by subject and group, including homework. Report card texts and messages are also configurable per bimester (appeal deadlines, grade-adjustment guidance), which avoids manual changes at each closing.",
            })}
          </p>

          <h3 className="mt-10 text-sm font-semibold text-white">
            {t({ pt: "Auditoria e rastreabilidade", en: "Audit and traceability" })}
          </h3>
          <p className="mt-2">
            {t({
              pt: "Além de boletins e recortes pedagógico, financeiro e de secretaria, o módulo Relatórios mantém um Log de Alteração de Notas dedicado à auditoria, necessário em um sistema que lida com dados acadêmicos e disciplinares de menores de idade.",
              en: "Beyond report cards and pedagogical, financial and front-office views, the Reports module keeps a Grade Change Log for auditing, which a system handling academic and disciplinary data of minors needs.",
            })}
          </p>

          <p className="mt-6">
            {t({
              pt: "Como protótipo de evolução desse módulo, desenhei um modelo de boletim individual pronto para impressão ou PDF, com dados de matrícula e responsável, notas por disciplina e bimestre, frequência, comportamento e um código de autenticidade para validar o documento.",
              en: "As a prototype for this module's evolution, I designed an individual report card ready for print or PDF, with enrollment and guardian data, grades by subject and bimester, attendance, behavior and an authenticity code to validate the document.",
            })}
          </p>
          <div className="mt-4">
            {shot(
              "/images/sistema-escolar-policia-boletim-personalizado.png",
              { pt: "Protótipo de boletim individual para impressão, com código de autenticidade", en: "Individual print-ready report card prototype, with authenticity code" },
              { pt: "Protótipo de boletim individual para impressão, com código de autenticidade do documento.", en: "Individual print-ready report card prototype, with a document authenticity code." }
            )}
          </div>
          <a
            href="/case/sistema-escolar-policia/boletim-exemplo"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white text-sm font-semibold shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.03] transition-all duration-300"
          >
            <FileText className="h-4 w-4" />
            {t({ pt: "Ver boletim completo em PDF", en: "View full report card as PDF" })}
          </a>
        </>
      ),
    },
    {
      title: { pt: "Antes e Depois: Evolução da Tela Inicial", en: "Before and After: Home Screen Evolution" },
      children: (
        <>
          <p>
            {t({
              pt: "Ao entrar no sistema, o usuário caía em um menu azul, só com as abas dos módulos e a tela em branco até escolher o que abrir. Como protótipo para a próxima evolução do produto, desenhei uma tela inicial orientada a dados, com alunos ativos, inadimplência, média geral, ocorrências da semana, desempenho por série, status financeiro do mês, próximos eventos e acesso rápido aos módulos.",
              en: "On login, users landed on a blue menu with only the module tabs and a blank screen until they chose something to open. As a prototype for the product's next evolution, I designed a data-first home screen, with active students, delinquency, overall average, the week's occurrences, performance by grade, the month's financial status, upcoming events and quick access to the modules.",
            })}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {shot(
              "/images/sistema-escolar-policia-antes.png",
              { pt: "Tela inicial original do sistema: menu azul sem nenhuma visão geral", en: "Original home screen: blue menu with no overview" },
              { pt: "Antes: o login leva direto ao menu, sem visão geral.", en: "Before: login leads straight to the menu, with no overview." }
            )}
            {shot(
              "/images/sistema-escolar-policia-depois.png",
              { pt: "Protótipo da nova tela inicial: dashboard com indicadores, gráficos, ocorrências e agenda", en: "New home screen prototype: dashboard with indicators, charts, occurrences and agenda" },
              { pt: "Depois: protótipo com indicadores, desempenho por série, financeiro, ocorrências e agenda.", en: "After: prototype with indicators, performance by grade, finance, occurrences and agenda." }
            )}
          </div>

          <p className="mt-6">
            {t({
              pt: "Também explorei uma variante com navegação lateral fixa, com os mesmos indicadores e acessos rápidos. Ela funciona melhor em telas mais altas e encurta a distância entre menu e conteúdo em sessões longas de trabalho.",
              en: "I also explored a variant with fixed side navigation, with the same indicators and quick access. It works better on taller screens and shortens the distance between menu and content during long work sessions.",
            })}
          </p>
          <div className="mt-4">
            {shot(
              "/images/sistema-escolar-policia-depois-menu-lateral.png",
              { pt: "Variante do protótipo com menu de navegação lateral fixo", en: "Prototype variant with a fixed side navigation menu" },
              { pt: "Variante explorada com menu lateral fixo, mesmos indicadores e acessos rápidos.", en: "Explored variant with a fixed side menu, same indicators and quick access." }
            )}
          </div>

          <p className="mt-6">
            {t({
              pt: "O mesmo dashboard também foi pensado para o PWA no celular, com o resumo do dia e os relatórios acessíveis na tela do próprio smartphone.",
              en: "The same dashboard was also designed for the mobile PWA, with the day's summary and reports available right on the phone screen.",
            })}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-6">
            <div className="w-full max-w-[220px]">
              <figure className="overflow-hidden rounded-2xl border border-white/10">
                <ClickableImage
                  src="/images/sistema-escolar-policia-mobile-home.png"
                  alt={{ pt: "Versão mobile do dashboard inicial do Sistema COM3", en: "Mobile version of the COM3 System home dashboard" }}
                  sizes="220px"
                  aspectRatio="1320/2868"
                  className="object-contain"
                />
                <figcaption className="px-3 py-2 text-xs text-zinc-400 bg-white/[0.02] border-t border-white/[0.06] text-center">
                  {t({ pt: "Dashboard no PWA mobile", en: "Dashboard on the mobile PWA" })}
                </figcaption>
              </figure>
            </div>
            <div className="w-full max-w-[220px]">
              <figure className="overflow-hidden rounded-2xl border border-white/10">
                <ClickableImage
                  src="/images/sistema-escolar-policia-mobile-relatorios.png"
                  alt={{ pt: "Versão mobile da tela de relatórios do Sistema COM3", en: "Mobile version of the COM3 System reports screen" }}
                  sizes="220px"
                  aspectRatio="1320/2868"
                  className="object-contain"
                />
                <figcaption className="px-3 py-2 text-xs text-zinc-400 bg-white/[0.02] border-t border-white/[0.06] text-center">
                  {t({ pt: "Relatórios no PWA mobile", en: "Reports on the mobile PWA" })}
                </figcaption>
              </figure>
            </div>
          </div>

          <p className="mt-6">
            {t({
              pt: "O redesenho chegou também ao lançamento de notas: turma, disciplina e bimestre ficam sempre visíveis no topo, e a situação de cada aluno (aprovado, em recuperação, reprovado) é calculada e destacada por cor assim que a nota é digitada, sem precisar salvar e abrir outra tela.",
              en: "The redesign also covered grade entry: class, subject and bimester stay visible at the top, and each student's status (passed, in remediation, failed) is calculated and color-highlighted as soon as the grade is typed, with no need to save and open another screen.",
            })}
          </p>
          <div className="mt-4">
            {shot(
              "/images/sistema-escolar-policia-lancamento-notas.png",
              { pt: "Protótipo redesenhado da tela de Inserir/Atualizar Notas, com situação calculada em tempo real", en: "Redesigned prototype of the grade entry screen, with status calculated in real time" },
              { pt: "Protótipo do lançamento de notas: situação (aprovado/recuperação/reprovado) calculada e destacada por cor.", en: "Grade-entry prototype: status (passed/remediation/failed) calculated and color-highlighted live." }
            )}
          </div>
        </>
      ),
    },
    {
      title: { pt: "Múltiplos Canais de Acesso", en: "Multiple Access Channels" },
      children: (
        <>
          <p>
            {t({
              pt: "O usuário do 2º CPM-CHMJ circula por três frentes: o portal de Sistemas (Com3 Brasil), o portal do Aluno, que mostra a interação entre colégio, pais e alunos, e o Ambiente Virtual de Aprendizagem (EAD). O desafio foi fazer as três conversarem sem confundir quem usa.",
              en: "A 2nd CPM-CHMJ user moves between three fronts: the Systems portal (Com3 Brasil), the Student portal, which shows the interaction between school, parents and students, and the Virtual Learning Environment (EAD). The challenge was getting the three to work together without confusing the people using them.",
            })}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                title: { pt: "Boletim e Comportamento", en: "Report Card and Behavior" },
                desc: { pt: "Plataforma Sistemas CPMCE (Com3 Brasil), para verificar notas e selos disciplinares.", en: "Sistemas CPMCE platform (Com3 Brasil), to check grades and disciplinary badges." },
                href: "https://com3brasil.com.br/cpmce/sistemas/",
              },
              {
                title: { pt: "Portal do Aluno", en: "Student Portal" },
                desc: { pt: "Mostra a interação entre colégio, pais e alunos em um só lugar.", en: "Shows the interaction between school, parents and students in one place." },
                href: "https://www.com3brasil.com.br/v9/app/cpmce/login/",
              },
              {
                title: { pt: "Ambiente Virtual (EAD)", en: "Virtual Environment (EAD)" },
                desc: { pt: "Plataforma EAD própria da instituição, acessível pelo link EAD 2º CPM-CHMJ.", en: "The institution's own EAD platform, accessible via the EAD 2nd CPM-CHMJ link." },
                href: "https://cpmce.com.br/ead2cpm/",
              },
            ].map((card) => (
              <a
                key={card.title.pt}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl bg-white/[0.025] border border-white/[0.06] p-5 hover:border-violet-500/25 hover:bg-violet-500/[0.03] transition-all duration-300"
              >
                <h3 className="text-sm font-semibold text-white">{t(card.title)}</h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{t(card.desc)}</p>
              </a>
            ))}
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
              pt: "Por lidar com dados acadêmicos e disciplinares de menores de idade, o backend do sistema foi hospedado em infraestrutura AWS, priorizando robustez e segurança: serviços containerizados atrás de um load balancer com TLS, banco de dados PostgreSQL gerenciado com backups automáticos, e armazenamento isolado para o conteúdo do ambiente EAD.",
              en: "Since it handles academic and disciplinary data of minors, the system's backend was hosted on AWS infrastructure, prioritizing robustness and security: containerized services behind a TLS-terminated load balancer, a managed PostgreSQL database with automated backups, and isolated storage for the EAD environment's content.",
            })}
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                title: { pt: "Containers isolados por serviço", en: "Per-service isolated containers" },
                desc: { pt: "COM3 (PHP/Laravel) e a API acadêmica (C#/.NET) rodam em containers Docker separados, permitindo atualizar um sem afetar o outro.", en: "COM3 (PHP/Laravel) and the academic API (C#/.NET) run in separate Docker containers, so one can be updated without affecting the other." },
              },
              {
                title: { pt: "Controle de acesso por perfil", en: "Role-based access control" },
                desc: { pt: "Colégio, SEDUC, professores, pais e alunos enxergam apenas o que é pertinente ao seu papel no sistema.", en: "The school, SEDUC, teachers, parents and students only see what's relevant to their role in the system." },
              },
              {
                title: { pt: "Backups e continuidade", en: "Backups and continuity" },
                desc: { pt: "Backups automáticos do banco de dados protegem informações críticas de boletim e comportamento contra perda.", en: "Automated database backups protect critical report card and behavior data against loss." },
              },
              {
                title: { pt: "Tráfego criptografado", en: "Encrypted traffic" },
                desc: { pt: "TLS entre os clientes (PWA/Web) e o load balancer, protegendo dados sensíveis em trânsito.", en: "TLS between clients (PWA/Web) and the load balancer, protecting sensitive data in transit." },
              },
              {
                title: { pt: "Observabilidade com Grafana", en: "Observability with Grafana" },
                desc: { pt: "Dashboards acompanham a saúde do sistema, com alertas antes que um problema afete o horário letivo.", en: "Dashboards track system health, with alerts firing before an issue affects school hours." },
              },
              {
                title: { pt: "Rastreabilidade de entregas", en: "Delivery traceability" },
                desc: { pt: "Versionamento com Git e gestão de tarefas no Jira, dando rastreabilidade a cada mudança em produção.", en: "Versioning with Git and task management in Jira, giving traceability to every change shipped to production." },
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
                  O resultado é um backend pensado para <span className="font-semibold text-violet-50">robustez e segurança</span>: serviços
                  containerizados e isolados por domínio, banco de dados gerenciado com backup automático, tráfego
                  sempre criptografado e observabilidade contínua sobre um sistema usado diariamente por pais,
                  alunos e a administração do colégio.
                </>
              ) : (
                <>
                  The result is a backend built for <span className="font-semibold text-violet-50">robustness and security</span>: containerized
                  services isolated by domain, a managed database with automated backup, always-encrypted traffic,
                  and continuous observability over a system used daily by parents, students and the school&apos;s
                  administration.
                </>
              )}
            </p>
          </div>
        </>
      ),
    },
    {
      title: { pt: "Continuidade com Equipe Reduzida", en: "Continuity with a Smaller Team" },
      children: (
        <>
          <p>
            {t({
              pt: "Durante o projeto, a equipe foi reduzida de 4 para 3 desenvolvedores, sem que isso interrompesse a operação do sistema para o colégio. A reestruturação de processos e a padronização das entregas via Jira e Git ajudaram a reduzir em 40% a manutenção corretiva semanal, liberando espaço para evoluir o produto mesmo com menos gente na equipe.",
              en: "During the project, the team shrank from 4 to 3 developers without interrupting the system's operation for the school. Restructuring processes and standardizing delivery through Jira and Git helped cut weekly corrective maintenance by 40%, freeing up room to keep evolving the product even with fewer people on the team.",
            })}
          </p>

          <div className="mt-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6">
            <p className="text-sm text-zinc-300 leading-relaxed">
              {t({
                pt: "O MVP do portal de sistemas foi entregue 2 meses antes do prazo previsto, o que deu margem para estabilizar os módulos de boletim e DAE antes dos períodos críticos de fechamento de nota do colégio.",
                en: "The systems portal MVP was delivered 2 months ahead of schedule, which gave room to stabilize the report card and DAE modules before the school's critical grade-closing periods.",
              })}
            </p>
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
              pt: "O sistema lida com dados de estudantes, muitos deles menores de idade. Por isso segurança e privacidade foram requisitos desde o início, junto com a observabilidade que mantém a operação escolar previsível.",
              en: "The system handles student data, and many of those students are minors. That's why security and privacy were requirements from the start, along with the observability that keeps school operations predictable.",
            })}
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: { pt: "Segurança e privacidade", en: "Security and privacy" },
                items: [
                  { pt: "Acesso controlado por perfil: aluno, responsável, professor, coordenação e admin", en: "Role-based access: student, guardian, teacher, coordination and admin" },
                  { pt: "Dados de menores tratados sob princípios de LGPD: minimização e acesso restrito por papel", en: "Minors' data handled under LGPD principles: minimization and role-restricted access" },
                  { pt: "Sessão e permissões isoladas por perfil; integração com o portal Aluno Online da SEDUC", en: "Session and permissions isolated per profile; integration with SEDUC's Aluno Online portal" },
                  { pt: "Infra em AWS com isolamento de rede e grupos de segurança", en: "AWS infrastructure with network isolation and security groups" },
                ],
              },
              {
                label: { pt: "Observabilidade", en: "Observability" },
                items: [
                  { pt: "Grafana para acompanhamento operacional do sistema", en: "Grafana for operational monitoring of the system" },
                  { pt: "Logs centralizados e trilha de auditoria das ações administrativas", en: "Centralized logs and an audit trail of administrative actions" },
                  { pt: "Alertas de indisponibilidade e de erros críticos", en: "Alerts for downtime and critical errors" },
                ],
              },
              {
                label: { pt: "Decisões e trade-offs", en: "Decisions and trade-offs" },
                items: [
                  { pt: "PWA em vez de app nativo: um código, alcance multiplataforma e MVP entregue 2 meses antes do prazo", en: "PWA instead of a native app: one codebase, cross-platform reach and an MVP delivered 2 months ahead of schedule" },
                  { pt: "Laravel/PHP + serviços .NET/C# + front Angular pela integração com o ecossistema COM3/SEDUC", en: "Laravel/PHP + .NET/C# services + Angular front, for integration with the COM3/SEDUC ecosystem" },
                  { pt: "Modelo de permissões por perfil desde o início, evitando retrabalho de autorização", en: "A per-profile permission model from day one, avoiding authorization rework" },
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
              pt: "O Sistema Escolar do 2º CPM-CHMJ sustenta mais de 2.350 usuários ativos entre pais, alunos e equipe do colégio, com 99,9% de uptime durante o período letivo. Com a infraestrutura na AWS e a integração entre COM3, Aluno Online (SEDUC) e EAD, o colégio passou a ter a gestão acadêmica, comportamental e financeira no mesmo ecossistema.",
              en: "The 2nd CPM-CHMJ school system sustains over 2,350 active users among parents, students and school staff, with 99.9% uptime during the school year. With the AWS infrastructure and the integration between COM3, Aluno Online (SEDUC) and the distance learning environment, the school now has academic, behavioral and financial management in the same ecosystem.",
            })}
          </p>
        </>
      ),
    },
    {
      title: { pt: "Vínculo e Direitos", en: "Affiliation and Rights" },
      children: (
        <>
          <div className="mt-2 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6">
            <p className="text-sm text-zinc-300 leading-relaxed">
              {t({
                pt: "Este sistema foi desenvolvido durante o período em que atuei como desenvolvedor na Com3 Brasil, empresa idealizadora e proprietária do produto. Todos os direitos sobre o projeto, incluindo marca, código-fonte e demais materiais, são reservados à Com3 Brasil e ao 2º Colégio da Polícia Militar Coronel Hervano Macêdo Júnior. Este estudo de caso tem finalidade exclusivamente demonstrativa do trabalho técnico realizado.",
                en: "This system was built during the period I worked as a developer at Com3 Brasil, the company that conceived and owns the product. All rights to the project, including brand, source code and other materials, are reserved to Com3 Brasil and the 2nd Military Police School Coronel Hervano Macêdo Júnior. This case study is presented solely to demonstrate the technical work performed.",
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

export default function SistemaEscolarPoliciaCasePage() {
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
