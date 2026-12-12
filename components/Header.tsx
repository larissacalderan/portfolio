
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Layers3,
  FolderCode,
  ChevronDown,
  Circle,
  Command,
  Github,
  ArrowUpRight,
  Code2,
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";

const navigation = [
  {
    label: "Início",
    description: "Página inicial",
    href: "/",
    icon: House,
    color: "#569CD6",
    shortcut: "01",
  },
  {
    label: "Tecnologias",
    description: "Minha stack",
    href: "/technologies",
    icon: Layers3,
    color: "#4EC9B0",
    shortcut: "02",
  },
  {
    label: "Projetos",
    description: "O que estou construindo",
    href: "/projects",
    icon: FolderCode,
    color: "#C586C0",
    shortcut: "03",
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isPhotoOpen) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsPhotoOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsPhotoOpen(false);
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isPhotoOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-5 sm:pt-5">
      <motion.div
        initial={{ opacity: 0, y: -16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className={`relative mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 overflow-visible rounded-2xl border px-3 transition-all duration-500 sm:px-5 ${
          scrolled
            ? "shadow-[0_12px_45px_rgba(0,0,0,0.18)]"
            : "shadow-[0_8px_35px_rgba(0,0,0,0.08)]"
        }`}
        style={{
          backgroundColor: scrolled
            ? "color-mix(in srgb, var(--background) 88%, transparent)"
            : "color-mix(in srgb, var(--background) 68%, transparent)",
          borderColor: "var(--border)",
          backdropFilter: "blur(26px) saturate(150%)",
          WebkitBackdropFilter: "blur(26px) saturate(150%)",
        }}
      >
        {/* Linha superior de destaque */}
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#569CD6]/50 to-transparent" />

        {/* IDENTIDADE */}
        <div ref={profileRef} className="relative z-30 flex shrink-0 items-center">
          <button
            type="button"
            onClick={() => setIsPhotoOpen((prev) => !prev)}
            aria-label="Abrir perfil"
            aria-expanded={isPhotoOpen}
            className="group flex items-center gap-2.5 rounded-xl p-1.5 transition-all duration-300 hover:bg-white/[0.045] sm:gap-3"
          >
            <span className="relative h-10 w-10 shrink-0 rounded-xl p-[1px]">
              <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#569CD6] via-[#C586C0] to-[#4EC9B0] opacity-75 transition-opacity duration-300 group-hover:opacity-100" />

              <span className="absolute inset-[1px] overflow-hidden rounded-[11px] bg-[#111318]">
                <Image
                  src="/me.jpg"
                  alt="Larissa Calderan"
                  fill
                  priority
                  sizes="40px"
                  className="object-cover object-top"
                />
              </span>
            </span>

            <span className="hidden text-left lg:block">
              <span className="block text-[12px] font-semibold tracking-wide text-white">
                Larissa Calderan
              </span>
              <span className="mt-1 flex items-center gap-1.5 font-mono text-[9px] tracking-wide text-gray-500">
                <span className="text-[#569CD6]">{"<"}</span>
                software developer
                <span className="text-[#569CD6]">{"/>"}</span>
              </span>
            </span>

            <ChevronDown
              size={13}
              className={`hidden text-gray-600 transition-transform duration-300 lg:block ${
                isPhotoOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* MENU DO PERFIL */}
          <AnimatePresence>
            {isPhotoOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 top-full mt-4 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#0D1117] shadow-2xl"
              >
                <div className="flex items-center gap-3 border-b border-white/[0.07] p-4">
                  <div className="relative h-11 w-11 overflow-hidden rounded-xl border border-white/10">
                    <Image
                      src="/me.jpg"
                      alt="Larissa Calderan"
                      fill
                      sizes="44px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Larissa Calderan
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[#4EC9B0]">
                      Full-Stack Developer
                    </p>
                  </div>
                </div>

                <div className="p-3">
                  <div className="flex items-center gap-2 rounded-lg bg-white/[0.035] px-3 py-2.5">
                    <Code2 size={14} className="text-[#569CD6]" />
                    <span className="text-xs text-gray-400">
                      Construindo e evoluindo.
                    </span>
                  </div>

                  <Link
                    href="https://github.com/larissacalderan"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 flex items-center justify-between rounded-lg px-3 py-2.5 text-xs text-gray-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                    onClick={() => setIsPhotoOpen(false)}
                  >
                    <span className="flex items-center gap-2">
                      <Github size={14} />
                      GitHub
                    </span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* NAVEGAÇÃO CENTRAL */}
        <nav
          aria-label="Navegação principal"
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-xl border border-white/[0.07] bg-black/[0.16] p-1.5"
        >
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                title={item.label}
                className={`group relative flex h-10 items-center justify-center gap-2 rounded-lg px-2.5 transition-all duration-300 sm:px-3.5 ${
                  active
                    ? "text-white"
                    : "text-gray-500 hover:text-gray-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="developer-nav-active"
                    className="absolute inset-0 rounded-lg border border-white/[0.09] bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                )}

                <Icon
                  size={15}
                  className="relative z-10 shrink-0 transition-colors duration-300"
                  style={{
                    color: active ? item.color : undefined,
                  }}
                />

                <span className="relative z-10 hidden text-[11px] font-medium tracking-wide sm:inline">
                  {item.label}
                </span>

                {active && (
                  <motion.span
                    layoutId="developer-nav-dot"
                    className="absolute bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full"
                    style={{
                      backgroundColor: item.color,
                      boxShadow: `0 0 10px ${item.color}`,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ÁREA DIREITA */}
        <div className="relative z-20 ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-2 xl:flex">
            <Circle
              size={7}
              className="fill-[#4EC9B0] text-[#4EC9B0]"
            />
            <span className="font-mono text-[9px] tracking-wide text-gray-400">
              BUILDING
            </span>
          </div>

          <div className="hidden h-7 w-px bg-white/[0.08] sm:block" />

          <ThemeToggle />
        </div>
      </motion.div>
    </header>
  );
}
