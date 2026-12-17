// Marcos da sua trajetória, exibidos na seção "Trajetória".
// Enquanto esta lista estiver vazia, a seção fica escondida do site.
//
// Exemplo de item:
// {
//   date: { PT: "Março 2025", EN: "March 2025" },
//   title: { PT: "Comecei a programar", EN: "Started programming" },
//   description: {
//     PT: "O que aconteceu e por que foi importante.",
//     EN: "What happened and why it mattered.",
//   },
// },

export type JourneyItem = {
  date: { PT: string; EN: string };
  title: { PT: string; EN: string };
  description: { PT: string; EN: string };
};

export const JOURNEY: JourneyItem[] = [];
