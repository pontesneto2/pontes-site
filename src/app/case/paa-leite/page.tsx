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
   DADOS DO ESTUDO DE CASO — PAA-Leite (SDA Ceará)
   ═══════════════════════════════════════════ */

const facts = getCaseStudy("paa-leite");

const heroData = {
  title: {
    pt: "PAA-Leite: Gestão Operacional do Programa do Leite no Ceará",
    en: "PAA-Leite: Operational Management for Ceará's Milk Program",
  },
  subtitle: {
    pt: "Programa de Aquisição de Alimentos: Incentivo à Produção e ao Consumo de Leite",
    en: "Food Acquisition Program: Incentive for Milk Production and Consumption",
  },
  description: facts.description,
  metrics: facts.metrics,
};

const summaryData: Array<{ label: Bilingual; value: Bilingual }> = [
  { label: { pt: "Tipo de projeto", en: "Project type" }, value: { pt: "Sistema Web + Admin", en: "Web + Admin System" } },
  { label: { pt: "Papel exercido", en: "Role" }, value: { pt: "Analista de Sistemas / Full-Stack", en: "Systems Analyst / Full-Stack" } },
  facts.owner,
  { label: { pt: "Plataformas", en: "Platforms" }, value: { pt: "Web", en: "Web" } },
  { label: { pt: "Status", en: "Status" }, value: { pt: "Em produção", en: "In production" } },
  { label: { pt: "Duração", en: "Duration" }, value: { pt: "9 meses de produção", en: "9 months in production" } },
];

const challengesData = {
  title: { pt: "Principais Desafios Enfrentados", en: "Key Challenges Faced" },
  intro: {
    pt: "O PAA-Leite conecta duas pontas de uma política pública no mesmo sistema: a formalização do produtor familiar, que recebe pelo leite entregue, e o atendimento das famílias que recebem esse leite.",
    en: "PAA-Leite connects two ends of a public policy in the same system: the formal registration of the family-farming producer, who is paid for the milk delivered, and the families who receive that milk.",
  },
  items: [
    {
      pt: "Validar o produtor a partir da DAP (Declaração de Aptidão ao Pronaf) e dos dados da Adagri antes de liberar seu vínculo com um laticínio, sem duplicar cadastros já existentes nos demais sistemas da SDA",
      en: "Validating the producer against the DAP (Family Farming Aptitude Declaration) and Adagri data before releasing their link to a dairy plant, without duplicating registrations that already exist in SDA's other systems",
    },
    {
      pt: "Rastrear a cadeia de produtor, laticínio, tanque e quinzena, mantendo a situação de pagamento (Gerado Pagamento, Cancela Quinzena) consistente com o volume entregue",
      en: "Tracking the chain of producer, dairy plant, tank and fortnightly cycle, keeping payment status (Payment Generated, Cancel Cycle) consistent with the volume delivered",
    },
    {
      pt: "Manter o cadastro de beneficiários (famílias que recebem o leite) e o de produtores (quem fornece) no mesmo sistema, com regras de documentação e validação distintas para cada perfil",
      en: "Keeping the beneficiary registry (families receiving the milk) and the producer registry (who supplies it) in the same system, each with its own documentation and validation rules",
    },
  ] as Bilingual[],
};

const kpisData: Array<{ text: Bilingual }> = [
  { text: { pt: "Validação de produtores integrada à DAP, ao Pronaf e aos dados da Adagri", en: "Producer validation integrated with the DAP, Pronaf and Adagri data" } },
  { text: { pt: "Monitoramento de tanques e estoque por laticínio, com exportação em Excel e PDF", en: "Tank and stock monitoring per dairy plant, with Excel and PDF export" } },
  { text: { pt: "Cadastro de beneficiários independente do cadastro de produtores", en: "Beneficiary registry independent from the producer registry" } },
  { text: { pt: "Telas de gestão em Scriptcase sobre um núcleo de regras em .NET/C#, em containers Docker", en: "Scriptcase management screens over a .NET/C# rules core, in Docker containers" } },
];

/* ═══════════════════════════════════════════
   DIAGRAMA DE ARQUITETURA (SVG inline, bilíngue)
   ═══════════════════════════════════════════ */

