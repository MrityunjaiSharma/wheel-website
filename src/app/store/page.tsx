import { getAllPacks } from "@/lib/packs";
import { StoreBrowser } from "@/components/store/StoreBrowser";

export const metadata = {
  title: "Pack Store",
  description:
    "Browse free curated Wheel packs for OBS Studio, Brave Browser, VS Code, Premiere Pro, Photoshop, and Global macOS workflows.",
};

export default function StorePage() {
  const packs = getAllPacks();

  return (
    <section className="wheel-container pt-32 pb-[var(--space-24)]">
      <div className="max-w-2xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
          Free Pack Store
        </p>
        <h1 className="mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)]">
          Curated rings, zero cost.
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
          Every pack is published directly from this repository—free to inspect, download, and install. No accounts, no checkout, no user uploads.
        </p>
      </div>

      <div className="mt-10">
        <StoreBrowser packs={packs} />
      </div>
    </section>
  );
}
