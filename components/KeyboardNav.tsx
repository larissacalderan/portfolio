"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { CornerDownLeft, Volume2, VolumeX } from "lucide-react";

import {
  isMuted,
  playKey,
  setMuted,
  subscribeSound,
  type KeyKind,
} from "@/lib/keySound";
import { SECTIONS, type SectionId } from "@/lib/data/sections";
import { useLanguage } from "./LanguageProvider";

export type PressedKey = SectionId | "esc" | "enter" | "space" | null;

type KeyboardNavProps = {
  onSelect: (id: SectionId) => void;
  /** Tecla afundada pelo teclado físico. */
  pressed: PressedKey;
};

/** Som de descer ao apertar e de subir ao soltar, como uma tecla de verdade. */
function usePressSound(kind: KeyKind) {
  const isDown = useRef(false);

  return {
    onPointerDown: () => {
      isDown.current = true;
      playKey("down", kind);
    },
    onPointerUp: () => {
      if (!isDown.current) return;
      isDown.current = false;
      playKey("up", kind);
    },
    onPointerLeave: () => {
      if (!isDown.current) return;
      isDown.current = false;
      playKey("up", kind);
    },
  };
}

function DecoKey({
  label,
  kind = "key",
  pressed,
  icon,
  className = "",
  children,
}: {
  label?: string;
  kind?: KeyKind;
  pressed: boolean;
  icon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  const sound = usePressSound(kind);

  return (
    <div
      aria-hidden="true"
      data-pressed={pressed}
      className={`keycap ${className}`}
      {...sound}
    >
      <span className="keycap-well" />
      <span className="keycap-body">
        <span className="keycap-skirt" />
        <span className="keycap-top flex items-end justify-between p-2.5 sm:p-3">
          {children ?? (
            <>
              <span className="font-mono text-[10px] text-neutral-500">
                {label}
              </span>
              {icon}
            </>
          )}
        </span>
      </span>
    </div>
  );
}

function SoundKnob() {
  const { language } = useLanguage();
  const isPT = language === "PT";
  const muted = useSyncExternalStore(subscribeSound, isMuted, () => false);

  const toggle = () => {
    const next = !isMuted();
    setMuted(next);
    if (!next) playKey("down", "enter");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!muted}
      aria-label={
        muted
          ? isPT
            ? "Ligar o som das teclas"
            : "Turn key sounds on"
          : isPT
            ? "Desligar o som das teclas"
            : "Turn key sounds off"
      }
      title={muted ? (isPT ? "Som desligado" : "Sound off") : isPT ? "Som ligado" : "Sound on"}
      className="group flex items-center gap-2.5 outline-none"
    >
      <span className="font-mono text-[10px] text-neutral-500 transition-colors group-hover:text-neutral-300">
        {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
      </span>
      <motion.span
        animate={{ rotate: muted ? -135 : 45 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="knob relative block h-9 w-9 rounded-full group-focus-visible:ring-2 group-focus-visible:ring-white/40"
      >
        <span className="absolute left-1/2 top-1 h-2.5 w-[2px] -translate-x-1/2 rounded-full bg-white" />
      </motion.span>
    </button>
  );
}

function SectionKey({
  section,
  index,
  pressed,
  onSelect,
}: {
  section: (typeof SECTIONS)[number];
  index: number;
  pressed: boolean;
  onSelect: (id: SectionId) => void;
}) {
  const { language } = useLanguage();
  const sound = usePressSound("key");
  const Icon = section.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(section.id)}
      data-pressed={pressed}
      aria-keyshortcuts={String(index + 1)}
      aria-label={`${section.label[language]}: ${section.hint[language]}`}
      className="keycap aspect-[1/0.92] outline-none"
      {...sound}
    >
      <span className="keycap-well" />
      <span className="keycap-body">
        <span className="keycap-skirt" />
        <span className="keycap-top flex flex-col justify-between p-2 sm:p-3.5">
          <span className="flex items-start justify-between">
            <span className="font-mono text-[11px] text-neutral-400">
              {index + 1}
            </span>
            <Icon size={16} strokeWidth={1.8} className="text-white/80" />
          </span>

          <span className="text-left">
            <span className="block text-[11.5px] font-medium leading-tight tracking-tight text-white sm:text-[15px] sm:tracking-normal">
              {section.label[language]}
            </span>
            <span className="mt-0.5 hidden font-mono text-[10px] text-neutral-500 sm:block">
              {section.hint[language]}
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}

export default function KeyboardNav({ onSelect, pressed }: KeyboardNavProps) {
  const { language } = useLanguage();
  const isPT = language === "PT";

  // Inclinação 3D que acompanha o mouse.
  const tiltX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = boardRef.current?.getBoundingClientRect();
      if (!rect) return;
      const dx = (event.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
      const dy = (event.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
      tiltX.set(-dy * 16);
      tiltY.set(dx * 20);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [tiltX, tiltY]);

  // esc + seções + enter, completando a última linha de 3 teclas.
  const fillers = (3 - ((SECTIONS.length + 2) % 3)) % 3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
      className="relative flex w-full flex-col items-center"
    >
      <div ref={boardRef} className="relative w-full max-w-[540px] [perspective:1400px]">
        {/* Sombra no "chão" */}
        <div className="pointer-events-none absolute inset-x-[8%] -bottom-10 h-16 rounded-[50%] bg-black blur-2xl" />

        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY }}
          className="[transform-style:preserve-3d]"
        >
          <div className="kb-case relative rounded-[30px] p-3 [transform-style:preserve-3d] [transform:rotateX(8deg)] sm:p-5 lg:[transform:rotateX(20deg)_rotateZ(-4deg)]">
            {/* Parafusos */}
            {["left-3 top-3", "right-3 top-3", "left-3 bottom-3", "right-3 bottom-3"].map(
              (position) => (
                <span key={position} className={`screw absolute ${position}`} />
              )
            )}

            <div className="mb-4 flex items-center justify-between pl-3 pr-6 sm:pr-7">
              <span className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] tracking-[0.25em] text-neutral-500">
                  LC—01
                </span>
                <span className="h-px w-8 bg-white/15" />
              </span>
              <SoundKnob />
            </div>

            <div className="kb-plate grid grid-cols-3 gap-2 rounded-[20px] p-2.5 pb-4 sm:gap-3.5 sm:p-3.5 sm:pb-5">
              <DecoKey label="esc" pressed={pressed === "esc"} className="aspect-[1/0.92]" />

              {SECTIONS.map((section, index) => (
                <SectionKey
                  key={section.id}
                  section={section}
                  index={index}
                  pressed={pressed === section.id}
                  onSelect={onSelect}
                />
              ))}

              {Array.from({ length: fillers }, (_, index) => (
                <DecoKey
                  key={`filler-${index}`}
                  label={index === 0 ? "fn" : "alt"}
                  pressed={false}
                  className="aspect-[1/0.92]"
                />
              ))}

              <DecoKey
                label="enter"
                kind="enter"
                pressed={pressed === "enter"}
                className="aspect-[1/0.92]"
                icon={<CornerDownLeft size={13} className="text-neutral-500" />}
              />

              <DecoKey
                kind="space"
                pressed={pressed === "space"}
                className="col-span-3 h-12 sm:h-14"
              >
                <span className="w-full text-center font-mono text-[10px] tracking-[0.35em] text-neutral-600">
                  larissa calderan
                </span>
              </DecoKey>
            </div>
          </div>
        </motion.div>
      </div>

      <p className="mt-14 hidden items-center gap-2 font-mono text-[11px] text-neutral-500 sm:flex">
        {isPT ? "aperte" : "press"}
        <kbd className="rounded border border-white/20 px-1.5 py-px text-neutral-200">1</kbd>
        –
        <kbd className="rounded border border-white/20 px-1.5 py-px text-neutral-200">
          {SECTIONS.length}
        </kbd>
        {isPT ? "ou clique numa tecla" : "or click a key"}
      </p>

      <p className="mt-12 font-mono text-[11px] text-neutral-500 sm:hidden">
        {isPT ? "toque numa tecla" : "tap a key"}
      </p>
    </motion.div>
  );
}