function ArchitectureDiagram({ lang }: { lang: "pt" | "en" }) {
  const t = (v: Bilingual) => tr(lang, v);
  return (
    <DiagramScroll>
    <svg viewBox="0 0 820 480" className="w-full h-auto" role="img" aria-label={tr(lang, { pt: "Diagrama da arquitetura do PAA-Leite", en: "PAA-Leite architecture diagram" })}>
      <defs>
        <marker id="paa-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#8b5cf6" />
        </marker>
        <marker id="paa-arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#71717a" />
        </marker>
      </defs>

      {/* Pipeline de entrega */}
      <rect x="250" y="8" width="320" height="44" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
      <text x="410" y="26" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Git → imagem Docker → deploy no ambiente SDA", en: "Git → Docker image → deploy to the SDA environment" })}
      </text>
      <text x="410" y="40" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Versionamento e ambientes isolados (dev/prod)", en: "Versioning and isolated environments (dev/prod)" })}
      </text>
      <line x1="410" y1="52" x2="410" y2="72" stroke="#71717a" strokeWidth="1.4" strokeDasharray="3 3" markerEnd="url(#paa-arrow-dim)" />

      {/* Fronteira do container Docker */}
      <rect x="200" y="74" width="604" height="330" rx="16" fill="none" stroke="rgba(139,92,246,0.35)" strokeDasharray="5 5" />
      <text x="216" y="68" fontSize="9.5" fill="#a78bfa" letterSpacing="0.08em">{t({ pt: "AMBIENTE DOCKER", en: "DOCKER ENVIRONMENT" })}</text>

      {/* Cliente */}
      <rect x="8" y="180" width="152" height="64" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="84" y="205" textAnchor="middle" fontSize="11" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Navegador", en: "Browser" })}
      </text>
      <text x="84" y="221" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "Equipes SDA +", en: "SDA teams +" })}
      </text>
      <text x="84" y="233" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "laticínios parceiros", en: "partner dairy plants" })}
      </text>
      <text x="187" y="203" textAnchor="middle" fontSize="8" fill="#a1a1aa">HTTPS/TLS</text>
      <line x1="160" y1="212" x2="214" y2="212" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#paa-arrow)" />

      {/* Camada web */}
      <rect x="216" y="168" width="182" height="104" rx="10" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.4)" />
      <text x="307" y="187" textAnchor="middle" fontSize="10.5" fill="#e4e4e7" fontWeight="600">
        {t({ pt: "Camada Web", en: "Web Layer" })}
      </text>
      <rect x="228" y="196" width="158" height="30" rx="7" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
      <text x="307" y="215" textAnchor="middle" fontSize="9" fill="#d4d4d8">
        {t({ pt: "Painéis Scriptcase · PHP", en: "Scriptcase panels · PHP" })}
      </text>
      <rect x="228" y="232" width="158" height="30" rx="7" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
      <text x="307" y="251" textAnchor="middle" fontSize="9" fill="#d4d4d8">
        {t({ pt: "Fluxos Angular · documentos", en: "Angular flows · documents" })}
      </text>
      <line x1="398" y1="210" x2="430" y2="210" stroke="#8b5cf6" strokeWidth="1.6" markerEnd="url(#paa-arrow)" />

      {/* Núcleo de regras */}
      <rect x="430" y="178" width="176" height="86" rx="10" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.45)" />
      <text x="518" y="199" textAnchor="middle" fontSize="11" fill="#e4e4e7" fontWeight="600">.NET / C#</text>
      <text x="518" y="215" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "Núcleo de validação", en: "Validation core" })}
      </text>
      <text x="518" y="229" textAnchor="middle" fontSize="9" fill="#a1a1aa">
        {t({ pt: "produtor · beneficiário", en: "producer · beneficiary" })}
      </text>
      <text x="518" y="250" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "regras por perfil e por quinzena", en: "rules per profile and per cycle" })}
      </text>

      {/* Fontes externas de validação */}
      <rect x="634" y="150" width="158" height="44" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="713" y="170" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">DAP / Pronaf</text>
      <text x="713" y="184" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "aptidão do produtor", en: "producer eligibility" })}
      </text>
      <rect x="634" y="206" width="158" height="44" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="713" y="226" textAnchor="middle" fontSize="10" fill="#e4e4e7" fontWeight="600">Adagri</text>
      <text x="713" y="240" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "dados sanitários", en: "sanitary data" })}
      </text>
      <line x1="606" y1="200" x2="634" y2="174" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#paa-arrow-dim)" />
      <line x1="606" y1="230" x2="634" y2="228" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#paa-arrow-dim)" />

      {/* Banco de dados */}
      <rect x="336" y="320" width="248" height="68" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <text x="460" y="343" textAnchor="middle" fontSize="11" fill="#e4e4e7" fontWeight="600">PostgreSQL</text>
      <text x="460" y="359" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "cadastros · entregas por quinzena", en: "registries · deliveries per cycle" })}
      </text>
      <text x="460" y="373" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
        {t({ pt: "estoque e pagamentos por laticínio", en: "stock and payments per dairy plant" })}
      </text>
      <line x1="300" y1="272" x2="372" y2="320" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#paa-arrow)" />
      <line x1="518" y1="264" x2="500" y2="320" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#paa-arrow)" />

      {/* Fluxo de dados — pills */}
      <text x="24" y="422" fontSize="8.5" fill="#71717a" letterSpacing="0.08em">
        {t({ pt: "FLUXO DE DADOS: DA ORDENHA AO PAGAMENTO", en: "DATA FLOW: FROM MILKING TO PAYMENT" })}
      </text>
      {[
        { x: 24, w: 160, label: t({ pt: "Produtor validado", en: "Validated producer" }) },
        { x: 216, w: 160, label: t({ pt: "Entrega no tanque", en: "Tank delivery" }) },
        { x: 408, w: 176, label: t({ pt: "Fechamento da quinzena", en: "Cycle closing" }) },
        { x: 616, w: 180, label: t({ pt: "Pagamento + distribuição", en: "Payment + distribution" }) },
      ].map((p, i) => (
        <g key={p.label}>
          <rect x={p.x} y="430" width={p.w} height="36" rx="18" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.3)" />
          <text x={p.x + p.w / 2} y="452" textAnchor="middle" fontSize="9" fill="#d4d4d8">{p.label}</text>
          {i < 3 ? (
            <line x1={p.x + p.w} y1="448" x2={p.x + p.w + 30} y2="448" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#paa-arrow)" />
          ) : null}
        </g>
      ))}
    </svg>
    </DiagramScroll>
  );
}

