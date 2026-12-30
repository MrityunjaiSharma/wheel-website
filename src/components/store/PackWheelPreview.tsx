"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { PackManifest } from "@/lib/packs";
import { PackIcon } from "./PackIcon";

interface PackWheelPreviewProps {
  pack: PackManifest;
  size?: number;
  interactive?: boolean;
}

const EASE_WHEEL = [0.22, 1, 0.36, 1] as const;

export function PackWheelPreview({
  pack,
  size = 216,
  interactive = false,
}: PackWheelPreviewProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const slices = pack.commands.slice(0, 10);
  const radius = size * 0.34;
  const tileSize = Math.max(28, Math.round(size * 0.16));
  const hubSize = Math.round(size * 0.3);
  const active = hoveredIdx !== null ? slices[hoveredIdx] : null;

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {/* Accent ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full opacity-35 blur-2xl"
        style={{
          background: `radial-gradient(circle, ${pack.accent} 0%, transparent 70%)`,
        }}
      />

      {/* Sculpted outer glass disc */}
      <div
        className="relative h-full w-full rounded-full border bg-[radial-gradient(circle_at_30%_24%,rgba(255,255,255,0.08),rgba(8,10,15,0.95)_70%)] shadow-[0_24px_60px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.28)]"
        style={{ borderColor: `${pack.accent}66` }}
      >
        {slices.map((cmd, idx) => {
          const angle = (idx / Math.max(1, slices.length)) * Math.PI * 2 - Math.PI / 2;
          const x = size / 2 + Math.cos(angle) * radius;
          const y = size / 2 + Math.sin(angle) * radius;
          const isHov = hoveredIdx === idx;

          const tile = (
            <span
              className="grid h-full w-full place-items-center rounded-[26%] border bg-[#12151E]/92 text-white shadow-[0_8px_18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.24)] transition-all duration-[var(--dur-fast)]"
              style={{
                borderColor: isHov ? pack.accent : "rgba(255,255,255,0.16)",
                boxShadow: isHov ? `0 0 18px ${pack.accent}80` : undefined,
              }}
            >
              <PackIcon
                name={cmd.icon}
                className={size > 240 ? "h-5 w-5" : "h-3.5 w-3.5"}
              />
            </span>
          );

          if (interactive) {
            return (
              <button
                key={`${cmd.label}-${idx}`}
                type="button"
                aria-label={`${cmd.label} (${cmd.shortcut})`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                style={{
                  position: "absolute",
                  left: x - tileSize / 2,
                  top: y - tileSize / 2,
                  width: tileSize,
                  height: tileSize,
                }}
                className="transition-transform duration-[var(--dur-fast)] hover:scale-110 cursor-pointer"
              >
                {tile}
              </button>
            );
          }

          return (
            <div
              key={`${cmd.label}-${idx}`}
              style={{
                position: "absolute",
                left: x - tileSize / 2,
                top: y - tileSize / 2,
                width: tileSize,
                height: tileSize,
              }}
            >
              {tile}
            </div>
          );
        })}

        {/* Center Hub */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/20 bg-[#07080B]/92 px-1.5 text-center shadow-xl"
          style={{ width: hubSize, height: hubSize }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={active ? active.label : pack.app}
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -2 }}
              transition={{ duration: 0.14, ease: EASE_WHEEL }}
              className="line-clamp-2 font-semibold leading-tight text-white"
              style={{ fontSize: size > 240 ? 11 : 9.5 }}
            >
              {active ? active.label : pack.app.split(" ")[0]}
            </motion.span>
          </AnimatePresence>
          {active && size > 240 && (
            <span className="mt-0.5 font-mono text-[9px] text-[var(--accent-light)]">
              {active.shortcut}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
