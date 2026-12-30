import { ArrowRight, Download, Monitor, ShieldCheck, Terminal } from "lucide-react";
import { formatLifetimePrice, siteConfig } from "@/config/site";
import { CopyCommandBox } from "@/components/CopyCommandBox";
import { EmailCaptureForm } from "@/components/forms/EmailCaptureForm";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata = {
  title: "Download",
  description:
    "Download Wheel for macOS, get notified for the lifetime license, or join the Windows waitlist.",
};

export default function DownloadPage() {
  const checkoutOpen = siteConfig.flags.checkoutEnabled;

  return (
    <section className="wheel-container pt-32 pb-[var(--space-24)]">
      <div className="max-w-2xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
          Download
        </p>
        <h1 className="mt-3 text-[clamp(2.25rem,4.6vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)]">
          Get Wheel for macOS.
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
          Wheel currently runs on macOS {siteConfig.platform.minMacOs}+ ({siteConfig.platform.archLabel}). Start with the full-featured {siteConfig.pricing.demoDays}-day demo—no account needed.
        </p>
      </div>

      {/* Primary Cards: macOS Demo + Lifetime Notify/Buy */}
      <div className="mt-10 grid grid-cols-1 gap-[var(--space-6)] lg:grid-cols-2">
        <GlassCard className="flex flex-col justify-between p-8">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-[var(--radius-pill)] border border-[rgba(52,211,153,0.3)] bg-[rgba(52,211,153,0.1)] px-3 py-0.5 text-[11px] font-medium text-[var(--status-live)]">
                macOS {siteConfig.platform.minMacOs}+
              </span>
              <span className="font-mono text-[12px] text-[var(--text-subtle)]">
                v{siteConfig.release.version}
              </span>
            </div>

            <h2 className="mt-5 text-[24px] font-semibold tracking-[-0.025em] text-[var(--text)]">
              Try the demo
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-muted)]">
              Full features for {siteConfig.pricing.demoDays} days: per-app rings, flows, clipboard ring, live OBS WebSocket control, and free Pack Store imports.
            </p>
          </div>

          <div className="mt-7 space-y-4">
            <Button
              href={siteConfig.release.demoDownloadUrl === "/download" ? "/docs#install" : siteConfig.release.demoDownloadUrl}
              variant="primary"
              size="lg"
              className="w-full"
            >
              <Download className="h-4 w-4" />
              Download macOS Demo (.dmg)
            </Button>
            <p className="flex items-start gap-2 text-[12px] leading-relaxed text-[var(--text-subtle)]">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--status-live)]" />
              <span>
                Attach your live <code className="font-mono text-[11px] text-[var(--text-muted)]">.dmg</code> URL in{" "}
                <code className="font-mono text-[11px] text-[var(--text-muted)]">src/config/site.ts</code> before launch.
              </span>
            </p>
          </div>
        </GlassCard>

        <GlassCard
          accent
          id={checkoutOpen ? "buy" : "notify"}
          className="flex flex-col justify-between p-8"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-[var(--radius-pill)] border border-[rgba(255,107,26,0.4)] bg-[var(--glow-soft)] px-3 py-0.5 text-[11px] font-medium text-[var(--accent-light)]">
                Lifetime License
              </span>
              <span className="font-mono text-[12px] text-[var(--text-subtle)]">
                {checkoutOpen ? formatLifetimePrice() : "Checkout soon"}
              </span>
            </div>

            <h2 className="mt-5 text-[24px] font-semibold tracking-[-0.025em] text-[var(--text)]">
              {checkoutOpen ? "Buy lifetime" : "Get notified when checkout opens"}
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-muted)]">
              One-time license for {siteConfig.pricing.majorVersionLabel}. Until payment checkout is flipped on in config, join the launch notice below.
            </p>
          </div>

          <div className="mt-7">
            {checkoutOpen ? (
              <Button href="#buy" variant="primary" size="lg" className="w-full">
                Continue to checkout ({formatLifetimePrice()})
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <EmailCaptureForm
                id="lifetime-notify-email"
                buttonLabel="Get notified"
                contextLabel="Wheel Lifetime Launch"
                variant="primary"
              />
            )}
          </div>
        </GlassCard>
      </div>

      {/* First Launch Gatekeeper Note */}
      <GlassCard className="mt-[var(--space-8)] p-7">
        <div className="flex items-center gap-2.5 text-[var(--text)]">
          <Terminal className="h-4 w-4 text-[var(--accent-light)]" />
          <h2 className="text-[16px] font-semibold tracking-[-0.015em]">
            First launch note (unsigned beta builds)
          </h2>
        </div>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[var(--text-muted)]">
          If macOS Gatekeeper warns on first open, right-click <strong className="text-[var(--text)]">Wheel.app</strong> in Applications and choose <strong className="text-[var(--text)]">Open</strong>, or run:
        </p>
        <div className="mt-4">
          <CopyCommandBox command={siteConfig.release.quarantineCommand} />
        </div>
      </GlassCard>

      {/* Windows Waitlist */}
      {siteConfig.flags.windowsWaitlistEnabled && (
        <GlassCard id="windows" className="mt-[var(--space-8)] p-8">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="inline-flex items-center gap-2 text-[var(--text-muted)]">
                <Monitor className="h-4 w-4 text-[var(--accent-light)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                  Waitlist
                </span>
              </div>
              <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.025em] text-[var(--text)]">
                Wheel for Windows
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-muted)]">
                Wheel is macOS only right now. Leave your email if you want a note when a Windows build begins testing.
              </p>
            </div>
            <div className="md:col-span-6">
              <EmailCaptureForm
                id="windows-waitlist-email"
                buttonLabel="Join waitlist"
                contextLabel="Wheel for Windows"
                variant="outline-accent"
              />
            </div>
          </div>
        </GlassCard>
      )}
    </section>
  );
}
