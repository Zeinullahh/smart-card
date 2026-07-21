"use client";

export default function ClosingCta() {
  return (
    <section id="contact" className="bg-surface-teal-deep py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 text-center">
        <h2 className="text-display-xl font-display text-on-primary mb-8">
          Ready to upgrade your business card?
        </h2>
        <p className="text-body-lg font-body text-on-dark-mute mb-10 max-w-2xl mx-auto">
          Fill out the form and our manager will contact you within 5 minutes. You can also write to us at mailer@smartcard.kz.
        </p>

        <form className="max-w-md mx-auto flex flex-col gap-4 text-left" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Your name"
            className="rounded-sm border border-hairline bg-canvas text-ink px-3 py-2.5 text-body-md font-body focus:outline-none focus:ring-2 focus:ring-surface-teal-mid"
          />
          <input
            type="text"
            placeholder="Phone or email"
            className="rounded-sm border border-hairline bg-canvas text-ink px-3 py-2.5 text-body-md font-body focus:outline-none focus:ring-2 focus:ring-surface-teal-mid"
          />
          <textarea
            rows={4}
            placeholder="Your question"
            className="rounded-sm border border-hairline bg-canvas text-ink px-3 py-2.5 text-body-md font-body focus:outline-none focus:ring-2 focus:ring-surface-teal-mid"
          />
          <button
            type="submit"
            className="rounded-md px-6 py-3 bg-canvas text-surface-teal-deep text-button-md font-button-md hover:opacity-90 transition-opacity"
          >
            Send request
          </button>
        </form>
      </div>
    </section>
  );
}
