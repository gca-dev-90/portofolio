"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-ink/96 transition-colors ${
        scrolled ? "border-b hairline-paper" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-5 focus:z-[60] focus:bg-paper focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <nav
        aria-label="Primary navigation"
        className="flex h-16 items-center justify-between px-6 text-paper lg:px-20"
      >
        <Link
          href="#main-content"
          className="font-display text-xl font-semibold leading-none tracking-tight"
        >
          G<span className="text-sienna">&#123;dev&#125;</span>
        </Link>
        <div className="flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.16em] sm:gap-5">
          {navItems.map((item, i) => (
            <span key={item.href} className="flex items-center gap-3 sm:gap-5">
              {i > 0 && (
                <span aria-hidden="true" className="text-paper/30">·</span>
              )}
              <Link href={item.href} className="transition-colors hover:text-sienna">
                {item.label}
              </Link>
            </span>
          ))}
        </div>
      </nav>
    </header>
  );
}
