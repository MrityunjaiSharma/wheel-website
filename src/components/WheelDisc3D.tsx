import * as React from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  AppWindow,
  Camera,
  Clipboard,
  Code2,
  Disc,
  Folder,
  Lock,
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
  Search,
  Sparkles,
  Sun,
  Terminal,
  Video,
  Volume2,
  VolumeX,
  X,
  type LucideIcon,
} from "lucide-react";
import type { WheelItem } from "../data/catalog";
import { labelToMonogram, safeImageUrl } from "../lib/wheelParser";
import { cn } from "../lib/utils";

const LUCIDE_ICON_MAP: Record<string, LucideIcon> = {
  plus: Plus,
  x: X,
  "refresh-cw": RefreshCw,
  "rotate-ccw": RotateCcw,
  search: Search,
  camera: Camera,
  lock: Lock,
  clipboard: Clipboard,
  "volume-2": Volume2,
  "volume-x": VolumeX,
  sun: Sun,
  terminal: Terminal,
  folder: Folder,
  "code-2": Code2,
  save: Save,
  pencil: Pencil,
  "app-window": AppWindow,
  sparkles: Sparkles,
  play: Play,
  video: Video,
  monitor: Monitor,
  pause: Pause,
  power: Power,
  disc: Disc,
  radio: Radio,
  "mic-off": MicOff,
};

interface WheelDisc3DProps {
  wheel: WheelItem;
  size?: number;
  className?: string;
  interactive?: boolean;
  maxTilt?: number;
  showCenter?: boolean;
  onSelect?: () => void;
}

export function WheelIconContent({ icon, label, iconSize }: { icon: string; label: string; iconSize: number }) {
  const safeUrl = safeImageUrl(icon);
  if (safeUrl) {
    const normalized = safeUrl.startsWith("data:") || safeUrl.startsWith("./") ? safeUrl : `./${safeUrl}`;
    return (
      <img
        src={normalized}
        alt={label}
        draggable={false}
        className="h-full w-full object-cover"
      />
    );
  }
  const IconComp = LUCIDE_ICON_MAP[icon];
  if (IconComp) {
    return (
      <span className="grid h-full w-full place-items-center bg-[linear-gradient(155deg,rgba(46,50,68,0.92),rgba(14,16,24,0.96))] text-white/95">
        <IconComp
          style={{ width: Math.round(iconSize * 0.52), height: Math.round(iconSize * 0.52) }}
          strokeWidth={1.9}
        />
      </span>
    );
  }
  return (
    <span className="grid h-full w-full place-items-center bg-[linear-gradient(155deg,rgba(54,60,82,0.92),rgba(18,20,30,0.96))] text-[10px] font-bold tracking-wide text-white/95">
      {labelToMonogram(label)}
    </span>
  );
}

/**
 * Multi-layered 3D circular Wheel specimen matching the real Wheel macOS app.
 * Tilts smoothly toward cursor/corners with dynamic specular sheen, ambient artwork bloom,
 * rounded beveled icon tiles (supporting real animated GIFs & Lucide glyphs), and floating hub.
 */
