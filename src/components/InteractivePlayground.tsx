import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ClipboardList,
  Lock,
  Radio,
  Search,
  Sparkles,
  Terminal,
  Volume2,
  type LucideIcon,
} from "lucide-react";

interface DemoSlice {
  id: string;
  label: string;
  detail: string;
  shortcut: string;
  icon: LucideIcon;
  tint: string;
}

const DEMO_SLICES: DemoSlice[] = [
  {
    id: "screenshot",
    label: "Screenshot",
    detail: "Interactive area capture",
    shortcut: "Option + S",
    icon: Camera,
    tint: "from-sky-400 to-blue-600",
  },
  {
    id: "clipboard",
    label: "Clipboard",
    detail: "Open live history ring",
    shortcut: "Option + V",
    icon: ClipboardList,
    tint: "from-violet-400 to-indigo-600",
  },
  {
    id: "obs",
    label: "OBS Scene",
    detail: "Switch to Main Camera silently",
    shortcut: "OBS WS",
    icon: Radio,
    tint: "from-rose-400 to-red-600",
  },
  {
    id: "terminal",
    label: "Terminal",
    detail: "Focus or launch shell",
    shortcut: "App",
    icon: Terminal,
    tint: "from-emerald-400 to-teal-600",
  },
  {
    id: "volume",
    label: "Volume",
    detail: "Live rotary gain slider",
    shortcut: "System",
    icon: Volume2,
    tint: "from-amber-400 to-orange-600",
  },
  {
    id: "search",
    label: "Quick Find",
    detail: "Jump to any command",
    shortcut: "Cmd + K",
    icon: Search,
    tint: "from-fuchsia-400 to-purple-600",
  },
  {
    id: "lock",
    label: "Lock Mac",
    detail: "Instant screen lock",
    shortcut: "Ctrl + Cmd + Q",
    icon: Lock,
    tint: "from-slate-300 to-slate-600",
  },
  {
    id: "macro",
    label: "Workspace",
    detail: "Open 4 apps in sequence",
    shortcut: "Sequence",
    icon: Sparkles,
    tint: "from-cyan-400 to-indigo-600",
  },
];

export function InteractivePlayground() {
  const [active, setActive] = useState<DemoSlice>(DEMO_SLICES[0]);
  const [fired, setFired] = useState<string | null>(null);

  const ringSize = 316;
  const radius = 108;

  function triggerSlice(slice: DemoSlice) {
    setActive(slice);
    setFired(`${slice.label} triggered`);
    setTimeout(() => {
      setFired((curr) => (curr === `${slice.label} triggered` ? null : curr));
    }, 1500);
  }

  return (
    <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between">
      {/* Left interactive Wheel */}
      <div className="relative flex items-center justify-center">
        {/* Outer PortalGL-style hairline frame with corner reticles */}
        <div className="relative grid h-[370px] w-[370px] place-items-center rounded-full border border-black/15 bg-white/55 shadow-[0_24px_80px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:h-[400px] sm:w-[400px]">
          <span
            aria-hidden="true"
            className="absolute -top-3 rounded-full border border-black/15 bg-white px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-black/70"
          >
            Live Browser Preview
          </span>

          {/* Inner Dark Glass Wheel */}
          <div
            className="relative rounded-full border border-white/25 bg-[radial-gradient(circle_at_30%_25%,#1b2032,#070912_74%)] shadow-[0_26px_70px_rgba(12,16,30,0.45),inset_0_1px_0_rgba(255,255,255,0.4)]"
            style={{ width: ringSize, height: ringSize }}
          >
            {/* Subtle highlight wedge */}
            {DEMO_SLICES.map((slice, idx) => {
              const angleDeg = (idx / DEMO_SLICES.length) * 360 - 90;
              const angleRad = (angleDeg * Math.PI) / 180;
              const x = ringSize / 2 + Math.cos(angleRad) * radius;
              const y = ringSize / 2 + Math.sin(angleRad) * radius;
              const isSelected = active.id === slice.id;
              const Icon = slice.icon;

              return (
                <motion.button
                  key={slice.id}
                  type="button"
                  onMouseEnter={() => setActive(slice)}
                  onFocus={() => setActive(slice)}
                  onClick={() => triggerSlice(slice)}
                  whileHover={{ scale: 1.18 }}
                  whileTap={{ scale: 0.94 }}
                  animate={{ scale: isSelected ? 1.12 : 1 }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  style={{
                    position: "absolute",
                    left: x - 26,
                    top: y - 26,
                  }}
                  aria-label={slice.label}
                  className={`grid h-[52px] w-[52px] place-items-center rounded-[14px] border text-white shadow-lg transition-shadow cursor-pointer ${
                    isSelected
                      ? `border-white/60 bg-gradient-to-br ${slice.tint} shadow-[0_10px_28px_rgba(124,58,237,0.45)]`
                      : "border-white/15 bg-white/[0.08] hover:border-white/35"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </motion.button>
              );
            })}

            {/* Center Hub */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/25 bg-[#090b13]/85 px-2 text-center shadow-[0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              <AnimatePresence mode="wait">
                <motion.span
                  key={active.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.16 }}
                  className="text-xs font-semibold leading-tight text-white"
                >
                  {active.label}
                </motion.span>
              </AnimatePresence>
              <span className="mt-1 font-mono text-[9px] text-white/55">
                {active.shortcut}
              </span>
            </div>
          </div>

          {/* Click feedback toast */}
          <AnimatePresence>
            {fired && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.94 }}
                className="absolute -bottom-4 rounded-full bg-[#0b0e18] px-4 py-1.5 font-mono text-[11px] font-medium text-white shadow-xl"
              >
                {fired}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right synchronized readout card (colorcoordinates.xyz style coupling) */}
      <div className="w-full max-w-md space-y-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-black/50">
          Interactive Demo
        </p>
        <h3 className="font-serif text-4xl leading-[1.05] text-[#0c0d14] sm:text-5xl">
          Hover the ring. <em className="italic">Flick</em> to launch.
        </h3>
        <p className="text-[15px] leading-relaxed text-black/65">
          Every wheel pops open under your cursor in under 100 ms. Move across the preview slices to see how the hub updates in real time—or click any tile to trigger it.
        </p>

        <div className="rounded-2xl border border-black/12 bg-white/80 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.06)] backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${active.tint} text-white shadow-md`}
              >
                <active.icon className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-base font-bold text-[#0c0d14]">
                  {active.label}
                </div>
                <div className="text-xs text-black/60">{active.detail}</div>
              </div>
            </div>
            <span className="rounded-full border border-black/12 bg-black/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-black/75">
              {active.shortcut}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
