"use client";

import { useEffect } from "react";

// A página de projetos agora é um painel da home. Mantém o endereço
// antigo funcionando para quem tiver o link salvo.
export default function ProjectsPage() {
  useEffect(() => {
    window.location.replace("/#projetos");
  }, []);

  return null;
}
