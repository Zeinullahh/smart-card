"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";

export default function ClosingCta() {
  return (
    <section id="contact" className="bg-surface-teal-deep/80 backdrop-blur-md py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[50vw] h-[50vw] bg-gradient-radial from-surface-teal-mid/40 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[40vw] h-[40vw] bg-gradient-radial from-surface-violet-soft/10 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-content mx-auto px-6 text-center">
        <FadeIn direction="up">
          <h2 className="text-display-xl font-display text-on-primary mb-8 drop-shadow-sm">
            Ready to upgrade your business card?
          </h2>
        </FadeIn>
        <FadeIn direction="up" delay={0.1}>
          <p className="text-body-lg font-body text-on-dark-mute mb-10 max-w-2xl mx-auto">
            Fill out the form and our manager will contact you within 5 minutes. You can also write to us at mailer@smartcard.kz.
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
                placeholder="Your name"
                className="w-full rounded-md bg-white/10 backdrop-blur-2xl border border-white/20 text-white px-4 py-3 text-body-md font-body placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-surface-teal-mid focus:border-transparent transition-shadow duration-200"
              />
            </StaggerItem>
            <StaggerItem>
              <input
                type="text"
                placeholder="Phone or email"
                className="w-full rounded-md bg-white/10 backdrop-blur-2xl border border-white/20 text-white px-4 py-3 text-body-md font-body placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-surface-teal-mid focus:border-transparent transition-shadow duration-200"
              />
            </StaggerItem>
            <StaggerItem>
              <textarea
                rows={4}
                placeholder="Your question"
                className="w-full rounded-md bg-white/10 backdrop-blur-2xl border border-white/20 text-white px-4 py-3 text-body-md font-body placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-surface-teal-mid focus:border-transparent transition-shadow duration-200 resize-none"
              />
            </StaggerItem>
            <StaggerItem>
              <button
                type="submit"
                className="w-full rounded-md px-6 py-3 bg-white/20 backdrop-blur-2xl border border-white/30 text-white text-button-md font-button-md hover:shadow-[0_12px_40px_rgba(255,255,255,0.18)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200"
              >
                Send request
              </button>
            </StaggerItem>
          </form>
        </StaggerContainer>
      </div>
    </section>
  );
}
