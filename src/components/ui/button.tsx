import * as React from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline-accent";
export type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "btn-wheel inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-pill)] font-medium select-none cursor-pointer disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent)] text-[#07080B] font-semibold shadow-[0_0_28px_var(--glow),inset_0_1px_0_rgba(255,255,255,0.32)] hover:bg-[var(--accent-light)]",
  secondary:
    "border border-[var(--border-strong)] bg-white/[0.05] text-[var(--text)] backdrop-blur-md hover:bg-white/[0.1] hover:border-white/25",
  ghost:
    "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/[0.06]",
  "outline-accent":
    "border border-[rgba(255,107,26,0.45)] bg-[var(--glow-soft)] text-[var(--text)] hover:bg-[rgba(255,107,26,0.22)] hover:border-[var(--accent-light)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-[14px]",
  lg: "h-12 px-6 text-[15px]",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  href,
  children,
  ...props
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
