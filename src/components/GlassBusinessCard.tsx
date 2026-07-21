import { Globe, Mail, Nfc, Phone, QrCode } from "lucide-react";
import { SmartCardLogo } from "@/components/SmartCardLogo";

export type GlassCardVariant =
  | "aurora"
  | "echo"
  | "meridian"
  | "nexus"
  | "prism"
  | "volt";

export type GlassCardDatum = {
  variant: GlassCardVariant;
  brand: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  website: string;
};

export const glassCardData: GlassCardDatum[] = [
  {
    variant: "aurora",
    brand: "AURORA",
    name: "Aibek Seitov",
    role: "Creative Director",
    phone: "+7 701 555 01 17",
    email: "aibek@aurora.kz",
    website: "smartcard.kz",
  },
  {
    variant: "echo",
    brand: "ECHO",
    name: "Dana Erzhanova",
    role: "Brand Strategist",
    phone: "+7 702 555 02 24",
    email: "dana@echo.kz",
    website: "smartcard.kz",
  },
  {
    variant: "meridian",
    brand: "MERIDIAN",
    name: "Timur Kassymov",
    role: "Managing Partner",
    phone: "+7 705 555 03 31",
    email: "timur@meridian.kz",
    website: "smartcard.kz",
  },
  {
    variant: "nexus",
    brand: "NEXUS",
    name: "Alina Nurpeisova",
    role: "Head of Product",
    phone: "+7 707 555 04 12",
    email: "alina@nexus.kz",
    website: "smartcard.kz",
  },
  {
    variant: "prism",
    brand: "PRISM",
    name: "Yerlan Akhmetov",
    role: "Architect",
    phone: "+7 771 555 05 08",
    email: "yerlan@prism.kz",
    website: "smartcard.kz",
  },
  {
    variant: "volt",
    brand: "VOLT",
    name: "Madina Sadykova",
    role: "Founder & CEO",
    phone: "+7 777 555 06 19",
    email: "madina@volt.kz",
    website: "smartcard.kz",
  },
];

type VariantStyle = {
  /** Translucent tinted gradient body (video must show through). */
  body: string;
  /** Logo mark gradient. */
  mark: string;
  /** Primary text color. */
  text: string;
  /** Secondary / micro text color. */
  sub: string;
  /** Card outline ring. */
  ring: string;
  /** Top-light sheen. */
  sheen: string;
  /** Diagonal light streak. */
  streak: string;
  /** EMV chip background. */
  chip: string;
  /** Drop shadow for text legibility (empty on light variants). */
  textShadow: string;
};

const darkTextShadow = "drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]";

const variantStyles: Record<GlassCardVariant, VariantStyle> = {
  aurora: {
    body: "from-violet-400/25 via-indigo-500/10 to-[#1b1938]/45",
    mark: "from-violet-300 to-indigo-500",
    text: "text-white",
    sub: "text-white/70",
    ring: "ring-white/30",
    sheen: "from-white/25 via-white/5 to-transparent",
    streak: "from-white/0 via-white/10 to-white/0",
    chip: "bg-white/20",
    textShadow: darkTextShadow,
  },
  echo: {
    body: "from-teal-300/20 via-[#0e3030]/30 to-teal-400/10",
    mark: "from-teal-300 to-emerald-500",
    text: "text-white",
    sub: "text-white/70",
    ring: "ring-white/30",
    sheen: "from-white/25 via-white/5 to-transparent",
    streak: "from-white/0 via-white/10 to-white/0",
    chip: "bg-white/20",
    textShadow: darkTextShadow,
  },
  meridian: {
    body: "from-sky-300/25 via-blue-500/15 to-[#1b1938]/40",
    mark: "from-sky-300 to-blue-500",
    text: "text-white",
    sub: "text-white/70",
    ring: "ring-white/30",
    sheen: "from-white/25 via-white/5 to-transparent",
    streak: "from-white/0 via-white/10 to-white/0",
    chip: "bg-white/20",
    textShadow: darkTextShadow,
  },
  nexus: {
    body: "from-rose-300/25 via-fuchsia-500/15 to-[#1b1938]/40",
    mark: "from-rose-300 to-fuchsia-500",
    text: "text-white",
    sub: "text-white/70",
    ring: "ring-white/30",
    sheen: "from-white/25 via-white/5 to-transparent",
    streak: "from-white/0 via-white/10 to-white/0",
    chip: "bg-white/20",
    textShadow: darkTextShadow,
  },
  prism: {
    body: "from-white/60 via-[#c9b4fa]/20 to-white/45",
    mark: "from-[#c9b4fa] to-[#8b7bd8]",
    text: "text-[#292827]",
    sub: "text-[#292827]/65",
    ring: "ring-white/60",
    sheen: "from-white/40 via-white/10 to-transparent",
    streak: "from-white/0 via-white/25 to-white/0",
    chip: "bg-[#292827]/10",
    textShadow: "",
  },
  volt: {
    body: "from-lime-300/20 via-[#0e3030]/30 to-emerald-400/10",
    mark: "from-lime-300 to-emerald-400",
    text: "text-white",
    sub: "text-white/70",
    ring: "ring-white/30",
    sheen: "from-white/25 via-white/5 to-transparent",
    streak: "from-white/0 via-white/10 to-white/0",
    chip: "bg-white/20",
    textShadow: darkTextShadow,
  },
};

