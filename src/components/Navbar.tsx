import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";

export type Route = "home" | "store";

interface NavbarProps {
  route: Route;
  onNavigate: (route: Route) => void;
  onDownloadClick: () => void;
}

export function Navbar({ route, onNavigate, onDownloadClick }: NavbarProps) {
  const navItems: { id: Route; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "store", label: "Store" },
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 sm:px-7">
      {/* Left Brand Pill */}
      <button
        type="button"
        onClick={() => onNavigate("home")}
        className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/14 bg-[#0a0c14]/70 px-4 py-2 text-sm font-bold tracking-tight text-white shadow-[0_8px_28px_rgba(0,0,0,0.38)] backdrop-blur-2xl transition hover:border-white/25 hover:bg-[#0d101b]/85 cursor-pointer"
      >
        <span
          aria-hidden="true"
          className="relative grid h-5 w-5 place-items-center rounded-full"
        >
          <span className="iridescent-ring absolute inset-0 rounded-full animate-slow-spin" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-[#0a0c14]" />
        </span>
        <span className="font-display">Wheel</span>
      </button>

      {/* Center Floating Capsule Nav (Axrina + PortalGL inspired) */}
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/14 bg-[#0a0c14]/70 p-1 shadow-[0_8px_28px_rgba(0,0,0,0.42)] backdrop-blur-2xl"
      >
        {navItems.map((item) => {
          const active = route === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-[13px]",
                active ? "text-[#07080d]" : "text-white/75 hover:text-white",
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right CTA Pill */}
      <div className="pointer-events-auto">
        <Button
          variant="primary"
          size="sm"
          onClick={onDownloadClick}
          className="h-9 px-4"
        >
          <Download className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Download</span>
        </Button>
      </div>
    </header>
  );
}
