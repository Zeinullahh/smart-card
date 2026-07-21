import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";

const partners = [
  {
    name: "BI Group",
    logo: "/assets/partners/bi-group.png",
    note: "Supplier of cards for the construction giant.",
  },
  {
    name: "VILED",
    logo: "/assets/partners/viled.png",
    note: "Custom design and card management system.",
  },
  {
    name: "JUSAN",
    logo: "/assets/partners/jusan.png",
    note: "Custom design for top bank managers.",
  },
  {
    name: "British American Tobacco",
    logo: "/assets/partners/bat.png",
    note: "Sales marketing analysis solution for heated tobacco devices.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="clients" className="bg-canvas/90 backdrop-blur-sm py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <div className="bg-white/60 backdrop-blur-md border border-white/50 shadow-xl rounded-2xl p-8">
              <h2 className="text-display-xl font-display text-ink mb-6">
                Why companies choose us
              </h2>
              <p className="text-body-lg font-body text-ink-mute mb-6">
                SMARTCARD is the absolute leader in electronic business cards in
                Kazakhstan. Our goal is to provide the best experience and
                solutions. We constantly introduce new features and improvements
                to meet your expectations.
              </p>
              <p className="text-body-md font-body text-ink-mute">
                We are proud to work with major clients. Our partners are
                leading Kazakhstani companies across industries.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer
            className="grid gap-4"
            staggerChildren={0.1}
            delayChildren={0.2}
          >
            {partners.map((partner) => (
              <StaggerItem key={partner.name}>
                <div className="group rounded-xl bg-white/60 backdrop-blur-md border border-white/50 shadow-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:bg-white/70">
                  <div className="relative h-16 w-full mb-4">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-heading-lg font-display text-ink mb-2">
                    {partner.name}
                  </h3>
                  <p className="text-body-md font-body text-ink-mute">
                    {partner.note}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
