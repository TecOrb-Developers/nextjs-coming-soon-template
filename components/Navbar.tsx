"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Sticky glassmorphism navbar. Transparent over the hero, solidifies on scroll.
 * Logo wordmark (accent on the first letter) left, waitlist CTA right.
 */
export function Navbar() {
  const [first, ...rest] = siteConfig.name;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-100 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--color-border)] bg-[rgba(5,5,20,0.65)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          <span className="gradient-text">{first}</span>
          {rest.join("")}
        </a>
        <a
          href="#waitlist"
          className="rounded-full border border-white/25 px-5 py-2 text-sm font-medium text-[var(--color-fg)] transition-colors hover:border-transparent hover:bg-[var(--color-accent-2)] hover:text-white"
        >
          Join the Waitlist
        </a>
      </nav>
    </header>
  );
}
