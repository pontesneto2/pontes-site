import type { Bilingual } from "@/lib/language-context";

export type ExperienceItem = {
  company: string;
  role: Bilingual;
  description: Bilingual;
  period: string | Bilingual;
  location: string;
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Governo do Estado do Ceará",
    role: {
      pt: "Desenvolvedor de Aplicativos | Engenheiro de Software",
      en: "App Developer | Software Engineer",
    },
    description: {
      pt: "Desenvolvo e mantenho aplicativos que levam serviços públicos do Estado ao cidadão, com React Native no mobile e React na web. No back-end, trabalho com Node.js, NestJS e PostgreSQL, com Google Cloud na nuvem e Forgejo no versionamento do código. Meu trabalho vai da construção das telas até a publicação das versões nas lojas.",
      en: "I build and maintain apps that bring the State's public services to citizens, with React Native on mobile and React on the web. On the back end I work with Node.js, NestJS and PostgreSQL, with Google Cloud for cloud services and Forgejo for code versioning. My work runs from building the screens to releasing each version on the app stores.",
    },
    period: { pt: "09/2026–Atual", en: "09/2026–Present" },
    location: "Fortaleza - CE",
  },
  {
    company: "Star Capital",
    role: {
      pt: "Engenheiro de Software | Gerenciamento de Projeto",
      en: "Software Engineer | Project Management",
    },
    description: {
      pt: "Defini a arquitetura e coloquei em produção plataformas SaaS, ERP e CRM para gestão operacional, com Node.js, Prisma, PostgreSQL e Next.js. Os deploys também ficavam comigo: migrations controladas, health checks, smoke tests autenticados e conferência de logs e schema a cada versão. Na gestão, liderei uma equipe multidisciplinar com Scrum, falando direto com os stakeholders.",
      en: "I designed the architecture of SaaS, ERP and CRM platforms for operations management and took them to production, using Node.js, Prisma, PostgreSQL and Next.js. I also owned the deploys: controlled migrations, health checks, authenticated smoke tests, and log and schema checks on every release. On the management side, I led a multidisciplinary team with Scrum and worked directly with stakeholders.",
    },
    period: "06/2025–07/2026",
    location: "Fortaleza - CE",
  },
  {
    company: "FedEx Services",
    role: { pt: "Engenheiro de Software Senior", en: "Senior Software Engineer" },
    description: {
      pt: "Trabalhei no desenvolvimento full stack de sistemas corporativos internos usados na operação da FedEx, do front-end ao back-end.",
      en: "I worked on full stack development of internal corporate systems used in FedEx's operation, from front end to back end.",
    },
    period: "2024",
    location: "Dublin - Irlanda",
  },
  {
    company: "FlixBus Tickets",
    role: { pt: "Engenheiro de Software Senior", en: "Senior Software Engineer" },
    description: {
      pt: "Atuei como full stack na plataforma de venda de passagens online da FlixBus, no front-end e no back-end.",
      en: "I worked as a full stack engineer on FlixBus's online ticket sales platform, on both the front end and the back end.",
    },
    period: "2024",
    location: "Dublin - Irlanda",
  },
  {
    company: "Instituto Anjos Digitais",
    role: {
      pt: "Desenvolvedor de Softwares Senior",
      en: "Senior Software Developer",
    },
    description: {
      pt: "Fui o responsável técnico pelos produtos digitais do instituto. Desenvolvi o site institucional em WordPress e PHP, que aumentou em 15% a captação de apoiadores, e outros sites e sistemas para eventos e projetos sociais. Também conduzi projetos de letramento digital, da concepção à entrega.",
      en: "I was the technical lead for the institute's digital products. I built the institutional website in WordPress and PHP, which grew supporter sign-ups by 15%, along with other websites and systems for events and social projects. I also ran digital literacy projects from concept to delivery.",
    },
    period: "2023–2024",
    location: "Fortaleza - CE",
  },
  {
    company: "Secretaria do Desenvolvimento Agrário (CE)",
    role: {
      pt: "Analista de Sistemas Pleno | Product Designer",
      en: "Mid-level Systems Analyst | Product Designer",
    },
    description: {
      pt: "Entrei como programador e fui promovido a analista de sistemas pleno. Conduzi a migração do app SDA Ceará (React Native, .NET, C# e PHP) módulo a módulo, sem interromper o uso por mais de 1.000 servidores públicos. Desenvolvi em Laravel e PostgreSQL o painel de indicadores da secretaria, com relatórios em Power BI, e trabalhei no SECAF, o cadastro estadual com mais de 20 mil produtores, no PAA Leite e no FEDAF. A pesquisa, os protótipos e o design das interfaces também passavam por mim.",
      en: "I joined as a programmer and was promoted to mid-level systems analyst. I led the migration of the SDA Ceará app (React Native, .NET, C# and PHP) module by module, without interrupting the 1,000+ civil servants who used it. I built the department's indicators dashboard in Laravel and PostgreSQL, with Power BI reports, and worked on SECAF, the state registry with more than 20,000 producers, as well as PAA Leite and FEDAF. I also handled user research, prototypes and interface design.",
    },
    period: "2021–2023",
    location: "Fortaleza - CE",
  },
  {
    company: "Instituto Agropolos do Ceará",
    role: {
      pt: "Analista de Sistemas Pleno | UX/UI Designer",
      en: "Mid-level Systems Analyst | UX/UI Designer",
    },
    description: {
      pt: "Aqui também comecei como programador e cheguei a analista de sistemas pleno. Trabalhei no código e no UX/UI do Sistema Integrado de Gestão (.NET, C#, Angular, MongoDB e Docker), que atende mais de 10 mil usuários. Criei o site do instituto em WordPress e PHP, montei relatórios e dashboards de produtividade em Power BI e cuidei da manutenção e refatoração de sistemas legados.",
      en: "Here too I started as a programmer and became a mid-level systems analyst. I worked on both the code and the UX/UI of the Integrated Management System (.NET, C#, Angular, MongoDB and Docker), which serves more than 10,000 users. I built the institute's website in WordPress and PHP, put together productivity reports and dashboards in Power BI, and maintained and refactored legacy systems.",
    },
    period: "2021–2023",
    location: "Fortaleza - CE",
  },
  {
    company: "Com3 Brasil",
    role: {
      pt: "Desenvolvedor Jr",
      en: "Jr Developer",
    },
    description: {
      pt: "Meu começo na área de tecnologia. Trabalhei no sistema de gestão escolar do 2º Colégio da Polícia Militar (2º CPM-CHMJ), em PHP, Laravel e Angular, que cuida de boletim, comportamento e guias de mensalidade para mais de 2.350 usuários. Éramos quatro desenvolvedores, depois três, e entregamos o MVP dois meses antes do prazo.",
      en: "My start in tech. I worked on the school management system of the 2nd Military Police School (2nd CPM-CHMJ), in PHP, Laravel and Angular, which handles report cards, conduct records and tuition payment slips for more than 2,350 users. We were four developers, later three, and delivered the MVP two months ahead of schedule.",
    },
    period: "2020–2021",
    location: "Fortaleza - CE",
  },
  {
    company: "Grupo Laredo Atacadista",
    role: { pt: "Gerente Operacional de Mercado", en: "Store Operations Manager" },
    description: {
      pt: "Entrei como subgerente e em quatro meses assumi a gerência operacional. Eu respondia por estoque e reposição, pelas equipes de vendas e caixa e pelo contato com fornecedores, acompanhando de perto ruptura, quebra e giro. Nesse período, o faturamento da filial Centro cresceu mais de R$ 1 milhão.",
      en: "I joined as assistant manager and took over as operations manager four months later. I was responsible for inventory and restocking, the sales and cashier teams, and supplier relations, keeping a close eye on stockouts, shrinkage and turnover. Over that period, revenue at the Centro branch grew by more than R$1 million.",
    },
    period: "2017–2020",
    location: "Fortaleza - CE",
  },
];
