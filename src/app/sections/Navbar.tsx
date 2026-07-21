"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Benefits", href: "#benefits" },
  { label: "Clients", href: "#clients" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bg = scrolled ? "bg-canvas shadow-sm" : "bg-primary";
  const text = scrolled ? "text-ink" : "text-on-primary";
  const ctaBg = scrolled ? "bg-primary text-on-primary" : "bg-surface-violet-soft text-primary";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors ${bg}`}>
      <nav className="max-w-content mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className={`text-heading-lg font-display tracking-tight ${text}`}>
          SMARTCARD
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-body-md font-body transition-opacity hover:opacity-70 ${text}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className={`hidden md:inline-flex items-center rounded-full px-5 py-3 text-button-md font-button-md transition-colors hover:opacity-90 ${ctaBg}`}
        >
          Order now
        </a>

        <button
          className={`md:hidden p-2 ${text}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className={`md:hidden px-6 pb-6 ${bg}`}>
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-body-md font-body ${text}`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-button-md font-button-md ${ctaBg}`}
            >
              Order now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
