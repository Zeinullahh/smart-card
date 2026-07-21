"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { StaggerItem } from "@/components/animations/StaggerItem";

const products = [
  {
    image: "/assets/images/sticker.png",
    title: "Smart sticker",
    description:
      "A small NFC sticker that turns any surface into a smart contact point. Perfect for phones, laptops, and office spaces.",
  },
  {
    image: "/assets/images/belt.png",
    title: "Smart keychain",
    description:
      "A stylish NFC keychain that shares your contact details instantly. Always with you, always ready to connect.",
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-canvas-soft/60 backdrop-blur-md dark:bg-primary-deep/80 dark:backdrop-blur-md py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <FadeIn direction="up" duration={0.6}>
          <div className="text-center mb-16">
            <h2 className="text-display-xl font-display text-ink dark:text-on-primary mb-4">
              Our products
            </h2>
            <p className="text-body-lg font-body text-ink-mute dark:text-on-dark-mute max-w-2xl mx-auto">
              More ways to share your SMARTCARD.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          className="grid md:grid-cols-2 gap-8"
          staggerChildren={0.15}
          delayChildren={0.2}
        >
          {products.map((product) => (
            <StaggerItem key={product.title}>
              <motion.div
                className="group rounded-xl bg-white/20 backdrop-blur-2xl border border-white/30 shadow-2xl p-8 overflow-hidden transition-all dark:bg-white/10 dark:border-white/20"
                whileHover={{
                  scale: 1.02,
                  y: -8,
                  boxShadow: "0 24px 48px rgba(27,25,56,0.14)",
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative w-full h-64 mb-6 overflow-hidden rounded-lg group">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain opacity-90 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-white/5 to-transparent transition-opacity duration-300 group-hover:opacity-0 dark:from-white/15" />
                </div>
                <h3 className="text-display-lg font-display text-ink dark:text-on-primary mb-4">
                  {product.title}
                </h3>
                <p className="text-body-md font-body text-ink-mute dark:text-on-dark-mute">
                  {product.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
