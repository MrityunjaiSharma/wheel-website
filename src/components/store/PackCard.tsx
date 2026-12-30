import Link from "next/link";
import { AlertTriangle, ArrowUpRight, Radio } from "lucide-react";
import type { PackManifest } from "@/lib/packs";
import { PackWheelPreview } from "./PackWheelPreview";

interface PackCardProps {
  pack: PackManifest;
}

/**
 * Store card featuring a circular live-rendered preview and a smooth
 * bottom hover-reveal panel inspired by the reference cards.
 */
export function PackCard({ pack }: PackCardProps) {
  const hasShell = pack.flags.includes("shell-commands");
  const hasObs = pack.flags.includes("obs-websocket");

  return (
    <Link
      href={`/store/${pack.slug}`}
      className="glass-surface group relative flex h-[390px] flex-col overflow-hidden rounded-[var(--radius-lg)] transition-all duration-[var(--dur-base)] hover:-translate-y-1 hover:border-[rgba(255,107,26,0.38)]"
    >
      {/* Top Bar */}
      <div className="relative z-20 flex items-center justify-between px-5 pt-4">
        <span className="rounded-[var(--radius-pill)] border border-[var(--border)] bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)] backdrop-blur-md">
          {pack.category}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-black/55 text-[var(--text-muted)] backdrop-blur-md transition-all duration-[var(--dur-fast)] group-hover:border-[rgba(255,107,26,0.5)] group-hover:bg-[var(--accent)] group-hover:text-[#07080B]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Centered Circular Wheel Preview */}
      <div className="relative flex flex-1 items-center justify-center pb-14 transition-transform duration-[var(--dur-slow)] ease-[var(--ease-wheel)] group-hover:-translate-y-3 group-hover:scale-[1.03]">
        <PackWheelPreview pack={pack} size={204} />
      </div>

      {/* Bottom Hover-Reveal Info Panel */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-[var(--border)] bg-[#0B0D12]/94 p-5 backdrop-blur-xl transition-transform duration-[var(--dur-base)] ease-[var(--ease-wheel)] translate-y-[calc(100%-82px)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="truncate text-[17px] font-semibold tracking-[-0.02em] text-[var(--text)]">
            {pack.title}
          </h3>
          <span className="shrink-0 font-mono text-[11px] text-[var(--text-subtle)]">
            v{pack.version}
          </span>
        </div>

        <p className="mt-1 font-mono text-[11px] text-[var(--text-subtle)]">
          {pack.app} &middot; {pack.commands.length} commands &middot; Free
        </p>

        <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
          {pack.summary}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {hasShell && (
            <span className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-[rgba(251,191,36,0.35)] bg-[rgba(251,191,36,0.1)] px-2 py-0.5 text-[10px] font-medium text-[var(--status-soon)]">
              <AlertTriangle className="h-3 w-3" />
              Includes shell
            </span>
          )}
          {hasObs && (
            <span className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-[rgba(52,211,153,0.32)] bg-[rgba(52,211,153,0.1)] px-2 py-0.5 text-[10px] font-medium text-[var(--status-live)]">
              <Radio className="h-3 w-3" />
              OBS WebSocket
            </span>
          )}
          <span className="ml-auto text-[12px] font-medium text-[var(--accent-light)]">
            View pack &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
