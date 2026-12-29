import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Download,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { buildWheelDeepLink, type WheelItem } from "../data/catalog";
import { parseWheelBundle } from "../lib/wheelParser";
import { WheelDisc3D, WheelIconContent } from "./WheelDisc3D";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface StorePageProps {
  wheels: WheelItem[];
}

export function StorePage({ wheels }: StorePageProps) {
  const [uploaded, setUploaded] = useState<WheelItem[]>([]);
  const [activeTag, setActiveTag] = useState("All");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [selectedWheel, setSelectedWheel] = useState<WheelItem | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const dragDepthRef = useRef(0);

  function showToast(msg: string) {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3600);
  }

  useEffect(() => {
    const onDragEnter = (e: DragEvent) => {
      if (!Array.from(e.dataTransfer?.types ?? []).includes("Files")) return;
      e.preventDefault();
      dragDepthRef.current += 1;
      setDragging(true);
    };
    const onDragOver = (e: DragEvent) => {
      if (!Array.from(e.dataTransfer?.types ?? []).includes("Files")) return;
      e.preventDefault();
    };
    const onDragLeave = (e: DragEvent) => {
      if (!Array.from(e.dataTransfer?.types ?? []).includes("Files")) return;
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (dragDepthRef.current === 0) setDragging(false);
    };
    const onDrop = (e: DragEvent) => {
      if (!Array.from(e.dataTransfer?.types ?? []).includes("Files")) return;
      e.preventDefault();
      dragDepthRef.current = 0;
      setDragging(false);
      handleFiles(e.dataTransfer?.files ?? null);
    };

    window.addEventListener("dragenter", onDragEnter);
    window.addEventListener("dragover", onDragOver);
    window.addEventListener("dragleave", onDragLeave);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragenter", onDragEnter);
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("dragleave", onDragLeave);
      window.removeEventListener("drop", onDrop);
    };
  });

  async function handleFiles(fileList: FileList | null) {
    const files = Array.from(fileList ?? []);
    if (files.length === 0) return;

    let added = 0;
    const errors: string[] = [];
    const newItems: WheelItem[] = [];

    for (const file of files) {
      try {
        const text = await file.text();
        newItems.push(parseWheelBundle(text, file.name));
        added += 1;
      } catch (err) {
        errors.push(err instanceof Error ? err.message : `Could not parse "${file.name}".`);
      }
    }

    if (added > 0) {
      setUploaded((prev) => [...newItems, ...prev]);
      setActiveTag("All");
      showToast(
        errors.length > 0
          ? `Added ${added} preview${added === 1 ? "" : "s"}. Skipped ${errors.length}: ${errors[0]}`
          : `Rendered ${added} 3D wheel preview${added === 1 ? "" : "s"}.`,
      );
    } else if (errors.length > 0) {
      showToast(errors[0]);
    }
  }

  function removeUploaded(id: string) {
    setUploaded((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.file.startsWith("blob:")) {
        URL.revokeObjectURL(target.file);
      }
      return prev.filter((item) => item.id !== id);
    });
    if (selectedWheel?.id === id) setSelectedWheel(null);
    showToast("Removed uploaded preview.");
  }

  const tags = useMemo(() => {
    const list = ["All"];
    if (uploaded.length > 0) list.push("Uploaded");
    wheels.forEach((w) => {
      if (!list.includes(w.tag)) list.push(w.tag);
    });
    return list;
  }, [uploaded.length, wheels]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...uploaded, ...wheels].filter((w) => {
      if (activeTag !== "All" && w.tag !== activeTag) return false;
      if (!q) return true;
      return (
        w.title.toLowerCase().includes(q) ||
        w.tag.toLowerCase().includes(q) ||
        w.app.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q)
      );
    });
  }, [activeTag, query, uploaded, wheels]);

  function handleInstallClick(wheel: WheelItem) {
    const deepLink = buildWheelDeepLink(wheel.file);
    if (deepLink) {
      window.location.href = deepLink;
      return;
    }
    showToast(
      "Host this site on HTTPS for 1-click wheel://import — use Download + Import file locally.",
    );
  }

  return (
    <div className="ambient-dots relative min-h-screen px-5 pt-28 pb-28 sm:px-8">
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-10 opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_62%_75%_at_50%_0%,rgba(124,58,237,0.22),rgba(56,189,248,0.1)_44%,transparent_72%)]"
      />

      <div className="relative z-20 mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-4"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-violet-300/85">
            3D Wheel Store
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Circular glass themes &amp; community uploads.
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/62 sm:text-base">
            Tilt any corner of a wheel disc to preview its 3D depth, GIF backdrop, and floating icon parallax. Drop your own exported <code>.wheel.json</code> file anywhere to preview and share it.
          </p>
        </motion.div>

        {/* Controls Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => {
              const active = activeTag === tag;
              const label = tag === "Uploaded" ? `Uploaded (${uploaded.length})` : tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active ? "text-[#07080d]" : "border border-white/14 bg-white/[0.04] text-white/75 hover:bg-white/[0.1] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="store-tag-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-white/45" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search themes or apps..."
                className="h-10 w-60 rounded-full border border-white/14 bg-white/[0.05] pl-9 pr-4 text-xs text-white placeholder:text-white/40 outline-none backdrop-blur-xl focus:border-violet-400/60"
              />
            </label>
            <Button
              variant="signal"
              size="md"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-4 w-4" />
              Upload .wheel.json
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.wheel.json,application/json"
              multiple
              hidden
              onChange={(e) => {
                handleFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </div>
        </div>

        {/* Interactive Upload Dropzone Strip */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="mt-6 flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-white/22 bg-white/[0.03] px-5 py-4 text-left transition hover:border-violet-400/70 hover:bg-violet-500/[0.08] cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-violet-200">
              <Upload className="h-4 w-4" />
            </span>
            <div>
              <div className="text-sm font-semibold text-white">
                Preview your own exported wheel bundles
              </div>
              <div className="text-xs text-white/58">
                Parsed 100% locally in your browser. Nothing is uploaded to any server.
              </div>
            </div>
          </div>
          <Badge variant="glass">Click or drop JSON</Badge>
        </button>

        {/* 3D Circular Disc Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((wheel) => {
              const warningCount = (wheel.shellCount ?? 0) + (wheel.applescriptCount ?? 0);
              const haloUrl = wheel.bg
                ? wheel.bg.startsWith("data:") || wheel.bg.startsWith("./")
                  ? wheel.bg
                  : `./${wheel.bg}`
                : "";
              const isHeroCard = Boolean(wheel.featured) && activeTag === "All" && !query.trim();
              return (
                <motion.article
                  key={wheel.id ?? wheel.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className={`glass-panel group relative flex overflow-hidden rounded-[28px] transition-all duration-300 hover:-translate-y-1 hover:border-white/28 ${
                    isHeroCard
                      ? "flex-col md:col-span-2 md:flex-row lg:col-span-3"
                      : "flex-col"
                  }`}
                >
                  {/* 3D Specimen Stage with dynamic artwork ambient bleed */}
                  <div
                    className={`relative flex items-center justify-center overflow-hidden ${
                      isHeroCard
                        ? "h-[320px] border-b border-white/10 md:h-auto md:w-[44%] md:border-b-0 md:border-r"
                        : "h-[306px] border-b border-white/10"
                    }`}
                  >
                    {haloUrl && (
                      <img
                        src={haloUrl}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-38 blur-3xl saturate-150 transition duration-500 group-hover:scale-150 group-hover:opacity-54"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_28%,rgba(7,8,14,0.68)_100%)]"
                    />
                    <div className="pointer-events-none absolute left-3.5 top-3.5 z-10 flex items-center gap-1.5">
                      <Badge variant={wheel.uploaded || wheel.featured ? "signal" : "glass"}>
                        {wheel.featured ? "Featured" : wheel.tag}
                      </Badge>
                    </div>
                    <div className="pointer-events-none absolute right-3.5 top-3.5 z-10">
                      <Badge variant="glass">{wheel.bgBadge ?? "LIVE GIF"}</Badge>
                    </div>

                    <div className="relative z-10 py-6">
                      <WheelDisc3D
                        wheel={wheel}
                        size={isHeroCard ? 256 : 232}
                        maxTilt={24}
                        onSelect={() => setSelectedWheel(wheel)}
                      />
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="font-display text-lg font-bold tracking-tight text-white">
                        {wheel.title}
                      </h2>
                      <span className="shrink-0 text-xs text-white/55">
                        {wheel.app}
                      </span>
                    </div>

                    <p className="flex-1 text-xs leading-relaxed text-white/62">
                      {wheel.description}
                    </p>

                    {warningCount > 0 && (
                      <Badge variant="warn" className="w-fit">
                        <AlertTriangle className="h-3 w-3" />
                        Contains {wheel.shellCount ? `${wheel.shellCount} shell` : ""}
                        {wheel.shellCount && wheel.applescriptCount ? " + " : ""}
                        {wheel.applescriptCount ? `${wheel.applescriptCount} script` : ""}
                      </Badge>
                    )}

                    <div className="flex items-center gap-2 font-mono text-[11px] text-white/50">
                      <span>{wheel.sliceCount} actions</span>
                      <span>&middot;</span>
                      <span>{wheel.iconCount} icons</span>
                      <span>&middot;</span>
                      <span>{wheel.sizeKb} KB</span>
                    </div>

                    <div className="mt-1 flex items-center gap-2">
                      <a
                        href={wheel.file}
                        download={wheel.downloadName ?? `${wheel.slug}.wheel.json`}
                        className="flex-1"
                      >
                        <Button
                          variant={wheel.uploaded ? "signal" : "glass"}
                          size="sm"
                          className="h-9 w-full"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download
                        </Button>
                      </a>
                      {wheel.uploaded ? (
                        <Button
                          variant="danger"
                          size="sm"
                          className="h-9"
                          onClick={() => removeUploaded(wheel.id!)}
                          aria-label={`Remove ${wheel.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      ) : (
                        <Button
                          variant="primary"
                          size="sm"
                          className="h-9 flex-1"
                          onClick={() => handleInstallClick(wheel)}
                        >
                          Install
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="col-span-full rounded-3xl border border-white/12 bg-white/[0.03] px-6 py-16 text-center">
              <h2 className="font-display text-lg font-bold text-white">
                No matching wheels
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Try clearing your search or upload a <code>.wheel.json</code> bundle to preview it.
              </p>
              <Button
                variant="glass"
                className="mt-5"
                onClick={() => {
                  setQuery("");
                  setActiveTag("All");
                }}
              >
                Show all wheels
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Full-Viewport Drag Overlay */}
      <AnimatePresence>
        {dragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-6 backdrop-blur-xl"
          >
            <div className="w-full max-w-lg rounded-3xl border-2 border-dashed border-violet-400/80 bg-[#111427]/85 px-8 py-14 text-center shadow-2xl">
              <Upload className="mx-auto h-9 w-9 text-violet-300" />
              <h2 className="mt-4 font-display text-2xl font-bold text-white">
                Drop your .wheel.json file
              </h2>
              <p className="mt-2 text-sm text-white/65">
                Renders locally as an interactive 3D circular card right in your browser.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inspect Wheel Modal (Radix UI Dialog) */}
      <Dialog
        open={Boolean(selectedWheel)}
        onOpenChange={(open) => {
          if (!open) setSelectedWheel(null);
        }}
      >
        <DialogContent>
          {selectedWheel && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <Badge variant={selectedWheel.uploaded ? "signal" : "glass"}>
                    {selectedWheel.tag}
                  </Badge>
                  <Badge variant="glass">{selectedWheel.app}</Badge>
                </div>
                <DialogTitle className="mt-2">{selectedWheel.title}</DialogTitle>
                <DialogDescription>{selectedWheel.description}</DialogDescription>
              </DialogHeader>

              <div className="my-6 flex justify-center rounded-2xl border border-white/10 bg-black/35 py-8">
                <WheelDisc3D wheel={selectedWheel} size={252} maxTilt={22} />
              </div>

              <div>
                <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-white/50">
                  Included Slices ({selectedWheel.previewSlices.length})
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {selectedWheel.previewSlices.map((s, idx) => (
                    <div
                      key={`${s.label}-${idx}`}
                      className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.05] px-3 py-2 text-xs text-white/90"
                    >
                      <span className="h-7 w-7 shrink-0 overflow-hidden rounded-lg border border-white/20 shadow-sm">
                        <WheelIconContent icon={s.icon} label={s.label} iconSize={28} />
                      </span>
                      <span className="truncate font-medium">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={selectedWheel.file}
                  download={selectedWheel.downloadName ?? `${selectedWheel.slug}.wheel.json`}
                  className="flex-1"
                >
                  <Button variant="signal" className="w-full">
                    <Download className="h-4 w-4" />
                    Download .wheel.json
                  </Button>
                </a>
                {!selectedWheel.uploaded && (
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={() => handleInstallClick(selectedWheel)}
                  >
                    Install in Wheel
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/20 bg-[#0d101c]/95 px-5 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
