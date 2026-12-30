"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Camera,
  Code2,
  Folder,
  Globe,
  MicOff,
  Monitor,
  Pause,
  Pencil,
  Play,
  Plus,
  Power,
  Radio,
  RefreshCw,
  RotateCcw,
  Save,
  Scissors,
  Search,
  Sparkles,
  Terminal,
  Video,
  type LucideIcon,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface AppRing {
  id: string;
  name: string;
  subtitle: string;
  status: "Available now";
  description: string;
  accent: string;
  glow: string;
  icon: LucideIcon;
  slices: { label: string; hint: string; icon: LucideIcon }[];
}

const APP_RINGS: AppRing[] = [
  {
    id: "brave",
    name: "Brave Browser",
    subtitle: "Menu commands & shortcuts",
    status: "Available now",
    description:
      "Open tabs, reopen closed pages, reload, search history, or nest your Global ring inside one slice for zero-reach browsing.",
    accent: "#FF6B1A",
    glow: "rgba(255, 107, 26, 0.28)",
    icon: Globe,
    slices: [
      { label: "New Tab", hint: "Cmd+T", icon: Plus },
      { label: "Reload", hint: "Cmd+R", icon: RefreshCw },
      { label: "Reopen", hint: "Shift+Cmd+T", icon: RotateCcw },
      { label: "Search", hint: "Cmd+L", icon: Search },
      { label: "Shot", hint: "Opt+S", icon: Camera },
      { label: "Global", hint: "Sub-ring", icon: Sparkles },
    ],
  },
  {
    id: "vscode",
    name: "VS Code",
    subtitle: "Developer workflows",
    status: "Available now",
    description:
      "Jump straight to Quick Open, Command Palette, integrated Terminal, format document, or project folders without memorizing chord chains.",
    accent: "#FF9A3C",
    glow: "rgba(255, 154, 60, 0.24)",
    icon: Code2,
    slices: [
      { label: "Commands", hint: "Shift+Cmd+P", icon: Terminal },
      { label: "Quick Open", hint: "Cmd+P", icon: Search },
      { label: "Save", hint: "Cmd+S", icon: Save },
      { label: "Format", hint: "Opt+Shift+F", icon: Sparkles },
      { label: "Explorer", hint: "Shift+Cmd+E", icon: Folder },
      { label: "Comment", hint: "Cmd+/", icon: Pencil },
    ],
  },
  {
    id: "obs",
    name: "OBS Studio",
    subtitle: "WebSocket v5 live control",
    status: "Available now",
    description:
      "Fetch every scene in one click, drag them onto your wheel, and switch cameras, mute mics, or toggle recording silently with zero toasts.",
    accent: "#EF4444",
    glow: "rgba(239, 68, 68, 0.28)",
    icon: Radio,
    slices: [
      { label: "Starting", hint: "Scene", icon: Play },
      { label: "Main Cam", hint: "Scene", icon: Video },
      { label: "Screen", hint: "Scene", icon: Monitor },
      { label: "BRB", hint: "Scene", icon: Pause },
      { label: "Mute Mic", hint: "Toggle", icon: MicOff },
      { label: "Ending", hint: "Scene", icon: Power },
    ],
  },
  {
    id: "creative",
    name: "Premiere & Photoshop",
    subtitle: "Menu commands & keystrokes",
    status: "Available now",
    description:
      "Drive cuts, ripple deletes, brush tools, export dialogs, and undo stacks across creative suites right where your stylus or mouse already sits.",
    accent: "#FBBF24",
    glow: "rgba(251, 191, 36, 0.22)",
    icon: Scissors,
    slices: [
      { label: "Razor", hint: "C", icon: Scissors },
      { label: "Save", hint: "Cmd+S", icon: Save },
      { label: "Undo", hint: "Cmd+Z", icon: RotateCcw },
      { label: "Brush", hint: "B", icon: Pencil },
      { label: "Play", hint: "Space", icon: Play },
      { label: "Export", hint: "Cmd+M", icon: Folder },
    ],
  },
];

const EASE_WHEEL = [0.22, 1, 0.36, 1] as const;

