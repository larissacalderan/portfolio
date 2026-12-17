"use client";

import Image from "next/image";
import { Code2, Server, Sparkles } from "lucide-react";

import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "./LanguageProvider";

const BIO_EN = [
  "Full stack developer in training, focused on the JavaScript/TypeScript ecosystem. I've been building projects with React, Next.js, TypeScript, Tailwind CSS and other modern technologies, turning ideas into functional, responsive and well-structured applications.",
  "I like to understand the challenges of each project and create intuitive, organized and maintainable solutions. I'm always learning new technologies, sharpening my skills and following good development practices to keep growing as a professional.",
];

export default function About() {
  const { language } = useLanguage();
  const isPT = language === "PT";

  const bio = isPT ? SITE_CONFIG.description.split("\n\n") : BIO_EN;

  const focus = [
    {
      icon: Code2,
      title: "Front-end",
      text: isPT
        ? "Interfaces responsivas com React, Next.js e Tailwind CSS."
        : "Responsive interfaces with React, Next.js and Tailwind CSS.",
    },
    {
      icon: Server,
      title: "Back-end",
      text: isPT
        ? "APIs e serviços com Node.js, Express e NestJS."
        : "APIs and services with Node.js, Express and NestJS.",
    },
    {
      icon: Sparkles,
      title: isPT ? "Boas práticas" : "Good practices",
      text: isPT
        ? "Código organizado, legível e fácil de manter."
        : "Organized, readable and maintainable code.",
    },
  ];

  return (
    <div className="grid gap-10 md:grid-cols-[220px_1fr] md:gap-14">
      <figure className="max-w-[220px]">
        <Image
          src="/me.jpg"
          alt="Larissa Calderan"
          width={440}
          height={520}
          className="aspect-[4/5] w-full rounded-2xl border border-white/10 object-cover"
        />
        <figcaption className="mt-4">
          <span className="block text-sm font-medium text-white">
            Larissa Calderan
          </span>
          <span className="mt-0.5 block text-xs text-neutral-500">
            {isPT
              ? "Desenvolvedora Full Stack em formação"
              : "Full stack developer in training"}
          </span>
        </figcaption>
      </figure>

      <div>
        <div className="space-y-5 text-[15px] leading-[1.8] text-neutral-300">
          {bio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <h3 className="mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          {isPT ? "Em foco" : "Focus"}
        </h3>

        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {focus.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-4"
            >
              <Icon size={17} strokeWidth={1.8} className="text-white" />
              <span className="mt-3 block text-sm font-medium text-white">
                {title}
              </span>
              <span className="mt-1 block text-[13px] leading-relaxed text-neutral-500">
                {text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
