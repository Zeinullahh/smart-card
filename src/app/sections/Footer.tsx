"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { useLanguage } from "@/components/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const footerLinks = [
    { label: t.footer.links.features, href: "#features" },
    { label: t.footer.links.benefits, href: "#benefits" },
    { label: t.footer.links.clients, href: "#clients" },
    { label: t.footer.links.contacts, href: "#contact" },
  ];

  return (
    <footer className="bg-[#1b1938]/60 backdrop-blur-2xl backdrop-saturate-150 py-16 border-t border-white/10">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <FadeIn direction="up" className="md:col-span-2">
            <h3 className="text-heading-lg font-display text-on-primary mb-4">SMARTCARD</h3>
            <p className="text-caption font-body text-on-dark-mute max-w-sm">
              {t.footer.tagline}
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h4 className="text-button-cap font-button-cap text-on-primary mb-4">{t.footer.contactsHeading}</h4>
            <p className="text-caption font-body text-on-dark-mute">
              {t.footer.emailLabel}{" "}
              <a
                href="mailto:mailer@smartcard.kz"
                className="underline hover:text-on-primary transition-colors"
              >
                mailer@smartcard.kz
              </a>
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <h4 className="text-button-cap font-button-cap text-on-primary mb-4">{t.footer.navHeading}</h4>
            <StaggerContainer className="space-y-2" staggerChildren={0.05} delayChildren={0.1}>
              {footerLinks.map((link) => (
                <StaggerItem key={link.href}>
                  <a
                    href={link.href}
                    className="block text-caption font-body text-on-dark-mute hover:text-on-primary hover:translate-x-1 transition-all duration-200"
                  >
                    {link.label}
                  </a>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>
        </div>

        <FadeIn direction="up" delay={0.3}>
          <p className="text-micro font-body text-on-dark-faint">
            {t.footer.copyright.replace("{year}", String(new Date().getFullYear()))}
          </p>
        </FadeIn>
      </div>
    </footer>
  );
}
