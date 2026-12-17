"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { SECTIONS, type SectionId } from "@/lib/data/sections";
import { playTick } from "@/lib/keySound";
import { useLanguage } from "./LanguageProvider";

type SectionPanelProps = {
  id: SectionId;
  title: string;
  subtitle: string;
  onClose: () => void;
  onSelect: (id: SectionId) => void;
  children: React.ReactNode;
};

export default function SectionPanel({
  id,
  title,
  subtitle,
  onClose,
  onSelect,
  children,
}: SectionPanelProps) {
  const { language } = useLanguage();
  const isPT = language === "PT";

  const backRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const index = SECTIONS.findIndex((section) => section.id === id);
  const section = SECTIONS[index];
  const previous = SECTIONS[index - 1];
  const next = SECTIONS[index + 1];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    backRef.current?.focus({ preventScroll: true });
  }, [id]);

  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="panel-title"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      onClick={(event) => {
        // Clicar fora do cartão (no fundo escurecido) fecha o painel.
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-x-0 bottom-0 top-(--header-h) z-40 bg-black/75 px-3 pb-3 backdrop-blur-sm sm:px-8 sm:pb-6 lg:px-12"
    >
      <div className="mx-auto h-full max-w-[1440px]">
        <div
          ref={scrollRef}
          className="panel-scroll h-full overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#050505]/[0.96] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
        >
          <div className="mx-auto max-w-5xl px-5 py-6 sm:px-10 sm:py-9">
            <div className="flex items-center justify-between gap-4">
              <button
                ref={backRef}
                type="button"
                onClick={() => {
                  playTick();
                  onClose();
                }}
                className="group flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5 font-mono text-[11px] text-neutral-400 outline-none transition-colors hover:border-white/25 hover:text-white focus-visible:ring-2 focus-visible:ring-white/30"
              >
                <ArrowLeft
                  size={13}
                  className="transition-transform group-hover:-translate-x-0.5"
                />
                {isPT ? "voltar ao teclado" : "back to keyboard"}
                <kbd className="ml-1 hidden rounded border border-white/10 px-1 text-[10px] text-neutral-500 sm:inline">
                  esc
                </kbd>
              </button>

              <span className="flex items-center gap-2 font-mono text-[11px] text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                {pad(index + 1)} / {pad(SECTIONS.length)}
              </span>
            </div>

            <p className="mt-9 font-mono text-[12px] text-neutral-500">
              {`// ${section.label[language].toLowerCase()}`}
            </p>

            <h2
              id="panel-title"
              className="mt-2 max-w-3xl text-[clamp(1.9rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-white"
            >
              {title}
            </h2>

            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-neutral-400">
              {subtitle}
            </p>

            <div className="mt-10">{children}</div>

            <nav
              aria-label={isPT ? "Outras seções" : "Other sections"}
              className="mt-14 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-6"
            >
              {previous ? (
                <button
                  type="button"
                  onClick={() => {
                    playTick();
                    onSelect(previous.id);
                  }}
                  className="group flex flex-col items-start rounded-xl border border-white/[0.07] px-4 py-3 text-left transition-colors hover:border-white/20"
                >
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500">
                    <ArrowLeft size={11} />
                    {isPT ? "anterior" : "previous"}
                  </span>
                  <span className="mt-1 text-sm text-neutral-200 group-hover:text-white">
                    {previous.label[language]}
                  </span>
                </button>
              ) : (
                <span />
              )}

              {next ? (
                <button
                  type="button"
                  onClick={() => {
                    playTick();
                    onSelect(next.id);
                  }}
                  className="group flex flex-col items-end rounded-xl border border-white/[0.07] px-4 py-3 text-right transition-colors hover:border-white/20"
                >
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500">
                    {isPT ? "próxima" : "next"}
                    <ArrowRight size={11} />
                  </span>
                  <span className="mt-1 text-sm text-neutral-200 group-hover:text-white">
                    {next.label[language]}
                  </span>
                </button>
              ) : (
                <span />
              )}
            </nav>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
