
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Terminal,
  Braces,
  Circle,
  GraduationCap,
} from "lucide-react";

const technologies = [
  { name: "JavaScript", color: "#F0DB4F" },
  { name: "TypeScript", color: "#569CD6" },
  { name: "React", color: "#4EC9B0" },
  { name: "Next.js", color: "#D4D4D4" },
  { name: "Java", color: "#CE9178" },
];

const codeLines = [
  {
    number: "01",
    content: (
      <>
        <span className="text-[#C586C0]">const</span>{" "}
        <span className="text-[#DCDCAA]">developer</span>{" "}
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
    <section className="relative isolate overflow-hidden rounded-xl border border-[#27272A] bg-[#09090B]">
      {/* Cabeçalho */}
      <div className="relative flex items-center justify-between border-b border-[#27272A] bg-[#111113] px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F14C4C]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CCA700]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#23D18B]" />
          </div>

          <span className="ml-3 font-mono text-[11px] text-[#858585]">
            larissa.dev / profile
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px] text-[#A6A6A6]">
          <Circle size={7} className="fill-[#4EC9B0] text-[#4EC9B0]" />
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
          <p className="mb-3 font-mono text-sm text-[#4EC9B0]">
            {"<"} hello, world! {"/>"}
          </p>

          <h1 className="text-5xl font-semibold tracking-[-0.06em] text-[#D4D4D4] sm:text-6xl xl:text-7xl">
            Larissa
            <span className="block text-[#569CD6]">
              Calderan.
            </span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[#4EC9B0]/30 bg-[#4EC9B0]/10 px-2.5 py-1 font-mono text-xs text-[#4EC9B0]">
              Full-Stack Developer
            </span>
          </div>

          {/* Graduação */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 flex max-w-sm items-center gap-3 rounded-lg border border-[#27272A] bg-[#111113] px-4 py-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#4EC9B0]/20 bg-[#4EC9B0]/10">
              <GraduationCap
                size={20}
                className="text-[#4EC9B0]"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[#D4D4D4]">
                Graduanda em Engenharia de Software
              </p>
            </div>

            <span className="shrink-0 rounded border border-[#4EC9B0]/25 px-2 py-1 font-mono text-[10px] text-[#4EC9B0]">
              2027
            </span>
          </motion.div>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#B0B0B0] sm:text-base">
            Transformo ideias em soluções digitais através do código.
            Tenho interesse especial por desenvolvimento backend,
            arquitetura de software e cybersecurity. Estou sempre
            explorando, construindo e aprendendo algo novo.
          </p>

          {/* Botões */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-md bg-[#007ACC] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1685CC]"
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
              className="inline-flex items-center gap-2 rounded-md border border-[#27272A] bg-[#111113] px-5 py-3 text-sm text-[#D4D4D4] transition-all duration-300 hover:border-[#569CD6] hover:text-[#569CD6]"
            >
              <Github size={16} />
              GitHub
            </Link>
          </div>
        </motion.div>

        {/* Editor */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative min-w-0"
        >
          {/* Identificação */}
          <div className="absolute -right-2 -top-7 z-20 hidden items-center gap-2 rounded-lg border border-[#27272A] bg-[#111113] p-2.5 shadow-xl sm:flex">
            <div className="relative h-9 w-9 overflow-hidden rounded-md">
              <Image
                src="/me.jpg"
                alt="Larissa Calderan"
                fill
                sizes="36px"
                className="object-cover object-top"
              />
            </div>

            <div className="pr-2">
              <p className="text-xs font-medium text-[#D4D4D4]">
                Larissa
              </p>
              <p className="font-mono text-[10px] text-[#4EC9B0]">
                developer.ts
              </p>
            </div>
          </div>

          {/* Janela de código */}
          <div className="overflow-hidden rounded-lg border border-[#27272A] bg-[#09090B] shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between border-b border-[#27272A] bg-[#111113]">
              <div className="flex items-center gap-2 border-r border-[#27272A] bg-[#09090B] px-4 py-3">
                <Braces size={14} className="text-[#DCDCAA]" />

                <span className="font-mono text-xs text-[#D4D4D4]">
                  about.ts
                </span>

                <span className="h-1.5 w-1.5 rounded-full bg-[#569CD6]" />
              </div>

              <span className="px-4 font-mono text-[10px] text-[#858585]">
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
                    <span className="w-4 shrink-0 select-none text-right text-[#858585]">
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

            {/* Rodapé */}
            <div className="flex items-center justify-between border-t border-[#27272A] bg-[#111113] px-4 py-2.5">
              <div className="flex items-center gap-3 font-mono text-[10px] text-[#858585]">
                <span className="flex items-center gap-1.5">
                  <Terminal size={12} className="text-[#569CD6]" />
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
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech.name}
                  className="rounded-md border border-[#27272A] bg-[#111113] px-3 py-2 font-mono text-[11px] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#569CD6]/60"
                  style={{ color: tech.color }}
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
