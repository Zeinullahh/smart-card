"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import {
  GlassBusinessCard,
  type GlassCardVariant,
} from "@/components/GlassBusinessCard";

const cards: { variant: GlassCardVariant; rotate: string }[] = [
  { variant: "aurora", rotate: "-4deg" },
  { variant: "nexus", rotate: "0deg" },
  { variant: "prism", rotate: "4deg" },
];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center px-6 pb-16 pt-[15vh] text-center">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 text-5xl leading-[0.98] tracking-[-0.02em] text-white [font-weight:540] drop-shadow-[0_4px_32px_rgba(0,0,0,0.6)] md:text-7xl"
        >
          {t.hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mb-10 max-w-xl text-lg leading-relaxed text-white/80 [font-weight:460] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] md:text-xl"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center rounded-full bg-[#c9b4fa] px-9 py-4 text-base font-bold leading-none text-[#1b1938] shadow-[0_10px_40px_rgba(201,180,250,0.35)] transition-colors duration-200 hover:bg-[#d8c6fc]"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 14px 52px rgba(201,180,250,0.5)",
            }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {t.hero.cta}
          </motion.a>
        </motion.div>

        {/* Cards in an organized row: 3 on desktop, 1 on mobile */}
        <div className="mt-16 flex w-full items-center justify-center gap-6 lg:gap-10">
          {cards.map((card, i) => (
            <motion.div
              key={card.variant}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.5 + i * 0.15,
                ease: "easeOut",
              }}
              style={{ rotate: card.rotate }}
              className={`transition duration-300 hover:brightness-110 ${
                i === 0
                  ? "w-[240px] sm:w-[280px] lg:w-[300px] xl:w-[340px]"
                  : i === 1
                    ? "hidden md:block md:w-[280px] lg:w-[320px] xl:w-[360px]"
                    : "hidden md:block md:w-[280px] lg:w-[300px] xl:w-[340px]"
              }`}
            >
              <GlassBusinessCard variant={card.variant} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
