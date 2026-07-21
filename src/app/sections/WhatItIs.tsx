"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Smartphone, QrCode, BarChart3 } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";

const items = [
  "Your photo",
  "Phone numbers",
  "Messengers",
  "Social media profiles",
  "Business description",
  "Presentations",
  "Address with QR code and link",
];

const features = [
  {
    icon: Smartphone,
    title: "Works on every screen",
    description: "100% responsive on desktop, tablet, and phone.",
  },
  {
    icon: QrCode,
    title: "Instant sharing",
    description: "Share with a tap, scan, or link. NFC and QR included.",
  },
  {
    icon: BarChart3,
    title: "Visitor analytics",
    description: "Full statistics for owners, including page visit counts.",
  },
];

export default function WhatItIs() {
  return (
    <section id="features" className="bg-canvas/60 backdrop-blur-md dark:bg-primary/80 dark:backdrop-blur-md py-24 md:py-32 overflow-hidden">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left" duration={0.6}>
            <div className="max-w-xl">
              <h2 className="text-display-xl font-display text-ink dark:text-on-primary mb-6">
                Everything about you on one page
              </h2>
              <p className="text-body-lg font-body text-ink-mute dark:text-on-dark-mute mb-8">
                SMARTCARD unites all the information you want to share on a single page.
              </p>
              <StaggerContainer className="space-y-3" staggerChildren={0.06} delayChildren={0.1}>
                {items.map((item) => (
                  <StaggerItem key={item}>
                    <li className="flex items-center gap-3 text-body-md font-body text-ink dark:text-on-primary">
                      <span className="w-2 h-2 rounded-full bg-surface-violet-soft flex-shrink-0" />
                      {item}
                    </li>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeIn>

          <div className="relative">
            <FadeIn direction="right" duration={0.7} delay={0.2}>
              <div className="relative mx-auto w-[280px] md:w-[320px]">
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src="/assets/images/intro-img.png"
                    alt="SMARTCARD digital profile on a phone"
                    width={320}
                    height={490}
                    className="object-contain drop-shadow-[0_24px_48px_rgba(27,25,56,0.18)]"
                    priority
                  />
                </motion.div>
              </div>
            </FadeIn>
          </div>
        </div>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 mt-24" staggerChildren={0.12} delayChildren={0.1}>
          {features.map(({ icon: Icon, title, description }) => (
            <StaggerItem key={title}>
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 24px 48px rgba(0,0,0,0.12)" }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group rounded-xl bg-white/20 backdrop-blur-2xl border border-white/30 shadow-2xl p-8 transition-all dark:bg-white/10 dark:border-white/20"
              >
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white/30 text-primary transition-colors group-hover:bg-surface-violet-soft/30 group-hover:text-primary dark:bg-white/10 dark:text-on-primary dark:group-hover:bg-white/20 dark:group-hover:text-on-primary">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-display-md font-display text-ink dark:text-on-primary mb-2">{title}</h3>
                <p className="text-body-md font-body text-ink-mute dark:text-on-dark-mute">{description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
