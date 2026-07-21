"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { useLanguage } from "@/components/LanguageContext";

const cardKeys = [
  "aurora",
  "echo",
  "meridian",
  "nexus",
  "prism",
  "volt",
] as const;

const tilts = [
  "md:-rotate-2",
  "md:rotate-1 md:-translate-y-4",
  "md:-rotate-1",
  "md:rotate-2 md:-translate-y-4",
  "md:-rotate-1",
  "md:rotate-2",
];

export default function CardShowcase() {
  const { t } = useLanguage();

  return (
    <section
      id="gallery"
      className="bg-white/25 backdrop-blur-2xl backdrop-saturate-150 dark:bg-[#1b1938]/50 py-24 md:py-32"
    >
      <div className="max-w-content mx-auto px-6">
        <FadeIn direction="up">
          <h2 className="text-display-xl font-display text-ink dark:text-on-primary mb-4 text-center">
            {t.gallery.title}
          </h2>
        </FadeIn>
        <FadeIn direction="up" delay={0.1}>
          <p className="text-body-lg font-body text-ink-mute dark:text-on-dark-mute text-center mb-16 max-w-2xl mx-auto">
            {t.gallery.subtitle}
          </p>
        </FadeIn>

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 justify-items-center"
          staggerChildren={0.12}
          delayChildren={0.2}
        >
          {cardKeys.map((key, i) => {
            const { name, alt, caption } = t.gallery.cards[key];
            return (
              <StaggerItem key={key}>
                <div className={`group flex flex-col items-center ${tilts[i]}`}>
                  <div className="w-[280px] sm:w-[300px] lg:w-[320px] transition duration-300 group-hover:brightness-110 group-hover:-translate-y-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/business_cards/${key}_card.png`}
                      alt={alt}
                      className="block w-full h-auto"
                    />
                  </div>
                  <div className="mt-6 text-center">
                    <h3 className="text-heading-lg font-display text-ink dark:text-on-primary">
                      {name}
                    </h3>
                    <p className="mt-2 max-w-[280px] text-body-md font-body text-ink-mute dark:text-on-dark-mute">
                      {caption}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
