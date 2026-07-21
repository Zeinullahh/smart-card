export default function MissionVision() {
  return (
    <section className="bg-canvas-soft py-24 md:py-32">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-lg bg-primary text-on-primary p-10">
            <p className="text-micro font-strong text-surface-violet-soft mb-4 uppercase tracking-wide">
              Mission
            </p>
            <h3 className="text-display-lg font-display mb-4">
              Unite people through the SMARTCARD service
            </h3>
            <p className="text-body-md font-body text-on-dark-mute">
              We make connecting faster, simpler, and more memorable.
            </p>
          </div>
          <div className="rounded-lg border border-hairline bg-canvas p-10">
            <p className="text-micro font-strong text-primary mb-4 uppercase tracking-wide">
              Vision
            </p>
            <h3 className="text-display-lg font-display text-ink mb-4">
              Be the leading technology company in our field
            </h3>
            <p className="text-body-md font-body text-ink-mute">
              Innovation, quality, and customer trust guide every product we build.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
