
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Code2,
  Database,
  Wrench,
  ShieldCheck,
  Layers3,
  Terminal,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  TECHNOLOGY_CATEGORIES,
  isInvertedIcon,
} from "@/lib/data/technologies";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

const categoryStyles = [
  {
    color: "#569CD6",
    icon: Code2,
    label: "01 / DEVELOPMENT",
  },
  {
    color: "#4EC9B0",
    icon: Database,
    label: "02 / DATA & BACKEND",
  },
  {
    color: "#C586C0",
    icon: Wrench,
    label: "03 / TOOLS",
  },
  {
    color: "#CE9178",
    icon: ShieldCheck,
    label: "04 / SECURITY",
  },
];

function getTechFallbackLabel(name: string): string {
  const words = name.split(" ").filter(Boolean);

  if (words.length === 1) {
    return name.slice(0, 2).toUpperCase();
  }

  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function TechnologyItem({
  name,
  icon,
  accent,
}: {
  name: string;
  icon: string;
  accent: string;
}) {
  const [hasIconError, setHasIconError] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-3 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.045]"
    >
      <span
        className="absolute inset-y-0 left-0 w-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ backgroundColor: accent }}
      />

      <div
        className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.035]"
        style={{
          boxShadow: `inset 0 0 15px ${accent}0D`,
        }}
      >
        {hasIconError ? (
          <span
            className="text-[10px] font-semibold tracking-wide"
            style={{ color: accent }}
          >
            {getTechFallbackLabel(name)}
          </span>
        ) : (
          <Image
            src={`/${icon.toLowerCase()}`}
            alt={name}
            fill
            sizes="36px"
            onError={() => setHasIconError(true)}
            className={`object-contain p-1.5 transition-transform duration-300 group-hover:scale-110 ${
              isInvertedIcon(icon) ? "invert" : ""
            }`}
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-gray-300 transition-colors duration-300 group-hover:text-white">
          {name}
        </span>
        <span
          className="mt-0.5 block font-mono text-[9px] uppercase tracking-wider opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ color: accent }}
        >
          technology
        </span>
      </div>

      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full opacity-30 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_8px_currentColor]"
        style={{ backgroundColor: accent, color: accent }}
      />
    </motion.div>
  );
}

export default function TechnologiesPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-x-clip px-4">
      <div className="grid-bg pointer-events-none fixed inset-0 z-0" />
      <div className="glow-bg pointer-events-none" />

      <Header />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl grow flex-col pt-28 pb-8">
        {/* Introdução */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="mb-5 flex items-center gap-2">
            <Terminal size={15} className="text-[#C586C0]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C586C0]">
              tech.stack
            </span>
            <span className="h-px w-10 bg-white/10" />
            <span className="font-mono text-[10px] text-gray-600">
              technologies.json
            </span>
          </div>

          <h1 className="text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-[#569CD6] via-[#4EC9B0] to-[#C586C0] bg-clip-text text-transparent">
              technologies.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Ferramentas, linguagens e tecnologias que fazem parte da minha
            jornada no desenvolvimento de software. Cada uma representa
            mais uma possibilidade de transformar ideias em soluções.
          </p>
        </motion.div>

        {/* Categorias */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-5"
        >
          {TECHNOLOGY_CATEGORIES.map((category, index) => {
            const style =
              categoryStyles[index % categoryStyles.length];

            const CategoryIcon = style.icon;

            return (
              <motion.section
                key={category.title}
                variants={itemVariants}
                className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/[0.13] sm:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full opacity-[0.045] blur-[70px]"
                  style={{ backgroundColor: style.color }}
                />

                <div className="relative mb-6 flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        color: style.color,
                        borderColor: `${style.color}30`,
                        backgroundColor: `${style.color}0D`,
                      }}
                    >
                      <CategoryIcon size={18} />
                    </div>

                    <div className="min-w-0">
                      <span
                        className="mb-1 block font-mono text-[9px] tracking-[0.16em]"
                        style={{ color: style.color }}
                      >
                        {style.label}
                      </span>

                      <h2 className="truncate text-lg font-semibold tracking-tight text-white sm:text-xl">
                        {category.title}
                        <span style={{ color: style.color }}>.</span>
                      </h2>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-md border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] text-gray-500">
                    {String(category.technologies.length).padStart(2, "0")}{" "}
                    items
                  </span>
                </div>

                <p className="relative mb-5 max-w-2xl text-sm leading-6 text-gray-500">
                  {category.description}
                </p>

                <div className="relative grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {category.technologies.map((tech) => (
                    <TechnologyItem
                      key={`${category.title}-${tech.name}`}
                      name={tech.name}
                      icon={tech.icon}
                      accent={style.color}
                    />
                  ))}
                </div>
              </motion.section>
            );
          })}
        </motion.div>

        {/* Rodapé da página */}
        <div className="mt-auto pt-12">
          <Footer />
        </div>
      </div>
    </main>
  );
}
