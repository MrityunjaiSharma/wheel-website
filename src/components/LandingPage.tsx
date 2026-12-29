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
import { WheelDisc3D, WheelIconContent } from "./WheelDisc3D";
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
    label: "Real Animated GIFs",
    title: "Your wheels, your artwork, animated live.",
    body: "Drop any animated GIF backdrop and custom animated GIF icon tiles directly into a wheel. Rounded, beveled, and razor-sharp over any wallpaper.",
    icon: Sparkles,
    wheelSlug: "brave-anime-sparks",
  },
  {
    num: "02",
    label: "Context-Aware",
    title: "One trigger. Different rings for every app.",
    body: "Hold Option in Brave for tabs and YouTube/Kick launchers, switch to VS Code for plasma-styled dev commands, or jump into Notes and Finder automatically.",
    icon: Layers,
    wheelSlug: "avengers-reactor",
  },
  {
    num: "03",
    label: "Live Control",
    title: "Switch OBS scenes silently from anywhere.",
    body: "Connect once over local WebSocket v5. Fetch all scenes in one click, drag them onto your ring, and flip cameras or record with zero focus stealing.",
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

  const heroWheel = wheels[0] ?? null;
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
        // Chapter 1: Giant rising Brave Browser planet-wheel rotates smoothly on scroll
        // while orbiting icon tiles counter-rotate so they always stay upright!
        const planetTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom+=40% top",
            scrub: 0.9,
          },
        });
        planetTl.to(
          ".hero-planet-rotor",
          { rotate: 140, ease: "none" },
          0,
        );
        planetTl.to(
          ".hero-planet-icon",
          { rotate: -140, ease: "none" },
          0,
        );
        planetTl.to(
          ".hero-planet-art",
          { rotate: 52, scale: 1.08, ease: "none" },
          0,
        );
        planetTl.to(
          ".hero-planet-wrap",
          { y: -48, scale: 0.96, ease: "none" },
          0,
        );

        // Chapter 2: PortalGL-style 5-disc floating arc scrubbed to scroll
        gsap.fromTo(
          ".arc-disc-item",
          {
            y: (i: number) => [64, 24, -14, 24, 64][i] ?? 24,
            rotateZ: (i: number) => [-10, -5, 0, 5, 10][i] ?? 0,
            scale: (i: number) => [0.9, 0.96, 1.05, 0.96, 0.9][i] ?? 0.94,
          },
          {
            y: (i: number) => [-18, -32, -52, -32, -18][i] ?? -24,
            rotateZ: (i: number) => [4, 2, 0, -2, -4][i] ?? 0,
            scale: (i: number) => [0.96, 1.0, 1.08, 1.0, 0.96][i] ?? 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".arc-section",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );

        // Chapter 4: Active sticky showcase step
        gsap.utils.toArray<HTMLElement>(".feature-step-card").forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top center+=60",
            end: "bottom center-=40",
            onEnter: () => setActiveFeature(idx),
            onEnterBack: () => setActiveFeature(idx),
          });
        });
      });
    }, rootRef);

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(t);
      mm.revert();
      ctx.revert();
    };
  }, [wheels.length]);

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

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
      {/* Global fine tactile grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-30 opacity-75"
      />

      {/* ================================================================ */}
      {/* CHAPTER 1: Rising Brave Browser Planet-Wheel Hero                */}
      {/* ================================================================ */}
      <section className="hero-section ambient-dots relative flex min-h-[100svh] flex-col items-center justify-start overflow-hidden px-6 pt-24 pb-10 sm:pt-28">
        {/* Multi-layered rich ambient artwork bloom behind the planet-wheel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src="./assets/user/goku-sparks.gif"
            alt=""
            className="absolute left-1/2 top-[76%] h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover opacity-32 blur-[120px] saturate-150"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_68%_at_50%_82%,rgba(232,72,165,0.28),rgba(124,58,237,0.22)_34%,rgba(8,9,16,0.94)_74%)]" />
        </div>

        {/* Hero Copy sitting cleanly above the rising planet-wheel horizon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex max-w-3xl flex-col items-center text-center"
        >
          <Badge
            variant="signal"
            className="mb-5 px-3.5 py-1 text-xs shadow-[0_0_24px_rgba(232,72,165,0.34)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
            v{manifest.version} &middot; Animated GIF Wheels &amp; OBS Studio
          </Badge>

          <h1 className="font-display text-[clamp(44px,6.8vw,78px)] font-bold leading-[1.0] tracking-[-0.03em] text-white drop-shadow-[0_6px_32px_rgba(0,0,0,0.65)]">
            Every action at your cursor.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            A fast, native radial launcher for macOS. Wrap any app in real animated GIF artwork, custom icon tiles, clipboard history, and silent OBS scene control.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button variant="primary" size="lg" onClick={onDownload}>
              <Download className="h-4 w-4" />
              Download for macOS
            </Button>
            <Button variant="glass" size="lg" onClick={onOpenStore}>
              Browse 3D Store
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("arc-showcase")}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/18 bg-black/45 px-4 py-1.5 text-xs font-medium text-white/85 shadow-lg backdrop-blur-xl transition hover:border-white/35 hover:bg-black/65 cursor-pointer"
          >
            <span>Scroll to rotate</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </button>
        </motion.div>

        {/* Massive Rising Brave Browser Planet-Wheel (Axrina / Quantum silhouette + real animated GIF!) */}
        <div
          aria-hidden="true"
          className="hero-planet-wrap pointer-events-none absolute left-1/2 top-[60vh] z-10 h-[860px] w-[860px] -translate-x-1/2 sm:top-[58vh] sm:h-[1060px] sm:w-[1060px] lg:top-[56vh] lg:h-[1200px] lg:w-[1200px]"
        >
          {/* Outer atmospheric glowing corona hugging the planet horizon */}
          <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle_at_50%_10%,rgba(244,114,182,0.72),rgba(168,85,247,0.52)_22%,rgba(56,189,248,0.28)_40%,transparent_66%)] blur-2xl" />

          {/* Spherical Beveled Planet-Wheel Body */}
          <div className="relative h-full w-full overflow-hidden rounded-full border-[2.5px] border-fuchsia-200/75 bg-[#090a14] shadow-[0_-24px_120px_rgba(232,72,165,0.48),inset_0_8px_48px_rgba(255,255,255,0.38),inset_0_0_90px_rgba(124,58,237,0.52)]">
            {/* Rotating Real Brave Browser Animated GIF Artwork */}
            <img
              src="./assets/user/goku-sparks.gif"
              alt=""
              className="hero-planet-art h-full w-full scale-105 object-cover opacity-95 will-change-transform"
            />

            {/* Spherical 3D glass rim lighting & atmospheric terminator shadow */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 4%, rgba(255,255,255,0.34) 0%, rgba(244,114,182,0.16) 18%, rgba(8,9,18,0.18) 54%, rgba(4,5,12,0.88) 88%), radial-gradient(circle at 50% 50%, transparent 56%, rgba(4,5,14,0.68) 100%)",
                boxShadow:
                  "inset 0 6px 26px rgba(255,255,255,0.52), inset 0 -40px 100px rgba(0,0,0,0.82)",
              }}
            />

            {/* Subtle etched radial dial marks */}
            <div
              className="hero-planet-rotor absolute inset-3 rounded-full opacity-40 will-change-transform"
              style={{
                background:
                  "repeating-conic-gradient(from -90deg, rgba(255,255,255,0.75) 0deg 0.45deg, transparent 0.45deg 15deg)",
                maskImage:
                  "radial-gradient(circle, transparent 84%, black 86%, black 98%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(circle, transparent 84%, black 86%, black 98%, transparent 100%)",
              }}
            />
          </div>

          {/* Orbiting Brave Browser Slice Icon Tiles (rotate around the planet on scroll & stay upright!) */}
          <div className="hero-planet-rotor pointer-events-auto absolute inset-0 will-change-transform">
            {(heroWheel?.previewSlices ?? []).map((slice, idx, arr) => {
              const count = Math.max(1, arr.length);
              // Distribute evenly around the full ring (starting straight at 12 o'clock)
              const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
              const radiusPct = 38.5;
              const leftPct = 50 + Math.cos(angle) * radiusPct;
              const topPct = 50 + Math.sin(angle) * radiusPct;
              return (
                <div
                  key={`${slice.label}-${idx}`}
                  title={slice.label}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="hero-planet-icon h-14 w-14 overflow-hidden rounded-[26%] border border-white/45 bg-[#121520]/88 shadow-[0_14px_34px_rgba(0,0,0,0.68),0_0_24px_rgba(232,72,165,0.34),inset_0_1.5px_0_rgba(255,255,255,0.5)] backdrop-blur-md will-change-transform sm:h-[72px] sm:w-[72px]">
                    <WheelIconContent
                      icon={slice.icon}
                      label={slice.label}
                      iconSize={72}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom fade blending the rising planet smoothly into Chapter 2 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#080910] via-[#080910]/65 to-transparent"
        />
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 2: 5-Disc Floating Arc with Real Artwork Glows           */}
      {/* ================================================================ */}
      <section
        id="arc-showcase"
        className="arc-section relative overflow-hidden border-t border-white/10 px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-6xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-fuchsia-300/90">
            01 &middot; The Arc
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Handcrafted rings with real depth.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
            Tilt any corner to catch the glass specular glare. Every card carries its own animated GIF or high-contrast illustration straight into Wheel.
          </p>
        </div>

        <div className="mx-auto mt-16 flex max-w-[1380px] flex-wrap items-center justify-center gap-7 xl:flex-nowrap xl:justify-center xl:gap-8">
          {arcWheels.map((wheel, idx) => (
            <div key={wheel.slug} className="arc-disc-item flex shrink-0 flex-col items-center gap-3.5">
              <WheelDisc3D
                wheel={wheel}
                size={idx === 2 ? 228 : idx === 1 || idx === 3 ? 196 : 168}
                maxTilt={22}
                onSelect={onOpenStore}
              />
              <div className="text-center">
                <div className="text-xs font-semibold text-white/90">{wheel.title}</div>
                <div className="font-mono text-[10px] text-white/50">{wheel.app}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 3: Warm Textured Studio Paper Playground                 */}
      {/* ================================================================ */}
      <section className="studio-paper relative px-6 py-28 text-[#101218] sm:py-36">
        <div className="mx-auto max-w-6xl">
          <InteractivePlayground wheels={wheels} />
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 4: Textured Sticky Showcase                              */}
      {/* ================================================================ */}
      <section className="ambient-dots relative px-6 py-28 sm:py-36">
        {/* Ambient glow tinted dynamically by active feature wheel */}
        {currentFeatureWheel && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden transition-all duration-700"
          >
            <img
              src={currentFeatureWheel.bg.startsWith("./") ? currentFeatureWheel.bg : `./${currentFeatureWheel.bg}`}
              alt=""
              className="absolute right-[8%] top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full object-cover opacity-18 blur-[120px] saturate-150"
            />
          </div>
        )}

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6 lg:space-y-36 lg:py-16">
            {FEATURE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeFeature === idx;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveFeature(idx)}
                  className={`feature-step-card cursor-pointer rounded-3xl p-7 transition-all duration-300 ${
                    isActive
                      ? "glass-panel scale-[1.01] opacity-100"
                      : "border border-white/8 bg-white/[0.025] opacity-65 hover:opacity-95"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-widest text-fuchsia-300">
                      {step.num} &middot; {step.label}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/16 bg-white/[0.08] text-white shadow-inner">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/68 sm:text-[15px]">
                    {step.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col items-center justify-center lg:sticky lg:top-28 lg:col-span-6 lg:min-h-[520px]">
            {currentFeatureWheel && (
              <motion.div
                key={currentFeatureWheel.slug}
                initial={{ opacity: 0.35, scale: 0.9, rotateZ: -10 }}
                animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="flex flex-col items-center gap-6"
              >
                <WheelDisc3D wheel={currentFeatureWheel} size={318} maxTilt={20} />
                <div className="glass-panel inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-xs text-white/90">
                  <span className="font-mono font-semibold text-fuchsia-300">
                    {FEATURE_STEPS[activeFeature].num}
                  </span>
                  <span className="font-semibold">{currentFeatureWheel.title}</span>
                  <span className="text-white/35">&middot;</span>
                  <span className="text-white/65">{currentFeatureWheel.app}</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 5: Store Teaser with Dynamic Artwork Color Bleed         */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden border-t border-white/10 px-6 py-24 sm:py-32">
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-300/90">
                02 &middot; Wheel Store
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Pick a world. Drop it on your Mac.
              </h2>
            </div>
            <Button variant="signal" size="lg" onClick={onOpenStore}>
              <Upload className="h-4 w-4" />
              Open Store &amp; Upload
            </Button>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {teaserWheels.map((wheel) => {
              const bgUrl = wheel.bg.startsWith("./") ? wheel.bg : `./${wheel.bg}`;
              return (
                <div
                  key={wheel.slug}
                  onClick={onOpenStore}
                  className="glass-panel group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-[28px] px-5 py-8 transition duration-300 hover:-translate-y-1.5"
                >
                  <img
                    src={bgUrl}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-22 blur-2xl saturate-150 transition duration-500 group-hover:opacity-38"
                  />
                  <div className="relative">
                    <WheelDisc3D wheel={wheel} size={184} maxTilt={22} />
                  </div>
                  <div className="relative mt-6 text-center">
                    <div className="font-display text-base font-bold text-white">
                      {wheel.title}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-white/60">
                      {wheel.bgBadge ?? "HD ART"} &middot; {wheel.sizeKb} KB
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CHAPTER 6: Download Card & Footer                                */}
      {/* ================================================================ */}
      <section
        id="download"
        className="relative overflow-hidden border-t border-white/10 px-6 pt-24 pb-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_70%_80%_at_50%_100%,rgba(168,85,247,0.34),rgba(56,189,248,0.14)_45%,transparent_72%)]"
        />

        <div className="glass-panel relative mx-auto max-w-4xl rounded-[32px] p-8 sm:p-11">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <Badge variant="cyan">
                v{manifest.version} &middot; macOS {manifest.minMacOs ?? "14.0"}+
              </Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready for your cursor?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/68">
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

          <div className="mt-8 space-y-4 border-t border-white/12 pt-6">
            <p className="text-xs leading-relaxed text-white/65">
              First launch note: public builds are ad-hoc signed rather than notarized with a paid Apple Developer ID. Right-click <strong>Wheel.app</strong> in Applications and choose <strong>Open</strong>, or run:
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/12 bg-black/45 px-4 py-3">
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
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
                <span className="font-mono uppercase tracking-wider">SHA-256:</span>
                <code className="break-all font-mono text-[11px] text-white/85">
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
