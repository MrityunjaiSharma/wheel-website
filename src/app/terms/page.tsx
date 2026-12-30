import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata = { title: "Terms & EULA (Draft)" };

export default function TermsPage() {
  return (
    <section className="wheel-container max-w-3xl pt-32 pb-[var(--space-24)]">
      <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[rgba(251,191,36,0.35)] bg-[rgba(251,191,36,0.1)] px-3 py-1 text-[12px] font-medium text-[var(--status-soon)]">
        <AlertTriangle className="h-3.5 w-3.5" />
        Draft — needs legal review before launch
      </span>
      <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em] text-[var(--text)]">
        Terms &amp; EULA
      </h1>
      <GlassCard className="mt-8 space-y-5 p-8 text-[14px] leading-relaxed text-[var(--text-muted)]">
        <p>
          <strong className="text-[var(--text)]">License grant:</strong> A lifetime license grants you a non-exclusive, non-transferable right to use {siteConfig.pricing.majorVersionLabel} on your personal macOS devices.
        </p>
        <p>
          <strong className="text-[var(--text)]">Demo terms:</strong> The free demo provides full features for {siteConfig.pricing.demoDays} days for evaluation purposes.
        </p>
        <p>
          <strong className="text-[var(--text)]">Third-party packs:</strong> Always review flagged shell commands or scripts before importing packs from any source. Wheel is provided &ldquo;as is&rdquo; without warranty.
        </p>
      </GlassCard>
    </section>
  );
}
