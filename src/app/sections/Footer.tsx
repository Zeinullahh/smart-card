export default function Footer() {
  return (
    <footer className="bg-canvas py-16 border-t border-hairline">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-heading-lg font-display text-ink mb-4">SMARTCARD</h3>
            <p className="text-caption font-body text-ink-mute max-w-sm">
              Electronic QR and NFC business cards for professionals and companies in Kazakhstan.
            </p>
          </div>
          <div>
            <h4 className="text-button-cap font-button-cap text-ink mb-4">Contact</h4>
            <p className="text-caption font-body text-ink-mute">
              Email: <a href="mailto:mailer@smartcard.kz" className="underline hover:text-ink">mailer@smartcard.kz</a>
            </p>
          </div>
          <div>
            <h4 className="text-button-cap font-button-cap text-ink mb-4">Links</h4>
            <ul className="space-y-2 text-caption font-body text-ink-mute">
              <li><a href="#features" className="hover:text-ink">Features</a></li>
              <li><a href="#benefits" className="hover:text-ink">Benefits</a></li>
              <li><a href="#clients" className="hover:text-ink">Clients</a></li>
              <li><a href="#contact" className="hover:text-ink">Contact</a></li>
            </ul>
          </div>
        </div>
        <p className="text-micro font-body text-ink-faint">
          © {new Date().getFullYear()} SMARTCARD. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
