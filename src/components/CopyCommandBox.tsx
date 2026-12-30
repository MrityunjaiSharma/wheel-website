"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCommandBox({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be restricted
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[#07080B] px-4 py-3">
      <code className="break-all font-mono text-[12px] text-[var(--accent-light)]">
        {command}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--border)] bg-white/[0.06] px-3 py-1 text-[12px] font-medium text-[var(--text)] hover:bg-white/[0.12] cursor-pointer"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[var(--status-live)]" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
