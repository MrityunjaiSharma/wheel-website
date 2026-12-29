import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Download } from "lucide-react";
import type { ReleaseManifest } from "../data/catalog";

interface FloatingDockProps {
  visible: boolean;
  manifest: ReleaseManifest;
  onDownload: () => void;
}

const QUARANTINE_CMD = "xattr -dr com.apple.quarantine /Applications/Wheel.app";

export function FloatingDock({ visible, manifest, onDownload }: FloatingDockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(QUARANTINE_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be restricted in headless contexts
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 28, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
        >
          <div className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/16 bg-[#0b0d16]/82 p-1.5 pl-4 shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
            <span className="hidden font-mono text-[11px] font-medium text-white/75 sm:inline">
              v{manifest.version} &middot; macOS {manifest.minMacOs ?? "14.0"}+
            </span>
            <button
              type="button"
              onClick={handleCopy}
              title="Copy first-launch Terminal command"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 font-mono text-[11px] text-white/80 transition hover:bg-white/[0.12] hover:text-white cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>xattr fix</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#07080d] transition hover:bg-white/90 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .dmg</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
