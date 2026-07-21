const clients = [
  { name: "BI GROUP", note: "Supplier of cards for the construction giant." },
  { name: "VILED", note: "Custom design and card management system." },
  { name: "JUSAN", note: "Custom design for top bank managers." },
  { name: "British American Tobacco", note: "Sales marketing analysis solution for heated tobacco devices." },
];

export default function WhyChooseUs() {
  return (
    <section id="clients" className="bg-canvas py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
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

          <div className="grid gap-4">
            {clients.map(({ name, note }) => (
              <div
                key={name}
                className="rounded-lg border border-hairline bg-canvas-soft p-6"
              >
                <h3 className="text-heading-lg font-display text-ink mb-2">{name}</h3>
                <p className="text-body-md font-body text-ink-mute">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
