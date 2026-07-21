"use client";

import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { useLanguage } from "@/components/LanguageContext";

export default function WhatItIs() {
  const { t } = useLanguage();

  const items = [
    t.whatItIs.items.photo,
    t.whatItIs.items.phones,
    t.whatItIs.items.messengers,
    t.whatItIs.items.socials,
    t.whatItIs.items.activity,
    t.whatItIs.items.presentations,
    t.whatItIs.items.address,
  ];

  return (
    <section id="features" className="bg-white/25 backdrop-blur-2xl backdrop-saturate-150 dark:bg-[#1b1938]/60 py-24 md:py-32 overflow-hidden">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left" duration={0.6}>
            <div className="max-w-xl">
              <h2 className="text-display-xl font-display text-ink dark:text-on-primary mb-6">
                {t.whatItIs.title}
              </h2>
              <p className="text-body-lg font-body text-ink-mute dark:text-on-dark-mute mb-8">
                {t.whatItIs.subtitle}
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
              <div className="relative mx-auto w-[340px] md:w-[440px]">
                <Image
                  src="/assets/images/intro-img.png"
                  alt={t.whatItIs.imageAlt}
                  width={440}
                  height={673}
                  className="object-contain drop-shadow-[0_24px_48px_rgba(27,25,56,0.18)]"
                  priority
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
