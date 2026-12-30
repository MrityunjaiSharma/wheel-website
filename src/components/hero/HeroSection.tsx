"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Download, Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import { detectDeviceCapability, type DeviceCapability } from "@/lib/webgl";
import { Button } from "../ui/Button";
import { EditorMockup } from "./EditorMockup";
import { WatchDemoModal } from "./WatchDemoModal";
import type { HeroScrollState } from "./HeroWheel3D";

gsap.registerPlugin(ScrollTrigger);

// Lazy-load R3F 3D scene AFTER first paint so LCP stays fast
const HeroWheel3D = dynamic(() => import("./HeroWheel3D"), {
  ssr: false,
  loading: () => null,
});

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  // Mutable ref read directly inside R3F useFrame (zero React re-renders per scroll tick)
  const scrollStateRef = useRef<HeroScrollState>({
    progress: 0,
    pointerX: 0,
    pointerY: 0,
  });

  const [capability, setCapability] = useState<DeviceCapability | null>(null);
  const [mount3D, setMount3D] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  // Detect WebGL/reduced-motion/low-power after first paint
  useEffect(() => {
    const cap = detectDeviceCapability();
    setCapability(cap);

    if (cap.supportsWebGL && !cap.prefersReducedMotion) {
      const raf = window.requestAnimationFrame(() => {
        setMount3D(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, []);

  // Wire pinned ~100vh GSAP ScrollTrigger timeline writing directly into refs/transforms
  useEffect(() => {
    if (!sectionRef.current || !capability || capability.prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=100%",
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            scrollStateRef.current.progress = self.progress;
          },
        },
      });

      // Headline & buttons fade smoothly as the editor rises over the wheel
      tl.to(
        copyRef.current,
        {
          y: -64,
          opacity: 0,
          ease: "power2.out",
          duration: 0.55,
        },
        0.1,
      );

      // Editor mockup rises directly over the glowing warm orange wheel arc into center viewport
      tl.fromTo(
        mockupRef.current,
        { y: 120, scale: 0.95, opacity: 0.92 },
        { y: -320, scale: 1, opacity: 1, ease: "power2.out", duration: 0.9 },
        0.06,
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [capability]);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (!capability || capability.prefersReducedMotion || capability.isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    scrollStateRef.current.pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    scrollStateRef.current.pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  }

  function handlePointerLeave() {
    scrollStateRef.current.pointerX = 0;
    scrollStateRef.current.pointerY = 0;
  }

  function handleFpsSample(fps: number) {
    // Write FPS straight to DOM attribute for inspection — zero React re-renders
    if (canvasHostRef.current) {
      canvasHostRef.current.dataset.fps = String(fps);
    }
  }

  const lifetimeCta = siteConfig.flags.checkoutEnabled ? "Buy lifetime" : "Get notified";
  const lifetimeHref = siteConfig.flags.checkoutEnabled ? "/download#buy" : "/download#notify";
  const reduced = capability?.prefersReducedMotion ?? false;

  return (
    <>
      <section
        ref={sectionRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex min-h-[100svh] flex-col items-center justify-start overflow-hidden pt-28 sm:pt-32"
      >
        {/* Warm ambient radial orange light source behind the glass arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-140px] h-[720px] bg-[radial-gradient(ellipse_62%_52%_at_50%_62%,rgba(255,107,26,0.34),rgba(255,154,60,0.1)_38%,transparent_70%)]"
        />

        {/* Hero Copy */}
        <div
          ref={copyRef}
          className="wheel-container relative z-20 flex flex-col items-center text-center will-change-transform"
        >
          <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[rgba(255,107,26,0.35)] bg-[var(--glow-soft)] px-3.5 py-1 text-[12px] font-medium text-[var(--accent-light)] shadow-[0_0_24px_rgba(255,107,26,0.16)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--glow)]" />
            New &middot; macOS {siteConfig.platform.minMacOs}+ &middot; OBS WebSocket Live
          </span>

          <h1 className="mt-6 max-w-4xl text-[clamp(2.8rem,6.4vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--text)]">
            {siteConfig.tagline}
          </h1>

          <p className="mt-5 max-w-xl text-[16px] leading-[1.6] text-[var(--text-muted)] sm:text-[17px]">
            A fast radial launcher for macOS. Per-app wheels, multi-step flows, clipboard ring, and live OBS control—all under your cursor.
          </p>

          {/* 3 Explicitly Separate Hero CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/download" variant="primary" size="lg">
              <Download className="h-4 w-4" />
              Try the demo
            </Button>
            <Button href={lifetimeHref} variant="outline-accent" size="lg">
              {lifetimeCta}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setDemoOpen(true)}
              className="text-[var(--text)] hover:bg-white/[0.06]"
            >
              <Play className="h-4 w-4 text-[var(--accent-light)]" />
              Watch demo
            </Button>
          </div>
        </div>

        {/* Instant First-Paint CSS Glowing Arc Fallback + Lazy-Loaded R3F 3D Wheel */}
        <div
          ref={canvasHostRef}
          data-engine={mount3D ? "r3f" : "fallback"}
          data-reduced-motion={String(reduced)}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[56vh] min-h-[380px] sm:h-[62vh]"
        >
          {/* Crisp CSS sculpted orange glass arc (always rendered first for instant LCP & reduced-motion/no-WebGL fallback) */}
          <div
            aria-hidden="true"
            className={`absolute left-1/2 top-[22%] h-[920px] w-[920px] -translate-x-1/2 rounded-full border border-[rgba(255,154,60,0.48)] bg-[radial-gradient(circle_at_50%_0%,rgba(255,107,26,0.34),rgba(14,16,21,0.94)_34%,rgba(7,8,11,1)_58%)] shadow-[0_-24px_120px_rgba(255,107,26,0.32),inset_0_2px_34px_rgba(255,154,60,0.44)] transition-opacity duration-[var(--dur-slow)] sm:h-[1120px] sm:w-[1120px] ${
              mount3D ? "opacity-35" : "opacity-100"
            }`}
          />

          {/* Procedural Three.js / R3F Wheel (lazy-loaded after first paint) */}
          {mount3D && capability && (
            <div className="absolute inset-0">
              <HeroWheel3D
                scrollRef={scrollStateRef}
                maxDpr={capability.maxDpr}
                lowPower={capability.isLowPower}
                onFpsSample={handleFpsSample}
              />
            </div>
          )}

          {/* Soft bottom vignette cropping the wheel cleanly */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/65 to-transparent"
          />
        </div>

        {/* Rising Wheel Editor Mockup (scrubs upward over the glowing arc) */}
        <div
          ref={mockupRef}
          className={`wheel-container relative z-30 will-change-transform ${
            reduced ? "mt-16 pb-16" : "mt-[24vh] pb-10 sm:mt-[26vh]"
          }`}
        >
          <EditorMockup />
        </div>
      </section>

      <WatchDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
