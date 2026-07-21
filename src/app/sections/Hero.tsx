"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations";

const cards = [
  { src: "/business_cards/aurora_card.png", alt: "Aurora card", rotate: -10, x: -40, y: -40, z: 40 },
  { src: "/business_cards/echo_card.png", alt: "Echo card", rotate: 6, x: 40, y: -20, z: 30 },
  { src: "/business_cards/meridian_card.png", alt: "Meridian card", rotate: -3, x: -20, y: 60, z: 20 },
  { src: "/business_cards/volt_card.png", alt: "Volt card", rotate: 12, x: 50, y: 80, z: 10 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-primary overflow-hidden pt-24 pb-16 flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-gradient-radial from-surface-violet-soft/40 via-primary/60 to-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-gradient-radial from-blue-400/20 via-primary/60 to-primary rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-content mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <FadeIn direction="left" duration={0.7}>
            <div className="max-w-2xl">
              <p className="text-micro font-strong text-surface-violet-soft mb-4 uppercase tracking-wide">
                #1 in Kazakhstan
              </p>
              <h1 className="text-display-xxl font-display text-on-primary mb-6">
                Electronic QR & NFC business card
              </h1>
              <p className="text-body-lg font-body text-on-dark-mute mb-10 max-w-lg">
                Digital business cards with Apple Wallet and Google Wallet support. A tool for business and sales — collect contacts and analytics with one tap.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full px-6 py-4 text-button-md font-button-md bg-surface-violet-soft text-primary hover:opacity-90 transition-opacity shadow-lg shadow-surface-violet-soft/20"
              >
                Order now
              </a>
            </div>
          </FadeIn>

          <div className="relative h-[420px] sm:h-[520px] lg:h-[620px] hidden md:block">
            <div className="absolute inset-0 flex items-center justify-center">
              {cards.map((card, i) => (
                <motion.div
                  key={card.src}
                  initial={{
                    x: card.x,
                    y: card.y,
                    rotate: card.rotate,
                    opacity: 0,
                    scale: 0.9,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
                  }}
                  animate={{
                    y: [card.y, card.y - 12 - i * 2, card.y],
                    rotate: [card.rotate, card.rotate + 2, card.rotate],
                  }}
                  transition={{
                    duration: 4 + i * 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.6 + i * 0.12,
                  }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.08, zIndex: 60, rotate: 0, transition: { duration: 0.3 } }}
                  className="absolute w-[220px] sm:w-[260px] lg:w-[300px] aspect-[1.6] rounded-xl shadow-2xl cursor-pointer"
                  style={{ zIndex: card.z, transformStyle: "preserve-3d" }}
                >
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    className="object-contain rounded-xl"
                    sizes="(max-width: 640px) 220px, (max-width: 1024px) 260px, 300px"
                    priority={i < 2}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
