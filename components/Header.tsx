"use client";

import { Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa6";

import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import { SECTIONS, type SectionId } from "@/lib/data/sections";
import { playTick } from "@/lib/keySound";
import { useLanguage } from "./LanguageProvider";

type HeaderProps = {
  active: SectionId | null;
  onSelect: (id: SectionId) => void;
  onHome: () => void;
};

const socials = [
  { name: "GitHub", href: SOCIAL_LINKS.github, Icon: FaGithub },
  { name: "Instagram", href: SOCIAL_LINKS.instagram, Icon: FaInstagram },
  { name: "WhatsApp", href: SOCIAL_LINKS.whatsapp, Icon: FaWhatsapp },
  { name: "E-mail", href: `mailto:${SITE_CONFIG.email}`, Icon: Mail },
];

export default function Header({ active, onSelect, onHome }: HeaderProps) {
  const { language, setLanguage } = useLanguage();
  const isPT = language === "PT";

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-(--header-h) bg-black/60 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={onHome}
            aria-label={isPT ? "Voltar ao início" : "Back to home"}
            className="group flex items-center gap-3"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono text-[11px] font-semibold text-white transition-colors group-hover:border-white/50">
              LC
            </span>
            <span className="hidden font-mono text-[12px] uppercase tracking-[0.22em] text-neutral-300 transition-colors group-hover:text-white sm:block">
              Larissa Calderan
            </span>
          </button>

          <span className="hidden h-5 w-px bg-white/10 md:block" />

          <div className="hidden items-center gap-1.5 md:flex">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-neutral-400 transition-colors hover:border-white/25 hover:text-white"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div
          role="group"
          aria-label={isPT ? "Idioma" : "Language"}
          className="flex shrink-0 items-center rounded-lg border border-white/10 p-0.5"
        >
          {(["PT", "EN"] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => {
                playTick();
                setLanguage(lang);
              }}
              aria-pressed={language === lang}
              className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                language === lang
                  ? "bg-white/10 text-white"
                  : "text-neutral-500 hover:text-white"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <nav
          aria-label={isPT ? "Seções do portfólio" : "Portfolio sections"}
          className="no-scrollbar flex h-12 overflow-x-auto rounded-xl border border-white/[0.08] bg-white/[0.015]"
        >
          {SECTIONS.map((section, index) => {
            const isActive = active === section.id;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => {
                  playTick();
                  onSelect(section.id);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex min-w-[5.25rem] flex-1 items-center justify-center gap-2 px-2 text-[13px] transition-colors sm:min-w-[7.5rem] sm:px-3 ${
                  isActive
                    ? "bg-white/[0.05] text-white"
                    : "text-neutral-400 hover:bg-white/[0.025] hover:text-white"
                }`}
              >
                <kbd
                  className={`hidden rounded border px-1.5 py-px font-mono text-[10px] sm:inline ${
                    isActive
                      ? "border-white/40 text-white"
                      : "border-white/10 text-neutral-500"
                  }`}
                >
                  {index + 1}
                </kbd>
                {section.label[language]}

                {isActive && (
                  <span className="absolute inset-x-4 bottom-0 h-px bg-white" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
