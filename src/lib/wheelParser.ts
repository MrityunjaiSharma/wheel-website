import type { WheelItem } from "../data/catalog";

const APP_NAME_MAP: Record<string, string> = {
  "com.brave.Browser": "Brave Browser",
  "com.google.Chrome": "Chrome",
  "com.apple.Safari": "Safari",
  "com.microsoft.VSCode": "VS Code",
  "com.apple.Notes": "Notes",
  "com.apple.finder": "Finder",
  "com.apple.Terminal": "Terminal",
  "com.obsproject.obs-studio": "OBS Studio",
  "org.blenderfoundation.blender": "Blender",
  "com.figma.Desktop": "Figma",
  "com.spotify.client": "Spotify",
  "com.tinyspeck.slackmacgap": "Slack",
  "com.mitchellh.ghostty": "Ghostty",
  "com.googlecode.iterm2": "iTerm2",
  "com.linear": "Linear",
  "md.obsidian": "Obsidian",
};

export function safeImageUrl(url: unknown): string {
  if (typeof url !== "string") return "";
  const trimmed = url.trim();
  if (/^data:image\/(?:png|jpe?g|gif|webp|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/i.test(trimmed)) {
    return trimmed;
  }
  if (/^(?:\.\/)?assets\/(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+\.(?:gif|png|jpe?g|webp|svg)$/i.test(trimmed)) {
    return trimmed;
  }
  return "";
}

export function labelToMonogram(label: string): string {
  const words = String(label || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "W";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function toTitleCase(raw: string): string {
  return String(raw || "")
    .replace(/\.wheel\.json$/i, "")
    .replace(/\.json$/i, "")
    .replace(/[_-]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function sanitizeFilename(name: string, fallback: string): string {
  const base =
    String(name || fallback || "wheel")
      .replace(/\.wheel\.json$/i, "")
      .replace(/\.json$/i, "")
      .replace(/[^A-Za-z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "wheel";
  return `${base}.wheel.json`;
}

function formatAppName(match: Record<string, unknown> | undefined, profileId: string | undefined): string {
  if (match && typeof match === "object") {
    if (match.type === "global" || match.type === "any") return "Global";
    if (match.type === "bundle" && typeof match.value === "string") {
      if (APP_NAME_MAP[match.value]) return APP_NAME_MAP[match.value];
      const tail = match.value.split(".").pop() || match.value;
      return toTitleCase(tail) || "App";
    }
    if (typeof match.value === "string" && match.value.trim()) {
      return toTitleCase(match.value);
    }
  }
  if (profileId === "global") return "Global";
  return profileId ? toTitleCase(profileId) : "Global";
}

function actionTypeLabel(action: Record<string, unknown> | undefined): string {
  const t = action && typeof action.type === "string" ? action.type : "";
  const map: Record<string, string> = {
    keystroke: "Keystroke",
    menu_command: "Menu",
    launch_app: "App",
    open_url: "URL",
    shell: "Shell",
    applescript: "Script",
    shortcut: "Shortcut",
    type_text: "Text",
    sequence: "Sequence",
    ring: "Sub-Ring",
    system: "System",
    obs: "OBS",
    clipboard: "Clipboard",
  };
  return map[t] || (t ? toTitleCase(t) : "Slice");
}

function auditActions(slices: unknown, counters: { shell: number; applescript: number }) {
  if (!Array.isArray(slices)) return;
  for (const rawSlice of slices) {
    if (!rawSlice || typeof rawSlice !== "object") continue;
    const action = (rawSlice as Record<string, unknown>).action as Record<string, unknown> | undefined;
    if (!action || typeof action !== "object") continue;
    if (action.type === "shell") counters.shell += 1;
    if (action.type === "applescript") counters.applescript += 1;
    if (action.type === "ring" && Array.isArray(action.slices)) {
      auditActions(action.slices, counters);
    }
  }
}

function lookupMapEntry(map: Record<string, unknown>, rawRef: string, prefixes: string[]): string {
  let key = rawRef.trim();
  for (const prefix of prefixes) {
    if (key.startsWith(prefix)) {
      key = key.slice(prefix.length);
      break;
    }
  }
  const direct = map[key];
  if (typeof direct === "string") return direct;
  const base = key.split("/").pop();
  if (base && typeof map[base] === "string") return map[base] as string;
  return "";
}

export function parseWheelBundle(rawText: string, fileName: string): WheelItem {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error(`"${fileName}" is not valid JSON.`);
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`"${fileName}" does not contain a wheel object.`);
  }

  const data = parsed as Record<string, unknown>;
  let profile: Record<string, unknown> | null = null;
  let iconsMap: Record<string, unknown> = {};
  let backgroundsMap: Record<string, unknown> = {};

  if (data.profile && typeof data.profile === "object" && !Array.isArray(data.profile)) {
    profile = data.profile as Record<string, unknown>;
    if (data.icons && typeof data.icons === "object" && !Array.isArray(data.icons)) {
      iconsMap = data.icons as Record<string, unknown>;
    }
    if (data.backgrounds && typeof data.backgrounds === "object" && !Array.isArray(data.backgrounds)) {
      backgroundsMap = data.backgrounds as Record<string, unknown>;
    }
  } else if (Array.isArray(data.slices)) {
    profile = data;
  }

  if (!profile || !Array.isArray(profile.slices) || profile.slices.length === 0) {
    throw new Error(`"${fileName}" has no wheel slices to preview.`);
  }

  const rawBgRef = String(profile.backgroundImage ?? profile.background_image ?? "");
  let bgCandidate = "";
  let bgKey = rawBgRef;
  if (rawBgRef.trim().startsWith("data:image/")) {
    bgCandidate = rawBgRef.trim();
  } else if (rawBgRef) {
    bgCandidate = lookupMapEntry(backgroundsMap, rawBgRef, ["bg:", "custom:"]);
  }
  if (!bgCandidate) {
    const bgKeys = Object.keys(backgroundsMap);
    if (bgKeys.length > 0 && typeof backgroundsMap[bgKeys[0]] === "string") {
      bgCandidate = backgroundsMap[bgKeys[0]] as string;
      bgKey = bgKeys[0];
    }
  }

  const bg = safeImageUrl(bgCandidate);
  const isGifBg = Boolean(bg) && (/^data:image\/gif/i.test(bg) || /\.gif$/i.test(bgKey));
  const rawOpacity = Number(profile.backgroundOpacity ?? profile.background_opacity);
  const bgOpacity = Number.isFinite(rawOpacity) ? Math.min(1, Math.max(0.1, rawOpacity)) : 0.88;

  const slices = profile.slices as Record<string, unknown>[];
  const previewSlices = slices.slice(0, 12).map((slice) => {
    const action = slice?.action as Record<string, unknown> | undefined;
    const label =
      typeof slice?.label === "string" && slice.label.trim()
        ? slice.label.trim()
        : actionTypeLabel(action);
    const rawIcon = typeof slice?.icon === "string" ? slice.icon.trim() : "";
    let iconUrl = "";
    if (rawIcon.startsWith("data:image/")) {
      iconUrl = safeImageUrl(rawIcon);
    } else if (rawIcon.startsWith("custom:")) {
      iconUrl = safeImageUrl(lookupMapEntry(iconsMap, rawIcon, ["custom:"]));
    } else if (rawIcon && typeof iconsMap[rawIcon] === "string") {
      iconUrl = safeImageUrl(iconsMap[rawIcon]);
    } else if (/^[a-z0-9-]+$/.test(rawIcon)) {
      iconUrl = rawIcon;
    }
    return { label, icon: iconUrl, actionType: actionTypeLabel(action) };
  });

  const counters = { shell: 0, applescript: 0 };
  auditActions(slices, counters);

  const profileId = typeof profile.id === "string" ? profile.id : undefined;
  const app = formatAppName(profile.match as Record<string, unknown> | undefined, profileId);
  const titleSource =
    (typeof data.title === "string" && data.title.trim()) ||
    (typeof profile.name === "string" && profile.name.trim()) ||
    (profileId && profileId.trim()) ||
    fileName;
  const title = toTitleCase(titleSource) || "Custom Wheel";

  const downloadName = sanitizeFilename(fileName, title);
  const blob = new Blob([rawText], { type: "application/json" });
  const blobUrl = URL.createObjectURL(blob);
  const sizeKb = Math.max(1, Math.round(blob.size / 1024));
  const iconCount = Object.keys(iconsMap).length;

  return {
    id: `upload-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    slug: downloadName.replace(/\.wheel\.json$/i, ""),
    title,
    tag: "Uploaded",
    app,
    description: bg
      ? `Uploaded bundle (${downloadName}) with ${isGifBg ? "an animated GIF" : "a custom image"} backdrop.`
      : `Uploaded bundle (${downloadName}) ready to inspect and download.`,
    file: blobUrl,
    downloadName,
    bg,
    bgOpacity,
    bgBadge: bg ? (isGifBg ? "LIVE GIF" : "BG IMG") : "NO BG",
    sizeKb,
    sliceCount: slices.length,
    iconCount,
    accent: [124, 58, 237],
    previewSlices,
    uploaded: true,
    shellCount: counters.shell,
    applescriptCount: counters.applescript,
  };
}
