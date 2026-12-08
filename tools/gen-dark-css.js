/**
 * Generates the `.dark` remap block for globals.css by scanning the app for
 * hardcoded color utilities (bg-, text-, border- color classes) and
 * recomputing them for a dark canvas. Run: node tools/gen-dark-css.js
 */
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "..", "src");

const PALETTE = {
  white: "#ffffff",
  black: "#000000",
  "gray-50": "#f9fafb",
  "gray-100": "#f3f4f6",
  "gray-200": "#e5e7eb",
  "gray-300": "#d1d5db",
  "gray-400": "#9ca3af",
  "gray-500": "#6b7280",
  "gray-600": "#4b5563",
  "gray-700": "#374151",
  "gray-800": "#1f2937",
  "gray-900": "#111827",
  "slate-50": "#f8fafc",
  "slate-100": "#f1f5f9",
  "slate-200": "#e2e8f0",
  "slate-300": "#cbd5e1",
  "slate-400": "#94a3b8",
  "slate-500": "#64748b",
  "slate-600": "#475569",
  "slate-700": "#334155",
  "slate-800": "#1e293b",
  "slate-900": "#0f172a",
};

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r, g, b) {
  const c = (v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hue2rgb(p, q, h + 1 / 3) * 255, hue2rgb(p, q, h) * 255, hue2rgb(p, q, h - 1 / 3) * 255];
}

function luminance([r, g, b]) {
  const f = (v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function restyle(hex, kind) {
  const rgb = hexToRgb(hex);
  const [h, s, l] = rgbToHsl(...rgb);

  if (kind === "border") {
    return luminance(rgb) > 0.35 ? "#26334d" : null;
  }

  if (kind === "bg") {
    if (luminance(rgb) <= 0.42) return null; // already dark — keep it
    // Dark canvas surface: keep a hint of the hue, cap saturation.
    const ns = Math.min(s, 0.32);
    const nl = s < 0.12 ? 0.105 : 0.14;
    const [nr, ng, nb] = hslToRgb(h, ns, nl);
    return rgbToHex(nr, ng, nb);
  }

  // text
  if (luminance(rgb) > 0.30) return null; // already light enough — keep it
  const ns = Math.min(s, 0.7);
  const nl = s < 0.1 ? 0.9 : 0.79;
  const [nr, ng, nb] = hslToRgb(h, ns, nl);
  return rgbToHex(nr, ng, nb);
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.tsx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

const found = { bg: new Map(), text: new Map(), border: new Map() };
const tokenRe =
  /\b(bg|text|border)-(?:\[#[0-9a-fA-F]{6}\]|[a-z]+-\d{2,3}|white|black)(?:\/\d{1,3})?(?![\w/-])/g;

for (const file of walk(SRC)) {
  const code = fs.readFileSync(file, "utf8");
  for (const m of code.matchAll(tokenRe)) {
    const full = m[0];
    const kind = full.startsWith("bg-") ? "bg" : full.startsWith("text-") ? "text" : "border";
    const hex = colorOf(full, kind);
    if (!hex) continue;
    if (!found[kind].has(full)) found[kind].set(full, hex);
  }
}

/** Resolves a class token (e.g. `bg-[#f8f9fc]`, `bg-white/95`) to a hex color. */
function colorOf(full, kind) {
  const suffix = full.slice(kind.length + 1).split("/")[0];
  const raw = suffix.startsWith("[")
    ? `#${suffix.slice(2, 8).toLowerCase()}`
    : PALETTE[suffix];
  return raw && /^#[0-9a-f]{6}$/.test(raw) ? raw : null;
}

function emit(kind, map) {
  const groups = new Map();
  for (const [token, hex] of map) {
    const suffix = token.slice(kind.length + 1);
    const [name, opacity] = suffix.split("/");

    // border-white/40 and text-white/80 sit on dark/colored surfaces — keep.
    if (kind === "border" && (name === "white" || name === "black")) continue;
    // Translucent white overlays (hover:bg-white/10) are "slightly lighter"
    // on dark surfaces — only opaque whites become dark surfaces.
    if (name === "white" && kind === "bg" && opacity && Number(opacity) < 90)
      continue;
    // Keep the original transparency of translucent backgrounds.
    const next = (name === "white" && kind === "bg" ? "#111a2b" : restyle(hex, kind));
    if (!next) continue;

    let color = next;
    if (opacity) {
      const [r, g, b] = hexToRgb(next);
      color = `rgb(${r} ${g} ${b} / ${(Number(opacity) / 100).toFixed(2)})`;
    }

    if (!groups.has(color)) groups.set(color, []);
    groups.get(color).push(token);
  }

  const prop = kind === "bg" ? "background-color" : kind === "text" ? "color" : "border-color";
  return [...groups]
    .sort((a, b) => b[1].length - a[1].length)
    .map(([color, tokens]) => {
      const sel = tokens.sort().map((t) => `.dark [class~="${t}"]`).join(",\n");
      return `${sel} { ${prop}: ${color}; }`;
    })
    .join("\n\n");
}

const blocks = [];
blocks.push("/* Page + card surfaces */\n" + emit("bg", found.bg));
blocks.push("/* Borders */\n" + emit("border", found.border));
blocks.push("/* Text */\n" + emit("text", found.text));

const header = `/* ---------------------------------------------------------------------------
   Dark theme
   Most screens use hardcoded light colors (bg-white, text-[#101828], ...), so
   \`.dark\` has to remap those tokens too - the shadcn variables above only
   cover components built on --background/--card/etc.
   Attribute selectors (\`[class~=...]\`) keep arbitrary Tailwind values from
   being escaped; these rules are unlayered, so they beat the layered
   utilities regardless of specificity.
   --------------------------------------------------------------------------- */
/* Generated by tools/gen-dark-css.js - regenerate after adding new hardcoded
   color utilities to the app. */
`;

const out = header + blocks.join("\n\n") + "\n";

// Splice the block into globals.css (replacing the previous generated block).
const cssPath = path.join(SRC, "app", "globals.css");
const MARKER = "/* ---------------------------------------------------------------------------\n   Dark theme";
const css = fs.readFileSync(cssPath, "utf8");
const idx = css.indexOf(MARKER);
if (idx === -1) {
  console.error("Could not find the Dark theme marker in globals.css");
  process.exit(1);
}
fs.writeFileSync(cssPath, css.slice(0, idx) + out);

console.log(
  `bg tokens: ${found.bg.size} | text: ${found.text.size} | border: ${found.border.size} | globals.css updated`
);
