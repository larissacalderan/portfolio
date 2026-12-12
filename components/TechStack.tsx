
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { TECHNOLOGIES, isInvertedIcon } from "@/lib/data/tech-stack";

export default function TechStack() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      aria-label="Tecnologias utilizadas"
      className="relative left-1/2 w-screen max-w-none -translate-x-1/2 overflow-hidden border-y border-[#27272A] bg-[#09090B] py-7"
    >
      {/* IDENTIFICAÇÃO */}
      <div className="mb-6 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-[#569CD6]" />

        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-[#858585]">
          Tecnologias & ferramentas
        </span>

        <span className="h-px w-8 bg-[#569CD6]" />
      </div>

      {/* FAIXA ANIMADA */}
      <div className="group relative flex overflow-hidden">
        <div className="animate-scroll flex w-max items-center gap-4 group-hover:[animation-play-state:paused] md:gap-5">
          {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, index) => (
            <div
              key={`${tech}-${index}`}
              title={tech}
              className="group/icon flex shrink-0 items-center gap-3 rounded-lg border border-[#27272A] bg-[#111113] px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#569CD6]"
            >
              <div className="relative h-7 w-7 shrink-0 md:h-8 md:w-8">
                <Image
                  src={`/${tech.toLowerCase()}`}
                  alt={tech}
                  fill
                  sizes="32px"
                  className={`object-contain ${
                    isInvertedIcon(tech) ? "invert" : ""
                  }`}
                />
              </div>

              <span className="font-mono text-xs text-[#D4D4D4] transition-colors duration-300 group-hover/icon:text-[#4EC9B0]">
                {tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
