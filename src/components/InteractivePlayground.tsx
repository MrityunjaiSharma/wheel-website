import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { WheelItem } from "../data/catalog";
import { WheelDisc3D } from "./WheelDisc3D";

interface InteractivePlaygroundProps {
  wheels: WheelItem[];
}

export function InteractivePlayground({ wheels }: InteractivePlaygroundProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = wheels[selectedIdx] ?? wheels[0];

  if (!current) return null;
  const accent = current.accent ?? [124, 58, 237];

  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between">
      {/* Left: Tactile 3D Wheel specimen floating above warm paper */}
      <div className="relative flex flex-col items-center gap-7">
        {/* Soft colored studio bounce light under the disc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 rounded-full blur-3xl transition-all duration-500"
          style={{
            background: `radial-gradient(circle, rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, 0.34), transparent 68%)`,
          }}
        />

        <motion.div
          key={current.slug}
          initial={{ opacity: 0.4, scale: 0.92, rotateZ: -10 }}
          animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 20 }}
          className="relative"
        >
          <WheelDisc3D wheel={current} size={324} maxTilt={22} />
        </motion.div>

        <div className="relative flex flex-wrap justify-center gap-2">
          {wheels.slice(0, 6).map((w, idx) => {
            const active = idx === selectedIdx;
            const thumbUrl = w.bg.startsWith("./") || w.bg.startsWith("data:") ? w.bg : `./${w.bg}`;
            return (
              <button
                key={w.slug}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`group flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "border-black/30 bg-[#11131d] text-white shadow-lg"
                    : "border-black/12 bg-white/70 text-black/75 hover:bg-white"
                }`}
              >
                <img
                  src={thumbUrl}
                  alt=""
                  className="h-6 w-6 rounded-full object-cover ring-1 ring-black/10"
                />
                <span className="max-w-[96px] truncate">{w.title.replace(" (Real GIF)", "")}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Synchronized editorial readout */}
      <div className="w-full max-w-md space-y-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-black/50">
          Try It Right Here
        </p>
        <h3 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#111218] sm:text-5xl">
          Real artwork. Real GIF icons. Zero clutter.
        </h3>
        <p className="text-[15px] leading-relaxed text-black/68">
          Switch themes below the wheel to see how custom backgrounds and animated GIF tiles snap into a clean beveled ring—then drag across any corner to feel the 3D glass tilt.
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden rounded-3xl border border-black/12 bg-white/82 p-5 shadow-[0_18px_46px_rgba(16,18,28,0.1)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-4">
              <img
                src={current.bg.startsWith("./") || current.bg.startsWith("data:") ? current.bg : `./${current.bg}`}
                alt={current.title}
                className="h-14 w-14 rounded-2xl object-cover shadow-md ring-1 ring-black/10"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-display text-base font-bold text-[#101218]">
                    {current.title}
                  </span>
                  <span className="shrink-0 rounded-full bg-black/[0.07] px-2 py-0.5 font-mono text-[10px] font-semibold text-black/70">
                    {current.bgBadge ?? "HD ART"}
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-black/60">
                  {current.app} &middot; {current.sliceCount} slices &middot; {current.sizeKb} KB
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-black/65">
              {current.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
