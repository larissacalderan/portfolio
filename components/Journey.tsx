"use client";

import { JOURNEY } from "@/lib/data/journey";
import { useLanguage } from "./LanguageProvider";

export default function Journey() {
  const { language } = useLanguage();

  return (
    <ol className="relative ml-2 border-l border-white/10">
      {JOURNEY.map((item, index) => (
        <li key={index} className="relative pb-10 pl-8 last:pb-0">
          <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#050505] bg-white" />

          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-neutral-400">
            {item.date[language]}
          </span>

          <h3 className="mt-1.5 text-lg font-medium text-white">
            {item.title[language]}
          </h3>

          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-neutral-400">
            {item.description[language]}
          </p>
        </li>
      ))}
    </ol>
  );
}
