import { AlertTriangle } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata = { title: "Refund Policy (Draft)" };

export default function RefundsPage() {
  return (
    <section className="wheel-container max-w-3xl pt-32 pb-[var(--space-24)]">
      <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[rgba(251,191,36,0.35)] bg-[rgba(251,191,36,0.1)] px-3 py-1 text-[12px] font-medium text-[var(--status-soon)]">
        <AlertTriangle className="h-3.5 w-3.5" />
        Draft — needs legal review before launch
      </span>
      <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em] text-[var(--text)]">
        Refund Policy
      </h1>
      <GlassCard className="mt-8 space-y-5 p-8 text-[14px] leading-relaxed text-[var(--text-muted)]">
        <p>
          Because Wheel offers a full-featured 14-day demo before purchase, we encourage you to test compatibility with your Mac and workflow first.
        </p>
        <p>
          If you experience a technical issue we cannot resolve after purchasing a lifetime license, draft terms provide a refund window (to be finalized with legal counsel before checkout opens).
        </p>
      </GlassCard>
    </section>
  );
}
