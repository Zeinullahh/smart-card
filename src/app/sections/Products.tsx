"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { StaggerItem } from "@/components/animations/StaggerItem";
import { useLanguage } from "@/components/LanguageContext";

const products = [
  { image: "/assets/images/sticker.png" },
  { image: "/assets/images/belt.png" },
  { image: "/assets/images/features-img.png" },
] as const;

const productKeys = ["sticker", "keychain", "nfcCard"] as const;

export default function Products() {
  const { t } = useLanguage();

  return (
    <section
      id="products"
      className="bg-white/25 backdrop-blur-2xl backdrop-saturate-150 dark:bg-[#0e0c1f]/50 py-24 md:py-32"
    >
      <div className="max-w-content mx-auto px-6">
        <FadeIn direction="up" duration={0.6}>
          <div className="text-center mb-16">
            <h2 className="text-display-xl font-display text-ink dark:text-on-primary mb-4">
              {t.products.title}
            </h2>
            <p className="text-body-lg font-body text-ink-mute dark:text-on-dark-mute max-w-2xl mx-auto">
              {t.products.subtitle}
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          className="grid md:grid-cols-3 gap-8"
          staggerChildren={0.15}
          delayChildren={0.2}
        >
          {products.map((product, i) => {
            const { title, description } = t.products.items[productKeys[i]];
            return (
            <StaggerItem key={title}>
              <motion.div
                className="group relative h-full rounded-xl bg-white/25 backdrop-blur-xl backdrop-saturate-150 ring-1 ring-white/40 shadow-xl p-8 overflow-hidden transition-colors duration-300 dark:bg-white/10 dark:ring-white/20"
                whileHover={{
                  scale: 1.02,
                  y: -8,
                  boxShadow: "0 24px 48px rgba(27,25,56,0.14)",
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
                <div className="relative w-full h-56 mb-6 overflow-hidden rounded-lg">
                  <Image
                    src={product.image}
                    alt={title}
                    fill
                    className="object-contain opacity-90 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/5 to-transparent transition-opacity duration-300 group-hover:opacity-0 dark:from-white/10" />
                </div>
                <h3 className="text-display-lg font-display text-ink dark:text-on-primary mb-3">
                  {title}
                </h3>
                <p className="text-body-md font-body text-ink-mute dark:text-on-dark-mute">
                  {description}
                </p>
              </motion.div>
            </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
