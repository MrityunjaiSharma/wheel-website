import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PACKS_DIR = path.join(ROOT, "packs");
const PUBLIC_PACKS_DIR = path.join(ROOT, "public", "packs");

const PACKS = [
  {
    slug: "obs-live-desk",
    title: "OBS Live Desk",
    summary: "Silent scene switching, stream/record toggles, and mic mute arranged for muscle memory.",
    category: "Streaming",
    app: "OBS Studio",
    bundleId: "com.obsproject.obs-studio",
    appVersion: "OBS Studio 30.0+",
    version: "1.2.0",
    updatedAt: "2026-12-28",
    popularity: 98,
    featured: true,
    accent: "#EF4444",
    flags: ["obs-websocket"],
    changelog: [
      { version: "1.2.0", date: "2026-12-28", note: "Added silent scene switching and pause recording slice." },
      { version: "1.0.0", date: "2026-12-10", note: "Initial sample pack release." },
    ],
    slices: [
      { label: "Starting", icon: "play", shortcut: "Scene", action: { type: "obs", command: "set_scene", scene: "Starting Soon" } },
      { label: "Main Cam", icon: "video", shortcut: "Scene", action: { type: "obs", command: "set_scene", scene: "Main Camera" } },
      { label: "Screen", icon: "monitor", shortcut: "Scene", action: { type: "obs", command: "set_scene", scene: "Screen Share" } },
      { label: "BRB", icon: "pause", shortcut: "Scene", action: { type: "obs", command: "set_scene", scene: "BRB" } },
      { label: "Ending", icon: "power", shortcut: "Scene", action: { type: "obs", command: "set_scene", scene: "Ending Soon" } },
      { label: "Record", icon: "disc", shortcut: "Toggle", action: { type: "obs", command: "toggle_record" } },
      { label: "Stream", icon: "radio", shortcut: "Toggle", action: { type: "obs", command: "toggle_stream" } },
      { label: "Mute Mic", icon: "mic-off", shortcut: "Toggle", action: { type: "obs", command: "toggle_mute_input", input: "Mic/Aux" } },
    ],
  },
  {
    slug: "brave-speed-tabs",
    title: "Brave Speed Tabs",
    summary: "Essential tab navigation, reload, quick search, and screenshot access with zero chord stretching.",
    category: "Browsing",
    app: "Brave Browser",
    bundleId: "com.brave.Browser",
    appVersion: "Brave 1.70+",
    version: "1.1.0",
    updatedAt: "2026-12-22",
    popularity: 94,
    featured: true,
    accent: "#FF6B1A",
    flags: [],
    changelog: [
      { version: "1.1.0", date: "2026-12-22", note: "Added Reopen Closed Tab and Bookmark toggle." },
      { version: "1.0.0", date: "2026-12-01", note: "Initial sample pack release." },
    ],
    slices: [
      { label: "New Tab", icon: "plus", shortcut: "Cmd+T", action: { type: "keystroke", keys: "cmd+t" } },
      { label: "Close Tab", icon: "x", shortcut: "Cmd+W", action: { type: "keystroke", keys: "cmd+w" } },
      { label: "Reload", icon: "refresh-cw", shortcut: "Cmd+R", action: { type: "keystroke", keys: "cmd+r" } },
      { label: "Reopen", icon: "rotate-ccw", shortcut: "Shift+Cmd+T", action: { type: "keystroke", keys: "cmd+shift+t" } },
      { label: "Address", icon: "search", shortcut: "Cmd+L", action: { type: "keystroke", keys: "cmd+l" } },
      { label: "Bookmark", icon: "bookmark", shortcut: "Cmd+D", action: { type: "keystroke", keys: "cmd+d" } },
      { label: "Find", icon: "compass", shortcut: "Cmd+F", action: { type: "keystroke", keys: "cmd+f" } },
      { label: "Volume", icon: "volume-2", shortcut: "System", action: { type: "system", command: "volume" } },
    ],
  },
  {
    slug: "vscode-ember-flow",
    title: "VS Code Ember Flow",
    summary: "Palette, quick open, format, terminal, and a quick Git status shell slice for fast coding sessions.",
    category: "Coding",
    app: "VS Code",
    bundleId: "com.microsoft.VSCode",
    appVersion: "VS Code 1.90+",
    version: "1.0.0",
    updatedAt: "2026-12-29",
    popularity: 88,
    featured: true,
    accent: "#FF9A3C",
    flags: ["shell-commands"],
    changelog: [
      { version: "1.0.0", date: "2026-12-29", note: "Initial sample pack including a read-only Git status shell action." },
    ],
    slices: [
      { label: "Commands", icon: "terminal", shortcut: "Shift+Cmd+P", action: { type: "keystroke", keys: "cmd+shift+p" } },
      { label: "Quick Open", icon: "search", shortcut: "Cmd+P", action: { type: "keystroke", keys: "cmd+p" } },
      { label: "Terminal", icon: "code-2", shortcut: "Ctrl+`", action: { type: "keystroke", keys: "ctrl+`" } },
      { label: "Format", icon: "sparkles", shortcut: "Opt+Shift+F", action: { type: "keystroke", keys: "alt+shift+f" } },
      { label: "Save", icon: "save", shortcut: "Cmd+S", action: { type: "keystroke", keys: "cmd+s" } },
      { label: "Comment", icon: "pencil", shortcut: "Cmd+/", action: { type: "keystroke", keys: "cmd+/" } },
      { label: "Sidebar", icon: "app-window", shortcut: "Cmd+B", action: { type: "keystroke", keys: "cmd+b" } },
      { label: "Git Status", icon: "git-branch", shortcut: "Shell", action: { type: "shell", command: "git status -s" } },
    ],
  },
  {
    slug: "premiere-timeline",
    title: "Premiere Timeline Ring",
    summary: "Razor, ripple trim, playback, markers, and export dialog placed around one quick flick.",
    category: "Editing",
    app: "Premiere Pro",
    bundleId: "com.adobe.PremierePro.24",
    appVersion: "Premiere Pro 2024+",
    version: "1.0.0",
    updatedAt: "2026-12-26",
    popularity: 81,
    featured: false,
    accent: "#F59E0B",
    flags: [],
    changelog: [
      { version: "1.0.0", date: "2026-12-26", note: "Initial timeline cut & export pack." },
    ],
    slices: [
      { label: "Select", icon: "mouse-pointer", shortcut: "V", action: { type: "keystroke", keys: "v" } },
      { label: "Razor", icon: "scissors", shortcut: "C", action: { type: "keystroke", keys: "c" } },
      { label: "Play", icon: "play", shortcut: "Space", action: { type: "keystroke", keys: "space" } },
      { label: "Marker", icon: "bookmark", shortcut: "M", action: { type: "keystroke", keys: "m" } },
      { label: "Undo", icon: "rotate-ccw", shortcut: "Cmd+Z", action: { type: "keystroke", keys: "cmd+z" } },
      { label: "Save", icon: "save", shortcut: "Cmd+S", action: { type: "keystroke", keys: "cmd+s" } },
      { label: "Zoom Fit", icon: "search", shortcut: "\\", action: { type: "keystroke", keys: "\\" } },
      { label: "Export", icon: "download", shortcut: "Cmd+M", action: { type: "keystroke", keys: "cmd+m" } },
    ],
  },
  {
    slug: "global-essentials",
    title: "Global Essentials",
    summary: "Everyday macOS controls—screenshot, clipboard ring, volume, brightness, lock, and Finder—always one gesture away.",
    category: "Productivity",
    app: "Global",
    bundleId: null,
    appVersion: "macOS 14.0+",
    version: "1.3.0",
    updatedAt: "2026-12-27",
    popularity: 96,
    featured: false,
    accent: "#E5E7EB",
    flags: [],
    changelog: [
      { version: "1.3.0", date: "2026-12-27", note: "Rebalanced slice positions for faster trackpad flicks." },
      { version: "1.1.0", date: "2026-12-12", note: "Added dedicated Clipboard Ring shortcut." },
    ],
    slices: [
      { label: "Screenshot", icon: "camera", shortcut: "System", action: { type: "system", command: "screenshot" } },
      { label: "Clipboard", icon: "clipboard", shortcut: "Ring", action: { type: "clipboard", command: "open" } },
      { label: "Volume", icon: "volume-2", shortcut: "Slider", action: { type: "system", command: "volume" } },
      { label: "Brightness", icon: "sun", shortcut: "Slider", action: { type: "system", command: "brightness" } },
      { label: "Mute", icon: "volume-x", shortcut: "Toggle", action: { type: "system", command: "mute" } },
      { label: "Lock Mac", icon: "lock", shortcut: "System", action: { type: "system", command: "lock" } },
      { label: "Finder", icon: "folder", shortcut: "App", action: { type: "launch_app", bundleId: "com.apple.finder" } },
      { label: "Search", icon: "search", shortcut: "Cmd+Space", action: { type: "keystroke", keys: "cmd+space" } },
    ],
  },
  {
    slug: "photoshop-studio",
    title: "Photoshop Studio Ring",
    summary: "Fast brush, eraser, move, transform, undo, and quick save slices for stylus and trackpad artists.",
    category: "Design",
    app: "Photoshop",
    bundleId: "com.adobe.Photoshop",
    appVersion: "Photoshop 2024+",
    version: "1.0.0",
    updatedAt: "2026-12-24",
    popularity: 77,
    featured: false,
    accent: "#FB923C",
    flags: [],
    changelog: [
      { version: "1.0.0", date: "2026-12-24", note: "Initial sample pack for creative workflows." },
    ],
    slices: [
      { label: "Brush", icon: "pencil", shortcut: "B", action: { type: "keystroke", keys: "b" } },
      { label: "Eraser", icon: "eraser", shortcut: "E", action: { type: "keystroke", keys: "e" } },
      { label: "Move", icon: "mouse-pointer", shortcut: "V", action: { type: "keystroke", keys: "v" } },
      { label: "Transform", icon: "layers", shortcut: "Cmd+T", action: { type: "keystroke", keys: "cmd+t" } },
      { label: "Undo", icon: "rotate-ccw", shortcut: "Cmd+Z", action: { type: "keystroke", keys: "cmd+z" } },
      { label: "Save", icon: "save", shortcut: "Cmd+S", action: { type: "keystroke", keys: "cmd+s" } },
    ],
  },
];

