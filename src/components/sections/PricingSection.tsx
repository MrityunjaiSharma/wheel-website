import { ArrowRight, Check, Download } from "lucide-react";
import { formatLifetimePrice, siteConfig } from "@/config/site";
import { Button } from "../ui/Button";
import { GlassCard } from "../ui/GlassCard";

const DEMO_FEATURES = [
  "Full-featured access for 14 days",
  "Unlimited per-app wheels and sub-rings",
  "Multi-step flows and clipboard ring",
  "Live OBS Studio WebSocket v5 control",
  "Free access to all Pack Store downloads",
  "No account required to start",
];

const LIFETIME_FEATURES = [
  "Everything in the full demo",
  `One-time payment — no subscription`,
  `License for ${siteConfig.pricing.majorVersionLabel}`,
  "Local-first privacy with zero telemetry",
  "Free Pack Store imports forever",
  "In-app update notifications",
];

export function PricingSection() {
  const checkoutOpen = siteConfig.flags.checkoutEnabled;

  return (
    <section
      id="pricing"
      className="relative border-t border-[var(--border)] bg-[var(--bg-elevated)] py-[var(--space-24)]"
    >
      <div className="wheel-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
            Pricing
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
            Try it free. Own it once.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
            Simple macOS pricing. Test every feature with the {siteConfig.pricing.demoDays}-day demo, then unlock {siteConfig.pricing.majorVersionLabel} with a single lifetime license.
          </p>
        </div>

        {/* Two Balanced Cards — Lifetime Highlighted */}
        <div className="mx-auto mt-[var(--space-12)] grid max-w-4xl grid-cols-1 gap-[var(--space-6)] md:grid-cols-2">
          {/* Demo Card */}
          <GlassCard className="flex flex-col rounded-[var(--radius-xl)] p-8">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                Demo
              </h3>
              <span className="rounded-[var(--radius-pill)] border border-[var(--border)] bg-white/[0.04] px-3 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                {siteConfig.pricing.demoDays} days
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-[44px] font-semibold leading-none tracking-[-0.04em] text-[var(--text)]">
                Free
              </span>
              <span className="text-[13px] text-[var(--text-subtle)]">
                full features
              </span>
            </div>

            <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
              Install on macOS {siteConfig.platform.minMacOs}+ and experience every gesture, pack, and integration before buying.
            </p>

            <div className="mt-7">
              <Button href="/download" variant="secondary" size="lg" className="w-full">
                <Download className="h-4 w-4" />
                Try the demo
              </Button>
            </div>

            <ul className="mt-8 space-y-3 border-t border-[var(--border)] pt-6 text-[14px] text-[var(--text-muted)]">
              {DEMO_FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-subtle)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          {/* Lifetime Card (Highlighted) */}
          <GlassCard accent className="flex flex-col rounded-[var(--radius-xl)] p-8">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                Lifetime
              </h3>
              <span className="rounded-[var(--radius-pill)] border border-[rgba(255,107,26,0.45)] bg-[var(--glow-soft)] px-3 py-0.5 text-[11px] font-medium text-[var(--accent-light)]">
                One-time
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-[44px] font-semibold leading-none tracking-[-0.04em] text-[var(--text)]">
                {checkoutOpen ? formatLifetimePrice() : "TBD"}
              </span>
              <span className="text-[13px] text-[var(--text-subtle)]">
                {checkoutOpen
                  ? `${siteConfig.pricing.currencyCode} · once`
                  : `placeholder ${formatLifetimePrice()} · configurable`}
              </span>
            </div>

            <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
              A single license for {siteConfig.pricing.majorVersionLabel}. Checkout opens once public launch is ready.
            </p>

            <div className="mt-7">
              <Button
                href={checkoutOpen ? "/download#buy" : "/download#notify"}
                variant="primary"
                size="lg"
                className="w-full"
              >
                {checkoutOpen ? "Buy lifetime" : "Get notified"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <ul className="mt-8 space-y-3 border-t border-[rgba(255,107,26,0.22)] pt-6 text-[14px] text-[var(--text)]">
              {LIFETIME_FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-light)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        <p className="mt-8 text-center text-[12px] text-[var(--text-subtle)]">
          Windows version is planned. Join the Windows waitlist on the{" "}
          <a href="/download#windows" className="text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--text)]">
            Download page
          </a>
          .
        </p>
      </div>
    </section>
  );
}
