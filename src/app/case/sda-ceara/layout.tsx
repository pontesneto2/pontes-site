import type { Metadata } from "next";
import CaseJsonLd from "@/components/case/CaseJsonLd";

const title = "Estudo de Caso: SDA Ceará";
const description =
  "Evolução do app oficial da Secretaria do Desenvolvimento Agrário do Ceará (SDA): migração de um sistema legado módulo por módulo, em produção, com 1.000+ usuários ativos, 300+ logins simultâneos e orquestração em Kubernetes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/case/sda-ceara",
    languages: {
      "pt-BR": "/case/sda-ceara",
      en: "/en/case/sda-ceara",
      "x-default": "/case/sda-ceara",
    },
  },
  openGraph: {
    type: "article",
    url: "/case/sda-ceara",
    title,
    description,
    locale: "pt_BR",
    alternateLocale: "en_US",
    images: [
      {
        url: "/images/capa-sda-app-v2.png",
        width: 1920,
        height: 1080,
        alt: "Estudo de caso de engenharia mobile de Francisco Pontes: app SDA Ceará (Governo do Estado)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/capa-sda-app-v2.png"],
  },
};

export default function CaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CaseJsonLd
        slug="sda-ceara"
        headline={title}
        description={description}
        image="/images/capa-sda-app-v2.png"
        datePublished="2026-07-20"
        dateModified="2026-12-15"
      />
      {children}
    </>
  );
}
