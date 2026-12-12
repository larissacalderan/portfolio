
"use client";

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-5xl border-t border-white/10 pt-6 pb-8">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs tracking-wide text-gray-500">
          © {new Date().getFullYear()} Larissa Calderan. Todos os direitos reservados.
        </p>

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />

          <span className="text-xs tracking-wide text-gray-500">
            Desenvolvido com dedicação e código.
          </span>
        </div>
      </div>
    </footer>
  );
}
