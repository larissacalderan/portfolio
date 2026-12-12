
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
      className="relative left-1/2 w-screen max-w-none -translate-x-1/2 overflow-hidden border-y border-white/10 py-7"
    >
      {/* IDENTIFICAÇÃO */}
      <div className="mb-6 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-cyan-400/40" />
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gray-500">
          Tecnologias & ferramentas
        </span>
        <span className="h-px w-8 bg-cyan-400/40" />
      </div>

      {/* FAIXA ANIMADA */}
      <div className="group relative flex overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--background)] to-transparent md:w-32" />

        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--background)] to-transparent md:w-32" />

        <div className="animate-scroll flex w-max items-center gap-10 group-hover:[animation-play-state:paused] md:gap-14">
          {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, index) => (
            <div
              key={`${tech}-${index}`}
              title={tech}
              className="group/icon flex shrink-0 items-center gap-3"
            >
              <div className="relative h-7 w-7 opacity-50 grayscale transition-all duration-300 group-hover/icon:scale-110 group-hover/icon:opacity-100 group-hover/icon:grayscale-0 md:h-9 md:w-9">
                <Image
                  src={`/${tech.toLowerCase()}`}
                  alt={tech}
                  fill
                  sizes="36px"
                  className={`object-contain ${
                    isInvertedIcon(tech) ? "invert" : ""
                  }`}
                />
              </div>

              <span className="text-xs font-medium text-gray-500 transition-colors duration-300 group-hover/icon:text-gray-300">
                {tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
