"use client";

import { useEffect } from "react";

// A página de tecnologias agora é o painel "Habilidades" da home.
// Mantém o endereço antigo funcionando para quem tiver o link salvo.
export default function TechnologiesPage() {
  useEffect(() => {
    window.location.replace("/#habilidades");
  }, []);

  return null;
}
