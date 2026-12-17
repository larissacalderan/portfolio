import {
  FolderGit2,
  Layers,
  Route,
  Send,
  User,
  type LucideIcon,
} from "lucide-react";

import { JOURNEY } from "./journey";

export type SectionId =
  | "sobre"
  | "trajetoria"
  | "habilidades"
  | "projetos"
  | "contato";

export type Section = {
  id: SectionId;
  label: { PT: string; EN: string };
  /** Texto curto exibido na tecla. */
  hint: { PT: string; EN: string };
  icon: LucideIcon;
};

const ALL_SECTIONS: Section[] = [
  {
    id: "sobre",
    label: { PT: "Sobre", EN: "About" },
    hint: { PT: "quem sou", EN: "who I am" },
    icon: User,
  },
  {
    id: "trajetoria",
    label: { PT: "Trajetória", EN: "Journey" },
    hint: { PT: "meu caminho", EN: "my path" },
    icon: Route,
  },
  {
    id: "habilidades",
    label: { PT: "Habilidades", EN: "Skills" },
    hint: { PT: "meu stack", EN: "my stack" },
    icon: Layers,
  },
  {
    id: "projetos",
    label: { PT: "Projetos", EN: "Projects" },
    hint: { PT: "do GitHub", EN: "from GitHub" },
    icon: FolderGit2,
  },
  {
    id: "contato",
    label: { PT: "Contato", EN: "Contact" },
    hint: { PT: "vamos falar", EN: "let's talk" },
    icon: Send,
  },
];

/** Seções visíveis no site. A Trajetória só aparece quando tem itens. */
export const SECTIONS: Section[] = ALL_SECTIONS.filter(
  (section) => section.id !== "trajetoria" || JOURNEY.length > 0
);

export function isSectionId(value: string): value is SectionId {
  return SECTIONS.some((section) => section.id === value);
}
