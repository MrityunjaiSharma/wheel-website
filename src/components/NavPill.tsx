"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "./ui/Button";

function WheelMark() {
  return (
    <span aria-hidden="true" className="relative inline-flex h-5 w-5 items-center justify-center">
      <span className="h-5 w-5 rounded-full border-[2.5px] border-[var(--text)]" />
      <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--glow)]" />
    </span>
  );
}

export function NavPill() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Subtle top vignette matching the reference */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#07080B]/95 via-[#07080B]/68 to-transparent"
      />

      <div className="wheel-container relative flex h-20 items-center justify-between">
        {/* Left Brand */}
        <Link
          href="/"
          className="pointer-events-auto inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[var(--text)] transition-opacity hover:opacity-90"
        >
          <WheelMark />
          <span>{siteConfig.name}</span>
        </Link>

        {/* Centered Floating Blurred Nav Pill */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--surface-glass)] p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl md:flex"
        >
          {siteConfig.nav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-[var(--radius-pill)] px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-[var(--dur-fast)] ${
                  active
                    ? "text-[var(--text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill-active"
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-[var(--radius-pill)] border border-white/10 bg-white/[0.08]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Primary CTA + Mobile Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          <Button href="/download" variant="primary" size="sm" className="hidden sm:inline-flex">
            Try the demo
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--surface-glass)] text-[var(--text)] backdrop-blur-xl md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-4 mt-1 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[#0C0E13]/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {siteConfig.nav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-[var(--radius-sm)] px-3.5 py-2.5 text-[14px] font-medium transition-colors ${
                      active
                        ? "bg-white/[0.08] text-[var(--text)]"
                        : "text-[var(--text-muted)] hover:bg-white/[0.05] hover:text-[var(--text)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 border-t border-[var(--border)] pt-3">
                <Button href="/download" variant="primary" size="md" className="w-full">
                  Try the demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
