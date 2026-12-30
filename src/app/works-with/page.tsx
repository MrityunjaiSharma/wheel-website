import { ArrowRight, Download } from "lucide-react";
import { WorksWithSection } from "@/components/sections/WorksWithSection";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Works with",
  description:
    "See how Wheel powers streamers (OBS Studio), editors, coders, and creators across macOS apps.",
};

export default function WorksWithPage() {
  return (
    <div className="pt-20">
      <WorksWithSection />
      <section className="wheel-container py-[var(--space-24)] text-center">
        <div className="glass-surface-accent mx-auto max-w-3xl rounded-[var(--radius-xl)] px-8 py-12">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[var(--text)]">
            Ready to build your first per-app ring?
          </h2>
          <p className="mt-2 text-[14px] text-[var(--text-muted)]">
            Download the macOS demo and point Wheel at any app in your Dock.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/download" variant="primary" size="md">
              <Download className="h-4 w-4" />
              Try the demo
            </Button>
            <Button href="/store" variant="secondary" size="md">
              Explore free packs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
