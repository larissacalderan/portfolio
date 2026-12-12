
"use client";

import Image from "next/image";
import Link from "next/link";
import { SOCIAL_CARDS } from "@/lib/constants";

export default function SocialCards() {
  const socialLinks = SOCIAL_CARDS.filter(
    (link) => link.name.toLowerCase() !== "github"
  );

  return (
    <section aria-label="Redes sociais">
      <div className="flex flex-wrap justify-center gap-3">
        {socialLinks.map((link) => (
          <Link
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visitar ${link.name}`}
            style={
              {
                "--hover-color": link.color || "#22d3ee",
              } as React.CSSProperties
            }
            className="group relative flex min-h-[68px] w-full max-w-[220px] items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-(--hover-color) hover:bg-white/[0.04] hover:shadow-lg hover:shadow-black/10"
          >
            {/* EFEITO DE HOVER */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-10"
              style={{ backgroundColor: link.color || "#22d3ee" }}
            />

            {/* ÍCONE */}
            <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center">
              <Image
                src={link.icon}
                alt=""
                fill
                sizes="32px"
                className={`object-contain opacity-65 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 ${
                  link.invert ? "invert" : ""
                }`}
              />
            </div>

            {/* NOME */}
            <span className="relative z-10 truncate text-sm font-medium text-gray-400 transition-colors duration-300 group-hover:text-white">
              {link.name}
            </span>

            {/* INDICADOR */}
            <span className="relative z-10 ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-gray-600 transition-all duration-300 group-hover:scale-125 group-hover:bg-cyan-400" />
          </Link>
        ))}
      </div>
    </section>
  );
}