export function WheelDisc3D({
  wheel,
  size = 248,
  className,
  interactive = true,
  maxTilt = 20,
  showCenter = true,
  onSelect,
}: WheelDisc3DProps) {
  const [hoveredLabel, setHoveredLabel] = React.useState<string | null>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springCfg = { stiffness: 250, damping: 21, mass: 0.55 };
  const smoothX = useSpring(mouseX, springCfg);
  const smoothY = useSpring(mouseY, springCfg);

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const shadowX = useTransform(smoothX, [0, 1], [22, -22]);
  const shadowY = useTransform(smoothY, [0, 1], [16, -12]);

  const sheenX = useTransform(smoothX, [0, 1], ["8%", "92%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["6%", "94%"]);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 22%, rgba(167,139,250,0.08) 44%, transparent 68%)`;

  const accent = wheel.accent ?? [124, 58, 237];
  const glowColor = `rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, 0.55)`;
  const bgUrlRaw = safeImageUrl(wheel.bg);
  const bgUrl = bgUrlRaw
    ? bgUrlRaw.startsWith("data:") || bgUrlRaw.startsWith("./")
      ? bgUrlRaw
      : `./${bgUrlRaw}`
    : "";
  const bgOpacity = typeof wheel.bgOpacity === "number" ? wheel.bgOpacity : 1;

  const slices = wheel.previewSlices.slice(0, 10);
  const sliceCount = Math.max(1, slices.length);
  const ringRadius = size * 0.34;
  const iconSize = Math.max(26, Math.round(size * 0.165));
  const hubSize = Math.round(size * (size < 190 ? 0.3 : 0.27));

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
  }

  function handlePointerLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setHoveredLabel(null);
  }

  return (
    <div
      className={cn("stage-3d relative inline-flex items-center justify-center select-none", className)}
      style={{ width: size, height: size }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onSelect}
    >
      {/* Dynamic colored ambient shadow floating behind the disc */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full blur-2xl"
        style={{
          width: size * 0.94,
          height: size * 0.94,
          x: shadowX,
          y: shadowY,
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(0,0,0,0.72) 72%)`,
          opacity: 0.72,
        }}
      />

      {/* Tilted 3D Disc */}
      <motion.div
        className="preserve-3d relative rounded-full"
        style={{
          width: size,
          height: size,
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
        }}
        whileHover={interactive ? { scale: 1.055 } : undefined}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
      >
        {/* Sculpted beveled glass outer thickness ring */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full p-[2.5px] shadow-[0_28px_60px_rgba(0,0,0,0.72),0_0_24px_rgba(255,255,255,0.08)]"
          style={{
            transform: "translateZ(-5px)",
            background: `conic-gradient(from 30deg, rgba(255,255,255,0.75), rgba(${accent[0]},${accent[1]},${accent[2]},0.75), rgba(255,255,255,0.18), rgba(255,255,255,0.72), rgba(${accent[0]},${accent[1]},${accent[2]},0.55), rgba(255,255,255,0.75))`,
          }}
        >
          <div className="h-full w-full rounded-full bg-[#090b12]" />
        </div>

        {/* Full-bleed circular artwork / animated GIF face */}
        <div
          className="absolute inset-[2.5px] overflow-hidden rounded-full border border-white/25 bg-[#0c0e16]"
          style={{ transform: "translateZ(4px)" }}
        >
          {bgUrl ? (
            <img
              src={bgUrl}
              alt={`${wheel.title} backdrop`}
              draggable={false}
              className="h-full w-full object-cover"
              style={{ opacity: bgOpacity }}
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                background: `radial-gradient(circle at 30% 25%, rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, 0.45), rgba(10, 12, 20, 0.96) 70%)`,
              }}
            />
          )}

          {/* Subtle glass edge vignette & inner dome specular */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, transparent 54%, rgba(4,6,12,0.52) 100%), radial-gradient(circle at 28% 18%, rgba(255,255,255,0.28), transparent 44%)",
              boxShadow: "inset 0 2px 10px rgba(255,255,255,0.34), inset 0 -10px 24px rgba(0,0,0,0.45)",
            }}
          />
        </div>

        {/* Dynamic pointer-tracked specular glare */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2.5px] rounded-full mix-blend-screen"
          style={{
            background: sheenBackground,
            transform: "translateZ(12px)",
          }}
        />

        {/* Floating beveled rounded-square icons (GIF + Lucide, matching real Wheel app) */}
        <div
          className="preserve-3d absolute inset-0"
          style={{ transform: "translateZ(26px)" }}
        >
          {slices.map((slice, idx) => {
            const angle = (idx / sliceCount) * Math.PI * 2 - Math.PI / 2;
            const x = size / 2 + Math.cos(angle) * ringRadius;
            const y = size / 2 + Math.sin(angle) * ringRadius;
            return (
              <motion.button
                key={`${slice.label}-${idx}`}
                type="button"
                title={slice.label}
                aria-label={slice.label}
                onMouseEnter={() => setHoveredLabel(slice.label)}
                onMouseLeave={() => setHoveredLabel(null)}
                whileHover={{ scale: 1.24, zIndex: 12 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
                style={{
                  position: "absolute",
                  left: x - iconSize / 2,
                  top: y - iconSize / 2,
                  width: iconSize,
                  height: iconSize,
                }}
                className="overflow-hidden rounded-[26%] border border-white/30 bg-[#121520]/90 shadow-[0_8px_20px_rgba(0,0,0,0.62),inset_0_1.5px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(0,0,0,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer"
              >
                <WheelIconContent icon={slice.icon} label={slice.label} iconSize={iconSize} />
              </motion.button>
            );
          })}
        </div>

        {/* Highest floating frosted glass hub */}
        {showCenter && (
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-black/52 px-2 text-center font-semibold leading-[1.15] text-white shadow-[0_12px_28px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-xl"
            style={{
              width: hubSize,
              height: hubSize,
              fontSize: Math.max(8.5, Math.round(size * 0.045)),
              transform: "translateZ(36px)",
            }}
          >
            <span className="line-clamp-2 break-words drop-shadow-sm">
              {hoveredLabel || wheel.app}
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
