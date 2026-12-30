"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import type { PackManifest } from "@/lib/packs";
import { PackCard } from "./PackCard";

interface StoreBrowserProps {
  packs: PackManifest[];
}

type SortMode = "popular" | "new";

export function StoreBrowser({ packs }: StoreBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [appFilter, setAppFilter] = useState("All");
  const [sort, setSort] = useState<SortMode>("popular");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(packs.map((p) => p.category)))],
    [packs],
  );
  const apps = useMemo(
    () => ["All", ...Array.from(new Set(packs.map((p) => p.app)))],
    [packs],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = packs.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (appFilter !== "All" && p.app !== appFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.app.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.commands.some((c) => c.label.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) =>
      sort === "popular"
        ? b.popularity - a.popularity
        : b.updatedAt.localeCompare(a.updatedAt),
    );
  }, [appFilter, category, packs, query, sort]);

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="glass-surface flex flex-col gap-4 rounded-[var(--radius-lg)] p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <label className="relative flex-1 md:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search packs, apps, or commands..."
              aria-label="Search packs"
              className="h-10 w-full rounded-[var(--radius-pill)] border border-[var(--border)] bg-[#07080B] pl-10 pr-4 text-[13px] text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={appFilter}
              onChange={(e) => setAppFilter(e.target.value)}
              aria-label="Filter by app"
              className="h-10 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[#07080B] px-4 text-[13px] text-[var(--text)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
            >
              {apps.map((app) => (
                <option key={app} value={app}>
                  {app === "All" ? "All apps" : app}
                </option>
              ))}
            </select>

            <div
              role="group"
              aria-label="Sort packs"
              className="inline-flex rounded-[var(--radius-pill)] border border-[var(--border)] bg-[#07080B] p-1"
            >
              {(["popular", "new"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSort(mode)}
                  className={`rounded-[var(--radius-pill)] px-3.5 py-1 text-[12px] font-medium capitalize transition cursor-pointer ${
                    sort === mode
                      ? "bg-[var(--accent)] text-[#07080B] font-semibold"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative rounded-[var(--radius-pill)] px-3.5 py-1.5 text-[12px] font-medium transition cursor-pointer ${
                  active
                    ? "text-[var(--text)]"
                    : "border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="store-category-pill"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-[var(--radius-pill)] border border-[rgba(255,107,26,0.45)] bg-[var(--glow-soft)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Pack Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((pack) => (
            <motion.div
              key={pack.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <PackCard pack={pack} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="glass-surface rounded-[var(--radius-lg)] px-6 py-16 text-center">
          <p className="text-[16px] font-semibold text-[var(--text)]">No matching packs</p>
          <p className="mt-2 text-[14px] text-[var(--text-muted)]">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
              setAppFilter("All");
            }}
            className="mt-5 rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-white/[0.06] px-4 py-2 text-[13px] font-medium text-[var(--text)] hover:bg-white/[0.12] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
