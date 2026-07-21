import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";

const cards = [
  { src: "/business_cards/aurora_card.png", alt: "Aurora Design business card" },
  { src: "/business_cards/echo_card.png", alt: "Echo Studios business card" },
  { src: "/business_cards/meridian_card.png", alt: "Meridian Group business card" },
  { src: "/business_cards/nexus_card.png", alt: "Nexus business card" },
  { src: "/business_cards/prism_card.png", alt: "Prism Labs business card" },
  { src: "/business_cards/volt_card.png", alt: "Volt Agency business card" },
];

export default function CardShowcase() {
  return (
    <section id="gallery" className="bg-canvas/60 backdrop-blur-md dark:bg-primary/80 dark:backdrop-blur-md py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <FadeIn direction="up">
          <h2 className="text-display-xl font-display text-ink dark:text-on-primary mb-4 text-center">
            Beautiful designs for every brand
          </h2>
        </FadeIn>
        <FadeIn direction="up" delay={0.1}>
          <p className="text-body-lg font-body text-ink-mute dark:text-on-dark-mute text-center mb-16 max-w-2xl mx-auto">
            A selection of premium business card designs created for SMARTCARD clients.
          </p>
        </FadeIn>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          staggerChildren={0.1}
          delayChildren={0.2}
        >
          {cards.map(({ src, alt }) => (
            <StaggerItem key={src}>
              <div className="group rounded-xl bg-white/20 backdrop-blur-2xl border border-white/30 shadow-2xl p-4 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 dark:bg-white/10 dark:border-white/20">
                <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.06]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/50 dark:ring-white/30" />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
