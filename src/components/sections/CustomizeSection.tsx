"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Camera,
  ClipboardList,
  Code2,
  Eye,
  EyeOff,
  Folder,
  Palette,
  Radio,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  Volume2,
} from "lucide-react";
import { Button } from "../ui/Button";

const THEMES = [
  { id: "ember", label: "Ember", accent: "#FF6B1A", light: "#FF9A3C", glow: "rgba(255,107,26,0.34)" },
  { id: "glass", label: "Frost", accent: "#E5E7EB", light: "#FFFFFF", glow: "rgba(255,255,255,0.18)" },
  { id: "crimson", label: "Tally", accent: "#EF4444", light: "#F87171", glow: "rgba(239,68,68,0.3)" },
  { id: "amber", label: "Gold", accent: "#F59E0B", light: "#FCD34D", glow: "rgba(245,158,11,0.28)" },
];

const BACKDROPS = [
  { id: "none", label: "Clear", motion: false, style: "transparent" },
  {
    id: "ember-wave",
    label: "Ember Motion",
    motion: true,
    style:
      "radial-gradient(circle at 30% 25%, rgba(255,107,26,0.52), transparent 52%), radial-gradient(circle at 75% 75%, rgba(255,154,60,0.38), transparent 54%), radial-gradient(circle at 50% 50%, #160B06, #07080B)",
  },
  {
    id: "carbon",
    label: "Carbon Mesh",
    motion: false,
    style:
      "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 10px), radial-gradient(circle at 35% 30%, #242731, #090B0F 72%)",
  },
  {
    id: "dusk-pulse",
    label: "Dusk Motion",
    motion: true,
    style:
      "radial-gradient(circle at 25% 70%, rgba(245,158,11,0.45), transparent 50%), radial-gradient(circle at 72% 28%, rgba(239,68,68,0.4), transparent 54%), #0D0B12",
  },
];

const ICON_STYLES = [
  { id: "bevel", label: "Bevel" },
  { id: "outline", label: "Outline" },
  { id: "filled", label: "Filled" },
] as const;

type IconStyleId = (typeof ICON_STYLES)[number]["id"];

const SLICES = [
  { label: "Search", icon: Search },
  { label: "Code", icon: Code2 },
  { label: "OBS", icon: Radio },
  { label: "Clip", icon: ClipboardList },
  { label: "Shot", icon: Camera },
  { label: "Vol", icon: Volume2 },
  { label: "Shell", icon: Terminal },
  { label: "Files", icon: Folder },
];

const EASE_WHEEL = [0.22, 1, 0.36, 1] as const;