/* ═══════════════════════════════════════════
   FOTO REAL DO PRODUTO (moldura)
   ═══════════════════════════════════════════ */

function ShowcaseHero() {
  const { lang } = useLanguage();
  const t = (v: Bilingual) => tr(lang, v);
  return (
    <div className="relative mx-auto max-w-5xl px-6 sm:px-8 -mt-4 mb-16">
      <div className="relative overflow-hidden border border-white/10">
        <ClickableImage
          src="/images/capa-paa-leite.png"
          alt={{ pt: "Sistema PAA-Leite, da Secretaria do Desenvolvimento Agrário do Ceará", en: "PAA-Leite system, by Ceará's State Agrarian Development Secretariat" }}
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            {t({ pt: "PAA-Leite · tela inicial do sistema", en: "PAA-Leite · system home screen" })}
          </span>
        </div>
      </div>
    </div>
  );
}

function DesktopShot({
  src,
  alt,
  caption,
  aspectRatio = "3/2",
}: {
  src: string;
  alt: string | Bilingual;
  caption: Bilingual;
  aspectRatio?: string;
}) {
  const { lang } = useLanguage();
  return (
    <div className="w-full">
      <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-xl shadow-black/40">
        <ClickableImage src={src} alt={alt} sizes="(max-width: 1024px) 100vw, 700px" aspectRatio={aspectRatio} />
      </div>
      <p className="mt-3 text-center text-xs text-zinc-400">{tr(lang, caption)}</p>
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
          <p>
            {t({
              pt: "O PAA-Leite (Programa de Aquisição de Alimentos, modalidade Incentivo à Produção e ao Consumo de Leite) é uma política pública federal que compra leite de pequenos produtores da agricultura familiar e o distribui gratuitamente para famílias em situação de vulnerabilidade social. No Ceará, o programa é operado pela Secretaria do Desenvolvimento Agrário (SDA), que precisa atender, no mesmo sistema, quem produz o leite e quem o recebe.",
              en: "PAA-Leite (Food Acquisition Program, Incentive for Milk Production and Consumption modality) is a federal public policy that buys milk from small family-farming producers and distributes it for free to families in social vulnerability. In Ceará, the program is operated by the State Agrarian Development Secretariat (SDA), which has to serve, in the same system, those who produce the milk and those who receive it.",
            })}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start mt-6">
            <div className="rounded-2xl bg-white/[0.025] border border-white/[0.06] p-6">
              <h3 className="text-sm font-semibold text-white mb-3">
                {t({ pt: "Módulos do sistema", en: "System modules" })}
              </h3>
              <ul className="space-y-2">
                {[
                  { pt: "Administração: cadastro de produtor, beneficiário, laticínio e responsável por entidade", en: "Administration: producer, beneficiary, dairy plant and entity representative registration" },
                  { pt: "Cadastros: vínculos e dados complementares do fluxo do programa", en: "Registrations: links and supporting data for the program's flow" },
                  { pt: "Monitoramento dos Tanques: tanques de resfriamento vinculados a cada laticínio", en: "Tank Monitoring: cooling tanks linked to each dairy plant" },
                  { pt: "Manifestação de Interesse: adesão de novos produtores e laticínios ao programa", en: "Expression of Interest: new producers and dairy plants joining the program" },
                  { pt: "Documentos e Relatórios: exportação em Excel e PDF para prestação de contas", en: "Documents and Reports: Excel and PDF export for accountability" },
                ].map((item) => (
                  <li key={item.pt} className="flex items-start gap-3 text-sm text-zinc-300">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                    {t(item)}
                  </li>
                ))}
              </ul>
            </div>

            <DesktopShot
              src="/images/paa-leite-estudo-caso-administracao.png"
              alt={{ pt: "Menu de Administração do PAA-Leite, com submódulos de Produtor, Beneficiário, Laticínio e Responsável Entidade", en: "PAA-Leite Administration menu, with Producer, Beneficiary, Dairy Plant and Entity Representative submodules" }}
              caption={{ pt: "Módulo Administração: cadastro de produtor, beneficiário, laticínio e responsável por entidade", en: "Administration module: producer, beneficiary, dairy plant and entity representative registration" }}
            />
          </div>
        </>
      ),
    },
    {
      title: { pt: "Validação de Produtores e Cadastro de Beneficiários", en: "Producer Validation and Beneficiary Registration" },
      children: (
        <>
          <p>
            {t({
              pt: "Nenhum produtor entra no fluxo de pagamento sem passar por validação. A tela Valida Produtor cruza o cadastro com o número da DAP (Declaração de Aptidão ao Pronaf), sua data de validade e a situação junto à Adagri. Ela também permite cancelar uma quinzena ou corrigir dados de nota fiscal quando a documentação apresenta inconsistência. Só com o cadastro validado o produtor pode entregar leite em um laticínio parceiro.",
              en: "No producer enters the payment flow without validation. The Validate Producer screen cross-checks the registration against the DAP number (Family Farming Aptitude Declaration), its expiry date and the status with Adagri. It also lets staff cancel a fortnightly cycle or fix invoice data when documentation shows an inconsistency. Only with a validated registration can a producer deliver milk to a partner dairy plant.",
            })}
          </p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 items-center">
            <DesktopShot
              src="/images/paa-leite-estudo-caso-validacao-produtores.png"
              alt={{ pt: "Grade de Validação de Produtores no PAA-Leite, com município, situação da DAP, tipo Pronaf e status de validação", en: "PAA-Leite Producer Validation grid, with municipality, DAP status, Pronaf type and validation status" }}
              caption={{ pt: "Validação de Produtores: situação da DAP, tipo Pronaf e status de validação por município", en: "Producer Validation: DAP status, Pronaf type and validation status per municipality" }}
            />
            <div>
              <p>
                {t({
                  pt: "Os beneficiários, que são as famílias que recebem o leite, têm cadastro próprio, com dados civis (RG, título de eleitor, naturalidade) e critério de participação em outros programas sociais, como o Mais Infância Ceará. Como os dados e as regras de validação são diferentes dos do produtor, esse cadastro fica em um módulo dedicado.",
                  en: "Beneficiaries, the families who receive the milk, have their own registry, with civil records (ID document, voter registration, place of birth) and eligibility criteria for other social programs, such as Mais Infância Ceará. Because the data and validation rules differ from the producer's, this registry lives in a dedicated module.",
                })}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-4 sm:p-6">
            <DesktopShot
              src="/images/paa-leite-estudo-caso-cadastro-beneficiario.png"
              alt={{ pt: "Formulário de Cadastro de Beneficiário no PAA-Leite, com dados civis e documento do beneficiário", en: "PAA-Leite Beneficiary Registration form, with the beneficiary's civil records and ID document" }}
              caption={{ pt: "Cadastro de Beneficiário: dados civis e documento, validados em campos obrigatórios distintos do cadastro de produtor", en: "Beneficiary Registration: civil records and ID document, validated in required fields distinct from the producer registry" }}
            />
          </div>

          <p className="mt-6 text-xs text-zinc-400 italic">
            {t({
              pt: "CPF, RG e outros identificadores exibidos nas imagens deste estudo de caso foram desfocados por privacidade dos produtores e beneficiários do programa.",
              en: "CPF, RG and other identifiers shown in this case study's images were blurred to protect the privacy of the program's producers and beneficiaries.",
            })}
          </p>
        </>
      ),
    },
    {
      title: { pt: "Da Ordenha ao Pagamento: Monitoramento de Entrega e Estoque", en: "From Milking to Payment: Delivery and Stock Monitoring" },
      children: (
        <>
          <p>
            {t({
              pt: "O PAA-Leite roda em ciclos de quinzena: cada produtor validado entrega seu leite em um tanque de resfriamento vinculado a um laticínio parceiro, e o sistema registra a entrada por tipo (bovino ou caprino) na quinzena vigente. Esse registro muda a situação do produtor para Gerado Pagamento e liga a produção entregue à remuneração.",
              en: "PAA-Leite runs in fortnightly cycles: each validated producer delivers their milk to a cooling tank linked to a partner dairy plant, and the system logs the intake by type (cow or goat milk) in the current cycle. That record moves the producer's status to Payment Generated and ties the delivered production to the payment.",
            })}
          </p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 items-center">
            <DesktopShot
              src="/images/paa-leite-estudo-caso-entrada-laticinio.png"
              alt={{ pt: "Consulta da Entrada nos Laticínios pelos Produtores, com produtor, tipo de leite e situação Gerado Pagamento", en: "Dairy plant intake lookup, with producer, milk type and Payment Generated status" }}
              caption={{ pt: "Entrada nos Laticínios: cada entrega vincula produtor, tipo de leite e situação de pagamento à quinzena", en: "Dairy Plant Intake: each delivery links producer, milk type and payment status to the fortnightly cycle" }}
            />
            <div>
              <p>
                {t({
                  pt: "A partir das entradas registradas, o Relatório de Estoque por Laticínio consolida o volume disponível por planta e por especificação de leite. A secretaria usa essa visão para acompanhar quais laticínios estão recebendo produção e quais precisam de atenção. O relatório só é confiável porque cada entrada está vinculada a um produtor validado e a um laticínio cadastrado.",
                  en: "From the recorded intakes, the Stock Report by Dairy Plant consolidates the available volume per plant and per milk specification. The Secretariat uses this view to track which plants are receiving production and which need attention. The report is only reliable because every intake is linked to a validated producer and a registered dairy plant.",
                })}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-4 sm:p-6">
            <DesktopShot
              src="/images/paa-leite-estudo-caso-relatorio-estoque.png"
              alt={{ pt: "Relatório de Estoque por Laticínio, listando laticínios parceiros, produto, especificação e quantidade", en: "Stock Report by Dairy Plant, listing partner plants, product, specification and quantity" }}
              caption={{ pt: "Relatório de Estoque por Laticínio: volume consolidado por planta e por especificação (bovino/caprino)", en: "Stock Report by Dairy Plant: volume consolidated per plant and specification (cow/goat)" }}
            />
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
              pt: "O PAA-Leite segue o mesmo padrão de infraestrutura dos demais sistemas da SDA: um núcleo em .NET/C# concentra as regras de validação de produtor e beneficiário, enquanto os painéis operacionais de cadastro, monitoramento de tanques e relatórios são gerados em PHP via Scriptcase, com telas de grade, filtros, ordenação e exportação em Excel e PDF prontas para o uso diário das equipes da secretaria. A camada Angular cobre fluxos mais específicos de manifestação de interesse e documentos. Toda a aplicação roda containerizada com Docker e é versionada via Git.",
              en: "PAA-Leite follows the same infrastructure pattern as SDA's other systems: a .NET/C# core holds the producer and beneficiary validation rules, while the operational panels for registration, tank monitoring and reporting are generated in PHP via Scriptcase, with grid screens, filters, sorting and Excel/PDF export ready for the Secretariat teams' daily use. An Angular layer covers more specific expression-of-interest and document flows. The whole application runs containerized with Docker and is version-controlled via Git.",
            })}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              {
                title: { pt: "Núcleo de regras isolado", en: "Isolated rules core" },
                desc: { pt: "As regras de elegibilidade vivem no núcleo .NET/C#, separadas da camada de apresentação. A mesma regra vale para qualquer tela.", en: "Eligibility rules live in the .NET/C# core, separate from the presentation layer. The same rule applies to every screen." },
              },
              {
                title: { pt: "Validação em duas frentes", en: "Two-front validation" },
                desc: { pt: "Regras de documentação distintas para produtor (DAP, Pronaf, Adagri) e para beneficiário (documento civil e critério social), no mesmo sistema.", en: "Distinct documentation rules for producer (DAP, Pronaf, Adagri) and for beneficiary (civil ID and social criteria), in the same system." },
              },
              {
                title: { pt: "Integração com fontes oficiais", en: "Integration with official sources" },
                desc: { pt: "A aptidão do produtor é conferida com DAP/Pronaf e Adagri, que são a fonte de verdade. O sistema valida sem recadastrar o que já é oficial.", en: "Producer eligibility is checked against DAP/Pronaf and Adagri, which are the source of truth. The system validates without re-registering what is already official." },
              },
              {
                title: { pt: "Rastreabilidade por quinzena", en: "Per-cycle traceability" },
                desc: { pt: "Cada entrega carrega o vínculo com produtor, tanque, laticínio e quinzena antes de virar Gerado Pagamento. Sem entrega válida, não há pagamento.", en: "Every delivery carries its link to producer, tank, dairy plant and cycle before it becomes Payment Generated. No valid delivery, no payment." },
              },
              {
                title: { pt: "Painéis operacionais gerados", en: "Generated operational panels" },
                desc: { pt: "As grades em Scriptcase/PHP já trazem busca, colunas, ordenação e exportação em Excel e PDF, o que acelerou a entrega das telas de operação.", en: "Scriptcase/PHP grids come with search, columns, sorting and Excel/PDF export, which sped up the delivery of the operational screens." },
              },
              {
                title: { pt: "Ambientes padronizados", en: "Standardized environments" },
                desc: { pt: "O Docker isola desenvolvimento e produção, com versionamento em Git, no mesmo padrão de infraestrutura dos demais sistemas da SDA.", en: "Docker isolates development and production, with version control in Git, following the same infrastructure pattern as SDA's other systems." },
              },
            ].map((card) => (
              <div key={card.title.pt} className="group rounded-2xl bg-white/[0.025] border border-white/[0.06] p-5 hover:border-violet-500/25 hover:bg-violet-500/[0.03] transition-all duration-300">
                <h3 className="text-sm font-semibold text-white">{t(card.title)}</h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{t(card.desc)}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6 overflow-x-auto">
            <ArchitectureDiagram lang={lang} />
            <p className="mt-4 text-center text-xs text-zinc-400">
              {t({
                pt: "Arquitetura em alto nível: camada web (Scriptcase/PHP + Angular) sobre um núcleo de validação .NET/C#, com fontes oficiais de aptidão e uma base PostgreSQL única, tudo containerizado.",
                en: "High-level architecture: a web layer (Scriptcase/PHP + Angular) over a .NET/C# validation core, with official eligibility sources and a single PostgreSQL base, all containerized.",
              })}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">
                {t({ pt: "Modelo de dados e rastreabilidade", en: "Data model and traceability" })}
              </h3>
              <p>
                {t({
                  pt: "O modelo tem o laticínio como agregador: cada parceiro reúne seus tanques, seus funcionários e os produtores que entregam nele. Como toda entrada de leite nasce ligada a essa cadeia, o sistema responde, para qualquer pagamento, de quem veio o leite, em qual tanque, por qual laticínio e em qual quinzena.",
                  en: "The model has the dairy plant as its aggregator: each partner gathers its tanks, its staff and the producers who deliver there. Because every milk intake is created already tied to that chain, the system can answer, for any payment, whose milk it was, in which tank, through which dairy plant and in which cycle.",
                })}
              </p>
            </div>
            <DesktopShot
              src="/images/paa-leite-estudo-caso-funcionarios-laticinio.png"
              alt={{ pt: "Consulta de Funcionários dos Laticínios no PAA-Leite, vinculando funcionário e laticínio", en: "PAA-Leite dairy plant staff lookup, linking employee and plant" }}
              caption={{ pt: "Funcionários dos Laticínios: parte da cadeia que liga laticínio, tanques, funcionários e produtores", en: "Dairy Plant Staff: part of the chain linking dairy plant, tanks, staff and producers" }}
            />
          </div>

          <div className="mt-8 rounded-2xl bg-violet-500/[0.06] border border-violet-500/20 p-6">
            <p className="text-sm text-violet-100 leading-relaxed">
              {lang === "pt" ? (
                <>
                  O PAA-Leite movimenta <span className="font-semibold text-violet-50">dinheiro público</span> destinado a produtores e{" "}
                  <span className="font-semibold text-violet-50">alimento</span> destinado a famílias. Por isso a arquitetura segue o rigor de
                  um sistema financeiro: validação antes do pagamento, rastreabilidade de ponta a ponta e uma única fonte
                  de verdade para cada dado.
                </>
              ) : (
                <>
                  PAA-Leite moves <span className="font-semibold text-violet-50">public money</span> meant for producers and{" "}
                  <span className="font-semibold text-violet-50">food</span> meant for families. That&apos;s why the architecture follows the rigor
                  of a financial system: validation before payment, end-to-end traceability and a single source of truth
                  for every piece of data.
                </>
              )}
            </p>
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
              pt: "Em 9 meses de produção, o PAA-Leite passou a sustentar mais de 5 mil registros de entrada de leite por quinzena, distribuídos entre dezenas de laticínios parceiros, cada um com seus produtores, tanques e funcionários cadastrados. O pagamento ao produtor só acontece quando há leite entregue e validado, e o leite distribuído às famílias tem origem rastreável até o cadastro de quem produziu.",
              en: "In 9 months in production, PAA-Leite came to sustain over 5,000 milk-intake records per fortnightly cycle, spread across dozens of partner dairy plants, each with its own registered producers, tanks and staff. A producer is only paid when milk was delivered and validated, and the milk distributed to families can be traced back to the registration of whoever produced it.",
            })}
          </p>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-white mb-1">
              {t({ pt: "O programa que o sistema opera, em números", en: "The program the system operates, in numbers" })}
            </h3>
            <p className="text-xs text-zinc-400 mb-4">
              {t({ pt: "Dados públicos do Governo do Ceará (2026).", en: "Public data from the Government of Ceará (2026)." })}
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { value: "167", label: { pt: "municípios atendidos", en: "municipalities served" } },
                { value: "250 mil+", label: { pt: "pessoas beneficiadas", en: "people benefited" } },
                { value: "29 mil L/dia", label: { pt: "leite bovino e caprino", en: "cow and goat milk" } },
                { value: "1.849", label: { pt: "produtores rurais", en: "rural producers" } },
              ].map((stat) => (
                <div key={stat.value} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] px-5 py-4">
                  <span className="block text-xl font-bold text-white tabular-nums">{stat.value}</span>
                  <span className="mt-1 block text-[13px] text-zinc-400">{t(stat.label)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6">
            <p className="text-sm text-zinc-300 leading-relaxed">
              {t({
                pt: "De um lado está o pequeno produtor, que depende da validação da sua DAP para receber pelo leite entregue. Do outro, a família que depende desse leite chegar até ela. Desenhar as regras de validação, o fluxo de quinzena e os relatórios desse ciclo exigiu o mesmo rigor de um sistema financeiro.",
                en: "On one side is the small producer, who depends on their DAP being validated to get paid for the milk delivered. On the other is the family who depends on that milk reaching them. Designing the validation rules, the fortnightly flow and the reports for that cycle took the same rigor as a financial system.",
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

export default function PaaLeiteCasePage() {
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
