
export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-5xl border-t border-white/10 pt-6 pb-8">
      <div className="flex items-center justify-center">
        <span className="text-xs tracking-wide text-gray-500">
          © {new Date().getFullYear()} Larissa Calderan
        </span>
      </div>
    </footer>
  );
}
