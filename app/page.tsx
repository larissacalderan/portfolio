
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import Header from "../components/Header";
import Hero from "../components/Hero";
import SocialCards from "../components/SocialCards";
import TechStack from "../components/TechStack";
import Footer from "../components/Footer";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-x-clip">
      <div className="grid-bg pointer-events-none fixed inset-0 z-0" />
      <div className="glow-bg pointer-events-none" />

      <Header />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl grow flex-col px-4 pt-28 pb-8 sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8"
        >
          <motion.div variants={itemVariants}>
            <Hero />
          </motion.div>

          <motion.div variants={itemVariants}>
            <SocialCards />
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link
              href="/technologies"
              aria-label="Conheça todas as tecnologias"
              className="block"
            >
              <TechStack />
            </Link>
          </motion.div>
        </motion.div>

        <div className="mt-auto pt-12">
          <Footer />
        </div>
      </div>
    </main>
  );
}
