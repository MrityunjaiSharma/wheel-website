import type { HTMLAttributes, ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  accent?: boolean;
}

export function GlassCard({
  children,
  accent = false,
  className = "",
  ...props
}: GlassCardProps) {
  return (
    <div
      className={`${accent ? "glass-surface-accent" : "glass-surface"} rounded-[var(--radius-lg)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
