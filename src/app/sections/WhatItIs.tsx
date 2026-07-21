import { Smartphone, QrCode, BarChart3 } from "lucide-react";

const items = [
  "Your photo",
  "Phone numbers",
  "Messengers",
  "Social media profiles",
  "Business description",
  "Presentations",
  "Address with QR code and link",
];

export default function WhatItIs() {
  return (
    <section id="features" className="bg-canvas py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-display-xl font-display text-ink mb-6">
              Everything about you on one page
            </h2>
            <p className="text-body-lg font-body text-ink-mute mb-8">
              SMARTCARD unites all the information you want to share on a single page.
            </p>
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item} className="flex items-center gap-3 text-body-md font-body text-ink">
                  <span className="w-2 h-2 rounded-full bg-surface-violet-soft" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6">
            <div className="rounded-lg border border-hairline bg-canvas-soft p-6">
              <Smartphone className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-display-md font-display text-ink mb-2">Works on every screen</h3>
              <p className="text-body-md font-body text-ink-mute">
                100% responsive on desktop, tablet, and phone.
              </p>
            </div>
            <div className="rounded-lg border border-hairline bg-canvas-soft p-6">
              <QrCode className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-display-md font-display text-ink mb-2">Instant sharing</h3>
              <p className="text-body-md font-body text-ink-mute">
                Share with a tap, scan, or link. NFC and QR included.
              </p>
            </div>
            <div className="rounded-lg border border-hairline bg-canvas-soft p-6">
              <BarChart3 className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-display-md font-display text-ink mb-2">Visitor analytics</h3>
              <p className="text-body-md font-body text-ink-mute">
                Full statistics for owners, including page visit counts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
