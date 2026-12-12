"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const currentTheme =
      document.documentElement.getAttribute("data-theme") ||
      savedTheme ||
      "dark";

    const normalizedTheme = currentTheme === "light" ? "light" : "dark";

    setTheme(normalizedTheme);
    document.documentElement.setAttribute("data-theme", normalizedTheme);
  }, []);

  const toggle = () => {
    const nextTheme = theme === "light" ? "dark" : "light";

    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
  };

  return (
    <button
      type="button"
      aria-label="Alternar tema"
      aria-pressed={theme === "light"}
      onClick={toggle}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/[0.06] hover:text-cyan-400"
    >
      {theme === "light" ? (
        <Moon size={17} strokeWidth={1.8} />
      ) : (
        <Sun size={17} strokeWidth={1.8} />
      )}
    </button>
  );
}