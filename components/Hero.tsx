"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { useGitHubRepos } from "@/hooks/useGitHubRepos";
import { TECHNOLOGY_CATEGORIES } from "@/lib/data/technologies";
import type { SectionId } from "@/lib/data/sections";
import { playTick } from "@/lib/keySound";
import { useLanguage } from "./LanguageProvider";

const TECH_COUNT = TECHNOLOGY_CATEGORIES.reduce(
  (total, category) => total + category.technologies.length,
  0
);

function CodeCard({ isPT }: { isPT: boolean }) {
  const keys = isPT
    ? { name: "nome", focus: "foco", stack: "stack", learning: "aprendendo" }
    : { name: "name", focus: "focus", stack: "stack", learning: "learning" };

  const lines = [
    <>
      <span className="text-[#569CD6]">export const</span>{" "}
      <span className="text-[#4FC1FF]">larissa</span>{" "}
      <span className="text-neutral-400">=</span>{" "}
      <span className="text-[#DCDCAA]">{"{"}</span>
    </>,
    <>
      {"  "}
      <span className="text-[#9CDCFE]">{keys.name}</span>
      <span className="text-neutral-400">: </span>
      <span className="text-[#CE9178]">&quot;Larissa Calderan&quot;</span>,
    </>,
    <>
      {"  "}
      <span className="text-[#9CDCFE]">{keys.focus}</span>
      <span className="text-neutral-400">: </span>
      <span className="text-[#CE9178]">&quot;Full Stack&quot;</span>,
    </>,
    <>
      {"  "}
      <span className="text-[#9CDCFE]">{keys.stack}</span>
      <span className="text-neutral-400">: [</span>
      <span className="text-[#CE9178]">&quot;TypeScript&quot;</span>,{" "}
      <span className="text-[#CE9178]">&quot;React&quot;</span>,{" "}
      <span className="text-[#CE9178]">&quot;Node.js&quot;</span>
      <span className="text-neutral-400">]</span>,
    </>,
    <>
      {"  "}
      <span className="text-[#9CDCFE]">{keys.learning}</span>
      <span className="text-neutral-400">: </span>
      <span className="text-[#569CD6]">true</span>,
    </>,
    <>
      <span className="text-[#DCDCAA]">{"}"}</span>
      <span className="text-neutral-400">;</span>
    </>,
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d0d0f]">
      <div className="flex items-center border-b border-white/[0.06] bg-white/[0.02]">
        <span className="flex items-center gap-2 border-r border-white/[0.06] border-t border-t-[#4EC9B0] bg-[#0d0d0f] px-4 py-2 font-mono text-[11px] text-neutral-300">
          <span className="rounded-sm bg-[#3178C6] px-1 text-[8px] font-bold leading-[14px] text-white">
            TS
          </span>
          larissa.ts
        </span>
      </div>

      <pre className="overflow-x-auto py-3 font-mono text-[12px] leading-[1.75] text-neutral-300">
        {lines.map((line, index) => (
          <div key={index} className="flex">
            <span className="w-10 shrink-0 select-none pr-4 text-right text-neutral-600">
              {index + 1}
            </span>
            <code className="whitespace-pre">{line}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}

export default function Hero({
  onOpen,
}: {
  onOpen: (id: SectionId) => void;
}) {
  const { language } = useLanguage();
  const isPT = language === "PT";
  const { repos, loading } = useGitHubRepos();

  const stats = [
    {
      value: loading || !repos ? "—" : String(repos.length),
      label: isPT ? "repositórios públicos" : "public repositories",
    },
    {
      value: String(TECH_COUNT),
      label: isPT ? "tecnologias no stack" : "technologies in my stack",
    },
    {
      value: "JS/TS",
      label: isPT ? "ecossistema principal" : "main ecosystem",
    },
  ];

  return (
    <motion.section
      aria-label={isPT ? "Apresentação" : "Intro"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-10 flex flex-col"
    >
      <div className="flex items-center gap-4">
        <Image
          src="/me.jpg"
          alt="Larissa Calderan"
          width={56}
          height={56}
          priority
          className="h-14 w-14 rounded-xl border border-white/10 object-cover"
        />

        <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] text-neutral-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          {isPT ? "Aberta a oportunidades" : "Open to opportunities"}
        </span>
      </div>

      <p className="mt-7 font-mono text-[12px] text-neutral-500">
        {isPT
          ? "// desenvolvedora full stack em formação"
          : "// full stack developer in training"}
      </p>

      <h1 className="mt-3 text-[clamp(3rem,6.2vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-white">
        Larissa
        <span className="block text-neutral-500">
          Calderan
          <span
            aria-hidden="true"
            className="caret ml-2 inline-block h-[0.72em] w-[0.09em] translate-y-[0.04em] bg-white"
          />
        </span>
      </h1>

      <p className="mt-6 max-w-md text-[15px] leading-relaxed text-neutral-400">
        {isPT
          ? "Desenvolvedora de software em formação, apaixonada por tecnologia e sempre em busca de aprender mais."
          : "Software developer in training, passionate about technology and always looking to learn more."}
      </p>

      <dl className="mt-8 grid max-w-lg grid-cols-3 border-y border-white/[0.08]">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`py-4 ${index > 0 ? "border-l border-white/[0.08] pl-4" : "pr-4"}`}
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd className="text-2xl font-semibold tracking-tight text-white">
              {stat.value}
            </dd>
            <dd
              aria-hidden="true"
              className="mt-1 text-[11px] leading-snug text-neutral-500"
            >
              {stat.label}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            playTick();
            onOpen("projetos");
          }}
          className="group flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[13px] font-medium text-black transition-colors hover:bg-neutral-200"
        >
          {isPT ? "Ver projetos" : "See projects"}
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>

        <button
          type="button"
          onClick={() => {
            playTick();
            onOpen("contato");
          }}
          className="rounded-lg border border-white/15 px-4 py-2.5 text-[13px] text-neutral-300 transition-colors hover:border-white/35 hover:text-white"
        >
          {isPT ? "Falar comigo" : "Get in touch"}
        </button>
      </div>

      <div className="mt-8 max-w-lg">
        <CodeCard isPT={isPT} />
      </div>
    </motion.section>
  );
}
