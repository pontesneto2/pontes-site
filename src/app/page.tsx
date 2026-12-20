"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { track } from "@vercel/analytics";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import SkillsTools, { SKILL_NAMES } from "@/components/SkillsTools";
import SiteHeader, { type SearchEntry } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SegmentedProgress from "@/components/SegmentedProgress";
import Preloader from "@/components/Preloader";
import LogosMarquee from "@/components/LogosMarquee";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";
import { getCaseStudy, type CaseStudySlug } from "@/lib/case-studies";
import { useActiveSlideHeight } from "@/lib/use-active-slide-height";
import { useGithubContributions } from "@/lib/use-github-contributions";
import {
  Code,
  Lock,
  Building2,
  Smartphone,
  Users,
  Gauge,
  TrendingDown,
  Rocket,
  FileText,
  Monitor,
  Globe,
  Activity,
  AppWindow,
  Instagram,
  ChevronDown,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import {
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiDocker,
  SiPhp,
  SiLaravel,
  SiDotnet,
  SiSharp,
  SiSpringboot,
  SiMongodb,
  SiGrafana,
  SiWordpress,
  SiAngular,
  SiGit,
  SiJira,
  SiGithub,
  SiTailwindcss,
  SiBootstrap,
  SiPrometheus,
  SiSymfony,
  SiFigma,
} from "react-icons/si";
import { FaAndroid, FaApple, FaLinkedinIn } from "react-icons/fa6";
import type { IconType } from "react-icons";

const SOCIAL_LINKS: Array<{ href: string; label: string; hint: Bilingual; icon: IconType; iconClass: string }> = [
  {
    href: "https://github.com/pontesneto2",
    label: "GitHub",
    hint: { pt: "Visitar GitHub", en: "Visit GitHub" },
    icon: SiGithub,
    iconClass: "text-white",
  },
  {
    href: "https://www.linkedin.com/in/fcopts",
    label: "LinkedIn",
    hint: { pt: "Visitar LinkedIn", en: "Visit LinkedIn" },
    icon: FaLinkedinIn,
    // O logo oficial é o "in" branco sobre o quadrado azul.
    iconClass: "rounded-[9px] bg-[#0A66C2] p-2 text-white",
  },
];

const projectTagIconMap: Record<string, IconType> = {
  "React Native": SiReact,
  TypeScript: SiTypescript,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  NestJS: SiNestjs,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  Docker: SiDocker,
  PHP: SiPhp,
  Laravel: SiLaravel,
  "C#": SiSharp,
  ".NET": SiDotnet,
  Angular: SiAngular,
  Git: SiGit,
  Jira: SiJira,
  GitHub: SiGithub,
  Grafana: SiGrafana,
  "Tailwind CSS": SiTailwindcss,
  MongoDB: SiMongodb,
  JavaScript: SiJavascript,
  "Java Spring Boot": SiSpringboot,
  WordPress: SiWordpress,
  Bootstrap: SiBootstrap,
  Prometheus: SiPrometheus,
  Symfony: SiSymfony,
  Figma: SiFigma,
};

function ProjectTagIcon({
  tag,
  size = "md",
}: {
  tag: string;
  size?: "sm" | "md";
}) {
  const Icon = projectTagIconMap[tag] ?? Code;
  const boxClass = size === "sm" ? "h-6 w-6" : "h-6 w-6 sm:h-8 sm:w-8";
  const iconClass = size === "sm" ? "h-3.5 w-3.5" : "h-3.5 w-3.5 sm:h-5 sm:w-5";
  return (
    <span
      title={tag}
      className={`inline-flex items-center justify-center ${boxClass} text-zinc-400 hover:text-white hover:scale-110 transition-all duration-200`}
    >
      <Icon className={iconClass} />
    </span>
  );
}

const categoryIconMap: Record<string, LucideIcon> = {
  "Sistema Web+Admin": Monitor,
  "Web System+Admin": Monitor,
  "Aplicativo Mobile Nativo": Smartphone,
  "Native Mobile App": Smartphone,
  "Aplicativo PWA": AppWindow,
  "PWA App": AppWindow,
  "Site Institucional": Globe,
  "Institutional Website": Globe,
};

// Sits over the project cover (bottom left), so it stays neutral instead of color-coded.
function CategoryBadge({ labels }: { labels: string[] }) {
  return (
    <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 flex flex-wrap gap-1">
      {labels.map((label) => {
        const Icon = categoryIconMap[label] ?? Code;
        return (
          <span
            key={label}
            className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[11px] font-medium leading-none text-zinc-200 lg:text-[10px] whitespace-nowrap backdrop-blur-sm"
          >
            <Icon aria-hidden="true" className="h-2.5 w-2.5 shrink-0 text-zinc-400" />
            {label}
          </span>
        );
      })}
    </div>
  );
}

// Projects with a case study share their text and stack with it, so card and page never disagree.
function fromCaseStudy(slug: CaseStudySlug) {
  const { description, owner, stack } = getCaseStudy(slug);
  return { caseStudy: `/case/${slug}`, blurb: description, owner, tags: stack };
}

// pt-1 + pb-2 of the projects rail, in px.
const RAIL_PADDING_Y = 12;

export default function Page() {
  const { lang } = useLanguage();
  const t = (v: Bilingual) => tr(lang, v);

  const [isMobile, setIsMobile] = useState(false);
  const [techBioExpanded, setTechBioExpanded] = useState(false);

  const featuredScrollRef = useRef<HTMLDivElement>(null);
  const [featuredCurrentIndex, setFeaturedCurrentIndex] = useState(0);
  const [featuredScrollable, setFeaturedScrollable] = useState(true);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [projectFilter, setProjectFilter] = useState<string | null>(null);

  const visibleSecondaryProjectsCountRef = useRef(0);

  const updateFeaturedScrollProgress = () => {
    const el = featuredScrollRef.current;
    if (!el) return;

    // Proportional to the scroll range: several cards fit on screen at once, so counting
    // card widths would never reach the last project.
    const maxScroll = el.scrollWidth - el.clientWidth;
    const lastIndex = visibleSecondaryProjectsCountRef.current - 1;
    const scrollable = maxScroll > 2;
    setFeaturedScrollable(scrollable);
    setFeaturedCurrentIndex(
      scrollable ? Math.max(0, Math.min(lastIndex, Math.round((el.scrollLeft / maxScroll) * lastIndex))) : 0,
    );
  };

  // One card per view on phones: the rail follows the height of the card on screen.
  const slideHeight = useActiveSlideHeight(featuredScrollRef, featuredCurrentIndex, "(max-width: 639px)", projectFilter);
  const railHeight = slideHeight === undefined ? undefined : slideHeight + RAIL_PADDING_Y;

  useEffect(() => {
    updateFeaturedScrollProgress();
    window.addEventListener("resize", updateFeaturedScrollProgress);
    return () => window.removeEventListener("resize", updateFeaturedScrollProgress);
    // Só precisa rodar no mount: registra o listener de resize uma vez.
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const update = () => setIsMobile(mediaQuery.matches);
    update();

    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const viewportSettings = {
    once: true,
    amount: isMobile ? 0.28 : 0.2,
    margin: isMobile ? "0px 0px -22% 0px" : "0px 0px -14% 0px",
  } as const;

  const easeOut = [0.16, 1, 0.3, 1] as const;

  const staggerList = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: isMobile ? 0.14 : 0.12,
        delayChildren: isMobile ? 0.08 : 0.06,
      },
    },
  };

  const fadeUpItem = {
    hidden: { opacity: 0, y: 18 },
    show: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.3,
        ease: easeOut,
        delay: i * (isMobile ? 0.08 : 0.06),
      },
    }),
  };

  const fadeInHeading = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 1.1, ease: easeOut },
    },
  };

  const FEATURED_PROJECT_BG = "bg-[#19191C]";
  const NEUTRAL_BG = "bg-[#19191C]";

  const featuredProjects: Array<{
    title: string;
    tags: string[];
    link: string;
    caseStudy?: string;
    discontinued?: boolean;
    placeholder?: boolean;
    private?: boolean;
    ctaLabel?: Bilingual;
    playStoreLink?: string;
    secondaryLink?: { url: string; label: Bilingual; icon: LucideIcon };
    blurb: Bilingual;
    category: Bilingual[];
    thumb: string;
    owner: { label: Bilingual; value: Bilingual };
    impact?: Array<{ icon: LucideIcon; value: Bilingual; label: Bilingual }>;
    bgClass: string;
    badge?: Bilingual;
    badgeColor?: "amber" | "sky";
  }> = [
    {
      title: "SDA Ceará - App Mobile",
      link: "https://apps.apple.com/br/app/sda-cear%C3%A1/id1465592742",
      ...fromCaseStudy("sda-ceara"),
      ctaLabel: { pt: "Confira nas lojas", en: "Get the app" },
      playStoreLink: "https://play.google.com/store/apps/details?id=br.gov.ceara.sda",
      category: [{ pt: "Aplicativo Mobile Nativo", en: "Native Mobile App" }, { pt: "Sistema Web+Admin", en: "Web System+Admin" }],
      thumb: "/images/capa-sda-app-v2.png",
      bgClass: FEATURED_PROJECT_BG,
      badge: { pt: "Em produção", en: "In production" },
    },
    {
      title: "2º Colégio da Polícia Militar Coronel Hervano Macêdo Júnior (2º CPM-CHMJ)",
      link: "https://com3brasil.com.br/cpmce/sistemas/",
      ...fromCaseStudy("sistema-escolar-policia"),
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      category: [{ pt: "Sistema Web+Admin", en: "Web System+Admin" }, { pt: "Aplicativo PWA", en: "PWA App" }],
      thumb: "/images/capa-escolar.png",
      bgClass: NEUTRAL_BG,
      badge: { pt: "Em produção", en: "In production" },
    },
    {
      title: "Ucopiloto - App",
      link: "https://www.ucopiloto.com.br/",
      ...fromCaseStudy("ucopiloto"),
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      category: [{ pt: "Aplicativo Mobile Nativo", en: "Native Mobile App" }, { pt: "Sistema Web+Admin", en: "Web System+Admin" }],
      thumb: "/images/capa-ucopiloto.png",
      bgClass: NEUTRAL_BG,
      badge: { pt: "Em produção", en: "In production" },
    },
    {
      title: "Sistema de Indicadores de Demandas e Ações - SDA CE",
      link: "https://www.com3brasil.com.br/v9/app/demanda/login/",
      ...fromCaseStudy("sda-indicadores"),
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      category: [{ pt: "Sistema Web+Admin", en: "Web System+Admin" }, { pt: "Aplicativo PWA", en: "PWA App" }],
      thumb: "/images/capa-id.png",
      bgClass: NEUTRAL_BG,
      badge: { pt: "Em produção", en: "In production" },
    },
    {
      title: "Sistema SECAF - Sistema Estadual de Cadastro de Agricultores Familiares",
      link: "https://sistemas2.sda.ce.gov.br/scriptcase/app/secaf/login/",
      ...fromCaseStudy("secaf"),
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      category: [{ pt: "Sistema Web+Admin", en: "Web System+Admin" }, { pt: "Aplicativo PWA", en: "PWA App" }],
      thumb: "/images/capa-secaff.png",
      bgClass: NEUTRAL_BG,
      badge: { pt: "Em produção", en: "In production" },
    },
    {
      title: "PAA-Leite - Programa de Aquisição de Alimentos (Leite)",
      link: "https://sistemas2.sda.ce.gov.br/scriptcase/app/sea_leite/login/",
      ...fromCaseStudy("paa-leite"),
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      category: [{ pt: "Sistema Web+Admin", en: "Web System+Admin" }],
      thumb: "/images/capa-paa-leite.png",
      bgClass: NEUTRAL_BG,
      badge: { pt: "Em produção", en: "In production" },
    },
    {
      title: "Sistema FEDAF - Fundo Estadual de Desenvolvimento da Agricultura",
      tags: ["Git", "Docker", "PHP", "Laravel", "Angular", "Scriptcase"],
      link: "https://sistemas2.sda.ce.gov.br/scriptcase/app/fedaf/login/",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      blurb: {
        pt: "Sistema de gestão do Fundo Estadual de Desenvolvimento da Agricultura Familiar.",
        en: "Management system for the State Fund for Family Agriculture Development.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "Governo do Estado do Ceará", en: "Government of the State of Ceará" },
      },
      category: [{ pt: "Sistema Web+Admin", en: "Web System+Admin" }],
      thumb: "/images/capa-fedaf-gov.png",
      bgClass: NEUTRAL_BG,
      badge: { pt: "Em produção", en: "In production" },
      impact: [
        { icon: Users, value: { pt: "25.000+", en: "25,000+" }, label: { pt: "Produtores cadastrados", en: "Registered producers" } },
        { icon: Gauge, value: { pt: "99,6%", en: "99.6%" }, label: { pt: "Uptime", en: "Uptime" } },
        { icon: Rocket, value: { pt: "-35%", en: "-35%" }, label: { pt: "Tempo de análise de processos", en: "Process review time" } },
      ],
    },
    {
      title: "Sistema Integrado de Gestão - SIG (Instituto Agropolos)",
      tags: [".NET", "C#", "Angular", "MongoDB", "Docker", "Git", "TypeScript"],
      link: "http://sigapp.institutoagropolos.org.br/login",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      blurb: {
        pt: "Sistema de gestão institucional para controle de processos administrativos e indicadores internos.",
        en: "Institutional management system for administrative processes and internal indicators.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "Instituto Agropolos", en: "Instituto Agropolos" },
      },
      category: [{ pt: "Sistema Web+Admin", en: "Web System+Admin" }, { pt: "Aplicativo PWA", en: "PWA App" }],
      thumb: "/images/capa-sigma.png",
      bgClass: NEUTRAL_BG,
      badge: { pt: "Em produção", en: "In production" },
      impact: [
        { icon: Users, value: { pt: "10.000+", en: "10,000+" }, label: { pt: "Usuários", en: "Users" } },
        { icon: Gauge, value: { pt: "99,7%", en: "99.7%" }, label: { pt: "Uptime", en: "Uptime" } },
        { icon: Activity, value: { pt: "Monitoramento", en: "Monitoring" }, label: { pt: "", en: "" } },
      ],
    },
    {
      title: "Sistema Especial Fazenda Chapéu - IDACE",
      tags: ["Scriptcase", "PHP", "JavaScript", "Java Spring Boot", "PostgreSQL", "Docker", "Git"],
      link: "https://www.idace.ce.gov.br/",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      blurb: {
        pt: "Sistema de regularização de matrícula de imóveis cedidos para a população do estado do Ceará.",
        en: "System for regularizing land title records granted to the population of Ceará state.",
      },
      owner: {
        label: { pt: "Idealizadora", en: "Idealized by" },
        value: { pt: "Secretaria do Desenvolvimento Agrário (SDA)", en: "State Agrarian Development Secretariat (SDA)" },
      },
      category: [{ pt: "Sistema Web+Admin", en: "Web System+Admin" }],
      thumb: "/images/capa-idace.png",
      bgClass: NEUTRAL_BG,
      badge: { pt: "Em produção", en: "In production" },
      impact: [
        { icon: Users, value: { pt: "30.000+", en: "30,000+" }, label: { pt: "Títulos regularizados", en: "Regularized titles" } },
        { icon: Gauge, value: { pt: "99,6%", en: "99.6%" }, label: { pt: "Uptime", en: "Uptime" } },
        { icon: TrendingDown, value: { pt: "-55%", en: "-55%" }, label: { pt: "Tempo de regularização", en: "Regularization time" } },
      ],
    },
    {
      title: "Sistema Integra - Projeto São José IV",
      tags: ["Git", "Docker", ".NET", "C#", "Angular", "Prometheus", "Grafana"],
      link: "https://integrapsj.sda.ce.gov.br/login",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      blurb: {
        pt: "Sistema de gestão do Projeto São José IV, com monitoramento de indicadores via Grafana e Prometheus.",
        en: "Management system for the São José IV Project, with indicator monitoring via Grafana and Prometheus.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "Governo do Estado do Ceará", en: "Government of the State of Ceará" },
      },
      category: [{ pt: "Sistema Web+Admin", en: "Web System+Admin" }, { pt: "Aplicativo PWA", en: "PWA App" }],
      thumb: "/images/capa-psjiv.png",
      bgClass: NEUTRAL_BG,
      badge: { pt: "Em produção", en: "In production" },
      impact: [
        { icon: Users, value: { pt: "9.000+", en: "9,000+" }, label: { pt: "Usuários ativos", en: "Active users" } },
        { icon: Gauge, value: { pt: "99,7%", en: "99.7%" }, label: { pt: "Uptime", en: "Uptime" } },
        { icon: TrendingDown, value: { pt: "-30%", en: "-30%" }, label: { pt: "Tempo de coleta de indicadores", en: "Indicator collection time" } },
      ],
    },
    {
      title: "Sistema Diário de Obras - ALPHA",
      tags: ["Node.js", "Express.js", "Prisma", "PostgreSQL", "Docker", "Git", "Tailwind CSS", "TypeScript"],
      link: "",
      private: true,
      blurb: {
        pt: "Diário de obras digital para registrar atividades, ocorrências e o avanço físico da construção.",
        en: "Digital construction logbook to record activities, incidents and physical progress.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "Alfa Construções", en: "Alfa Construções" },
      },
      category: [{ pt: "Sistema Web+Admin", en: "Web System+Admin" }, { pt: "Aplicativo PWA", en: "PWA App" }],
      thumb: "/images/capa-diario.png",
      bgClass: NEUTRAL_BG,
    },
    {
      title: "Website Instituto Anjos Digitais",
      tags: ["WordPress", "PHP", "JavaScript", "Bootstrap", "Docker", "Git"],
      link: "https://anjosdigitais.org/",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      secondaryLink: {
        url: "https://www.instagram.com/anjos_digitais/",
        label: { pt: "Veja no Instagram", en: "See on Instagram" },
        icon: Instagram,
      },
      blurb: {
        pt: "Site institucional para divulgação de projetos sociais e captação de apoiadores.",
        en: "Institutional website to promote social projects and attract supporters.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "Anjos Digitais", en: "Anjos Digitais" },
      },
      category: [{ pt: "Site Institucional", en: "Institutional Website" }],
      thumb: "/images/capa-anjo.png",
      bgClass: NEUTRAL_BG,
      impact: [
        { icon: Users, value: { pt: "3.000+", en: "3,000+" }, label: { pt: "Visitas mensais", en: "Monthly visits" } },
      ],
    },
    {
      title: "Website Instituto Agropolos do Ceará",
      tags: ["WordPress", "PHP", "Symfony", "Figma"],
      link: "https://institutoagropolos.org.br/",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      blurb: {
        pt: "Site institucional do instituto, com apresentação de projetos e informações institucionais.",
        en: "Institutional website for the institute, presenting projects and institutional information.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "Instituto Agropolos", en: "Instituto Agropolos" },
      },
      category: [{ pt: "Site Institucional", en: "Institutional Website" }],
      thumb: "/images/capa-agro.png",
      bgClass: NEUTRAL_BG,
      impact: [
        { icon: Users, value: { pt: "10.000+", en: "10,000+" }, label: { pt: "Visitas mensais", en: "Monthly visits" } },
        { icon: Rocket, value: { pt: "Projeto dinâmico", en: "Dynamic project" }, label: { pt: "", en: "" } },
      ],
    },
    {
      title: "Website UJVP CE",
      tags: ["WordPress", "PHP", "Docker", "Git"],
      link: "https://ujvp.org.br/",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      blurb: {
        pt: "Site institucional da organização social, com apresentação da entidade e canais de contato.",
        en: "Institutional website for the nonprofit organization, with an overview and contact channels.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "UJVP CE", en: "UJVP CE" },
      },
      category: [{ pt: "Site Institucional", en: "Institutional Website" }],
      thumb: "/images/capa-site-ujvp.png",
      bgClass: NEUTRAL_BG,
    },
    {
      title: "Website SDA CE",
      tags: ["WordPress", "PHP"],
      link: "https://www.sda.ce.gov.br/",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      blurb: {
        pt: "Site institucional da Secretaria do Desenvolvimento Agrário do Ceará, no qual atuei apenas com manutenção.",
        en: "Institutional website for the Ceará State Agrarian Development Department, on which I worked on maintenance only.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "Governo do Estado do Ceará", en: "Government of the State of Ceará" },
      },
      category: [{ pt: "Site Institucional", en: "Institutional Website" }],
      thumb: "/images/capa-site-sda-ceara.png",
      bgClass: NEUTRAL_BG,
      impact: [
        { icon: Gauge, value: { pt: "99,5%", en: "99.5%" }, label: { pt: "Uptime", en: "Uptime" } },
        { icon: Users, value: { pt: "30.000+", en: "30,000+" }, label: { pt: "Visitas mensais", en: "Monthly visits" } },
      ],
    },
    {
      title: "Website Silva & Duarte Advogados",
      tags: ["GitHub", "Git", "TypeScript", "JavaScript", "Tailwind CSS"],
      link: "https://www.silvaeduarteadvogados.com/",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      blurb: {
        pt: "Site institucional do escritório de advocacia, com apresentação das áreas de atuação e canais de contato.",
        en: "Institutional website for the law firm, presenting its practice areas and contact channels.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "Silva & Duarte", en: "Silva & Duarte" },
      },
      category: [{ pt: "Site Institucional", en: "Institutional Website" }],
      thumb: "/images/capa-silva-duarte.png",
      bgClass: NEUTRAL_BG,
    },
    {
      title: "Landing Page Sarrubbo Advogados",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Git"],
      link: "https://sarrubboadvogados.com.br/",
      ctaLabel: { pt: "Visitar site", en: "Visit website" },
      blurb: {
        pt: "Landing page institucional do escritório de advocacia, com apresentação das áreas de atuação e canais de contato para captação de clientes.",
        en: "Institutional landing page for the law firm, presenting its practice areas and contact channels for client acquisition.",
      },
      owner: {
        label: { pt: "Idealizador", en: "Idealized by" },
        value: { pt: "Sarrubbo Advogados", en: "Sarrubbo Advogados" },
      },
      category: [{ pt: "Site Institucional", en: "Institutional Website" }],
      thumb: "/images/capa-sarrubbo-advogados.png",
      bgClass: NEUTRAL_BG,
    },
    {
      title: "iMidooh - App",
      link: "",
      ...fromCaseStudy("imidooh"),
      discontinued: true,
      category: [{ pt: "Aplicativo Mobile Nativo", en: "Native Mobile App" }, { pt: "Sistema Web+Admin", en: "Web System+Admin" }],
      thumb: "/images/capa-imidooh.png",
      bgClass: NEUTRAL_BG,
    },
  ];

  const contributions = useGithubContributions();
  const currentYear = new Date().getFullYear();
  const impactStats: Array<{ value: string; label: Bilingual }> = [
    // Some enquanto carrega ou se a API falhar, em vez de exibir um número inventado.
    ...(contributions
      ? [
          {
            value: contributions.toLocaleString(lang === "pt" ? "pt-BR" : "en-US"),
            label: {
              pt: `Contribuições\nno GitHub em ${currentYear}`,
              en: `GitHub contributions\nin ${currentYear}`,
            },
          },
        ]
      : []),
    { value: "30+", label: { pt: "Plataformas\nentregues", en: "Platforms\ndelivered" } },
    { value: "6+", label: { pt: "Anos de\nexperiência", en: "Years of\nexperience" } },
  ];

  const secondaryProjects = featuredProjects;

  const projectFilters: Array<{ key: string; label: Bilingual }> = [];
  const seenFilterKeys = new Set<string>();
  for (const project of secondaryProjects) {
    for (const cat of project.category) {
      if (!seenFilterKeys.has(cat.pt)) {
        seenFilterKeys.add(cat.pt);
        projectFilters.push({ key: cat.pt, label: cat });
      }
    }
  }
  if (secondaryProjects.some((p) => p.discontinued)) {
    projectFilters.push({ key: "Descontinuado", label: { pt: "Descontinuado", en: "Discontinued" } });
  }
  if (secondaryProjects.some((p) => p.private)) {
    projectFilters.push({ key: "Privado", label: { pt: "Privado", en: "Private" } });
  }

  const matchesProjectFilter = (project: (typeof featuredProjects)[number], filter: string | null) => {
    if (!filter) return true;
    if (filter === "Descontinuado") return !!project.discontinued;
    if (filter === "Privado") return !!project.private;
    return project.category.some((cat) => cat.pt === filter);
  };

  const visibleSecondaryProjects = secondaryProjects.filter((p) => matchesProjectFilter(p, projectFilter));
  visibleSecondaryProjectsCountRef.current = visibleSecondaryProjects.length;

  useEffect(() => {
    // Recalcula a barra de progresso e o índice/contagem após trocar de filtro:
    // scrollTo({left:0}) não dispara o evento "scroll" quando já está em 0,
    // então sem isso a barra e o "X/Y" ficavam com métricas do filtro anterior.
    const raf = requestAnimationFrame(updateFeaturedScrollProgress);
    return () => cancelAnimationFrame(raf);
  }, [projectFilter]);


  // O texto "Confira nas lojas" abre a loja do aparelho de quem visita.
  const [isAndroid, setIsAndroid] = useState(false);
  useEffect(() => setIsAndroid(/android/i.test(navigator.userAgent)), []);

  const renderProjectCta = (project: (typeof featuredProjects)[number]) => {
    const primaryClass =
      "group/cta inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-2 rounded-xl border border-violet-300/20 bg-violet-400/[0.12] px-3 lg:px-3.5 text-[13px] font-medium text-white transition-colors duration-200 hover:border-violet-300/40 hover:bg-violet-400/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300";
    const quietClass =
      "inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-2 rounded-xl px-2 text-[13px] font-medium text-zinc-400 transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300";
    const iconClass = "h-3.5 w-3.5 shrink-0";
    const storesClass =
      "inline-flex rounded-xl border border-violet-300/20 bg-violet-400/[0.12] text-[13px] font-medium text-white transition-colors duration-200 hover:border-violet-300/40 hover:bg-violet-400/25";
    const storeLinkClass =
      "inline-flex min-h-[42px] sm:min-h-[36px] items-center transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300";

    const unavailable = project.discontinued
      ? t({ pt: "Descontinuado", en: "Discontinued" })
      : project.private
        ? t({ pt: "Privado", en: "Private" })
        : project.placeholder
          ? t({ pt: "Em breve", en: "Coming soon" })
          : null;

    return (
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
        {project.link && !unavailable && project.playStoreLink && (
          <div className={storesClass}>
            <a
              href={isAndroid ? project.playStoreLink : project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${storeLinkClass} rounded-l-xl pl-3 pr-1 lg:pl-3.5`}
            >
              {project.ctaLabel && t(project.ctaLabel)}
            </a>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="App Store"
              title="App Store"
              className={`${storeLinkClass} px-1.5 text-violet-200`}
            >
              <FaApple aria-hidden="true" className={iconClass} />
            </a>
            <a
              href={project.playStoreLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Play"
              title="Google Play"
              className={`${storeLinkClass} rounded-r-xl pl-1.5 pr-3 text-violet-200 lg:pr-3.5`}
            >
              <FaAndroid aria-hidden="true" className={iconClass} />
            </a>
          </div>
        )}
        {project.link && !unavailable && !project.playStoreLink && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className={primaryClass}>
            {project.ctaLabel ? t(project.ctaLabel) : t({ pt: "Visitar site", en: "Visit website" })}
            <ArrowUpRight
              aria-hidden="true"
              className={`${iconClass} text-violet-200 transition-transform duration-200 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5`}
            />
          </a>
        )}
        {project.caseStudy && (
          <Link
            href={lang === "en" ? `/en${project.caseStudy}` : project.caseStudy}
            onClick={() => track("case_study_click", { project: project.title })}
            className={project.link && !unavailable ? quietClass : primaryClass}
          >
            <FileText aria-hidden="true" className={`${iconClass} max-lg:hidden`} />
            {t({ pt: "Estudo de caso", en: "Case study" })}
          </Link>
        )}
        {unavailable && (
          <span className="inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-2 px-2.5 text-sm sm:text-[13px] text-zinc-400">
            <Lock aria-hidden="true" className={iconClass} />
            {unavailable}
          </span>
        )}
        {project.secondaryLink && (
          <a href={project.secondaryLink.url} target="_blank" rel="noopener noreferrer" className={quietClass}>
            <project.secondaryLink.icon aria-hidden="true" className={iconClass} />
            {t(project.secondaryLink.label)}
          </a>
        )}
        {!project.link && !project.caseStudy && !unavailable && (
          <a
            href="mailto:contato@fcopts.com.br?subject=Solicita%C3%A7%C3%A3o%20de%20acesso%20ao%20projeto"
            className={primaryClass}
          >
            <Lock aria-hidden="true" className={iconClass} />
            {t({ pt: "Solicitar acesso", en: "Request access" })}
          </a>
        )}
      </div>
    );
  };

  const navLinks = [
    { href: "/#intro", label: { pt: "Sobre", en: "About" } },
    { href: "/#projects", label: { pt: "Projetos", en: "Projects" } },
    { href: "/#about", label: { pt: "Contato", en: "Contact" } },
  ];

  const searchSections = [
    { href: "/", label: { pt: "Início", en: "Home" } },
    { href: "/#intro", label: { pt: "Sobre", en: "About" } },
    { href: "/#skills-tools", label: { pt: "Skills & Tools", en: "Skills & Tools" } },
    { href: "/#projects", label: { pt: "Projetos", en: "Projects" } },
    { href: "/#experience", label: { pt: "Trajetória", en: "Journey" } },
    { href: "/#about", label: { pt: "Contato", en: "Contact" } },
  ];

  const searchIndex: SearchEntry[] = [
    ...searchSections.map((link) => ({
      label: t(link.label),
      href: link.href,
      group: { pt: "Seção", en: "Section" },
    })),
    ...featuredProjects.map((p) => ({
      label: p.title,
      href: "/#projects",
      group: { pt: "Projeto", en: "Project" },
    })),
    ...SKILL_NAMES.map((name) => ({
      label: name,
      href: "/#skills-tools",
      group: { pt: "Skill", en: "Skill" },
    })),
  ];

  return (
    <div className="min-h-screen font-sans relative isolate">
      <Preloader />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t({ pt: "Pular para o conteúdo", en: "Skip to content" })}
      </a>

      <div className="relative z-10">
        {/* NAV */}
        <SiteHeader
          navLinks={navLinks}
          searchIndex={searchIndex}
        />

        <main id="content">
          <Hero />

          {/* FAIXA DE CREDIBILIDADE */}
          <section className="border-b border-white/5 bg-zinc-900/50 py-6 sm:py-7">
            <div className="mx-auto max-w-6xl px-6 xs:px-7 sm:px-8 text-center">
              <span className="mb-5 block font-mono text-xs lg:text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                {t({ pt: "Sistemas em produção para", en: "Systems in production for" })}
              </span>
            </div>
            <LogosMarquee />
          </section>

          {/* SOBRE - Tecnologia, Engenharia & Design */}
          <section
            id="intro"
            className="relative scroll-mt-10 py-14"
          >
            <div className="mx-auto max-w-7xl px-6 xs:px-7 sm:px-8 lg:px-12 2xl:max-w-8xl">
              <div className="relative rounded-3xl border-2 border-white/15 bg-black/70 backdrop-blur-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-fuchsia-500/5" />
                <div className="relative grid md:grid-cols-[1.4fr_1fr] lg:grid-cols-2 gap-6 items-stretch">
                  <div className="p-6 pt-8 md:p-9 lg:p-12 flex flex-col justify-center">
                    <motion.h2
                      variants={fadeInHeading}
                      initial="hidden"
                      whileInView="show"
                      viewport={viewportSettings}
                      className="text-[clamp(1.5rem,7.5vw,2.5rem)] leading-tight md:text-[2.75rem] lg:text-[3.30rem] font-black text-white"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      <span className="lg:whitespace-nowrap">
                        {t({ pt: "Tecnologia,", en: "Technology," })}{" "}
                        <br className="lg:hidden" />
                        {t({ pt: "Engenharia", en: "Engineering" })}
                      </span>
                      <br />
                      <span className="text-violet-300">&amp;</span>{" "}
                      {t({ pt: "Design", en: "Design" })}
                    </motion.h2>

                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={viewportSettings}
                      transition={{ duration: 1.1, ease: easeOut }}
                      className="mt-5 max-w-[68ch] space-y-4 text-zinc-300 text-[16px] sm:text-[15px] leading-relaxed"
                    >
                      <p>
                        {t({
                          pt: "Sou Engenheiro de Software com mais de 6 anos de experiência no desenvolvimento de soluções Web e Mobile, arquitetura de sistemas e engenharia DevOps. Atuo de forma multidisciplinar na concepção, construção e evolução de produtos digitais, integrando engenharia, infraestrutura e experiência do usuário.",
                          en: "I'm a Software Engineer with over 6 years of experience in Web and Mobile development, systems architecture and DevOps engineering. I take a multidisciplinary approach to designing, building and evolving digital products, bringing together engineering, infrastructure and user experience.",
                        })}
                      </p>
                      <p className={techBioExpanded ? undefined : "hidden md:block"}>
                        {t({
                          pt: "Graduado em Análise e Desenvolvimento de Sistemas (Farias Brito) e pós-graduado em Engenharia de Software com ênfase em DevOps (Unifor), pós-graduado em UX/UI e Produtos Digitais, especializado em Desenvolvimento de Software Full Stack (Digital College), com formações complementares em desenvolvimento de software e aplicações mobile.",
                          en: "I hold a degree in Systems Analysis and Development (Farias Brito), a postgraduate degree in Software Engineering with an emphasis on DevOps (Unifor) and a postgraduate degree in UX/UI and Digital Products, along with a specialization in Full Stack Software Development (Digital College) and further training in software and mobile development.",
                        })}
                      </p>
                      <p className={techBioExpanded ? undefined : "hidden md:block"}>
                        {t({
                          pt: "Ao longo da minha trajetória, trabalhei na modernização de sistemas legados do setor público, no desenvolvimento de design para produtos digitais, na arquitetura e implementação de soluções do zero no setor privado e em projetos internacionais, lidando com diferentes contextos tecnológicos, níveis de complexidade e desafios de negócio. Possuo proficiência em inglês no nível C1 (avançado), desenvolvida também por meio de intercâmbio acadêmico internacional promovido pela Seda College.",
                          en: "Throughout my career, I've worked on modernizing legacy systems in the public sector, designing digital products, architecting and implementing solutions from scratch in the private sector, and on international projects, dealing with different technology contexts, levels of complexity and business challenges. I'm proficient in English at C1 (advanced) level, which I also developed through an international academic exchange program run by Seda College.",
                        })}
                      </p>
                      <button
                        type="button"
                        onClick={() => setTechBioExpanded((v) => !v)}
                        aria-expanded={techBioExpanded}
                        className="min-h-[44px] flex items-center text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors md:hidden"
                      >
                        {techBioExpanded
                          ? t({ pt: "Ler menos", en: "Read less" })
                          : t({ pt: "Ler mais", en: "Read more" })}
                      </button>
                    </motion.div>
                  </div>

                  {/* The asset is already a half MacBook: never crop it (no object-cover), and
                      keep it flush right so the other half appears to run off the card. */}
                  <div className="flex items-center justify-end pb-8 pl-6 md:py-12 md:pl-0">
                    <Image
                      src="/images/img-site-pn.webp"
                      alt={t({
                        pt: "Metade esquerda de um MacBook Pro com código aberto no editor",
                        en: "Left half of a MacBook Pro with code open in the editor",
                      })}
                      width={1200}
                      height={1200}
                      unoptimized
                      className="h-auto w-full max-w-[560px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <SkillsTools />

          {/* PROJETOS EM DESTAQUE - REDESENHADO */}
          <section
            id="projects"
            className="relative scroll-mt-10 py-14 overflow-x-hidden"
          >
            <div className="mx-auto max-w-7xl px-6 xs:px-7 sm:px-8 lg:px-12 2xl:max-w-8xl">
              <div className="mb-5 sm:mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 sm:gap-y-0">
                <motion.h2
                  variants={fadeInHeading}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewportSettings}
                  className="text-[clamp(1.5rem,7.5vw,2.5rem)] leading-tight md:text-[3.30rem] md:leading-normal font-black text-white"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {t({ pt: "Projetos em Destaque", en: "Featured Projects" })}
                </motion.h2>
                <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-zinc-400">
                  <Lock aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  {t({ pt: "NÃO EXIBIDOS DADOS SENSÍVEIS", en: "SENSITIVE DATA NOT SHOWN" })}
                </p>
              </div>

              {/* Cards de projetos - somente carrossel deslizante */}
              <motion.div
                variants={staggerList}
                initial="hidden"
                whileInView="show"
                viewport={viewportSettings}
                className="mb-8 space-y-4"
              >
                {projectFilters.length > 1 && (
                  <div className="relative sm:hidden">
                    <label htmlFor="project-filter-select" className="sr-only">
                      {t({ pt: "Filtrar projetos", en: "Filter projects" })}
                    </label>
                    <select
                      id="project-filter-select"
                      value={projectFilter ?? ""}
                      onChange={(event) => {
                        setProjectFilter(event.target.value === "" ? null : event.target.value);
                        setFeaturedCurrentIndex(0);
                        featuredScrollRef.current?.scrollTo({ left: 0 });
                      }}
                      className={`w-full appearance-none rounded-xl border bg-white/[0.03] px-4 py-2.5 pr-11 text-base text-white transition-colors focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/25 ${
                        projectFilter === null ? "border-white/15" : "border-violet-400/40"
                      }`}
                    >
                      <option value="" className="bg-zinc-900">
                        {t({ pt: "Todos", en: "All" })}
                      </option>
                      {projectFilters.map((filter) => (
                        <option key={filter.key} value={filter.key} className="bg-zinc-900">
                          {t(filter.label)}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-violet-300" />
                  </div>
                )}

                {projectFilters.length > 1 && (
                  <div className="hidden sm:flex flex-wrap justify-start gap-2" role="group" aria-label={t({ pt: "Filtrar projetos", en: "Filter projects" })}>
                    <button
                      type="button"
                      onClick={() => {
                        setProjectFilter(null);
                        setFeaturedCurrentIndex(0);
                        featuredScrollRef.current?.scrollTo({ left: 0 });
                      }}
                      aria-pressed={projectFilter === null}
                      className={`px-3.5 py-2 lg:px-3 lg:py-1 rounded-full text-[13px] lg:text-xs font-medium border transition-colors ${
                        projectFilter === null
                          ? "bg-gradient-to-r from-violet-600 to-fuchsia-500 border-transparent text-white"
                          : "border-white/15 text-zinc-400 hover:text-zinc-200 hover:border-white/25"
                      }`}
                    >
                      {t({ pt: "Todos", en: "All" })}
                    </button>
                    {projectFilters.map((filter) => (
                      <button
                        key={filter.key}
                        type="button"
                        onClick={() => {
                          setProjectFilter((prev) => (prev === filter.key ? null : filter.key));
                          setFeaturedCurrentIndex(0);
                          featuredScrollRef.current?.scrollTo({ left: 0 });
                        }}
                        aria-pressed={projectFilter === filter.key}
                        className={`px-3.5 py-2 lg:px-3 lg:py-1 rounded-full text-[13px] lg:text-xs font-medium border transition-colors ${
                          projectFilter === filter.key
                            ? "bg-gradient-to-r from-violet-600 to-fuchsia-500 border-transparent text-white"
                            : "border-white/15 text-zinc-400 hover:text-zinc-200 hover:border-white/25"
                        }`}
                      >
                        {t(filter.label)}
                      </button>
                    ))}
                  </div>
                )}

                <div
                  ref={featuredScrollRef}
                  onScroll={updateFeaturedScrollProgress}
                  // Full-bleed rail: --edge is the distance from the screen edge to the page
                  // container, so the first card lines up with the title at rest and the
                  // cards fade out at both screen edges once scrolled.
                  className="[--gutter:1.5rem] xs:[--gutter:1.75rem] sm:[--gutter:2rem] lg:[--gutter:3rem] [--container:80rem] 2xl:[--container:90rem] [--edge:calc(max(0px,(100vw-var(--container))/2)+var(--gutter))] [--fade:min(var(--edge),7rem)] mx-[calc(50%-50vw)] px-[var(--edge)] scroll-px-[var(--edge)] flex items-start sm:items-stretch gap-8 sm:gap-4 xl:gap-6 overflow-x-auto transition-[height] duration-300 overflow-y-hidden overscroll-x-contain snap-x snap-mandatory scroll-smooth pt-1 pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                  style={{
                    height: railHeight,
                    maskImage: "linear-gradient(90deg, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent)",
                    WebkitMaskImage: "linear-gradient(90deg, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent)",
                  }}
                >
                  {visibleSecondaryProjects.length === 0 && (
                    <p className="text-sm text-zinc-400 py-6">
                      {t({ pt: "Nenhum projeto nessa categoria.", en: "No projects in this category." })}
                    </p>
                  )}
                  {visibleSecondaryProjects.map((project, index) => {
                    const expanded = !project.caseStudy && expandedProject === project.title;
                    const moreClass =
                      "inline-flex min-h-[44px] w-fit items-center gap-1 text-sm lg:min-h-[36px] lg:text-[13px] font-medium text-violet-300 transition-colors hover:text-violet-200";

                    return (
                      <motion.article
                        key={project.title}
                        custom={index}
                        variants={fadeUpItem}
                        initial="hidden"
                        animate="show"
                        className="card-surface-2 group snap-start shrink-0 w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)] xl:w-[min(35rem,calc((100vw-var(--edge)-8.5rem)/3))] rounded-3xl overflow-hidden flex flex-col hover:border-violet-400/20 hover:-translate-y-1 transition-all duration-300"
                      >
                        <div className="relative aspect-[2/1] w-full overflow-hidden bg-[#1a1425]">
                          {project.badge && (
                            <div
                              className={`absolute -right-[46px] top-6 z-20 flex h-5 w-40 rotate-45 items-center justify-center pointer-events-none shadow-sm shadow-black/30 ${
                                project.badgeColor === "sky" ? "bg-sky-400" : "bg-amber-400"
                              }`}
                            >
                              <span className="text-[10px] font-bold uppercase leading-none lg:text-[8.5px] lg:tracking-wide text-zinc-950 whitespace-nowrap">
                                {t(project.badge)}
                              </span>
                            </div>
                          )}
                          {project.thumb ? (
                            <>
                              <Image
                                src={project.thumb}
                                alt={`${t({ pt: "Capa do projeto", en: "Project cover" })}: ${project.title}`}
                                fill
                                sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 560px"
                                loading="eager"
                                className="object-cover object-center"
                              />
                              <div className="absolute inset-0 bg-gradient-to-br from-violet-950/25 via-black/15 to-black/20 opacity-100 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none" />
                            </>
                          ) : (
                            <div className="h-full w-full bg-gradient-to-br from-violet-600/35 via-fuchsia-500/20 to-violet-900/40" />
                          )}
                          <CategoryBadge labels={project.category.map(t)} />
                        </div>
                        <div className={`relative flex-1 flex flex-col p-5 sm:p-3.5 md:p-4 overflow-hidden ${project.bgClass}`}>
                          <div className="relative flex-1 flex flex-col">
                            <h3 className="text-lg sm:text-base font-bold leading-snug text-white">
                              {project.title}
                            </h3>
                            <p
                              id={`project-text-${index}`}
                              className={`mt-2 text-[15px] sm:text-sm text-zinc-400 leading-relaxed lg:text-[13px] xl:text-sm ${
                                expanded ? "" : "line-clamp-2 min-h-[2lh]"
                              }`}
                            >
                              {t(project.blurb)}
                            </p>
                            {project.caseStudy ? (
                              <Link
                                href={lang === "en" ? `/en${project.caseStudy}` : project.caseStudy}
                                onClick={() => track("case_study_click", { project: project.title })}
                                aria-label={`${t({ pt: "Ver mais sobre", en: "See more about" })} ${project.title}`}
                                className={moreClass}
                              >
                                {t({ pt: "Ver mais", en: "See more" })}
                              </Link>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setExpandedProject(expanded ? null : project.title)}
                                aria-expanded={expanded}
                                aria-controls={`project-text-${index}`}
                                className={moreClass}
                              >
                                {expanded ? t({ pt: "Ver menos", en: "See less" }) : t({ pt: "Ver mais", en: "See more" })}
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                                />
                              </button>
                            )}
                            {/* No case study to hold them, so the numbers and stack open here. */}
                            {expanded && (
                              <div className="mb-2 mt-2 space-y-3">
                                {project.impact && (
                                  <ul className="flex flex-wrap gap-1.5">
                                    {project.impact.map((stat) => {
                                      const Icon = stat.icon;
                                      return (
                                        <li
                                          key={stat.value.pt + stat.label.pt}
                                          className="flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1.5 text-xs leading-none ring-1 lg:py-1 lg:text-[11px] ring-white/10"
                                        >
                                          <Icon aria-hidden="true" className="h-3 w-3 shrink-0 text-violet-300" />
                                          <span className="font-semibold text-white">{t(stat.value)}</span>
                                          {t(stat.label) && <span className="text-zinc-400">{t(stat.label)}</span>}
                                        </li>
                                      );
                                    })}
                                  </ul>
                                )}
                                <div className="-ml-1 flex flex-wrap gap-1">
                                  {project.tags.map((tag) => (
                                    <ProjectTagIcon key={tag} tag={tag} />
                                  ))}
                                </div>
                              </div>
                            )}
                            <div className="mt-auto pt-3">
                              <p className="flex items-start gap-2 border-t border-white/[0.07] pt-3 text-[13px] leading-snug text-zinc-400">
                                <Building2 aria-hidden="true" className="mt-[3px] h-3 w-3 shrink-0 text-violet-300" />
                                <span>
                                  {t(project.owner.label)}: {t(project.owner.value)}
                                </span>
                              </p>
                              <div className="mt-3">{renderProjectCta(project)}</div>
                            </div>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>

                <div className={featuredScrollable ? "pt-4" : "hidden"}>
                  <SegmentedProgress total={visibleSecondaryProjects.length} current={featuredCurrentIndex} />
                  <p
                    className="mt-4 text-center text-lg font-semibold leading-none tabular-nums"
                    style={{ fontFamily: "var(--font-space-grotesk)", color: "#e879f9" }}
                  >
                    {featuredCurrentIndex + 1}/{visibleSecondaryProjects.length}
                  </p>
                  <p className="mt-2.5 text-center text-[13px] leading-snug text-balance lg:text-[11.5px] lg:leading-none text-zinc-400">
                    {visibleSecondaryProjects[featuredCurrentIndex]?.title}
                  </p>
                </div>
              </motion.div>

            </div>
          </section>

          {/* TRAJETÓRIA PROFISSIONAL - Discreto e Elegante */}
          <section id="experience" className="relative scroll-mt-10 py-14">
            <div className="mx-auto max-w-7xl px-6 xs:px-7 sm:px-8 lg:px-12 2xl:max-w-8xl">
              <motion.h2
                variants={fadeInHeading}
                initial="hidden"
                whileInView="show"
                viewport={viewportSettings}
                className="text-[clamp(1.5rem,7.5vw,2.5rem)] leading-tight md:text-[3.30rem] md:leading-normal font-black text-white mb-8 md:mb-12 text-left"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {t({ pt: "Trajetória Profissional", en: "Professional Journey" })}
              </motion.h2>
              <ExperienceTimeline />
            </div>
          </section>

          {/* RECOMENDAÇÕES DO LINKEDIN */}
          <section id="testimonials" className="relative py-14">
            <div className="mx-auto max-w-7xl px-6 xs:px-7 sm:px-8 lg:px-12 2xl:max-w-8xl">
              <Testimonials />
            </div>
          </section>

          {/* SOBRE MIM - Card Unificado Criativo */}
          <section
            id="about"
            className="relative scroll-mt-10 overflow-x-clip pt-14"
          >
            <div className="mx-auto max-w-7xl px-6 xs:px-7 sm:px-8 lg:px-12 2xl:max-w-8xl">
              <div className="relative">
                <div className="relative z-10 grid md:grid-cols-2 gap-12 pt-4 md:gap-10 md:pt-12 items-center">
                  {/* Coluna da imagem */}
                  <div className="flex items-center justify-center">
                    <div className="relative w-full max-w-[250px] xs:max-w-[280px] lg:max-w-[360px] aspect-square">
                      <div className="relative w-full h-full rounded-full p-[16px] bg-gradient-to-br from-fuchsia-500 via-purple-600 to-violet-800 shadow-[0_0_40px_rgba(147,51,234,0.3)]">
                        <div className="relative w-full h-full rounded-full overflow-hidden">
                          <Image
                            src="/pontes-institucional.png"
                            alt="Francisco Pontes"
                            fill
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover"
                            priority
                          />
                        </div>
                      </div>

                      {/* Emojis de hobbies seguindo a curva da borda, balançando juntos ao longo da linha */}
                      <motion.div
                        className="absolute inset-0"
                        animate={{ rotate: [0, 5, 0, -5, 0] }}
                        transition={{
                          duration: 10,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        {[
                          { emoji: "🦍", angle: 0 },
                          { emoji: "🏋️", angle: 18 },
                          { emoji: "🏃", angle: 36 },
                          { emoji: "⚽", angle: 54 },
                          { emoji: "🏁", angle: 72 },
                          { emoji: "🚗", angle: 90 },
                          { emoji: "📱", angle: 108 },
                          { emoji: "📚", angle: 126 },
                          { emoji: "🧠", angle: 144 },
                          { emoji: "🚀", angle: 162 },
                          { emoji: "🤖", angle: 180 },
                          { emoji: "👾", angle: 198 },
                          { emoji: "💪🏼", angle: 216 },
                          { emoji: "👨🏻‍💻", angle: 234 },
                          { emoji: "🔥", angle: 252 },
                          { emoji: "🥋", angle: 270 },
                          { emoji: "🏋🏻", angle: 288 },
                          { emoji: "📈", angle: 306 },
                          { emoji: "📸", angle: 324 },
                          { emoji: "🏇🏻", angle: 342 },
                        ].map(({ emoji, angle }, index) => {
                          const rad = (angle * Math.PI) / 180;
                          const x = (50 + 52 * Math.cos(rad)).toFixed(4);
                          const y = (50 + 52 * Math.sin(rad)).toFixed(4);
                          return (
                            <motion.span
                              key={emoji}
                              style={{
                                left: `${x}%`,
                                top: `${y}%`,
                              }}
                              className="absolute"
                              initial={{ opacity: 0, scale: 2.4, x: "-50%", y: "-50%" }}
                              whileInView={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                              viewport={viewportSettings}
                              transition={{
                                duration: 0.7,
                                ease: easeOut,
                                delay: index * 0.12,
                              }}
                            >
                              <motion.span
                                animate={{ rotate: [0, -5, 0, 5, 0] }}
                                whileHover={{ scale: 1.35 }}
                                transition={{
                                  duration: 10,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                                className="flex items-center justify-center text-[28px] lg:text-4xl drop-shadow-lg cursor-pointer"
                              >
                                {emoji}
                              </motion.span>
                            </motion.span>
                          );
                        })}
                      </motion.div>
                    </div>
                  </div>

                  {/* Coluna do formulário */}
                  <div className="flex flex-col justify-center">
                    <motion.h2
                      variants={fadeInHeading}
                      initial="hidden"
                      whileInView="show"
                      viewport={viewportSettings}
                      className="text-2xl font-bold text-white"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                        {lang === "pt" ? "Vamos conversar!" : "Let's talk!"}
                      </span>
                    </motion.h2>
                    <ContactForm onSuccess={() => track("home_contact_form_submitted")} />
                  </div>
                </div>

                {/* Links sociais: mesmo respiro acima (form) e abaixo (rodapé) */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={viewportSettings}
                  transition={{ duration: 1.1, ease: easeOut }}
                  className="relative z-10 flex items-center justify-center gap-5 py-14 md:py-16"
                >
                  {SOCIAL_LINKS.map(({ href, label, hint, icon: Icon, iconClass }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t(hint)}
                      className="group relative flex h-14 w-14 items-center justify-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300"
                    >
                      <Icon
                        aria-hidden="true"
                        className={`h-10 w-10 transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none ${iconClass}`}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[#141418] px-2.5 py-1.5 text-[13px] font-semibold leading-snug text-zinc-100 opacity-0 shadow-xl shadow-black/40 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        {t(hint)}
                      </span>
                    </a>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>

        </main>

        <SiteFooter impactStats={impactStats} />
      </div>
    </div>
  );
}
