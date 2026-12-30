import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata = {
  title: "FAQ & Support",
  description: "Answers to common questions about Wheel, macOS permissions, OBS, pricing, and packs.",
};

const FAQS = [
  {
    q: "Is Wheel available for Windows?",
    a: "Wheel is macOS only right now (macOS 14.0+ on Apple Silicon). You can join the Windows waitlist on the Download page to hear when testing starts.",
  },
  {
    q: "How does the demo vs. lifetime license work?",
    a: `The demo gives you full features for ${siteConfig.pricing.demoDays} days. The lifetime license is a single one-time payment for ${siteConfig.pricing.majorVersionLabel} with no subscription.`,
  },
  {
    q: "Are packs in the Store really free?",
    a: "Yes. Every pack in the curated Store is free to download and import with no account required. Packs are reviewed and published directly from the site repository.",
  },
  {
    q: "Does Wheel send my shortcuts, clipboard, or screenshots anywhere?",
    a: "No. Wheel runs locally on your Mac. Your profiles, clipboard history, custom icons, and OBS WebSocket password stay on your device.",
  },
  {
    q: "Why does macOS ask for Accessibility and Input Monitoring?",
    a: "Input Monitoring lets Wheel hear your hold/hotkey trigger anywhere, and Accessibility lets it inspect the active app and dispatch menu commands or keystrokes.",
  },
  {
    q: "Does OBS scene switching work today?",
    a: "Yes. Connect Wheel to OBS Studio WebSocket v5 under Settings -> General -> OBS Studio, fetch your scenes in one click, and switch silently with zero toasts.",
  },
];

export default function FaqPage() {
  return (
    <section className="wheel-container pt-32 pb-[var(--space-24)]">
      <div className="max-w-2xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
          FAQ &amp; Support
        </p>
        <h1 className="mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)]">
          Quick answers.
        </h1>
      </div>

      <div className="mt-10 max-w-3xl space-y-3">
        {FAQS.map((item) => (
          <GlassCard key={item.q} className="overflow-hidden">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-[16px] font-semibold text-[var(--text)]">
                <span>{item.q}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-[var(--dur-fast)] group-open:rotate-180" />
              </summary>
              <div className="border-t border-[var(--border)] px-6 pb-6 pt-4 text-[14px] leading-relaxed text-[var(--text-muted)]">
                {item.a}
              </div>
            </details>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