export function PerAppShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".per-app-step").forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top center+=40",
          end: "bottom center-=40",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const current = APP_RINGS[activeIdx];

  return (
    <section
      ref={containerRef}
      className="relative border-t border-[var(--border)] bg-[var(--bg-elevated)] py-[var(--space-24)]"
    >
      <div className="wheel-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
            Context-Aware Rings
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
            One gesture. Different tools per app.
          </h2>
        </div>

        {/* Alternating Text + Sticky Glass Orb Stage */}
        <div className="mt-[var(--space-16)] grid grid-cols-1 items-start gap-[var(--space-12)] lg:grid-cols-12">
          {/* Left Narrative Blocks */}
          <div className="space-y-6 lg:col-span-6 lg:space-y-32 lg:py-16">
            {APP_RINGS.map((app, idx) => {
              const Icon = app.icon;
              const active = idx === activeIdx;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`per-app-step block w-full rounded-[var(--radius-lg)] p-6 text-left transition-all duration-[var(--dur-base)] sm:p-8 cursor-pointer ${
                    active
                      ? "glass-surface-accent opacity-100"
                      : "glass-surface opacity-60 hover:opacity-95"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-white/15 bg-white/[0.05]"
                        style={{ color: app.accent }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                          {app.name}
                        </h3>
                        <p className="text-[12px] text-[var(--text-subtle)]">{app.subtitle}</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[rgba(52,211,153,0.3)] bg-[rgba(52,211,153,0.1)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--status-live)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" />
                      {app.status}
                    </span>
                  </div>

                  <p className="mt-4 text-[14px] leading-relaxed text-[var(--text-muted)]">
                    {app.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Sticky Morphing Glass-Orb Wheel */}
          <div className="flex flex-col items-center justify-center lg:sticky lg:top-28 lg:col-span-6 lg:min-h-[460px]">
            <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[380px] sm:w-[380px]">
              {/* Soft Colored Glass Orb Backlight */}
              <motion.div
                aria-hidden="true"
                animate={{
                  background: `radial-gradient(circle, ${current.glow} 0%, rgba(7,8,11,0) 70%)`,
                }}
                transition={{ duration: 0.45, ease: EASE_WHEEL }}
                className="pointer-events-none absolute -inset-6 rounded-full blur-2xl"
              />

              {/* Concentric Outer Glass Ring */}
              <motion.div
                aria-hidden="true"
                animate={{ borderColor: `${current.accent}55` }}
                transition={{ duration: 0.35, ease: EASE_WHEEL }}
                className="pointer-events-none absolute inset-0 rounded-full border bg-[radial-gradient(circle_at_35%_22%,rgba(255,255,255,0.06),rgba(10,12,18,0.92)_68%)] shadow-[0_32px_80px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.22)]"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.9, rotate: -18 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, rotate: 16 }}
                  transition={{ duration: 0.32, ease: EASE_WHEEL }}
                  className="relative h-full w-full"
                >
                  {current.slices.map((slice, idx) => {
                    const Icon = slice.icon;
                    const angle = (idx / current.slices.length) * Math.PI * 2 - Math.PI / 2;
                    const radius = 34;
                    const leftPct = 50 + Math.cos(angle) * radius;
                    const topPct = 50 + Math.sin(angle) * radius;
                    return (
                      <div
                        key={slice.label}
                        style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                        className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
                      >
                        <span
                          className="grid h-12 w-12 place-items-center rounded-[14px] border border-white/18 bg-[#12151E]/95 text-[var(--text)] shadow-[0_12px_28px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] sm:h-14 sm:w-14"
                          style={{ boxShadow: `0 10px 26px rgba(0,0,0,0.55), 0 0 18px ${current.glow}` }}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.8} />
                        </span>
                        <span className="whitespace-nowrap font-mono text-[10px] text-[var(--text-muted)]">
                          {slice.label}
                        </span>
                      </div>
                    );
                  })}

                  {/* Center Hub */}
                  <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/22 bg-[#07080B]/92 px-2 text-center shadow-2xl">
                    <current.icon className="h-4 w-4" style={{ color: current.accent }} />
                    <span className="mt-1.5 text-[11px] font-semibold leading-tight text-[var(--text)]">
                      {current.name.split(" ")[0]}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
