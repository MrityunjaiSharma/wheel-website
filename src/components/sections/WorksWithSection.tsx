import {
  Code2,
  Compass,
  FileCode2,
  Globe,
  Layers,
  Palette,
  Radio,
  Scissors,
  Terminal,
  Video,
} from "lucide-react";
import { GlassCard } from "../ui/GlassCard";

/**
 * Neutral text + lucide-react icons only (no third-party SVG brand logos,
 * respecting app trademark guidelines).
 */
const MARQUEE_APPS = [
  { name: "OBS Studio", icon: Radio },
  { name: "VS Code", icon: Code2 },
  { name: "Brave Browser", icon: Globe },
  { name: "Premiere Pro", icon: Scissors },
  { name: "Photoshop", icon: Palette },
  { name: "Figma", icon: Layers },
  { name: "Terminal", icon: Terminal },
  { name: "Notes", icon: FileCode2 },
  { name: "Blender", icon: Compass },
  { name: "DaVinci Resolve", icon: Video },
];

const ROLE_CARDS = [
  {
    role: "Streamers",
    apps: "OBS Studio",
    icon: Radio,
    status: "Available now",
    live: true,
    body: "Switch scenes silently over local WebSocket v5, fetch all scenes in one click, toggle recording or mute mics, and set OBS as your active global wheel only while it is running.",
    upcoming: "Coming soon: live viewer count & tally widget",
  },
  {
    role: "Editors",
    apps: "Premiere, DaVinci Resolve, Final Cut",
    icon: Scissors,
    status: "Available now",
    live: true,
    body: "Fire timeline cuts, ripple deletes, playback controls, and export dialogs via menu commands and keystrokes without taking your eyes off the program monitor.",
    upcoming: null,
  },
  {
    role: "Coders",
    apps: "VS Code, Terminal, Xcode, Cursor",
    icon: Code2,
    status: "Available now",
    live: true,
    body: "Keep Quick Open, Command Palette, formatting, Git shortcuts, and multi-app workspace launch flows one flick away under your cursor.",
    upcoming: null,
  },
  {
    role: "Creators",
    apps: "Photoshop, Figma, Blender, Notes",
    icon: Palette,
    status: "Available now",
    live: true,
    body: "Bundle custom icon tiles, background art, clipboard snippets, and brush/tool swaps into self-contained packs you can switch instantly.",
    upcoming: null,
  },
];

export function WorksWithSection() {
  const repeated = [...MARQUEE_APPS, ...MARQUEE_APPS];

  return (
    <section
      id="works-with"
      className="relative border-t border-[var(--border)] bg-[var(--bg-elevated)] py-[var(--space-24)]"
    >
      <div className="wheel-container text-center">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
          Works With Your Stack
        </p>
        <h2 className="mt-3 text-[clamp(2rem,3.6vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
          Built for every app on your Dock.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-[var(--text-muted)]">
          App names shown in neutral text. No brand logos or third-party integrations required to drive menu commands and keystrokes.
        </p>
      </div>

      {/* Infinite Smooth App Name Marquee (pauses on hover, respects Reduce Motion) */}
      <div className="wheel-marquee relative mt-12 overflow-hidden border-y border-[var(--border)] bg-black/30 py-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg-elevated)] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg-elevated)] to-transparent"
        />

        <div className="wheel-marquee-track gap-10 pr-10">
          {repeated.map((app, idx) => {
            const Icon = app.icon;
            return (
              <span
                key={`${app.name}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2.5 text-[14px] font-medium text-[var(--text-muted)]"
              >
                <Icon className="h-4 w-4 text-[var(--text-subtle)]" />
                {app.name}
              </span>
            );
          })}
        </div>
      </div>

      {/* Role Cards */}
      <div className="wheel-container mt-[var(--space-12)] grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-2">
        {ROLE_CARDS.map((item) => {
          const Icon = item.icon;
          return (
            <GlassCard key={item.role} accent={item.role === "Streamers"} className="p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-white/[0.04] text-[var(--accent-light)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                      {item.role}
                    </h3>
                    <p className="text-[12px] text-[var(--text-subtle)]">{item.apps}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[rgba(52,211,153,0.3)] bg-[rgba(52,211,153,0.1)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--status-live)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" />
                  {item.status}
                </span>
              </div>

              <p className="mt-4 text-[14px] leading-relaxed text-[var(--text-muted)]">
                {item.body}
              </p>

              {item.upcoming && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[rgba(251,191,36,0.3)] bg-[rgba(251,191,36,0.08)] px-3 py-1 text-[11px] font-medium text-[var(--status-soon)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-soon)]" />
                  {item.upcoming}
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
