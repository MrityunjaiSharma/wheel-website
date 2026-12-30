import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,107,26,0.35)] to-transparent"
      />

      <div className="wheel-container py-[var(--space-16)]">
        <div className="grid grid-cols-1 gap-[var(--space-12)] md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[16px] font-semibold tracking-[-0.02em] text-[var(--text)]"
            >
              <span aria-hidden="true" className="relative inline-flex h-5 w-5 items-center justify-center">
                <span className="h-5 w-5 rounded-full border-[2.5px] border-[var(--text)]" />
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--glow)]" />
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[var(--text-muted)]">
              {siteConfig.tagline} A fast radial quick-action launcher built for {siteConfig.platform.current} {siteConfig.platform.minMacOs}+.
            </p>
            <p className="mt-4 font-mono text-[12px] text-[var(--text-subtle)]">
              v{siteConfig.release.version} &middot; macOS only (Windows waitlist open)
            </p>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-[var(--space-8)] sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
                Product
              </h2>
              <ul className="mt-4 space-y-2.5">
                {siteConfig.footer.product.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
                Resources
              </h2>
              <ul className="mt-4 space-y-2.5">
                {siteConfig.footer.resources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
                Legal
              </h2>
              <ul className="mt-4 space-y-2.5">
                {siteConfig.footer.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-[var(--space-12)] flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-6 text-[12px] text-[var(--text-subtle)] sm:flex-row">
          <span>&copy; {new Date().getFullYear()} Wheel. All rights reserved.</span>
          <span>Free Pack Store &middot; Hosted on Vercel</span>
        </div>
      </div>
    </footer>
  );
}
