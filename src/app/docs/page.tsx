import { BookOpen, Radio, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CopyCommandBox } from "@/components/CopyCommandBox";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata = {
  title: "Docs",
  description:
    "Getting started with Wheel on macOS, granting Accessibility and Input Monitoring permissions, pairing OBS Studio, and importing packs.",
};

export default function DocsPage() {
  return (
    <section className="wheel-container pt-32 pb-[var(--space-24)]">
      <div className="max-w-2xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
          Documentation
        </p>
        <h1 className="mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text)]">
          Getting started in two minutes.
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
          Everything you need to install Wheel, grant macOS permissions cleanly, pair OBS Studio, and import packs.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-[var(--space-6)] lg:grid-cols-2">
        <GlassCard id="install" className="p-7">
          <div className="flex items-center gap-2.5 text-[var(--accent-light)]">
            <BookOpen className="h-4 w-4" />
            <h2 className="text-[19px] font-semibold text-[var(--text)]">1. Install on macOS</h2>
          </div>
          <ol className="mt-4 space-y-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
            <li>Download the <code className="font-mono text-[12px] text-[var(--text)]">.dmg</code> and drag <strong className="text-[var(--text)]">Wheel.app</strong> into <strong className="text-[var(--text)]">Applications</strong>.</li>
            <li>Launch Wheel from Applications. It lives quietly in your menu bar.</li>
            <li>If macOS blocks an ad-hoc beta build, run the command below once:</li>
          </ol>
          <div className="mt-4">
            <CopyCommandBox command={siteConfig.release.quarantineCommand} />
          </div>
        </GlassCard>

        <GlassCard id="permissions" className="p-7">
          <div className="flex items-center gap-2.5 text-[var(--accent-light)]">
            <ShieldCheck className="h-4 w-4" />
            <h2 className="text-[19px] font-semibold text-[var(--text)]">2. Permissions Guide</h2>
          </div>
          <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong className="text-[var(--text)]">Accessibility:</strong> Needed to send menu commands, shortcuts, and detect the active foreground app.
            </li>
            <li>
              <strong className="text-[var(--text)]">Input Monitoring:</strong> Needed to detect your global hold-modifier or hotkey trigger anywhere on macOS.
            </li>
            <li>
              <strong className="text-[var(--text)]">Stale toggle fix:</strong> If a switch is ON after rebuilding but status still says missing, remove Wheel from that System Settings list, add it back, and relaunch.
            </li>
          </ul>
        </GlassCard>

        <GlassCard id="obs" className="p-7">
          <div className="flex items-center gap-2.5 text-[var(--accent-light)]">
            <Radio className="h-4 w-4" />
            <h2 className="text-[19px] font-semibold text-[var(--text)]">3. OBS Studio WebSocket</h2>
          </div>
          <ol className="mt-4 space-y-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
            <li>In OBS Studio, open <strong className="text-[var(--text)]">Tools &rarr; WebSocket Server Settings</strong> and enable the server (default port <code className="font-mono text-[12px] text-[var(--text)]">4455</code>).</li>
            <li>In Wheel, open <strong className="text-[var(--text)]">Settings &rarr; General &rarr; OBS Studio</strong>, enter host, port, and password, then click <strong className="text-[var(--text)]">Save &amp; Test</strong>.</li>
            <li>Open <strong className="text-[var(--text)]">Add Action &rarr; Custom &rarr; OBS Studio</strong> and click <strong className="text-[var(--text)]">Fetch all scenes</strong> to drag scenes straight onto your wheel.</li>
          </ol>
        </GlassCard>

        <GlassCard id="packs" className="p-7">
          <div className="flex items-center gap-2.5 text-[var(--accent-light)]">
            <Sparkles className="h-4 w-4" />
            <h2 className="text-[19px] font-semibold text-[var(--text)]">4. Importing Packs</h2>
          </div>
          <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong className="text-[var(--text)]">One-click:</strong> Click <strong className="text-[var(--text)]">Add to Wheel</strong> on any Store pack page to open it via <code className="font-mono text-[12px] text-[var(--text)]">wheel://import</code>.
            </li>
            <li>
              <strong className="text-[var(--text)]">Offline file:</strong> Download the <code className="font-mono text-[12px] text-[var(--text)]">.wheel.json</code> file and choose <strong className="text-[var(--text)]">Wheel &rarr; + Add &rarr; Import file...</strong>.
            </li>
            <li>
              <strong className="text-[var(--text)]">Safety check:</strong> Packs containing shell commands or scripts always show a warning before importing.
            </li>
          </ul>
        </GlassCard>
      </div>
    </section>
  );
}
