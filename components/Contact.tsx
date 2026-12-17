"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FaDiscord, FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa6";

import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import { useLanguage } from "./LanguageProvider";

function formatWhatsApp(url: string): string {
  const digits = url.replace(/\D/g, "");
  const match = digits.match(/^(\d{2})(\d{2})(\d{5})(\d{4})$/);

  return match ? `+${match[1]} ${match[2]} ${match[3]}-${match[4]}` : digits;
}

function handleFromUrl(url: string): string {
  const parts = url.replace(/\/+$/, "").split("/");
  return `@${parts[parts.length - 1]}`;
}

export default function Contact() {
  const { language } = useLanguage();
  const isPT = language === "PT";
  const [copied, setCopied] = useState(false);

  const channels = [
    {
      label: "E-mail",
      value: SITE_CONFIG.email,
      href: `mailto:${SITE_CONFIG.email}`,
      Icon: Mail,
    },
    {
      label: "WhatsApp",
      value: formatWhatsApp(SOCIAL_LINKS.whatsapp),
      href: SOCIAL_LINKS.whatsapp,
      Icon: FaWhatsapp,
    },
    {
      label: "GitHub",
      value: handleFromUrl(SOCIAL_LINKS.github),
      href: SOCIAL_LINKS.github,
      Icon: FaGithub,
    },
    {
      label: "Instagram",
      value: handleFromUrl(SOCIAL_LINKS.instagram),
      href: SOCIAL_LINKS.instagram,
      Icon: FaInstagram,
    },
    {
      label: "Discord",
      value: isPT ? "Entrar no servidor" : "Join the server",
      href: SOCIAL_LINKS.discord,
      Icon: FaDiscord,
    },
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.015] p-5 sm:flex-row sm:items-center sm:p-6">
        <Image
          src="/me.jpg"
          alt="Larissa Calderan"
          width={72}
          height={72}
          className="h-[72px] w-[72px] rounded-xl border border-white/10 object-cover"
        />

        <div className="min-w-0 flex-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            {isPT ? "Aberta a oportunidades" : "Open to opportunities"}
          </span>
          <p className="mt-2 text-lg font-medium text-white">
            Larissa Calderan
          </p>
          <p className="text-[13px] text-neutral-500">
            {isPT
              ? "Desenvolvedora Full Stack em formação"
              : "Full stack developer in training"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void copyEmail()}
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[13px] font-medium text-black transition-colors hover:bg-neutral-200"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied
            ? isPT
              ? "E-mail copiado"
              : "Email copied"
            : isPT
              ? "Copiar e-mail"
              : "Copy email"}
        </button>
      </div>

      <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
        {channels.map(({ label, value, href, Icon }) => (
          <li key={label} className="border-b border-white/[0.07]">
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex items-center gap-4 py-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-neutral-400 transition-colors group-hover:border-white/40 group-hover:text-white">
                <Icon size={15} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                  {label}
                </span>
                <span className="block truncate text-sm text-neutral-200 group-hover:text-white">
                  {value}
                </span>
              </span>

              <ArrowUpRight
                size={14}
                className="shrink-0 text-neutral-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
