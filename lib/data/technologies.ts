// Technologies organized by category
export interface Technology {
  name: string;
  icon: string;
}

export interface TechnologyCategory {
  title: string;
  description: string;
  /** Versão em inglês do título e da descrição. */
  en: { title: string; description: string };
  technologies: Technology[];
}

export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    title: "Front-end",
    description: "Linguagens, frameworks e bibliotecas de interface",
    en: {
      title: "Front-end",
      description: "Languages, frameworks and UI libraries",
    },
    technologies: [
      { name: "HTML", icon: "html.svg" },
      { name: "CSS", icon: "css.svg" },
      { name: "JavaScript", icon: "javascript.svg" },
      { name: "TypeScript", icon: "typescript.svg" },
      { name: "React", icon: "react.svg" },
      { name: "Next.js", icon: "nextjs.png" },
      { name: "Tailwind CSS", icon: "tailwindcss.svg" },
    ],
  },
  {
    title: "Back-end",
    description: "Ambientes de execução, frameworks e arquitetura de APIs",
    en: {
      title: "Back-end",
      description: "Runtimes, frameworks and API architecture",
    },
    technologies: [
      { name: "Node.js", icon: "nodejs.png" },
      { name: "Express", icon: "expressjs.png" },
      { name: "NestJS", icon: "nestjs.svg" },
      { name: "Python", icon: "python.png" },
      { name: "Java", icon: "javaa.png" },
    ],
  },
  {
    title: "Banco de Dados",
    description: "SGBDs e ORMs",
    en: { title: "Databases", description: "Database systems and ORMs" },
    technologies: [
      { name: "MongoDB", icon: "mongodb.svg" },
      { name: "Prisma", icon: "prisma.png" },
    ],
  },
  {
    title: "DevOps e Ferramentas",
    description: "Desenvolvimento, colaboração e deploy",
    en: {
      title: "DevOps & Tools",
      description: "Development, collaboration and deployment",
    },
    technologies: [
      { name: "Git", icon: "git.svg" },
      { name: "GitHub", icon: "githubdark.svg" },
      { name: "Docker", icon: "docker.svg" },
      
    ],
  },
];

// Icons that need invert filter on dark background
export const INVERTED_TECH_ICONS = [
  "expressjs.png",
  "githubdark.svg",
  "nextjs.png",
  "prisma.png",
];

// Check if icon needs invert filter
export const isInvertedIcon = (techIcon: string): boolean =>
  INVERTED_TECH_ICONS.some((t) => techIcon.includes(t));
