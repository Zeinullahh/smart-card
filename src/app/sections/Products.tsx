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
    <section id="products" className="bg-canvas-soft/90 backdrop-blur-sm py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <FadeIn direction="up" duration={0.6}>
          <div className="text-center mb-16">
            <h2 className="text-display-xl font-display text-ink mb-4">
              Our products
            </h2>
            <p className="text-body-lg font-body text-ink-mute max-w-2xl mx-auto">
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
                className="group rounded-xl bg-white/60 backdrop-blur-md border border-white/50 shadow-xl p-8 overflow-hidden transition-all hover:bg-white/70"
                whileHover={{
                  scale: 1.02,
                  y: -8,
                  boxShadow: "0 24px 48px rgba(27,25,56,0.14)",
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative w-full h-64 mb-6 overflow-hidden rounded-lg bg-white/40">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-display-lg font-display text-ink mb-4">
                  {product.title}
                </h3>
                <p className="text-body-md font-body text-ink-mute">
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
