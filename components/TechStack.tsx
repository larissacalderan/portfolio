"use client";

import Image from "next/image";

import {
  TECHNOLOGY_CATEGORIES,
  isInvertedIcon,
} from "@/lib/data/technologies";
import { useLanguage } from "./LanguageProvider";


export default function TechStack() {
  const { language } = useLanguage();
  const isPT = language === "PT";

  return (
    <div className="border-b border-white/[0.07]">
      {TECHNOLOGY_CATEGORIES.map((category, index) => {
        const title = isPT ? category.title : category.en.title;
        const description = isPT
          ? category.description
          : category.en.description;

        return (
          <section
            key={category.title}
            aria-labelledby={`categoria-${index}`}
            className="grid gap-5 border-t border-white/[0.07] py-7 md:grid-cols-[230px_1fr] md:gap-10"
          >
            <div>
              <span
                className="font-mono text-[11px] text-neutral-500"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3
                id={`categoria-${index}`}
                className="mt-1 text-lg font-medium text-white"
              >
                {title}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-neutral-500">
                {description}
              </p>
            </div>

            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {category.technologies.map((tech) => (
                <li
                  key={tech.name}
                  className="group flex min-w-0 items-center gap-3 rounded-lg border border-white/[0.07] bg-white/[0.015] px-3 py-2.5 transition-colors hover:border-white/20"
                >
                  <span className="relative h-7 w-7 shrink-0 rounded-md bg-black/40">
                    <Image
                      src={`/${tech.icon}`}
                      alt=""
                      fill
                      sizes="28px"
                      className={`object-contain p-1 opacity-80 grayscale transition-[filter,opacity] group-hover:opacity-100 ${
                        isInvertedIcon(tech.icon) ? "invert" : ""
                      }`}
                    />
                  </span>
                  <span className="truncate text-sm text-neutral-200">
                    {tech.name}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
