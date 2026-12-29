import * as React from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { WheelItem } from "../data/catalog";
import { labelToMonogram, safeImageUrl } from "../lib/wheelParser";
import { cn } from "../lib/utils";

interface WheelDisc3DProps {
  wheel: WheelItem;
  size?: number;
  className?: string;
  interactive?: boolean;
  maxTilt?: number;
  showCenter?: boolean;
  onSelect?: () => void;
}

/**
 * Multi-layered 3D circular Wheel specimen.
 * Tilts smoothly toward the cursor / corners using Framer Motion springs,
 * with a specular iridescent sheen and translateZ parallax across rim, GIF backdrop,
 * radial icons, and center hub.
 */
export function WheelDisc3D({
  wheel,
  size = 248,
  className,
  interactive = true,
  maxTilt = 18,
  showCenter = true,
  onSelect,
}: WheelDisc3DProps) {
  const [hoveredLabel, setHoveredLabel] = React.useState<string | null>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springCfg = { stiffness: 260, damping: 22, mass: 0.55 };
  const smoothX = useSpring(mouseX, springCfg);
  const smoothY = useSpring(mouseY, springCfg);

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const shadowX = useTransform(smoothX, [0, 1], [18, -18]);
  const shadowY = useTransform(smoothY, [0, 1], [14, -10]);

  const sheenX = useTransform(smoothX, [0, 1], ["12%", "88%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["10%", "90%"]);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.34) 0%, rgba(167,139,250,0.16) 28%, rgba(56,189,248,0.08) 48%, transparent 72%)`;

  const accent = wheel.accent ?? [124, 58, 237];
  const glowColor = `rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, 0.42)`;
  const bgUrl = safeImageUrl(wheel.bg);
  const bgOpacity = typeof wheel.bgOpacity === "number" ? wheel.bgOpacity : 0.9;

  const slices = wheel.previewSlices.slice(0, 10);
  const sliceCount = Math.max(1, slices.length);
  const ringRadius = size * 0.34;
  const iconSize = Math.max(25, Math.round(size * 0.145));
  const hubSize = Math.round(size * (size < 190 ? 0.31 : 0.28));

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.min(1, Math.max(0, nx)));
    mouseY.set(Math.min(1, Math.max(0, ny)));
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
      {/* Dynamic floating shadow cast beneath the tilted disc */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full blur-2xl"
        style={{
          width: size * 0.86,
          height: size * 0.86,
          x: shadowX,
          y: shadowY,
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(0,0,0,0.65) 70%)`,
          opacity: 0.72,
        }}
      />

      {/* Tilted 3D Disc Container */}
      <motion.div
        className="preserve-3d relative rounded-full"
        style={{
          width: size,
          height: size,
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
        }}
        whileHover={interactive ? { scale: 1.045 } : undefined}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
      >
        {/* Layer 0: Sculpted metallic-iridescent outer thickness rim */}
        <div
          aria-hidden="true"
          className="iridescent-ring absolute inset-0 rounded-full p-[2px] shadow-[0_24px_55px_rgba(0,0,0,0.62)]"
          style={{ transform: "translateZ(-4px)" }}
        >
          <div className="h-full w-full rounded-full bg-[#0d0f18]" />
        </div>

        {/* Layer 1: Circular Wheel Face + Embedded GIF / Image Background */}
        <div
          className="absolute inset-[2px] overflow-hidden rounded-full border border-white/20 bg-[radial-gradient(circle_at_35%_28%,rgba(52,58,84,0.75),rgba(10,12,20,0.96))]"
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
                background: `radial-gradient(circle at 30% 25%, rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, 0.34), rgba(10, 12, 20, 0.94) 68%)`,
              }}
            />
          )}

          {/* Subtle radial divider ticks like an etched glass dial */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full opacity-25"
            style={{
              background: `repeating-conic-gradient(from -90deg, rgba(255,255,255,0.45) 0deg 1deg, transparent 1deg ${360 / sliceCount}deg)`,
              maskImage: "radial-gradient(circle, transparent 36%, black 60%, black 98%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(circle, transparent 36%, black 60%, black 98%, transparent 100%)",
            }}
          />

          {/* Inner glass depth vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_28px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.4)]"
          />
        </div>

        {/* Layer 2: Dynamic pointer-tracked iridescent specular sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2px] rounded-full mix-blend-screen"
          style={{
            background: sheenBackground,
            transform: "translateZ(12px)",
          }}
        />

        {/* Layer 3: Floating radial slice icons with real parallax elevation */}
        <div
          className="preserve-3d absolute inset-0"
          style={{ transform: "translateZ(24px)" }}
        >
          {slices.map((slice, idx) => {
            const angle = (idx / sliceCount) * Math.PI * 2 - Math.PI / 2;
            const x = size / 2 + Math.cos(angle) * ringRadius;
            const y = size / 2 + Math.sin(angle) * ringRadius;
            const safeIcon = safeImageUrl(slice.icon);
            return (
              <motion.button
                key={`${slice.label}-${idx}`}
                type="button"
                title={slice.label}
                aria-label={slice.label}
                onMouseEnter={() => setHoveredLabel(slice.label)}
                onMouseLeave={() => setHoveredLabel(null)}
                whileHover={{ scale: 1.24, zIndex: 10 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                style={{
                  position: "absolute",
                  left: x - iconSize / 2,
                  top: y - iconSize / 2,
                  width: iconSize,
                  height: iconSize,
                }}
                className="overflow-hidden rounded-[9px] border border-white/25 bg-[#121521]/90 shadow-[0_6px_16px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
              >
                {safeIcon ? (
                  <img
                    src={safeIcon}
                    alt={slice.label}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center bg-gradient-to-br from-slate-600/80 to-slate-900 text-[10px] font-bold tracking-wide text-white/95">
                    {labelToMonogram(slice.label)}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Layer 4: Highest floating center hub */}
        {showCenter && (
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#090b12]/76 px-2 text-center font-semibold leading-[1.15] text-white/95 shadow-[0_10px_28px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl"
            style={{
              width: hubSize,
              height: hubSize,
              fontSize: Math.max(8.5, Math.round(size * 0.044)),
              transform: "translateZ(34px)",
            }}
          >
            <span className="line-clamp-2 break-words">{hoveredLabel || wheel.app}</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
