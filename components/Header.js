"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-charcoal/10">
      <div className="bg-clay text-cream text-center text-xs md:text-sm tracking-[0.15em] py-2 px-4">
        FREE SHIPPING ON ORDERS $50+ &nbsp;·&nbsp; SAMPLE SITE — PLACEHOLDER CONTENT ONLY
      </div>
      <div className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between h-20">
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-display text-2xl md:text-3xl tracking-wide text-clay-dark group-hover:text-clay transition-colors">
            Piel De Kimora
          </span>
          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-charcoal-soft mt-1">
            Skincare Rituals
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.12em] text-charcoal-soft hover:text-clay transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <button
            aria-label="Search"
            className="text-charcoal-soft hover:text-clay transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <button
            aria-label="Bag"
            className="relative text-charcoal-soft hover:text-clay transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path
                d="M6 8h12l-1 12H7L6 8Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <span className="absolute -top-2 -right-2 bg-clay text-cream text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
              0
            </span>
          </button>
          <Link
            href="/shop"
            className="bg-clay text-cream text-sm uppercase tracking-[0.12em] px-5 py-2.5 rounded-full hover:bg-clay-dark transition-colors"
          >
            Shop Now
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-charcoal"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-charcoal/10 bg-cream px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-[0.12em] text-charcoal-soft hover:text-clay transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/shop"
            onClick={() => setOpen(false)}
            className="bg-clay text-cream text-sm uppercase tracking-[0.12em] px-5 py-3 rounded-full text-center hover:bg-clay-dark transition-colors"
          >
            Shop Now
          </Link>
        </div>
      )}
    </header>
  );
}
