import { ArrowRight, Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "../ui/Button";

export function ClosingCtaSection() {
  const checkoutOpen = siteConfig.flags.checkoutEnabled;

  return (
    <section className="wheel-container py-[var(--space-24)]">
      <div className="glass-surface-accent relative overflow-hidden rounded-[var(--radius-xl)] px-8 py-16 text-center sm:px-14 sm:py-20">
        {/* Calm glowing wheel rim rising from the bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[62%] h-[680px] w-[680px] -translate-x-1/2 rounded-full border border-[rgba(255,154,60,0.45)] bg-[radial-gradient(circle_at_50%_0%,rgba(255,107,26,0.28),transparent_46%)] shadow-[0_-20px_100px_rgba(255,107,26,0.26)]"
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
            macOS {siteConfig.platform.minMacOs}+ &middot; {siteConfig.platform.archLabel}
          </p>
          <h2 className="mt-4 text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)]">
            Your whole Mac, one gesture.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--text-muted)]">
            Start with the full-featured {siteConfig.pricing.demoDays}-day demo and grab free starter packs from the Store.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/download" variant="primary" size="lg">
              <Download className="h-4 w-4" />
              Try the demo
            </Button>
            <Button
              href={checkoutOpen ? "/download#buy" : "/download#notify"}
              variant="secondary"
              size="lg"
            >
              {checkoutOpen ? "Buy lifetime" : "Get notified"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
