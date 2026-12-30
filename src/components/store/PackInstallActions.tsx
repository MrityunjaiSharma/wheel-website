"use client";

import { useState } from "react";
import { ArrowUpRight, Download, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "../ui/Button";

interface PackInstallActionsProps {
  downloadPath: string;
  fileName: string;
}

/**
 * Dual pack install controls:
 * 1. "Add to Wheel" using wheel://import?url=... (degrades gracefully with a
 *    clear message when tested locally or if Wheel isn't installed yet).
 * 2. "Download file" serving the static .wheel.json directly.
 */
export function PackInstallActions({
  downloadPath,
  fileName,
}: PackInstallActionsProps) {
  const [notice, setNotice] = useState<string | null>(null);

  function handleAddToWheel() {
    if (typeof window === "undefined") return;
    const absUrl = new URL(downloadPath, window.location.origin).href;

    if (!absUrl.startsWith("https://")) {
      setNotice(
        "Direct wheel://import requires an HTTPS URL. On this local preview, use Download file and open Wheel -> Add App -> Import file.",
      );
      return;
    }

    const deepLink = `wheel://import?url=${encodeURIComponent(absUrl)}`;
    setNotice(
      "Launching Wheel... If nothing opens, install Wheel for macOS first or use Download file below.",
    );
    window.location.href = deepLink;
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <Button variant="primary" size="lg" onClick={handleAddToWheel}>
          Add to Wheel
          <ArrowUpRight className="h-4 w-4" />
        </Button>

        <a
          href={downloadPath}
          download={fileName}
          className="btn-wheel inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-white/[0.05] px-6 text-[15px] font-medium text-[var(--text)] hover:bg-white/[0.1]"
        >
          <Download className="h-4 w-4" />
          Download file
        </a>
      </div>

      {siteConfig.flags.downloadCountsEnabled && (
        <p className="font-mono text-[11px] text-[var(--text-subtle)]">
          Edge download counter enabled (configure endpoint in S6).
        </p>
      )}

      {notice && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-[rgba(255,107,26,0.3)] bg-[var(--glow-soft)] px-4 py-3 text-[13px] leading-relaxed text-[var(--text)]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-light)]" />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
}