export function GlassBusinessCard({
  variant,
  className = "",
}: {
  variant: GlassCardVariant;
  className?: string;
}) {
  const data = glassCardData.find((d) => d.variant === variant)!;
  const s = variantStyles[variant];

  return (
    <div
      role="img"
      aria-label={`NFC business card ${data.brand} — ${data.name}`}
      className={`relative aspect-[1.586/1] w-full overflow-hidden rounded-[24px] bg-gradient-to-br ${s.body} backdrop-blur-xl backdrop-saturate-150 ring-1 ${s.ring} shadow-2xl ${className}`}
      style={{ containerType: "inline-size" }}
    >
      {/* Top-light sheen */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${s.sheen}`}
      />
      {/* Diagonal light streak */}
      <div
        className={`pointer-events-none absolute -top-1/2 left-[12%] h-[200%] w-[38%] rotate-[24deg] bg-gradient-to-r ${s.streak}`}
      />

      {/* Card content — sized in cqw so it scales with the card width */}
      <div
        className={`relative flex h-full flex-col justify-between p-[6cqw] ${s.text} ${s.textShadow}`}
      >
        {/* Top row: issuer logo + contactless icon */}
        <div className="flex items-start justify-between">
          <SmartCardLogo
            variant={variant === "prism" ? "dark" : "light"}
            className="text-[3.8cqw]"
          />
          <Nfc
            className="h-[7cqw] w-[7cqw] opacity-90"
            strokeWidth={1.8}
            aria-hidden
          />
        </div>

        {/* Middle: chip + person */}
        <div>
          <div
            className={`relative mb-[3cqw] h-[8.5cqw] w-[12cqw] overflow-hidden rounded-[1.8cqw] ${s.chip} ring-1 ring-white/40`}
          >
            <div className="absolute inset-y-0 left-1/2 w-px bg-current opacity-30" />
            <div className="absolute inset-x-[12%] top-1/2 h-px bg-current opacity-30" />
          </div>
          <div
            className={`mb-[1.4cqw] text-[3.2cqw] uppercase leading-none tracking-[0.32em] [font-weight:540] ${s.sub}`}
          >
            {data.brand}
          </div>
          <div className="text-[5.6cqw] leading-tight [font-weight:540]">
            {data.name}
          </div>
          <div
            className={`mt-[0.8cqw] text-[3.2cqw] uppercase leading-none tracking-[0.18em] ${s.sub}`}
          >
            {data.role}
          </div>
        </div>

        {/* Bottom row: contacts + QR hint */}
        <div className="flex items-end justify-between gap-[3cqw]">
          <div className={`space-y-[1.2cqw] text-[3cqw] leading-none ${s.sub}`}>
            <div className="flex items-center gap-[1.6cqw]">
              <Phone className="h-[3.2cqw] w-[3.2cqw]" strokeWidth={2} aria-hidden />
              <span className="tracking-[0.04em]">{data.phone}</span>
            </div>
            <div className="flex items-center gap-[1.6cqw]">
              <Mail className="h-[3.2cqw] w-[3.2cqw]" strokeWidth={2} aria-hidden />
              <span className="tracking-[0.04em]">{data.email}</span>
            </div>
            <div className="flex items-center gap-[1.6cqw]">
              <Globe className="h-[3.2cqw] w-[3.2cqw]" strokeWidth={2} aria-hidden />
              <span className="tracking-[0.04em]">{data.website}</span>
            </div>
          </div>
          <QrCode
            className="h-[9cqw] w-[9cqw] opacity-80"
            strokeWidth={1.5}
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}

export default GlassBusinessCard;
