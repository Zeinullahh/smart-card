"use client";

import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { useLanguage } from "@/components/LanguageContext";

const partnerLogos = [
  { key: "biGroup", logo: "/assets/partners/bi-group.png" },
  { key: "viled", logo: "/assets/partners/viled.png" },
  { key: "jusan", logo: "/assets/partners/jusan.png" },
  { key: "bat", logo: "/assets/partners/bat.png" },
] as const;

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section id="clients" className="bg-white/25 backdrop-blur-2xl backdrop-saturate-150 dark:bg-[#1b1938]/50 py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <div className="relative overflow-hidden bg-white/20 backdrop-blur-xl backdrop-saturate-150 ring-1 ring-white/40 shadow-2xl rounded-2xl p-8 dark:bg-white/10 dark:ring-white/20">
              <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
              <div className="relative">
                <h2 className="text-display-xl font-display text-ink dark:text-on-primary mb-6">
                  {t.whyChooseUs.title}
                </h2>
                <p className="text-body-lg font-body text-ink-mute dark:text-on-dark-mute mb-6">
                  {t.whyChooseUs.paragraph1}
                </p>
                <p className="text-body-md font-body text-ink-mute dark:text-on-dark-mute">
                  {t.whyChooseUs.paragraph2}
                </p>
              </div>
            </div>
          </FadeIn>

          <StaggerContainer
            className="grid gap-4"
            staggerChildren={0.1}
            delayChildren={0.2}
          >
            {partnerLogos.map(({ key, logo }) => {
              const partner = t.whyChooseUs.partners[key];
              return (
                <StaggerItem key={key}>
                  <div className="group relative overflow-hidden rounded-xl bg-white/20 backdrop-blur-xl backdrop-saturate-150 ring-1 ring-white/40 shadow-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:bg-white/10 dark:ring-white/20">
                    <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
                    <div className="relative">
                      <div className="relative h-16 w-full mb-4">
                        <Image
                          src={logo}
                          alt={partner.name}
                          fill
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                      <h3 className="text-heading-lg font-display text-ink dark:text-on-primary mb-2">
                        {partner.name}
                      </h3>
                      <p className="text-body-md font-body text-ink-mute dark:text-on-dark-mute">
                        {partner.note}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
