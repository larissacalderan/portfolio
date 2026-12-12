
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Github,
  Terminal,
  Braces,
  Sparkles,
  ChevronRight,
  Circle,
} from "lucide-react";

const technologies = [
  { name: "JavaScript", color: "#F0DB4F" },
  { name: "TypeScript", color: "#569CD6" },
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#D4D4D4" },
  { name: "Java", color: "#E8A05A" },
];

const codeLines = [
  {
    number: "01",
    content: (
      <>
        <span className="text-[#C586C0]">const</span>{" "}
        <span className="text-[#9CDCFE]">developer</span>{" "}
        <span className="text-[#D4D4D4]">= {"{"}</span>
      </>
    ),
  },
  {
    number: "02",
    content: (
      <>
        &nbsp;&nbsp;<span className="text-[#9CDCFE]">name</span>:{" "}
        <span className="text-[#CE9178]">"Larissa Calderan"</span>,
      </>
    ),
  },
  {
    number: "03",
    content: (
      <>
        &nbsp;&nbsp;<span className="text-[#9CDCFE]">role</span>:{" "}
        <span className="text-[#CE9178]">"Full-Stack Developer"</span>,
      </>
    ),
  },
  {
    number: "04",
    content: (
      <>
        &nbsp;&nbsp;<span className="text-[#9CDCFE]">education</span>:{" "}
        <span className="text-[#CE9178]">"Software Engineering"</span>,
      </>
    ),
  },
  {
    number: "05",
    content: (
      <>
        &nbsp;&nbsp;<span className="text-[#9CDCFE]">focus</span>: [
        <span className="text-[#CE9178]">"Backend"</span>,{" "}
        <span className="text-[#CE9178]">"Cybersecurity"</span>],
      </>
    ),
  },
  {
    number: "06",
    content: (
      <>
        &nbsp;&nbsp;<span className="text-[#9CDCFE]">passion</span>:{" "}
        <span className="text-[#CE9178]">
          "Building things that matter"
        </span>
        ,
      </>
    ),
  },
  {
    number: "07",
    content: <span className="text-[#D4D4D4]">{"};"}</span>,
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
      {/* Efeitos de luz */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-blue-500/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-purple-500/[0.07] blur-[100px]" />

      {/* Cabeçalho do componente */}
      <div className="relative flex items-center justify-between border-b border-white/[0.08] px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>

          <span className="ml-3 font-mono text-[11px] text-gray-500">
            larissa.dev / profile
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px] text-gray-500">
          <Circle
            size={7}
            className="fill-[#4EC9B0] text-[#4EC9B0]"
          />
          AVAILABLE TO BUILD
        </div>
      </div>

      <div className="relative grid gap-10 p-6 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12 lg:p-12">
        {/* Apresentação */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 min-w-0"
        >
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-400/[0.08]">
              <Sparkles size={17} className="text-purple-300" />
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-purple-300">
                Beyond the code
              </p>
              <p className="text-xs text-gray-500">
                Um pouco sobre mim
              </p>
            </div>
          </div>

          <p className="mb-2 font-mono text-sm text-[#4EC9B0]">
            {"<"} hello, world! {"/>"}
          </p>

          <h1 className="text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl xl:text-7xl">
            Larissa
            <span className="block bg-gradient-to-r from-[#569CD6] via-[#C586C0] to-[#CE9178] bg-clip-text text-transparent">
              Calderan.
            </span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[#4EC9B0]/20 bg-[#4EC9B0]/[0.07] px-2.5 py-1 font-mono text-xs text-[#4EC9B0]">
              Full-Stack Developer
            </span>

            <span className="rounded-md border border-[#569CD6]/20 bg-[#569CD6]/[0.07] px-2.5 py-1 font-mono text-xs text-[#569CD6]">
              Software Engineering
            </span>
          </div>

          <p className="mt-6 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
            Transformo ideias em soluções digitais através do código.
            Tenho interesse especial por desenvolvimento backend,
            arquitetura de software e cybersecurity. Estou sempre
            explorando, construindo e aprendendo algo novo.
          </p>

          {/* Ações */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[#D4D4D4]"
            >
              Explorar projetos

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              href="https://github.com/larissacalderan"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm text-gray-300 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.04] hover:text-white"
            >
              <Github size={16} />
              GitHub
            </Link>
          </div>

          {/* Informações complementares */}
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.08] pt-6">
            <div className="flex items-center gap-2">
              <Code2 size={15} className="text-[#569CD6]" />
              <span className="font-mono text-[11px] text-gray-500">
                Always building
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Braces size={15} className="text-[#C586C0]" />
              <span className="font-mono text-[11px] text-gray-500">
                Driven by curiosity
              </span>
            </div>
          </div>
        </motion.div>

        {/* Editor de código */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative min-w-0"
        >
          {/* Identificação flutuante */}
          <div className="absolute -right-2 -top-7 z-20 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#111318] p-2.5 shadow-xl sm:flex">
            <div className="relative h-9 w-9 overflow-hidden rounded-lg">
              <Image
                src="/me.jpg"
                alt="Larissa Calderan"
                fill
                sizes="36px"
                className="object-cover object-top"
              />
            </div>

            <div className="pr-2">
              <p className="text-xs font-medium text-white">
                Larissa
              </p>
              <p className="font-mono text-[10px] text-[#4EC9B0]">
                developer.ts
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0D1117]/95 shadow-2xl shadow-black/20">
            {/* Abas */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.025]">
              <div className="flex items-center gap-2 border-r border-white/[0.08] bg-white/[0.035] px-4 py-3">
                <Braces size={14} className="text-[#E8A05A]" />

                <span className="font-mono text-xs text-gray-300">
                  about.ts
                </span>

                <span className="h-1.5 w-1.5 rounded-full bg-[#569CD6]" />
              </div>

              <span className="px-4 font-mono text-[10px] text-gray-600">
                TypeScript
              </span>
            </div>

            {/* Código */}
            <div className="overflow-x-auto px-3 py-6 sm:px-5">
              <div className="min-w-[320px] space-y-3 font-mono text-[11px] leading-relaxed sm:text-xs">
                <div className="mb-5 text-[#6A9955]">
                  {"//"} A developer is not just a job title.
                </div>

                {codeLines.map((line) => (
                  <div key={line.number} className="flex gap-5">
                    <span className="w-4 shrink-0 select-none text-right text-gray-700">
                      {line.number}
                    </span>

                    <span className="whitespace-pre">
                      {line.content}
                    </span>
                  </div>
                ))}

                <div className="pt-3 text-[#6A9955]">
                  {"//"} Currently writing the next chapter...
                </div>
              </div>
            </div>

            {/* Rodapé do editor */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.025] px-4 py-2.5">
              <div className="flex items-center gap-3 font-mono text-[10px] text-gray-500">
                <span className="flex items-center gap-1.5">
                  <Terminal size={12} />
                  main
                </span>

                <span>UTF-8</span>
              </div>

              <span className="font-mono text-[10px] text-[#4EC9B0]">
                Ready to compile
              </span>
            </div>
          </div>

          {/* Tecnologias */}
          <div className="mt-5">
            <div className="mb-3 flex items-center gap-2">
              <ChevronRight size={14} className="text-[#C586C0]" />

              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-500">
                Tools I work with
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech.name}
                  className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-2 font-mono text-[11px] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20"
                  style={{ color: tech.color }}
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Rodapé */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-3 font-mono text-[10px] text-gray-600 sm:px-8">
        <span>LATITUDE: CURIOSITY / LONGITUDE: CREATIVITY</span>

        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4EC9B0]" />
          SYSTEM OPERATIONAL
        </span>
      </div>
    </section>
  );
}
