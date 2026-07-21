import { Sticker, KeyRound } from "lucide-react";

const products = [
  {
    icon: Sticker,
    title: "Smart sticker",
    description: "A small NFC sticker that turns any surface into a smart contact point. Perfect for phones, laptops, and office spaces.",
  },
  {
    icon: KeyRound,
    title: "Smart keychain",
    description: "A stylish NFC keychain that shares your contact details instantly. Always with you, always ready to connect.",
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-canvas-soft py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <h2 className="text-display-xl font-display text-ink mb-4 text-center">
          Our products
        </h2>
        <p className="text-body-lg font-body text-ink-mute text-center mb-16 max-w-2xl mx-auto">
          More ways to share your SMARTCARD.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-lg border border-hairline bg-canvas p-10"
            >
              <Icon className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-display-lg font-display text-ink mb-4">{title}</h3>
              <p className="text-body-md font-body text-ink-mute">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
