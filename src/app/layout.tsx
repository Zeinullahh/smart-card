import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SMARTCARD — Electronic QR & NFC Business Cards",
  description: "Digital business cards with Apple Wallet and Google Wallet support. The leading electronic business card provider in Kazakhstan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans text-ink bg-canvas antialiased">{children}</body>
    </html>
  );
}
