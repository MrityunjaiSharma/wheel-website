"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, X } from "lucide-react";
import { Button } from "../ui/Button";

interface WatchDemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function WatchDemoModal({ open, onClose }: WatchDemoModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface-accent relative w-full max-w-3xl overflow-hidden rounded-[var(--radius-xl)] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close demo preview"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white/[0.06] text-[var(--text-muted)] hover:bg-white/[0.12] hover:text-[var(--text)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <h2
              id="demo-modal-title"
              className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text)]"
            >
              Wheel Demo Reel (MP4 / WebM slot)
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--text-muted)]">
              Short looping product capture will drop in here during S3 (zero raw GIFs).
            </p>

            <div className="mt-6 flex aspect-video w-full flex-col items-center justify-center rounded-[var(--radius-lg)] border border-[var(--border)] bg-[#06070A] text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(255,107,26,0.45)] bg-[var(--glow-soft)] text-[var(--accent-light)] shadow-[0_0_32px_var(--glow)]">
                <Play className="ml-0.5 h-6 w-6" />
              </span>
              <p className="mt-4 font-mono text-[12px] text-[var(--text-subtle)]">
                public/media/wheel-demo.mp4 &middot; 1080p60 H.264 / WebM
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" size="sm" onClick={onClose}>
                Close
              </Button>
              <Button href="/download" variant="primary" size="sm">
                Try the demo
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
