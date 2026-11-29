// Checks every colour strategy in kit/app/src/kit/direction.ts for WCAG contrast at
// every hue (5 deg steps). OKLCH -> sRGB with chroma-reduction gamut mapping.
// Usage: node tests/tools/contrast.mjs   (exit 1 on any failure)
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const src = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../../kit/app/src/kit/direction.ts"), "utf8");
const body = /const colorBlocks[^=]*=\s*\{([\s\S]*?)\n\};/.exec(src)[1];
const blocks = {};
for (const m of body.matchAll(/"?([\w-]+)"?:\s*\{([^}]*)\}/g)) {
  blocks[m[1]] = {};
  for (const v of m[2].matchAll(/"?([\w-]+)"?:\s*\[([\d.]+),\s*([\d.]+),\s*"(H|A|0)"\]/g)) blocks[m[1]][v[1]] = { L: +v[2] / 100, C: +v[3], h: v[4] };
}
function lin(L, C, hDeg) {
  const h = (hDeg * Math.PI) / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
const inG = (c) => c.every((x) => x >= -1e-4 && x <= 1.0001);
function rgb(L, C, h) { if (inG(lin(L, C, h))) return lin(L, C, h); let lo = 0, hi = C; for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; inG(lin(L, mid, h)) ? (lo = mid) : (hi = mid); } return lin(L, lo, h).map((x) => Math.min(1, Math.max(0, x))); }
const Y = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const ratio = (x, y) => { const a = Y(x), b = Y(y); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
const offsets = { saturated: [60], paper: [0, 150], "paper-neutral": [0, 150] };
const checks = [["ink", "ground", 7], ["ink-soft", "ground", 4.5], ["accent", "ground", 4.5], ["on-accent", "accent", 4.5], ["ink", "surface", 4.5], ["ink-soft", "surface", 4.5]];
const fails = [];
for (const [name, v] of Object.entries(blocks)) {
  let worst = Infinity, where = "";
  for (let H = 0; H < 360; H += 5) for (const off of offsets[name] || [0]) {
    const A = (H + off) % 360, col = (k) => rgb(v[k].L, v[k].C, v[k].h === "H" ? H : v[k].h === "A" ? A : 0);
    for (const [f, g, min] of checks) { const r = ratio(col(f), col(g)); if (r / min < worst) { worst = r / min; where = `${f} on ${g} ${r.toFixed(2)}:1 (needs ${min}) at H=${H}`; } if (r < min) fails.push(`${name}: ${f} on ${g} ${r.toFixed(2)} at H=${H}`); }
  }
  console.log(`${name.padEnd(14)} tightest: ${where}`);
}
console.log(Object.keys(blocks).length === 6 && !fails.length ? "CONTRAST_OK all 6 strategies pass at every hue" : `CONTRAST_FAIL ${fails.length} ${fails.slice(0, 5).join("; ")}`);
process.exit(Object.keys(blocks).length === 6 && !fails.length ? 0 : 1);
