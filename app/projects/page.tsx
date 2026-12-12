
"use client";

import Header from "@/components/Header";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function ProjectsPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-x-clip">
      <div className="grid-bg pointer-events-none fixed inset-0 z-0" />
      <div className="glow-bg pointer-events-none" />

      <Header />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl grow flex-col px-4 pt-28 pb-8 sm:px-6">
        <Projects />

        <div className="mt-auto pt-12">
          <Footer />
        </div>
      </div>
    </main>
  );
}
