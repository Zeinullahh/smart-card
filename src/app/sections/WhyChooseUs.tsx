"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";

const clients = [
  { name: "BI Group", logo: "/assets/partners/bi-group.png", note: "Supplier of cards for the construction giant." },
  { name: "VILED", logo: "/assets/partners/viled.png", note: "Custom design and card management system." },
  { name: "Jusan Bank", logo: "/assets/partners/jusan.png", note: "Custom design for top bank managers." },
  { name: "British American Tobacco", logo: "/assets/partners/bat.png", note: "Sales marketing analysis solution for heated tobacco devices." },
];

export default function WhyChooseUs() {
  return (
    <section id="clients" className="bg-canvas py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left" duration={0.6}>
            <div>
              <h2 className="text-display-xl font-display text-ink mb-6">
                Why companies choose us
              </h2>
              <p className="text-body-lg font-body text-ink-mute mb-6">
                SMARTCARD is the absolute leader in electronic business cards in Kazakhstan. Our goal is to provide the best experience and solutions. We constantly introduce new features and improvements to meet your expectations.
              </p>
              <p className="text-body-md font-body text-ink-mute">
                We are proud to work with major clients. Our partners are leading Kazakhstani companies across industries.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-2 gap-4" staggerChildren={0.1} delayChildren={0.15}>
            {clients.map(({ name, logo, note }) => (
              <StaggerItem key={name}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
                  transition={{ duration: 0.25 }}
                  className="rounded-lg border border-hairline bg-canvas-soft p-6 h-full flex flex-col items-center text-center"
                >
                  <div className="relative w-full h-16 mb-4">
                    <Image
                      src={logo}
                      alt={name}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                  <h3 className="text-heading-lg font-display text-ink mb-2">{name}</h3>
                  <p className="text-body-md font-body text-ink-mute">{note}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
