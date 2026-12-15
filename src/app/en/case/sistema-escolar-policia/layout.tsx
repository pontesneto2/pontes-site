import type { Metadata } from "next";
import CaseJsonLd from "@/components/case/CaseJsonLd";

const title = "Case Study: 2nd CPM-CHMJ School System";
const description =
  "COM3 academic management system for the 2nd Military Police School Coronel Hervano Macêdo Júnior, with an AWS cloud backend, SEDUC's Aluno Online portal and an integrated EAD environment.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/en/case/sistema-escolar-policia",
    languages: {
      "pt-BR": "/case/sistema-escolar-policia",
      en: "/en/case/sistema-escolar-policia",
      "x-default": "/case/sistema-escolar-policia",
    },
  },
  openGraph: {
    type: "article",
    url: "/en/case/sistema-escolar-policia",
    title,
    description,
    locale: "en_US",
    alternateLocale: "pt_BR",
    images: [
      {
        url: "/images/sistema-escolar-policia-redesign-hero.png",
        width: 1920,
        height: 1080,
        alt: "2nd Military Police School Coronel Hervano Macêdo Júnior school system",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/sistema-escolar-policia-redesign-hero.png"],
  },
};

export default function EnCaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CaseJsonLd
        slug="sistema-escolar-policia"
        headline={title}
        description={description}
        image="/images/sistema-escolar-policia-redesign-hero.png"
        datePublished="2026-07-22"
        dateModified="2026-12-15"
        lang="en"
      />
      {children}
    </>
  );
}
