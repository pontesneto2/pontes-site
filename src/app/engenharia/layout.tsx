import type { Metadata } from "next";

const title = "Engenharia deste site";
const description =
  "Como o próprio fcopts.com.br é construído: stack, CI/CD, decisões técnicas e score de performance medido ao vivo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/engenharia",
  },
  openGraph: {
    type: "article",
    url: "/engenharia",
    title,
    description,
    images: [{ url: "/images/og-fcopontes.png", width: 1200, height: 630, alt: "Francisco Pontes" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-fcopontes.png"],
  },
};

export default function EngenhariaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
