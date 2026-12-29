import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Download,
  Layers,
  Radio,
  Sparkles,
  Upload,
} from "lucide-react";
import type { ReleaseManifest, WheelItem } from "../data/catalog";
import { isPlaceholderUrl, safeHttpsUrl } from "../data/catalog";
import { InteractivePlayground } from "./InteractivePlayground";
import { WheelDisc3D } from "./WheelDisc3D";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

gsap.registerPlugin(ScrollTrigger);

interface LandingPageProps {
  wheels: WheelItem[];
  manifest: ReleaseManifest;
  onOpenStore: () => void;
  onDownload: () => void;
}

const QUARANTINE_CMD = "xattr -dr com.apple.quarantine /Applications/Wheel.app";

const FEATURE_STEPS = [
  {
    num: "01",
    label: "Context-Aware",
    title: "One trigger. Different rings for every app.",
    body: "Hold Option in Brave for tab commands, switch to VS Code for instant dev actions, or jump into Notes and Finder—Wheel adapts automatically to whatever app is active.",
    icon: Layers,
    wheelSlug: "avengers-reactor",
  },
  {
    num: "02",
    label: "Self-Contained",
    title: "Share animated GIF wheels in a single file.",
    body: "Every .wheel.json bundle packs its custom icons and animated backdrop right inside. Drop any file onto the Wheel Store to preview it live or click wheel://import to install.",
    icon: Sparkles,
    wheelSlug: "anime-sakura",
  },
  {
    num: "03",
    label: "Live Control",
    title: "Switch OBS scenes silently from anywhere.",
    body: "Connect once over local WebSocket v5. Fetch all scenes in one click, drag them onto your ring, and flip cameras or start recording with zero focus stealing and zero toasts.",
    icon: Radio,
    wheelSlug: "obs-live-studio",
  },
];

