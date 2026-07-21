"use client";

import { motion } from "framer-motion";
import { BadgePercent, Wallet, Truck, Palette, ShieldCheck } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";

const benefits = [
  {
    icon: BadgePercent,
    title: "Best price guarantee",
    description: "We offer a lower price than any analogue on the market, thanks to our own printing house and wholesale purchasing of consumables.",
  },
  {
    icon: Wallet,
    title: "No subscription fee",
    description: "Pay once and use the card without any restrictions.",
  },
  {
    icon: Truck,
    title: "Free delivery",
    description: "We will send your order to any point in the country at our own expense.",
  },
  {
    icon: Palette,
    title: "Free individual design",
    description: "Our team will agree the physical card mockup and the digital desktop design with you.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    description: "All information is securely stored in data centers in the Republic of Kazakhstan.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="bg-canvas-soft/90 backdrop-blur-sm py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <FadeIn duration={0.6}>
          <div className="text-center mb-16">
            <h2 className="text-display-xl font-display text-ink mb-4">
              Why SMARTCARD is the smart choice
            </h2>
            <p className="text-body-lg font-body text-ink-mute max-w-2xl mx-auto">
              A premium experience without the premium price tag.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerChildren={0.1} delayChildren={0.15}>
          {benefits.map(({ icon: Icon, title, description }) => (
            <StaggerItem key={title}>
              <motion.div
                whileHover={{
                  y: -10,
                  boxShadow: "0 24px 48px rgba(27,25,56,0.12)",
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group h-full rounded-xl bg-white/60 backdrop-blur-md border border-white/50 shadow-xl p-8 transition-all hover:bg-white/70"
              >
                <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-violet-soft/20 text-primary transition-all group-hover:scale-110 group-hover:bg-surface-violet-soft/30">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-display-md font-display text-ink mb-3">{title}</h3>
                <p className="text-body-md font-body text-ink-mute">{description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
