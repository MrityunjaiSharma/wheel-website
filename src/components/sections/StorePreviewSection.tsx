import { ArrowRight } from "lucide-react";
import { getAllPacks } from "@/lib/packs";
import { PackCard } from "../store/PackCard";
import { Button } from "../ui/Button";

export function StorePreviewSection() {
  const featured = getAllPacks().filter((p) => p.featured).slice(0, 3);

  return (
    <section id="store-preview" className="wheel-container py-[var(--space-24)]">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
            Free Pack Store
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
            Ready-made wheels, always free.
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--text-muted)]">
            Curated starter packs with command lists, safety flags, and one-click <code className="font-mono text-[13px] text-[var(--text)]">wheel://import</code> links. No accounts, no checkout.
          </p>
        </div>
        <Button href="/store" variant="secondary" size="md">
          Browse all packs
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-[var(--space-12)] grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-3">
        {featured.map((pack) => (
          <PackCard key={pack.slug} pack={pack} />
        ))}
      </div>
    </section>
  );
}
