export interface PreviewSlice {
  label: string;
  icon: string;
  actionType?: string;
}

export interface WheelItem {
  id?: string;
  slug: string;
  title: string;
  tag: string;
  app: string;
  description: string;
  file: string;
  downloadName?: string;
  bg: string;
  bgOpacity?: number;
  bgBadge?: string;
  sizeKb: number;
  sliceCount: number;
  iconCount: number;
  accent?: [number, number, number];
  previewSlices: PreviewSlice[];
  uploaded?: boolean;
  featured?: boolean;
  shellCount?: number;
  applescriptCount?: number;
}

export interface ReleaseManifest {
  version: string;
  downloadUrl: string;
  notes?: string;
  sha256?: string;
  minMacOs?: string;
  publishedAt?: string;
}

export const FALLBACK_MANIFEST: ReleaseManifest = {
  version: "0.1.0",
  downloadUrl: "https://example.com/wheel/download",
  notes: "Context-aware radial launcher with animated GIF wheels, OBS Studio control, and wheel://import links.",
  minMacOs: "14.0",
  publishedAt: "2026-12-29",
};

export function isPlaceholderUrl(url: string | undefined): boolean {
  if (!url) return true;
  return /example\.com/i.test(url);
}

export function safeHttpsUrl(url: string | undefined): string {
  if (!url || typeof url !== "string") return "";
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.href : "";
  } catch {
    return "";
  }
}

export function buildWheelDeepLink(relFile: string): string | null {
  if (typeof window === "undefined") return null;
  if (window.location.protocol !== "https:") return null;
  try {
    const abs = new URL(relFile, window.location.href).href;
    return `wheel://import?url=${encodeURIComponent(abs)}`;
  } catch {
    return null;
  }
}

export async function loadCatalog(): Promise<WheelItem[]> {
  try {
    const res = await fetch("./catalog.json", { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map((item) => ({
      ...item,
      file: typeof item.file === "string" ? `./${item.file.replace(/^\.?\//, "")}` : "",
      bg: typeof item.bg === "string" ? `./${item.bg.replace(/^\.?\//, "")}` : "",
      bgBadge: typeof item.bgBadge === "string" ? item.bgBadge : "LIVE GIF",
      bgOpacity: typeof item.bgOpacity === "number" ? item.bgOpacity : 1.0,
      downloadName: `${item.slug || "wheel"}.wheel.json`,
    }));
  } catch {
    return [];
  }
}

export async function loadManifest(): Promise<ReleaseManifest> {
  try {
    const res = await fetch("./latest.json", { cache: "no-store" });
    if (!res.ok) return FALLBACK_MANIFEST;
    const data = await res.json();
    if (!data || typeof data !== "object") return FALLBACK_MANIFEST;
    return {
      version: typeof data.version === "string" ? data.version : FALLBACK_MANIFEST.version,
      downloadUrl: typeof data.downloadUrl === "string" ? data.downloadUrl : FALLBACK_MANIFEST.downloadUrl,
      notes: typeof data.notes === "string" ? data.notes : FALLBACK_MANIFEST.notes,
      sha256: typeof data.sha256 === "string" ? data.sha256 : undefined,
      minMacOs: typeof data.minMacOs === "string" ? data.minMacOs : "14.0",
      publishedAt: typeof data.publishedAt === "string" ? data.publishedAt : undefined,
    };
  } catch {
    return FALLBACK_MANIFEST;
  }
}
