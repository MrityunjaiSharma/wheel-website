import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { AlertTriangle, ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  FLAG_META,
  getAllPacks,
  getPackBySlug,
  getPackDownloadPath,
} from "@/lib/packs";
import { PackIcon } from "@/components/store/PackIcon";
import { PackInstallActions } from "@/components/store/PackInstallActions";
import { PackWheelPreview } from "@/components/store/PackWheelPreview";
import { GlassCard } from "@/components/ui/GlassCard";

export function generateStaticParams() {
  return getAllPacks().map((pack) => ({ slug: pack.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pack = getPackBySlug(slug);
  if (!pack) return { title: "Pack not found" };
  return {
    title: `${pack.title} — Pack Store`,
    description: pack.summary,
  };
}

export default async function PackDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pack = getPackBySlug(slug);
  if (!pack) notFound();

  const downloadPath = getPackDownloadPath(pack);

  return (
    <section className="wheel-container pt-28 pb-[var(--space-24)]">
      <Link
        href="/store"
        className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Pack Store
      </Link>

      {/* Top Split: Interactive Wheel Preview + Summary & Install */}
      <div className="mt-8 grid grid-cols-1 items-center gap-[var(--space-8)] lg:grid-cols-12">
        <GlassCard className="flex min-h-[380px] flex-col items-center justify-center p-8 lg:col-span-5">
          <PackWheelPreview pack={pack} size={280} interactive />
          <p className="mt-6 font-mono text-[11px] text-[var(--text-subtle)]">
            Hover any slice to inspect its command
          </p>
        </GlassCard>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[var(--radius-pill)] border border-[var(--border)] bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[var(--text-muted)]">
              {pack.category}
            </span>
            <span className="rounded-[var(--radius-pill)] border border-[var(--border)] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[var(--text-subtle)]">
              v{pack.version} &middot; {pack.updatedAt}
            </span>
            <span className="rounded-[var(--radius-pill)] border border-[rgba(52,211,153,0.3)] bg-[rgba(52,211,153,0.08)] px-3 py-1 text-[11px] font-medium text-[var(--status-live)]">
              Free
            </span>
          </div>

          <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text)]">
            {pack.title}
          </h1>

          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--text-muted)]">
            {pack.summary}
          </p>

          {/* Safety & Capability Flags Row */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {pack.flags.length === 0 ? (
              <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[rgba(52,211,153,0.3)] bg-[rgba(52,211,153,0.08)] px-3 py-1 text-[12px] font-medium text-[var(--status-live)]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Shortcuts &amp; system actions only
              </span>
            ) : (
              pack.flags.map((flag) => {
                const meta = FLAG_META[flag] ?? { label: flag, tone: "neutral" as const };
                return (
                  <span
                    key={flag}
                    className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-3 py-1 text-[12px] font-medium ${
                      meta.tone === "warn"
                        ? "border-[rgba(251,191,36,0.35)] bg-[rgba(251,191,36,0.1)] text-[var(--status-soon)]"
                        : "border-[rgba(52,211,153,0.32)] bg-[rgba(52,211,153,0.1)] text-[var(--status-live)]"
                    }`}
                  >
                    {meta.tone === "warn" ? (
                      <AlertTriangle className="h-3.5 w-3.5" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    )}
                    {meta.label}
                  </span>
                );
              })
            )}
          </div>

          <div className="mt-7">
            <PackInstallActions downloadPath={downloadPath} fileName={pack.file} />
          </div>

          <p className="mt-4 text-[12px] text-[var(--text-subtle)]">
            Supported: <span className="text-[var(--text-muted)]">{pack.appVersion}</span>
            {pack.isSamplePlaceholder && " · Sample placeholder pack"}
          </p>
        </div>
      </div>

      {/* Details Grid */}
      <div className="mt-[var(--space-12)] grid grid-cols-1 gap-[var(--space-6)] lg:grid-cols-12">
        {/* Commands List */}
        <GlassCard className="p-6 sm:p-7 lg:col-span-7">
          <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text)]">
            Included commands ({pack.commands.length})
          </h2>
          <div className="mt-4 divide-y divide-[var(--border)]">
            {pack.commands.map((cmd, idx) => (
              <div
                key={`${cmd.label}-${idx}`}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-[var(--border)] bg-white/[0.04] text-[var(--text)]">
                    <PackIcon name={cmd.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[14px] font-medium text-[var(--text)]">
                      {cmd.label}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--text-subtle)]">
                      {cmd.type}
                    </div>
                  </div>
                </div>
                <span className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[#07080B] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                  {cmd.shortcut}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Install Steps & Changelog */}
        <div className="space-y-[var(--space-6)] lg:col-span-5">
          <GlassCard className="p-6 sm:p-7">
            <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text)]">
              Install steps
            </h2>
            <ol className="mt-4 space-y-3 text-[14px] text-[var(--text-muted)]">
              <li className="flex gap-3">
                <span className="font-mono text-[12px] text-[var(--accent-light)]">01</span>
                <span>Click <strong className="text-[var(--text)]">Add to Wheel</strong> (or download the <code className="font-mono text-[12px] text-[var(--text)]">.wheel.json</code> file).</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[12px] text-[var(--accent-light)]">02</span>
                <span>Review any flagged commands inside Wheel&apos;s import confirmation sheet.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[12px] text-[var(--accent-light)]">03</span>
                <span>Confirm import to add the ring directly under your active apps.</span>
              </li>
            </ol>
          </GlassCard>

          <GlassCard className="p-6 sm:p-7">
            <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text)]">
              Changelog
            </h2>
            <ul className="mt-4 space-y-3">
              {pack.changelog.map((entry) => (
                <li key={entry.version} className="border-l border-[var(--border-strong)] pl-4">
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="text-[var(--accent-light)]">v{entry.version}</span>
                    <span className="text-[var(--text-subtle)]">{entry.date}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--text-muted)]">{entry.note}</p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
