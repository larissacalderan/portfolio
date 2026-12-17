"use client";

import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { language } = useLanguage();
  const isPT = language === "PT";

  return (
    <footer className="relative z-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.07] py-6 text-[11px] text-neutral-600 sm:flex-row">
      <p>
        © {new Date().getFullYear()}{" "}
        <span className="text-neutral-400">Larissa Calderan</span>
      </p>

      <p className="font-mono">
        {isPT ? "feito com" : "built with"} Next.js · Tailwind CSS
      </p>
    </footer>
  );
}
