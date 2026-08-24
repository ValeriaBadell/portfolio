"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";

const links = [
  { href: "#work", label: "work" },
  { href: "#experience", label: "experience" },
  { href: "#stack", label: "stack" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 backdrop-blur-[14px] bg-ink/[0.72] border-b transition-colors duration-300 ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <div className="max-w-shell mx-auto px-7 py-4 flex items-center justify-between gap-5">
        <a href="#top" className="font-display font-bold text-[15px] tracking-tight no-underline text-body whitespace-nowrap">
          {profile.name}
          <span className="text-teal">.</span>
        </a>
        <div className="flex gap-7 items-center">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden sm:inline font-mono text-[13.5px] text-muted no-underline hover:text-body transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-[13.5px] font-medium px-4 py-2 border border-lineBright rounded-full text-body no-underline hover:bg-surface2 hover:border-teal transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </nav>
  );
}
