import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="wheel-container relative flex min-h-[82vh] flex-col items-center justify-center overflow-hidden pt-24 pb-20 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,107,26,0.22),transparent_68%)] blur-2xl"
      />
      <p className="relative font-mono text-[13px] font-medium tracking-[0.2em] text-[var(--accent-light)]">
        404
      </p>
      <h1 className="relative mt-3 text-[clamp(2.25rem,5vw,3.5rem)] font-semibold tracking-[-0.035em] text-[var(--text)]">
        Slice not found.
      </h1>
      <p className="relative mt-4 max-w-md text-[15px] leading-relaxed text-[var(--text-muted)]">
        The page you requested is not on this ring. Return home to keep exploring Wheel.
      </p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/" variant="primary" size="md">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
        <Button href="/store" variant="secondary" size="md">
          Browse Pack Store
        </Button>
      </div>
    </section>
  );
}
