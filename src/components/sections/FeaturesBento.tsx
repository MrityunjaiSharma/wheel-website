"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Camera,
  ClipboardList,
  Code2,
  Compass,
  Folder,
  Globe,
  Layers,
  Palette,
  Plus,
  Radio,
  RefreshCw,
  Search,
  Terminal,
  Volume2,
  Workflow,
} from "lucide-react";
import { Button } from "../ui/Button";

const FLICK_SLICES = [
  { label: "New Tab", key: "Cmd+T", icon: Plus },
  { label: "Reload", key: "Cmd+R", icon: RefreshCw },
  { label: "Search", key: "Cmd+L", icon: Search },
  { label: "Clip", key: "Opt+V", icon: ClipboardList },
  { label: "Shot", key: "Opt+S", icon: Camera },
  { label: "Vol", key: "System", icon: Volume2 },
];

const APP_CYCLE = [
  { name: "Brave Browser", tag: "7 slices", icon: Globe, items: ["New Tab", "Reopen", "Reload", "Close"] },
  { name: "VS Code", tag: "8 slices", icon: Code2, items: ["Commands", "Terminal", "Format", "Quick Open"] },
  { name: "OBS Studio", tag: "Live WS", icon: Radio, items: ["Main Cam", "Screen", "Record", "Mute Mic"] },
  { name: "Global Ring", tag: "Fallback", icon: Compass, items: ["Clipboard", "Shot", "Lock", "Volume"] },
];

const FLOW_STEPS = [
  { label: "Open Brave", meta: "App", icon: Globe },
  { label: "Open Terminal", meta: "App", icon: Terminal },
  { label: "OBS Main Cam", meta: "WS", icon: Radio },
  { label: "Focus Notes", meta: "App", icon: Folder },
];

const CLIPBOARD_ITEMS = [
  { text: "wheel://import?url=https://...", meta: "Just now", type: "URL" },
  { text: "xattr -dr com.apple.quarantine ...", meta: "2m ago", type: "Text" },
  { text: "rgba(255, 107, 26, 0.35)", meta: "11m ago", type: "Color" },
  { text: "Main Camera — Scene 02", meta: "24m ago", type: "Text" },
];

const LOOK_PRESETS = [
  { name: "Ember", ring: "rgba(255,107,26,0.58)", core: "rgba(255,107,26,0.22)", dot: "#FF6B1A" },
  { name: "Glass", ring: "rgba(255,255,255,0.42)", core: "rgba(255,255,255,0.12)", dot: "#E5E7EB" },
  { name: "Studio", ring: "rgba(239,68,68,0.55)", core: "rgba(239,68,68,0.2)", dot: "#EF4444" },
  { name: "Dusk", ring: "rgba(251,191,36,0.52)", core: "rgba(251,191,36,0.18)", dot: "#FBBF24" },
];

const EASE_WHEEL = [0.22, 1, 0.36, 1] as const;

