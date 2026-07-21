import { BadgePercent, Wallet, Truck, Palette, ShieldCheck } from "lucide-react";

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
    <section id="benefits" className="bg-canvas-soft py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <h2 className="text-display-xl font-display text-ink mb-4 text-center">
          Why SMARTCARD is the smart choice
        </h2>
        <p className="text-body-lg font-body text-ink-mute text-center mb-16 max-w-2xl mx-auto">
          A premium experience without the premium price tag.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-lg border border-hairline bg-canvas p-8 hover:shadow-md transition-shadow"
            >
              <Icon className="w-8 h-8 text-primary mb-5" />
              <h3 className="text-display-md font-display text-ink mb-3">{title}</h3>
              <p className="text-body-md font-body text-ink-mute">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
