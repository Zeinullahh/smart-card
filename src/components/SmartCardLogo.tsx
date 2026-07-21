import { useId } from "react";

export type SmartCardLogoProps = {
  /** dark = #1b1938 wordmark for light backgrounds; light = white wordmark for dark/glass. */
  variant: "dark" | "light";
  /** Show the "SMARTCARD" wordmark next to the mark (default true). */
  withWordmark?: boolean;
  /** Sizing: set a font-size utility (e.g. "text-xl" or "text-[4cqw]"); the mark scales in em. */
  className?: string;
};

/**
 * SMARTCARD company logo: a rounded-square card glyph with NFC contactless
 * waves (violet #c9b4fa → indigo #1b1938 gradient) + bold tracking-tight
 * wordmark. Crisp at small sizes — the mark alone reads at ~20px.
 */
export function SmartCardLogo({
  variant,
  withWordmark = true,
  className = "",
}: SmartCardLogoProps) {
  const gradientId = `scl-${useId().replace(/:/g, "")}`;

  return (
    <span
      className={`inline-flex items-center gap-[0.4em] leading-none ${className}`}
    >
      <svg
        viewBox="0 0 48 48"
        className="h-[1.15em] w-[1.15em] shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#c9b4fa" />
            <stop offset="100%" stopColor="#1b1938" />
          </linearGradient>
        </defs>
        {/* Rounded-square card glyph */}
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill={`url(#${gradientId})`}
        />
        {/* Contactless / NFC waves */}
        <circle cx="15" cy="24" r="2.4" fill="#ffffff" />
        <path
          d="M21 18 A8.5 8.5 0 0 1 21 30"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M25.3 13.7 A14.5 14.5 0 0 1 25.3 34.3"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M29.5 9.5 A20.5 20.5 0 0 1 29.5 38.5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      {withWordmark && (
        <span
          className={`font-bold leading-none tracking-tight ${
            variant === "dark" ? "text-[#1b1938]" : "text-white"
          }`}
        >
          SMARTCARD
        </span>
      )}
    </span>
  );
}

export default SmartCardLogo;
