// Mapa de nomes exibidos nos estudos de caso para os slugs reais em
// src/components/skills/icons.generated.ts (mesmo sistema usado no Skills & Tools).
const TECH_ICON_SLUGS: Record<string, string> = {
  "React Native": "react",
  React: "react",
  TypeScript: "typescript",
  JavaScript: "javascript",
  "Next.js": "nextdotjs",
  "Node.js": "nodedotjs",
  "Express.js": "express",
  Express: "express",
  NestJS: "nestjs",
  PostgreSQL: "postgresql",
  Prisma: "prisma",
  Docker: "docker",
  AWS: "aws",
  "Tailwind CSS": "tailwindcss",
  Redis: "redis",
  MySQL: "mysql",
  MongoDB: "mongodb",
  Figma: "figma",
  ".NET": "dotnet",
  "C#": "csharp",
  PHP: "php",
  Laravel: "laravel",
  Git: "git",
  "Power BI": "powerbi",
  SQL: "postgresql",
  Kubernetes: "kubernetes",
  Grafana: "grafana",
  Prometheus: "prometheus",
  Angular: "angular",
  GitHub: "github",
  WordPress: "wordpress",
  Bootstrap: "bootstrap",
  Symfony: "symfony",
  Java: "java",
  Spring: "spring",
  Jira: "jira",
};

export function getTechIconSlug(tag: string): string | undefined {
  return TECH_ICON_SLUGS[tag];
}
