"use client";

import { useState, useEffect } from "react";
import { Menu, X, Volume2, VolumeX, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useVideoAudio } from "@/components/VideoAudioContext";
import { useLanguage } from "@/components/LanguageContext";
import type { Dictionary, Lang } from "@/i18n/dictionaries";
import { SmartCardLogo } from "@/components/SmartCardLogo";
import { useTheme } from "next-themes";

const navLinks: { key: keyof Dictionary["navbar"]["links"]; href: string }[] = [
  { key: "features", href: "#features" },
  { key: "benefits", href: "#benefits" },
  { key: "clients", href: "#clients" },
  { key: "products", href: "#products" },
  { key: "gallery", href: "#gallery" },
  { key: "contacts", href: "#contact" },
];

const langOptions: { value: Lang; label: string }[] = [
  { value: "ru", label: "RU" },
  { value: "kz", label: "KZ" },
];

function LangToggle({ onDark = false }: { onDark?: boolean }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.navbar.langToggle}
      className={`inline-flex items-center gap-1 rounded-full p-1.5 backdrop-blur-md ring-1 ${
        onDark ? "bg-white/10 ring-white/25" : "bg-[#1b1938]/5 ring-[#1b1938]/10"
      }`}
    >
      {langOptions.map((option) => {
        const active = lang === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLang(option.value)}
            aria-pressed={active}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
              active
                ? "bg-[#c9b4fa] text-[#1b1938]"
                : onDark
                  ? "text-white/70 hover:text-white"
                  : "text-[#1b1938]/60 hover:text-[#1b1938]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isMuted, toggleMute } = useVideoAudio();
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-4 md:top-6 left-0 right-0 z-50"
    >
      <div className="max-w-content mx-auto px-4 md:px-6">
      <nav
        className={`relative z-10 flex items-center justify-between rounded-full pl-6 pr-3 py-3 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-white/40 shadow-xl transition-all duration-300 ${
          scrolled || menuOpen ? "bg-white/50" : "bg-white/30"
        }`}
      >
        <motion.a
          href="#"
          aria-label="SMARTCARD"
          className="inline-flex"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <SmartCardLogo variant="dark" className="text-heading-lg font-display" />
        </motion.a>

        <div className="flex items-center gap-4 md:gap-5">
          <div className="hidden sm:block">
            <LangToggle />
          </div>

          <motion.button
            type="button"
            onClick={toggleTheme}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={theme === "dark" ? t.navbar.themeToLight : t.navbar.themeToDark}
            className="hidden sm:inline-flex items-center justify-center rounded-full w-12 h-12 bg-[#1b1938]/5 backdrop-blur-md border border-[#1b1938]/10 text-[#1b1938] shadow-lg transition-all hover:bg-[#1b1938]/10"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          <motion.button
            type="button"
            onClick={toggleMute}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.25, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={isMuted ? t.navbar.soundOn : t.navbar.soundOff}
            className="hidden sm:inline-flex items-center justify-center rounded-full w-12 h-12 bg-[#1b1938]/5 backdrop-blur-md border border-[#1b1938]/10 text-[#1b1938] shadow-lg transition-all hover:bg-[#1b1938]/10"
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </motion.button>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.25, ease: "easeOut" }}
            className="hidden md:inline-flex items-center rounded-full px-6 py-3 text-button-md font-button-md transition-all hover:scale-105 hover:opacity-90 bg-surface-violet-soft text-primary"
          >
            {t.navbar.order}
          </motion.a>

          <motion.button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={t.navbar.openMenu}
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center rounded-full w-12 h-12 bg-[#1b1938]/5 backdrop-blur-md border border-[#1b1938]/10 text-[#1b1938] shadow-lg transition-all hover:bg-[#1b1938]/10"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-0 bg-[#1b1938]/75 backdrop-blur-2xl backdrop-saturate-150 overflow-y-auto"
          >
            <div className="min-h-full max-w-content mx-auto px-6 md:px-10 pt-32 pb-16 flex flex-col">
              <div className="sm:hidden mb-10">
                <LangToggle onDark />
              </div>

              <nav className="flex flex-col gap-2 md:gap-3">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.35, delay: 0.05 + i * 0.06, ease: "easeOut" }}
                    className="group flex items-baseline gap-4 md:gap-6 py-3 md:py-4 border-b border-white/10 text-white transition-colors hover:text-[#c9b4fa]"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="text-micro font-body text-white/40 group-hover:text-[#c9b4fa]/60 transition-colors">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-3xl md:text-5xl font-display [font-weight:540] leading-[1.05] tracking-tight drop-shadow-md">
                      {t.navbar.links[link.key]}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.35, delay: 0.45, ease: "easeOut" }}
                className="mt-12 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-button-md font-button-md bg-white/10 backdrop-blur-md border border-white/20 text-white transition-all hover:bg-white/20"
                  aria-label={theme === "dark" ? t.navbar.themeToLight : t.navbar.themeToDark}
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                  <span>{theme === "dark" ? t.navbar.lightTheme : t.navbar.darkTheme}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-button-md font-button-md bg-white/10 backdrop-blur-md border border-white/20 text-white transition-all hover:bg-white/20"
                  aria-label={isMuted ? t.navbar.soundOn : t.navbar.soundOff}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  <span>{isMuted ? t.navbar.soundMuted : t.navbar.soundUnmuted}</span>
                </button>
                <motion.a
                  href="#contact"
                  className="md:hidden inline-flex items-center justify-center rounded-full px-6 py-3 text-button-md font-button-md bg-surface-violet-soft text-primary"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.navbar.order}
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
