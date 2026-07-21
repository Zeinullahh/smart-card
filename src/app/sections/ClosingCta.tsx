"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { useLanguage } from "@/components/LanguageContext";

export default function ClosingCta() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-[#0e3030]/70 backdrop-blur-xl backdrop-saturate-150 py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[50vw] h-[50vw] bg-gradient-radial from-surface-teal-mid/40 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[40vw] h-[40vw] bg-gradient-radial from-surface-violet-soft/10 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-content mx-auto px-6 text-center">
        <FadeIn direction="up">
          <h2 className="text-display-xl font-display text-on-primary mb-8 drop-shadow-sm">
            {t.closingCta.title}
          </h2>
        </FadeIn>
        <FadeIn direction="up" delay={0.1}>
          <p className="text-body-lg font-body text-on-dark-mute mb-10 max-w-2xl mx-auto">
            {t.closingCta.text}
          </p>
        </FadeIn>

        <StaggerContainer
          className="max-w-md mx-auto text-left"
          staggerChildren={0.1}
          delayChildren={0.3}
        >
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <StaggerItem>
              <input
                type="text"
                placeholder={t.closingCta.namePlaceholder}
                className="w-full rounded-md bg-white/10 backdrop-blur-2xl border border-white/30 text-white px-4 py-3 text-body-md font-body placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-shadow duration-200"
              />
            </StaggerItem>
            <StaggerItem>
              <input
                type="text"
                placeholder={t.closingCta.contactPlaceholder}
                className="w-full rounded-md bg-white/10 backdrop-blur-2xl border border-white/30 text-white px-4 py-3 text-body-md font-body placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-shadow duration-200"
              />
            </StaggerItem>
            <StaggerItem>
              <textarea
                rows={4}
                placeholder={t.closingCta.questionPlaceholder}
                className="w-full rounded-md bg-white/10 backdrop-blur-2xl border border-white/30 text-white px-4 py-3 text-body-md font-body placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-shadow duration-200 resize-none"
              />
            </StaggerItem>
            <StaggerItem>
              <button
                type="submit"
                className="w-full rounded-md px-6 py-3 bg-white/20 backdrop-blur-2xl border border-white/30 ring-1 ring-white/30 text-white text-button-md font-button-md hover:shadow-[0_12px_40px_rgba(255,255,255,0.18)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200"
              >
                {t.closingCta.submit}
              </button>
            </StaggerItem>
          </form>
        </StaggerContainer>
      </div>
    </section>
  );
}
