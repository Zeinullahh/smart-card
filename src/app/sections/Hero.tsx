export default function Hero() {
  return (
    <section className="relative min-h-screen bg-primary overflow-hidden pt-24 pb-16 flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-gradient-radial from-surface-violet-soft/40 via-primary/60 to-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-gradient-radial from-blue-400/20 via-primary/60 to-primary rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-content mx-auto px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-micro font-strong text-surface-violet-soft mb-4 uppercase tracking-wide">
            #1 in Kazakhstan
          </p>
          <h1 className="text-display-xxl font-display text-on-primary mb-6">
            Electronic QR & NFC business card
          </h1>
          <p className="text-body-lg font-body text-on-dark-mute mb-10 max-w-lg">
            Digital business cards with Apple Wallet and Google Wallet support. A tool for business and sales — collect contacts and analytics with one tap.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full px-6 py-4 text-button-md font-button-md bg-surface-violet-soft text-primary hover:opacity-90 transition-opacity"
          >
            Order now
          </a>
        </div>
      </div>
    </section>
  );
}
