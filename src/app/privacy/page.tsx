import { AlertTriangle } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata = { title: "Privacy Policy (Draft)" };

export default function PrivacyPage() {
  return (
    <section className="wheel-container max-w-3xl pt-32 pb-[var(--space-24)]">
      <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[rgba(251,191,36,0.35)] bg-[rgba(251,191,36,0.1)] px-3 py-1 text-[12px] font-medium text-[var(--status-soon)]">
        <AlertTriangle className="h-3.5 w-3.5" />
        Draft — needs legal review before launch
      </span>
      <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em] text-[var(--text)]">
        Privacy Policy
      </h1>
      <GlassCard className="mt-8 space-y-5 p-8 text-[14px] leading-relaxed text-[var(--text-muted)]">
        <p>
          <strong className="text-[var(--text)]">Desktop app:</strong> Wheel operates locally on your Mac. Wheel does not upload clipboard history, shortcuts, profile configurations, or OBS credentials to external servers.
        </p>
        <p>
          <strong className="text-[var(--text)]">Website &amp; waitlists:</strong> If you submit your email for launch notices or the Windows waitlist, it is used solely to send the requested product update.
        </p>
        <p>
          <strong className="text-[var(--text)]">Analytics:</strong> Optional cookie-free, privacy-friendly analytics run only when configured by the site owner.
        </p>
      </GlassCard>
    </section>
  );
}