export function CustomizeSection() {
  const [themeId, setThemeId] = useState("ember");
  const [backdropId, setBackdropId] = useState("ember-wave");
  const [iconStyle, setIconStyle] = useState<IconStyleId>("bevel");
  const [opacity, setOpacity] = useState(80);
  const [showLabels, setShowLabels] = useState(true);
  const [hovered, setHovered] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];
  const backdrop = BACKDROPS.find((b) => b.id === backdropId) ?? BACKDROPS[0];

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 14, y: nx * 14 });
  }

  function resetAll() {
    setThemeId("ember");
    setBackdropId("ember-wave");
    setIconStyle("bevel");
    setOpacity(80);
    setShowLabels(true);
    setHovered(null);
  }

  return (
    <section id="customize" className="wheel-container py-[var(--space-24)]">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
          Customize
        </p>
        <h2 className="mt-3 text-[clamp(2rem,3.6vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
          Tune every ring to your desktop.
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-muted)]">
          Swap backdrops, animated loops, icon styles, opacity, and label visibility right here. Every pack in the store applies the same live styling inside Wheel.
        </p>
      </div>

      <div className="mt-[var(--space-12)] grid grid-cols-1 items-center gap-[var(--space-8)] lg:grid-cols-12">
        {/* Live Re-Skinned Preview Wheel */}
        <div
          className="glass-surface relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[var(--radius-xl)] p-8 lg:col-span-7"
          style={{ perspective: "1000px" }}
          onPointerMove={handleMove}
          onPointerLeave={() => {
            setTilt({ x: 0, y: 0 });
            setHovered(null);
          }}
        >
          {/* Ambient checker hint under transparent wheel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(45deg, rgba(255,255,255,0.04) 25%, transparent 25%), linear-gradient(-45deg, rgba(255,255,255,0.04) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.04) 75%), linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.04) 75%)",
              backgroundSize: "24px 24px",
              backgroundPosition: "0 0, 0 12px, 12px -12px, -12px 0",
            }}
          />

          {/* Soft glow behind disc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl transition-colors duration-[var(--dur-slow)]"
            style={{ backgroundColor: theme.glow }}
          />

          <motion.div
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="relative h-[304px] w-[304px] rounded-full border-2 bg-[#080A0F]/80 shadow-[0_28px_80px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.28)] sm:h-[332px] sm:w-[332px]"
            style={{
              borderColor: `${theme.accent}78`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Dynamic Backdrop Layer (smooth CSS motion, zero raw GIF) */}
            <div className="absolute inset-[2px] overflow-hidden rounded-full">
              {backdrop.id !== "none" && (
                <div
                  className={backdrop.motion ? "wheel-motion-bg h-full w-full" : "h-full w-full"}
                  style={{
                    background: backdrop.style,
                    opacity: opacity / 100,
                  }}
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 28% 20%, rgba(255,255,255,0.18), transparent 46%), radial-gradient(circle, transparent 58%, rgba(4,6,10,0.5) 100%)",
                }}
              />
            </div>

            {/* Radial Slices */}
            {SLICES.map((slice, idx) => {
              const Icon = slice.icon;
              const angle = (idx / SLICES.length) * Math.PI * 2 - Math.PI / 2;
              const r = showLabels ? 33 : 35;
              const leftPct = 50 + Math.cos(angle) * r;
              const topPct = 50 + Math.sin(angle) * r;
              const isHov = hovered === slice.label;

              const tileClass =
                iconStyle === "bevel"
                  ? "rounded-[12px] border border-white/25 bg-[#11141E]/90 text-white shadow-[0_8px_18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.3)]"
                  : iconStyle === "outline"
                    ? "rounded-full border border-white/35 bg-black/30 text-white backdrop-blur-md"
                    : "rounded-[12px] border border-transparent text-[#07080B] shadow-lg";

              return (
                <button
                  key={slice.label}
                  type="button"
                  aria-label={slice.label}
                  onMouseEnter={() => setHovered(slice.label)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(slice.label)}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                  }}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 transition-transform duration-[var(--dur-fast)] hover:scale-110 cursor-pointer"
                >
                  <span
                    className={`grid place-items-center transition-all duration-[var(--dur-fast)] ${
                      showLabels ? "h-10 w-10 sm:h-11 sm:w-11" : "h-12 w-12"
                    } ${tileClass}`}
                    style={
                      iconStyle === "filled"
                        ? { backgroundColor: isHov ? theme.light : theme.accent }
                        : isHov
                          ? { borderColor: theme.light, boxShadow: `0 0 18px ${theme.glow}` }
                          : undefined
                    }
                  >
                    <Icon
                      className={showLabels ? "h-4 w-4" : "h-5 w-5"}
                      strokeWidth={iconStyle === "outline" ? 1.6 : 1.9}
                    />
                  </span>
                  {showLabels && (
                    <span className="font-mono text-[10px] font-medium text-white/85 drop-shadow">
                      {slice.label}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Center Hub */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[84px] w-[84px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/24 bg-[#07080B]/88 text-center shadow-2xl backdrop-blur-xl">
              <AnimatePresence mode="wait">
                <motion.span
                  key={hovered ?? theme.label}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.14, ease: EASE_WHEEL }}
                  className="text-[11px] font-semibold text-white"
                >
                  {hovered ?? theme.label}
                </motion.span>
              </AnimatePresence>
              <span className="font-mono text-[9px] text-[var(--text-subtle)]">
                {opacity}% bg
              </span>
            </div>
          </motion.div>

          <span className="pointer-events-none absolute bottom-4 right-5 inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-subtle)]">
            <Sparkles className="h-3 w-3 text-[var(--accent-light)]" />
            Move cursor to tilt
          </span>
        </div>

        {/* Right Controls Panel */}
        <div className="glass-surface space-y-6 rounded-[var(--radius-xl)] p-6 sm:p-7 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[var(--text)]">
              <Palette className="h-4 w-4 text-[var(--accent-light)]" />
              <h3 className="text-[16px] font-semibold tracking-[-0.015em]">
                Live Skin Controls
              </h3>
            </div>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          {/* Theme Swatches */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
              Accent &amp; Rim
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`flex items-center gap-2 rounded-[var(--radius-sm)] border px-3 py-2 text-[13px] font-medium transition cursor-pointer ${
                    themeId === t.id
                      ? "border-[rgba(255,107,26,0.5)] bg-white/[0.08] text-[var(--text)]"
                      : "border-[var(--border)] bg-white/[0.02] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: t.accent }}
                  />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Backdrop Picker */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
              Backdrop
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {BACKDROPS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBackdropId(b.id)}
                  className={`flex items-center justify-between rounded-[var(--radius-sm)] border px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
                    backdropId === b.id
                      ? "border-[rgba(255,107,26,0.5)] bg-[var(--glow-soft)] text-[var(--text)]"
                      : "border-[var(--border)] bg-white/[0.02] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <span>{b.label}</span>
                  {b.motion && (
                    <span className="font-mono text-[9px] text-[var(--accent-light)]">
                      Loop
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Opacity Slider */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="bg-opacity-slider"
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]"
              >
                Backdrop Opacity
              </label>
              <span className="font-mono text-[12px] text-[var(--text)]">
                {opacity}%
              </span>
            </div>
            <input
              id="bg-opacity-slider"
              type="range"
              min={20}
              max={100}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#FF6B1A]"
            />
          </div>

          {/* Icon Style & Label Toggle */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
                Icon Style
              </p>
              <div className="mt-2 flex rounded-[var(--radius-sm)] border border-[var(--border)] bg-white/[0.02] p-0.5">
                {ICON_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setIconStyle(style.id)}
                    className={`flex-1 rounded-[8px] px-2 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                      iconStyle === style.id
                        ? "bg-white/[0.12] text-[var(--text)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-subtle)]">
                Labels
              </p>
              <button
                type="button"
                onClick={() => setShowLabels((prev) => !prev)}
                className="mt-2 flex h-[34px] w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-white/[0.04] text-[12px] font-medium text-[var(--text)] hover:bg-white/[0.08] cursor-pointer"
              >
                {showLabels ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                {showLabels ? "Visible" : "Hidden"}
              </button>
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-5">
            <Button href="/store" variant="secondary" size="sm" className="w-full">
              Browse free themed packs
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