export function FeaturesBento() {
  const [flickIdx, setFlickIdx] = useState(0);
  const [appIdx, setAppIdx] = useState(0);
  const [flowStep, setFlowStep] = useState(0);
  const [clipIdx, setClipIdx] = useState(0);
  const [lookIdx, setLookIdx] = useState(0);

  // Respect prefers-reduced-motion before starting subtle ambient bento loops
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const appTimer = window.setInterval(() => {
      setAppIdx((prev) => (prev + 1) % APP_CYCLE.length);
    }, 2800);
    const flowTimer = window.setInterval(() => {
      setFlowStep((prev) => (prev + 1) % FLOW_STEPS.length);
    }, 1500);
    const clipTimer = window.setInterval(() => {
      setClipIdx((prev) => (prev + 1) % CLIPBOARD_ITEMS.length);
    }, 2400);

    return () => {
      window.clearInterval(appTimer);
      window.clearInterval(flowTimer);
      window.clearInterval(clipTimer);
    };
  }, []);

  const activeFlick = FLICK_SLICES[flickIdx];
  const activeAngle = (flickIdx / FLICK_SLICES.length) * Math.PI * 2 - Math.PI / 2;
  const activeApp = APP_CYCLE[appIdx];
  const activeLook = LOOK_PRESETS[lookIdx];

  return (
    <section id="features" className="wheel-container py-[var(--space-24)]">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
          Features
        </p>
        <h2 className="mt-3 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
          Every shortcut, shaped around your hand.
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
          No command palette clutter. Hold your trigger, flick toward muscle memory, and let go—Wheel closes before your eyes leave your work.
        </p>
      </div>

      {/* Asymmetric Bento Grid matching reference rhythm */}
      <div className="mt-[var(--space-12)] grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-12">
        {/* 1. Hold & Flick (Large Left Tile — 7 cols) */}
        <article className="glass-surface-accent group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] p-6 sm:p-8 md:col-span-7">
          <div className="relative flex min-h-[270px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[#07090D]/80 p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,107,26,0.22),transparent_68%)] blur-2xl"
            />

            <div className="relative h-[220px] w-[220px] rounded-full border border-[rgba(255,154,60,0.38)] bg-[radial-gradient(circle_at_30%_24%,rgba(255,107,26,0.14),rgba(10,12,18,0.95)_70%)] shadow-[0_22px_50px_rgba(0,0,0,0.7)]">
              {/* Animated flick vector line from hub to active slice */}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 220"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <motion.line
                  x1="110"
                  y1="110"
                  animate={{
                    x2: 110 + Math.cos(activeAngle) * 74,
                    y2: 110 + Math.sin(activeAngle) * 74,
                  }}
                  transition={{ duration: 0.28, ease: EASE_WHEEL }}
                  stroke="#FF9A3C"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              {FLICK_SLICES.map((slice, idx) => {
                const Icon = slice.icon;
                const angle = (idx / FLICK_SLICES.length) * Math.PI * 2 - Math.PI / 2;
                const x = 110 + Math.cos(angle) * 74;
                const y = 110 + Math.sin(angle) * 74;
                const active = idx === flickIdx;
                return (
                  <button
                    key={slice.label}
                    type="button"
                    onMouseEnter={() => setFlickIdx(idx)}
                    onFocus={() => setFlickIdx(idx)}
                    onClick={() => setFlickIdx(idx)}
                    aria-label={slice.label}
                    style={{ left: x - 20, top: y - 20 }}
                    className={`absolute grid h-10 w-10 place-items-center rounded-[12px] border transition-all duration-[var(--dur-fast)] cursor-pointer ${
                      active
                        ? "scale-110 border-[var(--accent-light)] bg-[rgba(255,107,26,0.3)] text-white shadow-[0_0_20px_var(--glow)]"
                        : "border-white/14 bg-[#12151E]/90 text-white/75 hover:border-white/30"
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.85} />
                  </button>
                );
              })}

              <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[62px] w-[62px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/20 bg-[#07080B]/92 text-center shadow-lg">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeFlick.label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: EASE_WHEEL }}
                    className="text-[10px] font-semibold text-white"
                  >
                    {activeFlick.label}
                  </motion.span>
                </AnimatePresence>
                <span className="font-mono text-[9px] text-[var(--accent-light)]">
                  {activeFlick.key}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                Hold and flick
              </h3>
              <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-[var(--text-muted)]">
                Opens under your cursor in under 100 ms. Hover any tile above to feel the directional vector lock onto a slice.
              </p>
            </div>
            <span className="shrink-0 rounded-[var(--radius-pill)] border border-[var(--border)] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
              &lt; 100 ms wake
            </span>
          </div>
        </article>

        {/* 2. Per-app wheels (Right Tall Tile — 5 cols) */}
        <article className="glass-surface flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] p-6 sm:p-8 md:col-span-5">
          <div className="relative flex min-h-[270px] flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[#07090D]/80 p-5">
            <div className="flex flex-wrap gap-1.5">
              {APP_CYCLE.map((app, idx) => {
                const Icon = app.icon;
                const active = idx === appIdx;
                return (
                  <button
                    key={app.name}
                    type="button"
                    onClick={() => setAppIdx(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-[rgba(255,107,26,0.5)] bg-[var(--glow-soft)] text-[var(--text)]"
                        : "border-[var(--border)] bg-white/[0.02] text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    {app.name.split(" ")[0]}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeApp.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_WHEEL }}
                className="mt-4 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-[10px] border border-[rgba(255,107,26,0.4)] bg-[var(--glow-soft)] text-[var(--accent-light)]">
                      <activeApp.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[14px] font-semibold text-[var(--text)]">
                        {activeApp.name}
                      </div>
                      <div className="font-mono text-[10px] text-[var(--text-subtle)]">
                        Auto-detected foreground app
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent-light)]">
                    {activeApp.tag}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  {activeApp.items.map((item) => (
                    <div
                      key={item}
                      className="rounded-[10px] border border-[var(--border)] bg-white/[0.03] px-3 py-2 text-[12px] text-[var(--text)]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-2 text-[var(--accent-light)]">
              <Layers className="h-4 w-4" />
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                Per-app wheels
              </h3>
            </div>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-muted)]">
              Your ring adapts automatically as you switch windows—no manual profile switching needed.
            </p>
          </div>
        </article>

        {/* 3. Flows (Multi-step actions — 4 cols) */}
        <article className="glass-surface flex flex-col justify-between rounded-[var(--radius-lg)] p-6 md:col-span-4">
          <div className="space-y-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[#07090D]/80 p-4">
            {FLOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const active = idx === flowStep;
              return (
                <div
                  key={step.label}
                  className={`flex items-center justify-between rounded-[10px] border px-3 py-2 transition-all duration-[var(--dur-base)] ${
                    active
                      ? "border-[rgba(255,107,26,0.45)] bg-[var(--glow-soft)] text-[var(--text)]"
                      : "border-[var(--border)] bg-white/[0.02] text-[var(--text-muted)]"
                  }`}
                >
                  <span className="flex items-center gap-2 text-[12px] font-medium">
                    <Icon className={`h-3.5 w-3.5 ${active ? "text-[var(--accent-light)]" : ""}`} />
                    {step.label}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-subtle)]">
                    {idx + 1} &middot; {step.meta}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5">
            <div className="flex items-center gap-2 text-[var(--accent-light)]">
              <Workflow className="h-4 w-4" />
              <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                Flows
              </h3>
            </div>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-muted)]">
              Chain apps, keystrokes, URLs, and OBS commands into one workspace trigger.
            </p>
          </div>
        </article>

        {/* 4. Clipboard Ring (4 cols) */}
        <article className="glass-surface flex flex-col justify-between rounded-[var(--radius-lg)] p-6 md:col-span-4">
          <div className="space-y-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[#07090D]/80 p-4">
            {CLIPBOARD_ITEMS.map((item, idx) => {
              const active = idx === clipIdx;
              return (
                <button
                  key={item.text}
                  type="button"
                  onClick={() => setClipIdx(idx)}
                  className={`flex w-full items-center justify-between gap-2 rounded-[10px] border px-3 py-2 text-left transition-all duration-[var(--dur-base)] cursor-pointer ${
                    active
                      ? "border-[rgba(255,107,26,0.45)] bg-[var(--glow-soft)]"
                      : "border-[var(--border)] bg-white/[0.02] hover:bg-white/[0.05]"
                  }`}
                >
                  <span className="truncate font-mono text-[11px] text-[var(--text)]">
                    {item.text}
                  </span>
                  <span className="shrink-0 font-mono text-[9px] text-[var(--text-subtle)]">
                    {item.type}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <div className="flex items-center gap-2 text-[var(--accent-light)]">
              <ClipboardList className="h-4 w-4" />
              <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                Clipboard ring
              </h3>
            </div>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-muted)]">
              Keep recent links, snippets, and colors ready to paste in a dedicated ring.
            </p>
          </div>
        </article>

        {/* 5. Custom Looks (4 cols) */}
        <article className="glass-surface flex flex-col justify-between rounded-[var(--radius-lg)] p-6 md:col-span-4">
          <div className="flex min-h-[168px] flex-col items-center justify-center gap-5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[#07090D]/80 p-5">
            <motion.div
              animate={{
                borderColor: activeLook.ring,
                boxShadow: `0 0 36px ${activeLook.core}, inset 0 1px 0 rgba(255,255,255,0.28)`,
              }}
              transition={{ duration: 0.28, ease: EASE_WHEEL }}
              className="relative grid h-24 w-24 place-items-center rounded-full border-2 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.08),rgba(8,10,15,0.96)_72%)]"
            >
              <span className="h-7 w-7 rounded-full border border-white/15 bg-[#07080B]" />
              <span
                aria-hidden="true"
                className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: activeLook.dot }}
              />
            </motion.div>

            <div className="flex items-center gap-2">
              {LOOK_PRESETS.map((preset, idx) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => setLookIdx(idx)}
                  aria-label={`${preset.name} look`}
                  className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                    idx === lookIdx
                      ? "border-white/30 bg-white/[0.1] text-white"
                      : "border-[var(--border)] text-[var(--text-muted)] hover:text-white"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: preset.dot }}
                  />
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-center gap-2 text-[var(--accent-light)]">
              <Palette className="h-4 w-4" />
              <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                Custom looks
              </h3>
            </div>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-muted)]">
              Swap glass skins, background images or videos, opacity, and custom icon tiles.
            </p>
          </div>
        </article>
      </div>

      {/* Tiny bridge link to full Customizer (S4) */}
      <div className="mt-10 flex justify-center">
        <Button href="/customize" variant="secondary" size="sm">
          Try the live customizer
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </section>
  );
}
