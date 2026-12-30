import { ArrowRight, Download } from "lucide-react";
import { CustomizeSection } from "@/components/sections/CustomizeSection";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Customize",
  description:
    "Live-preview glass themes, motion backdrops, opacity, icon styles, and label visibility for Wheel on macOS.",
};

export default function CustomizePage() {
  return (
    <div className="pt-20">
      <CustomizeSection />
      <section className="wheel-container pb-[var(--space-24)] text-center">
        <div className="glass-surface mx-auto max-w-3xl rounded-[var(--radius-xl)] px-8 py-12">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[var(--text)]">
            Import ready-made looks from the free Pack Store.
          </h2>
          <p className="mt-2 text-[14px] text-[var(--text-muted)]">
            Every pack includes its own backdrop, custom icon tiles, and pre-mapped slices.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/store" variant="primary" size="md">
              Browse Pack Store
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/download" variant="secondary" size="md">
              <Download className="h-4 w-4" />
              Try the demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
