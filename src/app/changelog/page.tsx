import { GlassCard } from "@/components/ui/GlassCard";

export const metadata = {
  title: "Changelog",
  description: "Release history and product updates for Wheel on macOS.",
};

const ENTRIES = [
  {
    version: "0.1.0",
    date: "2026-12-29",
    badge: "Current",
    items: [
      "Context-aware radial wheel launcher with native vibrancy editor and glass overlay skin.",
      "Per-app profiles, sub-rings (including Global sub-ring), multi-step flows, and clipboard history ring.",
      "Built-in OBS Studio WebSocket v5 control with one-click scene fetching and silent scene switching.",
      "Self-contained .wheel.json import/export with custom icon and backdrop optimization.",
      "wheel://import deep-link handler for one-click installs from the free Pack Store.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <section className="wheel-container pt-32 pb-[var(--space-24)]">
      <div className="max-w-2xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
          Changelog
        </p>
        <h1 className="mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)]">
          What&apos;s new in Wheel.
        </h1>
      </div>

      <div className="mt-10 max-w-3xl space-y-6">
        {ENTRIES.map((entry) => (
          <GlassCard key={entry.version} accent className="p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[20px] font-semibold text-[var(--text)]">
                v{entry.version}
              </span>
              <span className="rounded-[var(--radius-pill)] border border-[rgba(255,107,26,0.35)] bg-[var(--glow-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-light)]">
                {entry.badge}
              </span>
              <span className="font-mono text-[12px] text-[var(--text-subtle)]">
                {entry.date}
              </span>
            </div>
            <ul className="mt-5 space-y-2.5 text-[14px] leading-relaxed text-[var(--text-muted)]">
              {entry.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
