import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/Button";
import { GlassCard } from "./ui/GlassCard";

interface MilestonePlaceholderProps {
  milestone: string;
  title: string;
  description: string;
  note?: string;
}

export function MilestonePlaceholder({
  milestone,
  title,
  description,
  note,
}: MilestonePlaceholderProps) {
  return (
    <section className="wheel-container flex min-h-[70vh] flex-col items-start justify-center pt-32 pb-24">
      <GlassCard className="w-full max-w-2xl p-8 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[rgba(255,107,26,0.35)] bg-[var(--glow-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-light)]">
          Milestone {milestone}
        </span>
        <h1 className="mt-5 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
          {title}
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
        {note && (
          <p className="mt-4 rounded-[var(--radius-sm)] border border-[var(--border)] bg-white/[0.02] px-4 py-3 font-mono text-[12px] text-[var(--text-subtle)]">
            {note}
          </p>
        )}
        <div className="mt-8">
          <Button href="/" variant="secondary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Button>
        </div>
      </GlassCard>
    </section>
  );
}
