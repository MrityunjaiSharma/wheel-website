import fs from "node:fs";
import path from "node:path";

export interface PackCommand {
  label: string;
  icon: string;
  shortcut: string;
  type: string;
}

export interface PackChangelogEntry {
  version: string;
  date: string;
  note: string;
}

export interface PackManifest {
  slug: string;
  title: string;
  summary: string;
  category: string;
  app: string;
  appVersion: string;
  version: string;
  updatedAt: string;
  popularity: number;
  featured: boolean;
  accent: string;
  file: string;
  flags: string[];
  isSamplePlaceholder?: boolean;
  commands: PackCommand[];
  changelog: PackChangelogEntry[];
}

const PACKS_DIR = path.join(process.cwd(), "packs");

export function getAllPacks(): PackManifest[] {
  if (!fs.existsSync(PACKS_DIR)) return [];
  const packs: PackManifest[] = [];

  for (const entry of fs.readdirSync(PACKS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const manifestPath = path.join(PACKS_DIR, entry.name, "manifest.json");
    if (!fs.existsSync(manifestPath)) continue;
    const parsed = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as PackManifest;
    packs.push(parsed);
  }

  return packs.sort((a, b) => b.popularity - a.popularity);
}

export function getPackBySlug(slug: string): PackManifest | null {
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "");
  const manifestPath = path.join(PACKS_DIR, safeSlug, "manifest.json");
  if (!fs.existsSync(manifestPath)) return null;
  return JSON.parse(fs.readFileSync(manifestPath, "utf8")) as PackManifest;
}

export function getPackDownloadPath(pack: PackManifest): string {
  return `/packs/${pack.slug}/${pack.file}`;
}

export const FLAG_META: Record<
  string,
  { label: string; tone: "warn" | "live" | "neutral" }
> = {
  "shell-commands": { label: "Includes shell commands", tone: "warn" },
  "obs-websocket": { label: "Uses OBS WebSocket", tone: "live" },
};
