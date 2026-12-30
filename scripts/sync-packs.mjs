import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PACKS_DIR = path.join(ROOT, "packs");
const PUBLIC_PACKS_DIR = path.join(ROOT, "public", "packs");

if (!fs.existsSync(PACKS_DIR)) {
  console.log("No packs/ directory found, skipping sync.");
  process.exit(0);
}

fs.rmSync(PUBLIC_PACKS_DIR, { recursive: true, force: true });
fs.mkdirSync(PUBLIC_PACKS_DIR, { recursive: true });

let count = 0;
for (const entry of fs.readdirSync(PACKS_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const manifestPath = path.join(PACKS_DIR, entry.name, "manifest.json");
  if (!fs.existsSync(manifestPath)) continue;
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const packFile = path.join(PACKS_DIR, entry.name, manifest.file);
  if (!fs.existsSync(packFile)) continue;

  const destDir = path.join(PUBLIC_PACKS_DIR, entry.name);
  fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(packFile, path.join(destDir, manifest.file));
  count += 1;
}

console.log(`Synced ${count} pack download(s) to public/packs/`);
