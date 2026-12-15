import type { Bilingual } from "@/lib/language-context";

/**
 * Single source for what the home card and the case study page both show.
 * The card truncates `description` to two lines; the case study shows it in full,
 * along with `metrics` and `stack`.
 */
export interface CaseStudyFacts {
  description: Bilingual;
  owner: { label: Bilingual; value: Bilingual };
  metrics?: Array<{ value: Bilingual; label: Bilingual }>;
  stack: string[];
}

const OWNER_M: Bilingual = { pt: "Idealizador", en: "Idealized by" };
const OWNER_F: Bilingual = { pt: "Idealizadora", en: "Idealized by" };

const STATE_GOVERNMENT: Bilingual = {
  pt: "Governo do Estado do Ceará",
  en: "Government of the State of Ceará",
};
const SDA: Bilingual = {
  pt: "Secretaria do Desenvolvimento Agrário (SDA)",
  en: "State Agrarian Development Secretariat (SDA)",
};
const CLICK: Bilingual = { pt: "Click Software House", en: "Click Software House" };

export const CASE_STUDIES = {
  "sda-ceara": {
    description: {
      pt: "Aplicativo móvel para acompanhar e gerenciar os setores da Secretaria do Desenvolvimento Agrário do Ceará (SDA). Reúne em um só lugar os indicadores de demandas e ações, os chamados técnicos, a agenda, as mensagens e os questionários, que antes ficavam em sistemas separados.",
      en: "Mobile app to track and manage the sectors of Ceará's State Agrarian Development Secretariat (SDA). It brings together demand and action indicators, technical tickets, the agenda, messages and surveys, which used to live in separate systems.",
    },
    owner: { label: OWNER_M, value: STATE_GOVERNMENT },
    metrics: [
      { value: { pt: "1.000+", en: "1,000+" }, label: { pt: "usuários ativos", en: "active users" } },
      { value: { pt: "300+", en: "300+" }, label: { pt: "logins simultâneos", en: "concurrent logins" } },
      { value: { pt: "1,8 anos", en: "1.8 years" }, label: { pt: "de desenvolvimento sem IA", en: "of development without AI" } },
      { value: { pt: "Refatorado", en: "Refactored" }, label: { pt: "módulo por módulo", en: "module by module" } },
    ],
    stack: ["React Native", ".NET", "C#", "PHP", "PostgreSQL", "Docker", "Kubernetes", "Prometheus", "Grafana"],
  },
  "sistema-escolar-policia": {
    description: {
      pt: "Sistema de gestão escolar do 2º Colégio da Polícia Militar Coronel Hervano Macêdo Júnior, com acesso por perfil para o acompanhamento acadêmico e administrativo. O Sistema COM3 cuida de boletim, comportamento e emissão de DAE, ao lado do portal Aluno Online da SEDUC e do ambiente EAD do colégio.",
      en: "School management system for the 2nd Military Police School Coronel Hervano Macêdo Júnior, with role-based access for academic and administrative tracking. The COM3 System handles report cards, behavior and DAE payment slips, alongside SEDUC's Aluno Online portal and the school's own distance learning environment.",
    },
    owner: { label: OWNER_F, value: { pt: "Com3 Brasil", en: "Com3 Brasil" } },
    metrics: [
      { value: { pt: "2.350+", en: "2,350+" }, label: { pt: "usuários ativos", en: "active users" } },
      { value: { pt: "99,9%", en: "99.9%" }, label: { pt: "de uptime no período letivo", en: "uptime during the school year" } },
      { value: { pt: "2 meses", en: "2 months" }, label: { pt: "de antecipação na entrega do MVP", en: "ahead of schedule on the MVP" } },
      { value: { pt: "-40%", en: "-40%" }, label: { pt: "de manutenção corretiva semanal", en: "weekly corrective maintenance" } },
    ],
    stack: ["PHP", "Laravel", "C#", ".NET", "Angular", "PostgreSQL", "Docker", "AWS", "Grafana", "Git", "Jira"],
  },
  ucopiloto: {
    description: {
      pt: "Aplicativo que conecta motoristas e oficinas e simplifica agendamentos, orçamentos e o acompanhamento de serviços automotivos. Fui o único engenheiro do projeto, do zero ao lançamento comercial: app, painel web, admin e infraestrutura.",
      en: "App that connects drivers and repair shops and simplifies bookings, quotes and the tracking of automotive services. I was the only engineer on the project, from scratch to commercial launch: app, web panel, admin and infrastructure.",
    },
    owner: { label: OWNER_F, value: CLICK },
    metrics: [
      { value: { pt: "200+", en: "200+" }, label: { pt: "usuários ativos", en: "active users" } },
      { value: { pt: "99,9%", en: "99.9%" }, label: { pt: "de uptime", en: "uptime" } },
      { value: { pt: "-35%", en: "-35%" }, label: { pt: "no tempo de agendamento", en: "scheduling time" } },
    ],
    stack: ["React Native", "Next.js", "TypeScript", "Node.js", "Express.js", "NestJS", "PostgreSQL", "Prisma", "Docker", "Grafana"],
  },
  "sda-indicadores": {
    description: {
      pt: "Painel da Secretaria do Desenvolvimento Agrário do Ceará para cadastrar, acompanhar e cruzar os indicadores de demandas e ações estratégicas dos seus programas, nos 184 municípios do estado. Um relatório em Power BI, embutido na tela inicial, mostra os dados já tratados.",
      en: "Dashboard for Ceará's State Agrarian Development Secretariat to register, track and cross-reference the demand and strategic action indicators of its programs across the state's 184 municipalities. A Power BI report embedded on the home screen shows the processed data.",
    },
    owner: { label: OWNER_F, value: SDA },
    metrics: [
      { value: { pt: "184", en: "184" }, label: { pt: "municípios com indicadores", en: "municipalities with indicators" } },
      { value: { pt: "130+", en: "130+" }, label: { pt: "demandas monitoradas por mês", en: "demands tracked per month" } },
      { value: { pt: "99,5%", en: "99.5%" }, label: { pt: "de uptime", en: "uptime" } },
      { value: { pt: "-25%", en: "-25%" }, label: { pt: "no tempo de resposta a demandas", en: "demand response time" } },
    ],
    stack: ["PHP", "Laravel", "PostgreSQL", "SQL", "Power BI", "Docker", "Git"],
  },
  secaf: {
    description: {
      pt: "Sistema estadual de cadastro de agricultores familiares, empreendedores individuais e cooperativas. Também opera os editais, as cotações e as propostas da Política Estadual de Aquisição de Alimentos da Agricultura Familiar do Ceará.",
      en: "State registry of family farmers, individual entrepreneurs and cooperatives. It also runs the notices, quotations and proposals of Ceará's State Family Farming Food Acquisition Policy.",
    },
    owner: { label: OWNER_M, value: STATE_GOVERNMENT },
    metrics: [
      { value: { pt: "20.000+", en: "20,000+" }, label: { pt: "produtores cadastrados", en: "registered producers" } },
      { value: { pt: "99,6%", en: "99.6%" }, label: { pt: "de uptime", en: "uptime" } },
    ],
    stack: [".NET", "C#", "PHP", "Angular", "PostgreSQL", "Docker", "Git"],
  },
  "paa-leite": {
    description: {
      pt: "Sistema que opera, no Ceará, o PAA-Leite, política pública federal que compra leite de pequenos produtores e o distribui gratuitamente a famílias em situação de vulnerabilidade. Valida a documentação dos produtores, cadastra os beneficiários, acompanha tanques e entregas por laticínio e gera os relatórios usados no pagamento.",
      en: "System that runs PAA-Leite in Ceará, a federal public policy that buys milk from small producers and distributes it for free to vulnerable families. It validates producers' documentation, registers beneficiaries, tracks tanks and deliveries per dairy plant, and generates the reports used for payment.",
    },
    owner: { label: OWNER_F, value: SDA },
    metrics: [
      { value: { pt: "5.000+", en: "5,000+" }, label: { pt: "registros de entrega por quinzena", en: "delivery records per fortnight" } },
      { value: { pt: "Rede estadual", en: "Statewide network" }, label: { pt: "de laticínios parceiros", en: "of partner dairy plants" } },
    ],
    stack: [".NET", "C#", "PHP", "Scriptcase", "Angular", "PostgreSQL", "Docker", "Git"],
  },
  imidooh: {
    description: {
      pt: "Plataforma para operar mídia Digital Out of Home (DOOH), com busca de painéis no mapa, reservas, campanhas e métricas por painel. Foi construída como um SaaS modular, com o modelo de dados preparado para atender vários clientes.",
      en: "Platform to operate Digital Out of Home (DOOH) media, with map-based panel search, bookings, campaigns and per-panel metrics. It was built as a modular SaaS, with a data model ready to serve multiple clients.",
    },
    owner: { label: OWNER_F, value: CLICK },
    stack: ["React Native", "Next.js", "TypeScript", "Node.js", "Express.js", "NestJS", "PostgreSQL", "Prisma", "Docker"],
  },
} satisfies Record<string, CaseStudyFacts>;

export type CaseStudySlug = keyof typeof CASE_STUDIES;

export function getCaseStudy(slug: CaseStudySlug): CaseStudyFacts {
  return CASE_STUDIES[slug];
}
