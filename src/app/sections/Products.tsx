"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";

const products = [
  {
    image: "/assets/images/sticker.png",
    title: "Smart sticker",
    description: "A small NFC sticker that turns any surface into a smart contact point. Perfect for phones, laptops, and office spaces.",
  },
  {
    image: "/assets/images/belt.png",
    title: "Smart keychain",
    description: "A stylish NFC keychain that shares your contact details instantly. Always with you, always ready to connect.",
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-canvas-soft py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <FadeIn>
          <h2 className="text-display-xl font-display text-ink mb-4 text-center">
            Our products
          </h2>
          <p className="text-body-lg font-body text-ink-mute text-center mb-16 max-w-2xl mx-auto">
            More ways to share your SMARTCARD.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 gap-8" staggerChildren={0.15} delayChildren={0.1}>
          {products.map(({ image, title, description }) => (
            <StaggerItem key={title}>
              <motion.div
                whileHover={{ scale: 1.02, y: -8 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group rounded-xl border border-hairline bg-canvas p-8 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
              >
                <div className="relative h-56 mb-8 flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-canvas-soft to-white">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -2 }}
                    transition={{ duration: 0.35 }}
                    className="relative w-40 h-40"
                  >
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-contain drop-shadow-xl group-hover:drop-shadow-2xl transition-all duration-300"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-surface-violet-soft/0 group-hover:bg-surface-violet-soft/10 transition-colors duration-300" />
                </div>
                <h3 className="text-display-lg font-display text-ink mb-4">{title}</h3>
                <p className="text-body-md font-body text-ink-mute">{description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
