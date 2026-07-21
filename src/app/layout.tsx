import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { VideoAudioProvider } from "@/components/VideoAudioContext";
import ThemeProvider from "@/components/ThemeProvider";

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
    <html lang="en" className={`${inter.variable} bg-transparent`} suppressHydrationWarning>
      <body className="font-sans text-ink bg-transparent antialiased">
        <ThemeProvider>
          <VideoAudioProvider>{children}</VideoAudioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
