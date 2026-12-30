import { ArrowRight, Download } from "lucide-react";
import { FeaturesBento } from "@/components/sections/FeaturesBento";
import { PerAppShowcase } from "@/components/sections/PerAppShowcase";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Features",
  description:
    "Explore hold-and-flick radial gestures, per-app wheels, multi-step flows, clipboard ring, custom looks, and live OBS WebSocket control.",
};

export default function FeaturesPage() {
  return (
    <div className="pt-20">
      <FeaturesBento />
      <PerAppShowcase />

      <section className="wheel-container py-[var(--space-24)] text-center">
        <div className="glass-surface-accent mx-auto max-w-3xl rounded-[var(--radius-xl)] px-8 py-14">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.03em] text-[var(--text)]">
            Try every feature on your Mac.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] text-[var(--text-muted)]">
            Full-featured 14-day demo for macOS. No account required to start.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href="/download" variant="primary" size="lg">
              <Download className="h-4 w-4" />
              Try the demo
            </Button>
            <Button href="/store" variant="secondary" size="lg">
              Browse free packs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
