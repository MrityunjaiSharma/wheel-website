import {
  AppWindow,
  Camera,
  ClipboardList,
  Code2,
  Compass,
  Folder,
  Globe,
  MicOff,
  Play,
  Plus,
  Radio,
  RefreshCw,
  Search,
  Settings,
  Sliders,
  Sparkles,
  Terminal,
  Volume2,
  Zap,
} from "lucide-react";

const SIDEBAR_WHEELS = [
  { label: "Global", icon: Compass, active: false },
  { label: "Brave Browser", icon: Globe, active: true },
  { label: "VS Code", icon: Code2, active: false },
  { label: "OBS Studio", icon: Radio, active: false, badge: "Global" },
];

const PREVIEW_SLICES = [
  { label: "New Tab", icon: Plus, active: true },
  { label: "Reload", icon: RefreshCw, active: false },
  { label: "Search", icon: Search, active: false },
  { label: "Clipboard", icon: ClipboardList, active: false },
  { label: "Screenshot", icon: Camera, active: false },
  { label: "Volume", icon: Volume2, active: false },
  { label: "Terminal", icon: Terminal, active: false },
  { label: "Folders", icon: Folder, active: false },
];

/**
 * Crisp Retina-sharp product mockup of the Wheel macOS Editor rising over the
 * glowing orange hero wheel on scroll (zero heavy raster download, instant LCP).
 */
export function EditorMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[1040px] overflow-hidden rounded-[22px] border border-white/12 bg-[#0B0D12]/95 shadow-[0_-18px_90px_rgba(255,107,26,0.16),0_32px_90px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
      {/* Subtle orange crest reflection across the top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,154,60,0.65)] to-transparent"
      />

      {/* macOS Window Titlebar */}
      <div className="flex h-12 items-center justify-between border-b border-[var(--border)] px-4 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-white/18" />
          <span className="h-3 w-3 rounded-full bg-white/14" />
          <span className="h-3 w-3 rounded-full bg-white/14" />
          <span className="ml-3 text-[13px] font-medium text-[var(--text)]">
            Brave Browser
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-[var(--radius-pill)] border border-[var(--border)] bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-[var(--text-muted)] sm:inline-flex">
            List view
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-[var(--accent)] px-3 py-1 text-[11px] font-semibold text-[#07080B]">
            <Plus className="h-3 w-3" />
            Add Action
          </span>
        </div>
      </div>

      {/* 3-Column Editor Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Sidebar */}
        <aside className="hidden border-r border-[var(--border)] bg-[#090B10]/80 p-4 md:col-span-3 md:block">
          <p className="px-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
            Wheels
          </p>
          <div className="mt-2 space-y-1">
            {SIDEBAR_WHEELS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center justify-between rounded-[10px] px-2.5 py-2 text-[12px] font-medium ${
                    item.active
                      ? "border border-[rgba(255,107,26,0.3)] bg-[rgba(255,107,26,0.12)] text-[var(--text)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[9px] text-[var(--accent-light)]">
                      {item.badge}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-6 px-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
            Settings
          </p>
          <div className="mt-2 space-y-1 text-[12px] text-[var(--text-muted)]">
            <div className="flex items-center gap-2 rounded-[10px] px-2.5 py-1.5">
              <Settings className="h-3.5 w-3.5" />
              General
            </div>
            <div className="flex items-center gap-2 rounded-[10px] px-2.5 py-1.5">
              <Zap className="h-3.5 w-3.5" />
              Triggers
            </div>
            <div className="flex items-center gap-2 rounded-[10px] px-2.5 py-1.5">
              <Sliders className="h-3.5 w-3.5" />
              Appearance
            </div>
          </div>
        </aside>

        {/* Center Live Wheel Stage */}
        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden p-8 md:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,107,26,0.22),transparent_68%)] blur-2xl"
          />

          <div className="relative h-[236px] w-[236px] rounded-full border border-[rgba(255,154,60,0.4)] bg-[radial-gradient(circle_at_30%_25%,rgba(255,107,26,0.14),rgba(10,12,18,0.95)_68%)] shadow-[0_24px_60px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.25)]">
            {PREVIEW_SLICES.map((slice, idx) => {
              const Icon = slice.icon;
              const angle = (idx / PREVIEW_SLICES.length) * Math.PI * 2 - Math.PI / 2;
              const x = 118 + Math.cos(angle) * 78;
              const y = 118 + Math.sin(angle) * 78;
              return (
                <div
                  key={slice.label}
                  style={{ left: x - 18, top: y - 18 }}
                  className={`absolute grid h-9 w-9 place-items-center rounded-[10px] border transition ${
                    slice.active
                      ? "border-[var(--accent-light)] bg-[rgba(255,107,26,0.28)] text-white shadow-[0_0_20px_var(--glow)]"
                      : "border-white/15 bg-white/[0.06] text-white/85"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.85} />
                </div>
              );
            })}

            <div className="absolute left-1/2 top-1/2 flex h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/20 bg-[#080A0F]/90 text-center shadow-lg">
              <span className="text-[10px] font-semibold text-white">New Tab</span>
              <span className="font-mono text-[9px] text-[var(--accent-light)]">Cmd+T</span>
            </div>
          </div>

          <p className="absolute bottom-3 text-[11px] text-[var(--text-subtle)]">
            Click a slice to edit &middot; Drag to reorder
          </p>
        </div>

        {/* Right Inspector */}
        <aside className="hidden border-l border-[var(--border)] bg-[#090B10]/80 p-4 md:col-span-3 md:block">
          <p className="text-[11px] font-semibold text-[var(--text)]">Inspector</p>

          <div className="mt-3 flex items-center gap-2.5 rounded-[12px] border border-[var(--border)] bg-white/[0.03] p-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-[9px] border border-[rgba(255,107,26,0.4)] bg-[rgba(255,107,26,0.16)] text-[var(--accent-light)]">
              <Plus className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-[12px] font-semibold text-[var(--text)]">New Tab</div>
              <div className="text-[10px] text-[var(--text-muted)]">Menu Command</div>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-[12px] border border-[var(--border)] bg-white/[0.02] p-3">
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                <span>Background</span>
                <Sparkles className="h-3 w-3 text-[var(--accent-light)]" />
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
                <div className="h-full w-4/5 rounded-full bg-[var(--accent)]" />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[var(--text-muted)]">
                <span>Opacity</span>
                <span>82%</span>
              </div>
            </div>

            <div className="rounded-[12px] border border-[var(--border)] bg-white/[0.02] p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                Quick Integration
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Play className="h-3 w-3 text-[var(--status-live)]" />
                  OBS Scene Switch
                </span>
                <span className="font-mono text-[9px] text-[var(--status-live)]">Live</span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MicOff className="h-3 w-3" />
                  Mute Input
                </span>
                <span className="font-mono text-[9px] text-[var(--text-subtle)]">Ready</span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <AppWindow className="h-3 w-3" />
                  wheel://import
                </span>
                <span className="font-mono text-[9px] text-[var(--status-live)]">Live</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