export function LandingPage({
  wheels,
  manifest,
  onOpenStore,
  onDownload,
}: LandingPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeFeature, setActiveFeature] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedSha, setCopiedSha] = useState(false);

  const arcWheels = wheels.slice(0, 5);
  const teaserWheels = wheels.slice(0, 4);
  const currentFeatureWheel =
    wheels.find((w) => w.slug === FEATURE_STEPS[activeFeature]?.wheelSlug) ||
    wheels[0];

  const validDownloadUrl =
    !isPlaceholderUrl(manifest.downloadUrl) ? safeHttpsUrl(manifest.downloadUrl) : "";

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Chapter 1: Rising backlit Wheel horizon rotates and recedes smoothly on scroll
        gsap.to(".hero-wheel-arc", {
          rotate: 42,
          scale: 0.72,
          y: -140,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });

        gsap.to(".hero-copy", {
          y: -90,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "75% top",
            scrub: 0.6,
          },
        });

        // Floating glass shards parallax depth (Quantum-inspired)
        gsap.utils.toArray<HTMLElement>(".hero-shard").forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 === 0 ? -130 : -70,
            rotate: i % 2 === 0 ? 18 : -16,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-section",
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        });

        // Chapter 2: PortalGL-inspired 5-disc floating arc scrubbed choreography
        gsap.fromTo(
          ".arc-disc-item",
          {
            y: (i: number) => [90, 36, -12, 36, 90][i] ?? 40,
            rotateZ: (i: number) => [-14, -7, 0, 7, 14][i] ?? 0,
            scale: (i: number) => [0.84, 0.94, 1.06, 0.94, 0.84][i] ?? 0.9,
          },
          {
            y: (i: number) => [-30, -50, -76, -50, -30][i] ?? -40,
            rotateZ: (i: number) => [6, 3, 0, -3, -6][i] ?? 0,
            scale: (i: number) => [0.95, 1.0, 1.12, 1.0, 0.95][i] ?? 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".arc-section",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );

        // Chapter 4: Activate sticky showcase step index as each narrative block enters
        gsap.utils.toArray<HTMLElement>(".feature-step-card").forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top center+=60",
            end: "bottom center-=40",
            onEnter: () => setActiveFeature(idx),
            onEnterBack: () => setActiveFeature(idx),
          });
        });

        // Chapter 5: Horizontal store teaser fan-out
        gsap.fromTo(
          ".teaser-disc",
          { y: 60, opacity: 0.25, rotateY: -22 },
          {
            y: 0,
            opacity: 1,
            rotateY: 0,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".teaser-section",
              start: "top 80%",
              end: "center 55%",
              scrub: 0.8,
            },
          },
        );
      });
    }, rootRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
      ctx.revert();
    };
  }, [wheels.length]);

  async function copyText(text: string, which: "cmd" | "sha") {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "cmd") {
        setCopiedCmd(true);
        setTimeout(() => setCopiedCmd(false), 1800);
      } else {
        setCopiedSha(true);
        setTimeout(() => setCopiedSha(false), 1800);
      }
    } catch {
      // Clipboard may be restricted
    }
  }

  return (
    <div ref={rootRef} className="relative overflow-x-clip">
      {/* Global subtle dark film grain overlay */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-30 opacity-60"
      />

      {/* ================================================================ */}
      {/* CHAPTER 1: Rising Backlit Wheel Horizon Hero (Axrina + Quantum)  */}
      {/* ================================================================ */}
      <section className="hero-section crosshair-grid-dark relative flex min-h-[104vh] flex-col items-center justify-start overflow-hidden px-6 pt-32 pb-28 sm:pt-40">
        {/* Atmospheric violet-cyan horizon glow */}
        <div
          aria-hidden="true"
          className="horizon-glow pointer-events-none absolute inset-x-0 bottom-0 h-[78vh]"
        />

        {/* Floating depth-blurred 3D glass shards */}
        <div
          aria-hidden="true"
          className="hero-shard animate-float-slow pointer-events-none absolute left-[8%] top-[26%] hidden h-16 w-16 rotate-12 rounded-2xl border border-violet-300/25 bg-gradient-to-br from-violet-400/20 to-indigo-950/60 shadow-[0_18px_50px_rgba(124,58,237,0.35)] backdrop-blur-md md:block"
        />
        <div
          aria-hidden="true"
          className="hero-shard animate-float-slow pointer-events-none absolute right-[10%] top-[22%] hidden h-12 w-12 -rotate-12 rounded-full border border-sky-300/30 bg-gradient-to-br from-sky-400/25 to-slate-950/60 shadow-[0_16px_42px_rgba(56,189,248,0.32)] backdrop-blur-md md:block"
          style={{ animationDelay: "1.6s" }}
        />
        <div
          aria-hidden="true"
          className="hero-shard animate-float-slow pointer-events-none absolute left-[18%] bottom-[22%] hidden h-20 w-20 -rotate-6 rounded-3xl border border-white/15 bg-white/[0.04] shadow-2xl backdrop-blur-lg lg:block"
          style={{ animationDelay: "0.9s" }}
        />
        <div
          aria-hidden="true"
          className="hero-shard animate-float-slow pointer-events-none absolute right-[16%] bottom-[26%] hidden h-14 w-14 rotate-45 rounded-xl border border-fuchsia-300/20 bg-gradient-to-br from-fuchsia-500/20 to-black/60 backdrop-blur-md lg:block"
          style={{ animationDelay: "2.3s" }}
        />

        {/* Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="hero-copy relative z-10 flex max-w-3xl flex-col items-center text-center"
        >
          <Badge variant="signal" className="mb-6 px-3.5 py-1 text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
            New &middot; v{manifest.version} with OBS &amp; wheel://import
          </Badge>

          <h1 className="font-display text-[clamp(44px,7.6vw,84px)] font-bold leading-[0.98] tracking-[-0.038em] text-white">
            Every action at your cursor.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            A fast, native radial launcher for macOS. Switch apps, trigger per-app shortcuts, paste clipboard history, control OBS Studio, and import animated wheels in a single flick.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button variant="primary" size="lg" onClick={onDownload}>
              <Download className="h-4 w-4" />
              Download for macOS
            </Button>
            <Button variant="glass" size="lg" onClick={onOpenStore}>
              Browse 3D Store
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
            macOS {manifest.minMacOs ?? "14.0"}+ &middot; Apple Silicon &middot; Zero Telemetry
          </p>
        </motion.div>

        {/* Giant Rising Curved Wheel Horizon (replaces the planet in Axrina & Quantum) */}
        <div
          aria-hidden="true"
          className="hero-wheel-arc pointer-events-none absolute left-1/2 top-[56vh] h-[1120px] w-[1120px] -translate-x-1/2 rounded-full sm:top-[52vh] sm:h-[1360px] sm:w-[1360px]"
        >
          {/* Outer glowing backlit corona */}
          <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_50%_6%,rgba(216,180,254,0.65),rgba(124,58,237,0.34)_24%,rgba(56,189,248,0.12)_42%,transparent_66%)] blur-2xl" />

          {/* Solid dark wheel body with crisp metallic rim */}
          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-violet-200/65 bg-[radial-gradient(circle_at_50%_0%,#2a1855_0%,#0b0a17_38%,#05060b_75%)] shadow-[inset_0_4px_48px_rgba(196,181,253,0.45),0_-16px_120px_rgba(124,58,237,0.52)]">
            {/* Etched radial dial ticks around the giant wheel horizon */}
            <div
              className="absolute inset-4 rounded-full opacity-45"
              style={{
                background:
                  "repeating-conic-gradient(from -90deg, rgba(255,255,255,0.75) 0deg 0.45deg, transparent 0.45deg 15deg)",
                maskImage:
                  "radial-gradient(circle, transparent 86%, black 88%, black 98%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(circle, transparent 86%, black 88%, black 98%, transparent 100%)",
              }}
            />
            {/* Secondary inner concentric ring */}
            <div className="absolute inset-[14%] rounded-full border border-white/12 shadow-[inset_0_1px_24px_rgba(56,189,248,0.18)]" />
            {/* Glowing slice markers */}
            <div className="absolute inset-[18%] rounded-full border border-dashed border-violet-300/20" />
          </div>
        </div>

        {/* Scroll Cue Pill */}
        <a
          href="#arc-showcase"
          className="relative z-10 mt-auto inline-flex items-center gap-2 rounded-full border border-white/16 bg-black/50 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-xl transition hover:border-white/30 hover:text-white"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 2: 5-Disc Floating Arc (PortalGL inspired)               */}
      {/* ================================================================ */}
      <section
        id="arc-showcase"
        className="arc-section relative overflow-hidden bg-[#07080d] px-6 py-28 sm:py-36"
      >
        <div className="mx-auto max-w-6xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-violet-300/80">
            01 &middot; The Arc
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Every workflow gets its own glass ring.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
            Hover any disc below to tilt it in 3D space—or keep scrolling to watch the rings lock smoothly to the viewport.
          </p>
        </div>

        {/* 5 Real Animated Wheel Discs Arranged Along an Arc */}
        <div className="mx-auto mt-16 flex max-w-[1340px] flex-wrap items-center justify-center gap-8 lg:flex-nowrap lg:justify-between lg:gap-4">
          {arcWheels.map((wheel, idx) => (
            <div key={wheel.slug} className="arc-disc-item flex flex-col items-center gap-3">
              <WheelDisc3D
                wheel={wheel}
                size={idx === 2 ? 236 : idx === 1 || idx === 3 ? 202 : 176}
                maxTilt={20}
                onSelect={onOpenStore}
              />
              <span className="font-mono text-[11px] font-medium tracking-wide text-white/60">
                {wheel.title}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 3: Crisp Light Studio Wipe + Interactive Playground      */}
      {/* ================================================================ */}
      <section className="crosshair-grid-light relative bg-[#ebebea] px-6 py-28 text-[#0c0d14] sm:py-36">
        <div className="mx-auto max-w-6xl">
          <InteractivePlayground />
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 4: Deep-Space Sticky Morph Showcase (colorcoordinates)   */}
      {/* ================================================================ */}
      <section className="crosshair-grid-dark relative bg-[#07080d] px-6 py-28 sm:py-36">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Narrative Scroll Cards */}
          <div className="space-y-12 lg:col-span-6 lg:space-y-44 lg:py-24">
            {FEATURE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeFeature === idx;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveFeature(idx)}
                  className={`feature-step-card cursor-pointer rounded-3xl border p-7 transition-all duration-300 ${
                    isActive
                      ? "border-violet-400/45 bg-white/[0.06] shadow-[0_24px_60px_rgba(124,58,237,0.18)]"
                      : "border-white/10 bg-white/[0.02] opacity-65 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-widest text-violet-300">
                      {step.num} &middot; {step.label}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-[15px]">
                    {step.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Morphing 3D Wheel */}
          <div className="flex flex-col items-center justify-center lg:sticky lg:top-28 lg:col-span-6 lg:min-h-[520px]">
            {currentFeatureWheel && (
              <motion.div
                key={currentFeatureWheel.slug}
                initial={{ opacity: 0, scale: 0.9, rotateZ: -12 }}
                animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="flex flex-col items-center gap-6"
              >
                <WheelDisc3D wheel={currentFeatureWheel} size={300} maxTilt={18} />
                <div className="inline-flex items-center gap-3 rounded-full border border-white/14 bg-white/[0.05] px-4 py-2 text-xs text-white/80 backdrop-blur-xl">
                  <span className="font-mono text-violet-300">
                    {FEATURE_STEPS[activeFeature].num}
                  </span>
                  <span>{currentFeatureWheel.title}</span>
                  <span className="text-white/35">&middot;</span>
                  <span className="text-white/60">{currentFeatureWheel.app}</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 5: 3D Store Teaser Strip                                 */}
      {/* ================================================================ */}
      <section className="teaser-section relative overflow-hidden border-t border-white/10 bg-[#090b12] px-6 py-28 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(56,189,248,0.16),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-300/80">
                02 &middot; Wheel Store
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                3D themed discs, ready to drop in.
              </h2>
            </div>
            <Button variant="signal" size="lg" onClick={onOpenStore}>
              <Upload className="h-4 w-4" />
              Open Store &amp; Upload
            </Button>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teaserWheels.map((wheel) => (
              <div
                key={wheel.slug}
                onClick={onOpenStore}
                className="teaser-disc group flex cursor-pointer flex-col items-center rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-8 transition hover:border-white/25 hover:bg-white/[0.06]"
              >
                <WheelDisc3D wheel={wheel} size={184} maxTilt={20} />
                <div className="mt-6 text-center">
                  <div className="font-display text-base font-bold text-white">
                    {wheel.title}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-white/55">
                    {wheel.tag} &middot; {wheel.sizeKb} KB
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 6: Download, Gatekeeper Note & Horizon Footer            */}
      {/* ================================================================ */}
      <section
        id="download"
        className="relative overflow-hidden border-t border-white/10 bg-[#07080d] px-6 pt-24 pb-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_70%_80%_at_50%_100%,rgba(124,58,237,0.34),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-4xl rounded-3xl border border-white/15 bg-white/[0.045] p-8 shadow-[0_32px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-11">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Badge variant="cyan">
                v{manifest.version} &middot; macOS {manifest.minMacOs ?? "14.0"}+
              </Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready for your cursor?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65">
                {manifest.notes || "Download the drag-to-Applications DMG and launch Wheel from your menu bar."}
              </p>
            </div>
            {validDownloadUrl ? (
              <a href={validDownloadUrl} className="inline-flex">
                <Button variant="primary" size="lg">
                  <Download className="h-4 w-4" />
                  Download v{manifest.version}
                </Button>
              </a>
            ) : (
              <Button variant="primary" size="lg" onClick={onDownload}>
                <Download className="h-4 w-4" />
                Download .dmg
              </Button>
            )}
          </div>

          <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
            <p className="text-xs leading-relaxed text-white/60">
              First launch note: public builds are ad-hoc signed rather than notarized with a paid Apple Developer ID. Right-click <strong>Wheel.app</strong> in Applications and choose <strong>Open</strong>, or run this one-time command:
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/45 px-4 py-3">
              <code className="break-all font-mono text-xs text-sky-200">
                {QUARANTINE_CMD}
              </code>
              <Button
                variant="glass"
                size="sm"
                onClick={() => copyText(QUARANTINE_CMD, "cmd")}
              >
                {copiedCmd ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedCmd ? "Copied" : "Copy"}
              </Button>
            </div>

            {manifest.sha256 && /^[a-f0-9]{64}$/i.test(manifest.sha256) && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/55">
                <span className="font-mono uppercase tracking-wider">SHA-256:</span>
                <code className="break-all font-mono text-[11px] text-white/80">
                  {manifest.sha256}
                </code>
                <button
                  type="button"
                  onClick={() => copyText(manifest.sha256!, "sha")}
                  className="inline-flex items-center gap-1 rounded-full border border-white/12 px-2.5 py-0.5 text-[11px] text-white/75 hover:bg-white/10 cursor-pointer"
                >
                  {copiedSha ? "Copied" : "Copy"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="relative mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 border-t border-white/10 pt-8 text-xs text-white/55 sm:grid-cols-3 sm:items-center">
          <div className="font-display text-sm font-bold text-white">Wheel</div>
          <div className="flex flex-wrap gap-5 sm:justify-center">
            <button type="button" onClick={onOpenStore} className="transition hover:text-white cursor-pointer">
              Wheel Store
            </button>
            <a href="./latest.json" className="transition hover:text-white">
              latest.json
            </a>
            <a href="./catalog.json" className="transition hover:text-white">
              catalog.json
            </a>
          </div>
          <div className="font-mono text-[11px] sm:text-right">
            v{manifest.version} &middot; Built for macOS
          </div>
        </footer>
      </section>
    </div>
  );
}
