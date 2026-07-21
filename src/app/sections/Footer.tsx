import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Benefits", href: "#benefits" },
  { label: "Clients", href: "#clients" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-canvas/90 dark:bg-primary/90 backdrop-blur-md py-16 border-t border-white/20 dark:border-white/10">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <FadeIn direction="up" className="md:col-span-2">
            <h3 className="text-heading-lg font-display text-ink dark:text-on-primary mb-4">SMARTCARD</h3>
            <p className="text-caption font-body text-ink-mute dark:text-on-dark-mute max-w-sm">
              Electronic QR and NFC business cards for professionals and companies in Kazakhstan.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h4 className="text-button-cap font-button-cap text-ink dark:text-on-primary mb-4">Contact</h4>
            <p className="text-caption font-body text-ink-mute dark:text-on-dark-mute">
              Email:{" "}
              <a
                href="mailto:mailer@smartcard.kz"
                className="underline hover:text-ink dark:hover:text-on-primary transition-colors"
              >
                mailer@smartcard.kz
              </a>
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <h4 className="text-button-cap font-button-cap text-ink dark:text-on-primary mb-4">Links</h4>
            <StaggerContainer className="space-y-2" staggerChildren={0.05} delayChildren={0.1}>
              {footerLinks.map((link) => (
                <StaggerItem key={link.href}>
                  <a
                    href={link.href}
                    className="block text-caption font-body text-ink-mute dark:text-on-dark-mute hover:text-ink dark:hover:text-on-primary hover:translate-x-1 transition-all duration-200"
                  >
                    {link.label}
                  </a>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>
        </div>

        <FadeIn direction="up" delay={0.3}>
          <p className="text-micro font-body text-ink-faint dark:text-on-dark-faint">
            © {new Date().getFullYear()} SMARTCARD. All rights reserved.
          </p>
        </FadeIn>
      </div>
    </footer>
  );
}
