"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";

const cards = [
  { src: "/business_cards/aurora_card.png", alt: "Aurora business card", x: 40, y: 60, rotate: -10, z: 10 },
  { src: "/business_cards/echo_card.png", alt: "Echo business card", x: 200, y: 30, rotate: 8, z: 20 },
  { src: "/business_cards/meridian_card.png", alt: "Meridian business card", x: 120, y: 140, rotate: -4, z: 30 },
  { src: "/business_cards/nexus_card.png", alt: "Nexus business card", x: 250, y: 130, rotate: 12, z: 40 },
  { src: "/business_cards/volt_card.png", alt: "Volt business card", x: 30, y: 210, rotate: -14, z: 50 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-primary overflow-hidden pt-24 pb-16 flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-[radial-gradient(circle_at_top_right,rgba(201,180,250,0.4)_0%,rgba(27,25,56,0.6)_50%,#1b1938_100%)] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-[radial-gradient(circle_at_bottom_left,rgba(14,48,48,0.25)_0%,rgba(27,25,56,0.6)_50%,#1b1938_100%)] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-content mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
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
              <motion.a
                href="#contact"
                className="inline-flex items-center rounded-full px-6 py-4 text-button-md font-button-md bg-surface-violet-soft text-primary"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(201,180,250,0.3)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                Order now
              </motion.a>
            </div>
          </FadeIn>

          <div className="hidden lg:flex justify-center items-center relative h-[420px] w-[420px] mx-auto">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] bg-surface-violet-soft/25 rounded-full blur-3xl" />
            {cards.map((card, i) => (
              <motion.div
                key={card.alt}
                className="absolute"
                style={{ left: card.x, top: card.y, zIndex: card.z }}
                initial={{ opacity: 0, y: 50, scale: 0.8, rotate: card.rotate }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: card.rotate }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                whileHover={{ scale: 1.1, rotate: 0, zIndex: 100, boxShadow: "0 25px 50px rgba(0,0,0,0.3)" }}
              >
                <motion.div
                  animate={{ y: [0, -12 - i * 2, 0] }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src={card.src}
                    alt={card.alt}
                    width={130}
                    height={195}
                    className="rounded-xl shadow-2xl object-contain"
                    priority={i < 2}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
