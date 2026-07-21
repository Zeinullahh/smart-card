"use client";

import { motion } from "framer-motion";
import { BarChart3, Wallet, Truck, Palette, ShieldCheck } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { useLanguage } from "@/components/LanguageContext";

export default function Benefits() {
  const { t } = useLanguage();

  const benefits = [
    {
      key: "stats",
      icon: BarChart3,
      title: t.whatItIs.features.stats.title,
      description: t.whatItIs.features.stats.description,
    },
    {
      key: "noSubscription",
      icon: Wallet,
      title: t.benefits.items.noSubscription.title,
      description: t.benefits.items.noSubscription.description,
    },
    {
      key: "freeDelivery",
      icon: Truck,
      title: t.benefits.items.freeDelivery.title,
      description: t.benefits.items.freeDelivery.description,
    },
    {
      key: "freeDesign",
      icon: Palette,
      title: t.benefits.items.freeDesign.title,
      description: t.benefits.items.freeDesign.description,
    },
    {
      key: "security",
      icon: ShieldCheck,
      title: t.benefits.items.security.title,
      description: t.benefits.items.security.description,
    },
  ];

  return (
    <section id="benefits" className="bg-white/25 backdrop-blur-2xl backdrop-saturate-150 dark:bg-[#0e0c1f]/60 py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <FadeIn duration={0.6}>
          <div className="text-center mb-16">
            <h2 className="text-display-xl font-display text-ink dark:text-on-primary mb-4">
              {t.benefits.title}
            </h2>
            <p className="text-body-lg font-body text-ink-mute dark:text-on-dark-mute max-w-2xl mx-auto">
              {t.benefits.subtitle}
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerChildren={0.1} delayChildren={0.15}>
          {benefits.map(({ key, icon: Icon, title, description }) => (
            <StaggerItem key={key}>
              <motion.div
                whileHover={{
                  y: -10,
                  boxShadow: "0 24px 48px rgba(27,25,56,0.12)",
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative overflow-hidden h-full rounded-xl bg-white/20 backdrop-blur-xl backdrop-saturate-150 ring-1 ring-white/40 shadow-2xl p-8 transition-all dark:bg-white/10 dark:ring-white/20"
                >
                <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
                <div className="relative mb-5 inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/30 text-primary transition-all group-hover:scale-110 group-hover:bg-surface-violet-soft/30 dark:bg-white/10 dark:text-on-primary dark:group-hover:bg-white/20">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="relative text-display-md font-display text-ink dark:text-on-primary mb-3">{title}</h3>
                <p className="relative text-body-md font-body text-ink-mute dark:text-on-dark-mute">{description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
