const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fcopts.com.br";

export default function CaseJsonLd({
  slug,
  headline,
  description,
  image,
  datePublished,
  dateModified,
  lang = "pt",
}: {
  slug: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  lang?: "pt" | "en";
}) {
  const isEn = lang === "en";
  const url = `${siteUrl}${isEn ? "/en" : ""}/case/${slug}`;

  const techArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline,
    description,
    inLanguage: isEn ? "en" : "pt-BR",
    image: image.startsWith("http") ? image : `${siteUrl}${image}`,
    datePublished,
    dateModified,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: "Francisco Pontes",
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: "Francisco Pontes",
      url: siteUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isEn ? "Home" : "Início", item: siteUrl },
      { "@type": "ListItem", position: 2, name: isEn ? "Projects" : "Projetos", item: `${siteUrl}/#projects` },
      { "@type": "ListItem", position: 3, name: headline, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
