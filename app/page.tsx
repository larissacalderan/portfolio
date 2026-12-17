"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence } from "framer-motion";

import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import KeyboardNav, { type PressedKey } from "@/components/KeyboardNav";
import { useLanguage } from "@/components/LanguageProvider";
import Projects from "@/components/Projects";
import SectionPanel from "@/components/SectionPanel";
import TechStack from "@/components/TechStack";
import Wallpaper from "@/components/Wallpaper";
import { playKey, type KeyKind } from "@/lib/keySound";
import { SECTIONS, isSectionId, type SectionId } from "@/lib/data/sections";

type Copy = { title: string; subtitle: string };

const PANEL_COPY: Record<SectionId, { PT: Copy; EN: Copy }> = {
  sobre: {
    PT: {
      title: "Prazer, eu sou a Larissa.",
      subtitle:
        "Um pouco sobre quem eu sou, como eu trabalho e no que estou focando agora.",
    },
    EN: {
      title: "Nice to meet you, I'm Larissa.",
      subtitle:
        "A bit about who I am, how I work and what I'm focusing on right now.",
    },
  },
  trajetoria: {
    PT: {
      title: "O caminho até aqui.",
      subtitle: "Os marcos que me trouxeram até a programação e o que veio depois.",
    },
    EN: {
      title: "The road so far.",
      subtitle: "The milestones that brought me into programming and what came next.",
    },
  },
  habilidades: {
    PT: {
      title: "Ferramentas do meu dia a dia.",
      subtitle:
        "Linguagens, frameworks e ferramentas que uso para tirar ideias do papel.",
    },
    EN: {
      title: "Tools I use every day.",
      subtitle:
        "Languages, frameworks and tools I use to turn ideas into software.",
    },
  },
  projetos: {
    PT: {
      title: "Ideias transformadas em código.",
      subtitle:
        "Projetos e experimentos públicos, puxados direto do meu GitHub.",
    },
    EN: {
      title: "Ideas turned into code.",
      subtitle: "Public projects and experiments, pulled straight from my GitHub.",
    },
  },
  contato: {
    PT: {
      title: "Vamos conversar.",
      subtitle:
        "Estou aberta a novas oportunidades e conexões. Escolha o canal que preferir.",
    },
    EN: {
      title: "Let's connect.",
      subtitle:
        "I'm open to new opportunities and connections. Pick whichever channel you like.",
    },
  },
};

const PANEL_CONTENT: Record<SectionId, React.ComponentType> = {
  sobre: About,
  trajetoria: Journey,
  habilidades: TechStack,
  projetos: Projects,
  contato: Contact,
};

/* ---------------------------------------------------------------
   A seção aberta fica na URL (#projetos, #contato...), assim dá
   para compartilhar o link e o botão "voltar" do navegador funciona.
---------------------------------------------------------------- */

const hashListeners = new Set<() => void>();

function subscribeToHash(callback: () => void) {
  hashListeners.add(callback);
  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);

  return () => {
    hashListeners.delete(callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
  };
}

const getHash = () => window.location.hash.slice(1);
const getServerHash = () => "";

function setHash(hash: string, mode: "push" | "replace") {
  const url = `${window.location.pathname}${window.location.search}${hash ? `#${hash}` : ""}`;

  if (mode === "push") {
    window.history.pushState(window.history.state, "", url);
  } else {
    window.history.replaceState(window.history.state, "", url);
  }

  hashListeners.forEach((listener) => listener());
}

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

export default function Home() {
  const { language } = useLanguage();

  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
  const active = isSectionId(hash) ? hash : null;

  const [pressed, setPressed] = useState<PressedKey>(null);

  const openedHere = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);

  const open = useCallback(
    (id: SectionId) => {
      if (active === id) return;

      if (active) {
        setHash(id, "replace");
        return;
      }

      returnFocus.current = document.activeElement as HTMLElement | null;
      openedHere.current = true;
      setHash(id, "push");
    },
    [active]
  );

  const close = useCallback(() => {
    if (!active) return;

    if (openedHere.current) {
      openedHere.current = false;
      window.history.back();
    } else {
      setHash("", "replace");
    }

    const target = returnFocus.current;
    window.requestAnimationFrame(() => {
      if (target?.isConnected) target.focus({ preventScroll: true });
    });
  }, [active]);

  // Teclado físico: 1–N abre a seção, Esc volta. As teclas do macropad
  // afundam enquanto estão apertadas e fazem som.
  useEffect(() => {
    const timers: number[] = [];

    const keyFor = (event: KeyboardEvent): PressedKey => {
      if (event.key === "Escape") return "esc";

      const onPage =
        event.target === document.body ||
        event.target === document.documentElement;
      if (event.key === "Enter" && onPage) return "enter";
      if (event.key === " " && onPage) return "space";

      const section = SECTIONS[Number(event.key) - 1];
      return /^[1-9]$/.test(event.key) && section ? section.id : null;
    };

    const kindOf = (key: PressedKey): KeyKind =>
      key === "space" ? "space" : key === "enter" ? "enter" : "key";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTyping(event.target)) return;

      const key = keyFor(event);
      if (!key) return;

      event.preventDefault();
      if (event.repeat) return;

      playKey("down", kindOf(key));

      if (key === "esc") {
        if (active) close();
        else setPressed("esc");
        return;
      }

      if (key === "enter" || key === "space") {
        if (!active) setPressed(key);
        return;
      }

      if (active) {
        open(key);
        return;
      }

      // Mostra a tecla afundando antes de abrir o painel.
      setPressed(key);
      timers.push(window.setTimeout(() => open(key), 150));
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (isTyping(event.target)) return;

      const key = keyFor(event);
      if (!key) return;

      playKey("up", kindOf(key));
      setPressed((current) => (current === key ? null : current));
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [active, open, close]);

  // Trava a rolagem da página enquanto um painel está aberto.
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  const Content = active ? PANEL_CONTENT[active] : null;

  return (
    <div id="top" className="relative min-h-dvh bg-black text-neutral-200">
      <Wallpaper paused={active !== null} />

      <Header active={active} onSelect={open} onHome={close} />

      <main
        inert={active !== null}
        className="relative mx-auto flex min-h-dvh max-w-[1440px] flex-col px-5 pt-(--header-h) sm:px-8 lg:px-12"
      >
        <div className="grid flex-1 grid-cols-1 items-center gap-16 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:py-12">
          <Hero onOpen={open} />
          <KeyboardNav onSelect={open} pressed={pressed} />
        </div>

        <Footer />
      </main>

      <AnimatePresence mode="wait">
        {active && Content && (
          <SectionPanel
            key={active}
            id={active}
            title={PANEL_COPY[active][language].title}
            subtitle={PANEL_COPY[active][language].subtitle}
            onClose={close}
            onSelect={open}
          >
            <Content />
          </SectionPanel>
        )}
      </AnimatePresence>
    </div>
  );
}
