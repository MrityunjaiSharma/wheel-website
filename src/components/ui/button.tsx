import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080d] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-white text-[#07080d] hover:bg-white/90 shadow-[0_0_28px_rgba(167,139,250,0.32)]",
        signal:
          "bg-gradient-to-r from-violet-600 via-indigo-500 to-sky-500 text-white hover:brightness-110 shadow-[0_8px_32px_rgba(124,58,237,0.42)]",
        glass:
          "border border-white/15 bg-white/[0.06] text-white backdrop-blur-xl hover:bg-white/[0.12] hover:border-white/25",
        ghost: "text-white/75 hover:text-white hover:bg-white/[0.07]",
        dark: "bg-[#0d0f17] text-white hover:bg-[#1a1e2e] border border-black/15",
        danger:
          "border border-red-500/35 bg-red-500/12 text-red-200 hover:bg-red-500/22",
      },
      size: {
        sm: "h-8 px-3.5 text-xs",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-7 text-[15px]",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "glass",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