fs.rmSync(PACKS_DIR, { recursive: true, force: true });
fs.mkdirSync(PACKS_DIR, { recursive: true });

for (const pack of PACKS) {
  const dir = path.join(PACKS_DIR, pack.slug);
  fs.mkdirSync(dir, { recursive: true });

  const fileName = `${pack.slug}.wheel.json`;
  const wheelBundle = {
    version: 1,
    kind: "wheel-profile",
    profile: {
      id: pack.slug,
      match: pack.bundleId
        ? { type: "bundle", value: pack.bundleId }
        : { type: "global" },
      mode: "hold",
      slices: pack.slices.map(({ label, icon, action }) => ({
        label,
        icon,
        action,
      })),
    },
    icons: {},
    backgrounds: {},
  };

  const manifest = {
    slug: pack.slug,
    title: pack.title,
    summary: pack.summary,
    category: pack.category,
    app: pack.app,
    appVersion: pack.appVersion,
    version: pack.version,
    updatedAt: pack.updatedAt,
    popularity: pack.popularity,
    featured: pack.featured,
    accent: pack.accent,
    file: fileName,
    flags: pack.flags,
    isSamplePlaceholder: true,
    commands: pack.slices.map((s) => ({
      label: s.label,
      icon: s.icon,
      shortcut: s.shortcut,
      type: s.action.type,
    })),
    changelog: pack.changelog,
  };

  fs.writeFileSync(path.join(dir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  fs.writeFileSync(path.join(dir, fileName), JSON.stringify(wheelBundle, null, 2) + "\n");
}

// Mirror downloadable files into public/packs/ so Next.js serves them statically
fs.rmSync(PUBLIC_PACKS_DIR, { recursive: true, force: true });
fs.mkdirSync(PUBLIC_PACKS_DIR, { recursive: true });
for (const pack of PACKS) {
  const destDir = path.join(PUBLIC_PACKS_DIR, pack.slug);
  fs.mkdirSync(destDir, { recursive: true });
  const fileName = `${pack.slug}.wheel.json`;
  fs.copyFileSync(path.join(PACKS_DIR, pack.slug, fileName), path.join(destDir, fileName));
}

console.log(`Generated ${PACKS.length} sample packs in packs/ and synced to public/packs/`);
