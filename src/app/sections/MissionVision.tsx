import { FadeIn } from "@/components/animations";

export default function MissionVision() {
  return (
    <section className="bg-canvas-soft/60 backdrop-blur-md dark:bg-primary-deep/80 dark:backdrop-blur-md py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          <FadeIn direction="up" delay={0.1}>
            <div className="group rounded-xl bg-primary/80 backdrop-blur-2xl border border-white/20 shadow-2xl text-on-primary p-10 h-full relative overflow-hidden hover:shadow-[0_24px_60px_rgba(27,25,56,0.25)] hover:-translate-y-1 transition-all duration-300 dark:bg-white/10">
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-radial from-surface-violet-soft/30 via-transparent to-transparent rounded-full blur-2xl opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="relative">
                <p className="text-micro font-strong text-surface-violet-soft mb-4 uppercase tracking-wide">
                  Mission
                </p>
                <h3 className="text-display-lg font-display mb-4">
                  Unite people through the SMARTCARD service
                </h3>
                <p className="text-body-md font-body text-on-dark-mute">
                  We make connecting faster, simpler, and more memorable.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <div className="group rounded-xl bg-white/20 backdrop-blur-2xl border border-white/30 shadow-2xl p-10 h-full relative overflow-hidden hover:shadow-[0_24px_60px_rgba(27,25,56,0.14)] hover:-translate-y-1 transition-all duration-300 dark:bg-white/10 dark:border-white/20">
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-radial from-surface-teal-mid/20 via-transparent to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <p className="text-micro font-strong text-primary dark:text-on-primary mb-4 uppercase tracking-wide">
                  Vision
                </p>
                <h3 className="text-display-lg font-display text-ink dark:text-on-primary mb-4">
                  Be the leading technology company in our field
                </h3>
                <p className="text-body-md font-body text-ink-mute dark:text-on-dark-mute">
                  Innovation, quality, and customer trust guide every product we build.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
