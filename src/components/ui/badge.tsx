import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        glass: "border-white/15 bg-black/55 text-white/90 backdrop-blur-md",
        signal: "border-violet-400/40 bg-violet-500/20 text-violet-200",
        cyan: "border-sky-400/40 bg-sky-500/18 text-sky-200",
        warn: "border-amber-400/40 bg-amber-500/15 text-amber-200",
        light: "border-black/15 bg-black/[0.06] text-black/80",
      },
    },
    defaultVariants: {
      variant: "glass",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
