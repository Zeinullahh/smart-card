"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";

const cards = [
  { src: "/business_cards/aurora_card.png", alt: "Aurora business card", x: -32, y: 8, rotate: -14, scale: 1, z: 10 },
  { src: "/business_cards/echo_card.png", alt: "Echo business card", x: 30, y: -4, rotate: 10, scale: 0.95, z: 20 },
  { src: "/business_cards/meridian_card.png", alt: "Meridian business card", x: -12, y: 32, rotate: -4, scale: 1.05, z: 30 },
  { src: "/business_cards/nexus_card.png", alt: "Nexus business card", x: 20, y: 26, rotate: 8, scale: 0.95, z: 20 },
  { src: "/business_cards/volt_card.png", alt: "Volt business card", x: -26, y: -22, rotate: -10, scale: 0.9, z: 10 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-20">
      <div className="relative z-10 max-w-content mx-auto px-6 w-full">
        <div className="flex flex-col items-center text-center mb-6 md:mb-10">
          <FadeIn direction="up" duration={0.6}>
            <p className="text-micro font-strong text-surface-violet-soft mb-4 uppercase tracking-widest">
              #1 in Kazakhstan
            </p>
          </FadeIn>
          <FadeIn direction="up" duration={0.6} delay={0.1}>
            <h1 className="text-display-xxl md:text-[84px] font-display text-white mb-6 leading-[0.95] drop-shadow-lg">
              Electronic QR & NFC<br />business card
            </h1>
          </FadeIn>
          <FadeIn direction="up" duration={0.6} delay={0.2}>
            <p className="text-body-lg md:text-xl font-body text-white/80 mb-10 max-w-2xl drop-shadow-md">
              Digital business cards with Apple Wallet and Google Wallet support. A tool for business and sales — collect contacts and analytics with one tap.
            </p>
          </FadeIn>
          <FadeIn direction="up" duration={0.6} delay={0.3}>
            <motion.a
              href="#contact"
              className="inline-flex items-center rounded-full px-8 py-4 text-button-md font-button-md bg-surface-violet-soft text-primary"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(201,180,250,0.35)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Order now
            </motion.a>
          </FadeIn>
        </div>

        <div className="relative w-full max-w-5xl mx-auto h-[320px] sm:h-[400px] md:h-[500px] lg:h-[580px]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] md:w-[460px] md:h-[460px] bg-surface-violet-soft/20 rounded-full blur-[100px]" />

          {cards.map((card, i) => (
            <div
              key={card.alt}
              className="absolute top-1/2 left-1/2 will-change-transform"
              style={{
                transform: `translate(calc(${card.x}% - 50%), calc(${card.y}% - 50%))`,
                zIndex: card.z,
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: card.rotate - 10 }}
                whileInView={{ opacity: 1, scale: card.scale, rotate: card.rotate }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.12, ease: "easeOut" }}
                whileHover={{ scale: card.scale * 1.06, rotate: 0, zIndex: 100 }}
                className="group"
              >
                <motion.div
                  animate={{ y: [0, -10 - i * 2, 0] }}
                  transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="relative rounded-2xl backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl overflow-hidden w-[180px] sm:w-[220px] md:w-[260px] lg:w-[300px] aspect-[3/2]">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      className="object-contain opacity-40 transition-all duration-300 group-hover:opacity-80"
                      priority={i < 3}
                      sizes="(max-width: 640px) 180px, (max-width: 768px) 220px, (max-width: 1024px) 260px, 300px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-white/5 to-transparent transition-opacity duration-300 group-hover:opacity-0" />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
