// Art-direction data. The Designer picks ids (see kit/direction/*.md); this file
// turns them into CSS variables. Do not edit per site.

export type TypePairId =
  | "scholar" | "atelier" | "workshop" | "engineered" | "civic" | "gallery" | "terminal"
  | "clinic" | "poster" | "classic" | "kitchen" | "humanist" | "loud"
  | "manuscript" | "kufi-modern" | "contemporary" | "press" | "billboard" | "warm";
export type ColorStrategy = "paper" | "paper-neutral" | "tinted" | "deep" | "saturated" | "field";
export type Scale = "restrained" | "confident" | "dramatic";

type Pair = { query: string; display: string; body: string; meta: string; colophon: string; vars: Record<string, string> };

const pairs: Record<TypePairId, Pair> = {
  scholar: { query: "family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&family=IBM+Plex+Mono:wght@400;500", display: '"Newsreader", Georgia, serif', body: '"Newsreader", Georgia, serif', meta: '"IBM Plex Mono", ui-monospace, monospace', colophon: "Newsreader and IBM Plex Mono", vars: { "display-weight": "400", "display-tracking": "-0.025em", "body-leading": "1.55" } },
  atelier: { query: "family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Hanken+Grotesk:wght@300..700", display: '"Bodoni Moda", Didot, serif', body: '"Hanken Grotesk", system-ui, sans-serif', meta: '"Hanken Grotesk", system-ui, sans-serif', colophon: "Bodoni Moda and Hanken Grotesk", vars: { "display-weight": "500", "display-tracking": "-0.02em", "display-leading": "0.98", "meta-case": "uppercase", "meta-tracking": "0.08em" } },
  workshop: { query: "family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=IBM+Plex+Mono:wght@400;500", display: '"Bricolage Grotesque", system-ui, sans-serif', body: '"Bricolage Grotesque", system-ui, sans-serif', meta: '"IBM Plex Mono", ui-monospace, monospace', colophon: "Bricolage Grotesque and IBM Plex Mono", vars: { "display-weight": "700", "display-stretch": "92%", "display-tracking": "-0.03em", "display-leading": "0.98" } },
  engineered: { query: "family=Archivo:wdth,wght@62..125,100..900&family=JetBrains+Mono:wght@400;500", display: '"Archivo", system-ui, sans-serif', body: '"Archivo", system-ui, sans-serif', meta: '"JetBrains Mono", ui-monospace, monospace', colophon: "Archivo and JetBrains Mono", vars: { "display-weight": "800", "display-stretch": "112%", "display-tracking": "-0.03em", "display-leading": "0.96", "body-leading": "1.55" } },
  civic: { query: "family=Schibsted+Grotesk:ital,wght@0,400..900;1,400..900&family=JetBrains+Mono:wght@400;500", display: '"Schibsted Grotesk", system-ui, sans-serif', body: '"Schibsted Grotesk", system-ui, sans-serif', meta: '"JetBrains Mono", ui-monospace, monospace', colophon: "Schibsted Grotesk and JetBrains Mono", vars: { "display-weight": "700", "display-tracking": "-0.03em" } },
  gallery: { query: "family=Gloock&family=Instrument+Sans:wght@400..700", display: '"Gloock", Georgia, serif', body: '"Instrument Sans", system-ui, sans-serif', meta: '"Instrument Sans", system-ui, sans-serif', colophon: "Gloock and Instrument Sans", vars: { "display-weight": "400", "display-tracking": "-0.01em", "display-leading": "1" } },
  terminal: { query: "family=Martian+Mono:wdth,wght@75..112.5,300..700&family=Albert+Sans:ital,wght@0,300..700;1,300..700", display: '"Martian Mono", ui-monospace, monospace', body: '"Albert Sans", system-ui, sans-serif', meta: '"Martian Mono", ui-monospace, monospace', colophon: "Martian Mono and Albert Sans", vars: { "display-weight": "500", "display-stretch": "87.5%", "display-tracking": "-0.04em", "display-leading": "1.02" } },
  clinic: { query: "family=Petrona:ital,wght@0,300..800;1,300..800&family=Public+Sans:wght@300..700", display: '"Petrona", Georgia, serif', body: '"Public Sans", system-ui, sans-serif', meta: '"Public Sans", system-ui, sans-serif', colophon: "Petrona and Public Sans", vars: { "display-weight": "600", "display-tracking": "-0.015em", "body-leading": "1.65" } },
  poster: { query: "family=Big+Shoulders+Display:wght@500..900&family=Work+Sans:wght@300..600", display: '"Big Shoulders Display", Impact, sans-serif', body: '"Work Sans", system-ui, sans-serif', meta: '"Work Sans", system-ui, sans-serif', colophon: "Big Shoulders Display and Work Sans", vars: { "display-weight": "800", "display-case": "uppercase", "display-tracking": "0", "display-leading": "0.9", "meta-case": "uppercase", "meta-tracking": "0.06em" } },
  classic: { query: "family=EB+Garamond:ital,wght@0,400..800;1,400..800&family=DM+Mono:wght@400;500", display: '"EB Garamond", Garamond, serif', body: '"EB Garamond", Garamond, serif', meta: '"DM Mono", ui-monospace, monospace', colophon: "EB Garamond and DM Mono", vars: { "display-weight": "500", "display-tracking": "-0.01em", "body-leading": "1.5", "body-size": "clamp(1.1rem, 1.05rem + 0.25vw, 1.25rem)" } },
  kitchen: { query: "family=Young+Serif&family=Onest:wght@300..700", display: '"Young Serif", Georgia, serif', body: '"Onest", system-ui, sans-serif', meta: '"Onest", system-ui, sans-serif', colophon: "Young Serif and Onest", vars: { "display-weight": "400", "display-tracking": "-0.02em", "display-leading": "1.02" } },
  humanist: { query: "family=Familjen+Grotesk:ital,wght@0,400..700;1,400..700&family=IBM+Plex+Mono:wght@400;500", display: '"Familjen Grotesk", system-ui, sans-serif', body: '"Familjen Grotesk", system-ui, sans-serif', meta: '"IBM Plex Mono", ui-monospace, monospace', colophon: "Familjen Grotesk and IBM Plex Mono", vars: { "display-weight": "700", "display-tracking": "-0.025em" } },
  loud: { query: "family=Unbounded:wght@300..900&family=Golos+Text:wght@400..700", display: '"Unbounded", system-ui, sans-serif', body: '"Golos Text", system-ui, sans-serif', meta: '"Golos Text", system-ui, sans-serif', colophon: "Unbounded and Golos Text", vars: { "display-weight": "300", "display-tracking": "-0.04em", "display-leading": "1" } },
  manuscript: { query: "family=Amiri:ital,wght@0,400;0,700;1,400&family=Noto+Naskh+Arabic:wght@400..700", display: '"Amiri", "Noto Naskh Arabic", serif', body: '"Noto Naskh Arabic", "Amiri", serif', meta: '"Noto Naskh Arabic", serif', colophon: "أميري ونوتو نسخ العربي", vars: { "display-weight": "700", "body-leading": "1.9" } },
  "kufi-modern": { query: "family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700", display: '"IBM Plex Sans Arabic", system-ui, sans-serif', body: '"IBM Plex Sans Arabic", system-ui, sans-serif', meta: '"IBM Plex Sans Arabic", system-ui, sans-serif', colophon: "IBM Plex Sans Arabic", vars: { "display-weight": "700", "body-leading": "1.8" } },
  contemporary: { query: "family=Alexandria:wght@400..800&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600", display: '"Alexandria", "IBM Plex Sans Arabic", sans-serif', body: '"IBM Plex Sans Arabic", system-ui, sans-serif', meta: '"IBM Plex Sans Arabic", system-ui, sans-serif', colophon: "Alexandria و IBM Plex Sans Arabic", vars: { "display-weight": "700", "body-leading": "1.8" } },
  press: { query: "family=Markazi+Text:wght@400..700&family=Noto+Kufi+Arabic:wght@400..600", display: '"Markazi Text", serif', body: '"Markazi Text", serif', meta: '"Noto Kufi Arabic", sans-serif', colophon: "مركزي ونوتو كوفي العربي", vars: { "display-weight": "600", "body-leading": "1.75", "body-size": "clamp(1.15rem, 1.1rem + 0.3vw, 1.35rem)" } },
  billboard: { query: "family=Alexandria:wght@700..900&family=Vazirmatn:wght@300..700", display: '"Alexandria", "Vazirmatn", sans-serif', body: '"Vazirmatn", system-ui, sans-serif', meta: '"Vazirmatn", system-ui, sans-serif', colophon: "Alexandria و Vazirmatn", vars: { "display-weight": "800", "body-leading": "1.8" } },
  warm: { query: "family=El+Messiri:wght@400..700&family=Tajawal:wght@300;400;500;700", display: '"El Messiri", "Tajawal", sans-serif', body: '"Tajawal", system-ui, sans-serif', meta: '"Tajawal", system-ui, sans-serif', colophon: "المسيري وتجوّل", vars: { "display-weight": "600", "body-leading": "1.85", "body-size": "clamp(1.06rem, 1rem + 0.25vw, 1.2rem)" } },
};

// Tested for contrast at every hue (tests/tools/contrast.mjs): body >= 7:1, accent >= 4.5:1.
// [lightness %, chroma, which hue: H, A or 0]
type C = [number, number, "H" | "A" | "0"];
const colorBlocks: Record<ColorStrategy, Record<string, C>> = {
  paper: { ground: [98.2, 0.004, "H"], card: [100, 0, "0"], surface: [94.8, 0.008, "H"], ink: [19, 0.012, "H"], "ink-soft": [43, 0.015, "H"], line: [88, 0.008, "H"], accent: [50, 0.16, "A"], "on-accent": [99, 0.004, "A"] },
  "paper-neutral": { ground: [98.4, 0, "0"], card: [100, 0, "0"], surface: [94.8, 0, "0"], ink: [16, 0, "0"], "ink-soft": [42, 0, "0"], line: [88, 0, "0"], accent: [50, 0.16, "A"], "on-accent": [99, 0, "0"] },
  tinted: { ground: [96.5, 0.009, "H"], card: [100, 0, "0"], surface: [93.2, 0.014, "H"], ink: [20, 0.018, "H"], "ink-soft": [42, 0.02, "H"], line: [86, 0.014, "H"], accent: [47, 0.15, "A"], "on-accent": [99, 0.004, "A"] },
  deep: { ground: [14, 0.006, "H"], card: [19, 0.008, "H"], surface: [23, 0.01, "H"], ink: [95, 0.005, "H"], "ink-soft": [72, 0.008, "H"], line: [29, 0.01, "H"], accent: [76, 0.13, "A"], "on-accent": [15, 0.01, "A"] },
  saturated: { ground: [28, 0.06, "H"], card: [33, 0.055, "H"], surface: [24, 0.055, "H"], ink: [97, 0.008, "H"], "ink-soft": [83, 0.02, "H"], line: [42, 0.05, "H"], accent: [86, 0.11, "A"], "on-accent": [20, 0.04, "H"] },
  field: { ground: [98.2, 0.005, "H"], card: [100, 0, "0"], surface: [94.8, 0.012, "H"], ink: [19, 0.015, "H"], "ink-soft": [43, 0.018, "H"], line: [88, 0.01, "H"], accent: [50, 0.17, "A"], "on-accent": [99, 0.004, "A"] },
};
export const colorTable = colorBlocks; // exported for the contrast test

const scales: Record<Scale, Record<string, string>> = {
  confident: {
    "step--1": "clamp(0.84rem, 0.81rem + 0.12vw, 0.92rem)", "step-0": "clamp(1rem, 0.96rem + 0.2vw, 1.125rem)",
    "step-1": "clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)", "step-2": "clamp(1.45rem, 1.25rem + 0.9vw, 1.95rem)",
    "step-3": "clamp(1.75rem, 1.4rem + 1.6vw, 2.8rem)", "step-4": "clamp(2.1rem, 1.5rem + 2.9vw, 4.1rem)",
    "step-5": "clamp(2.5rem, 1.5rem + 4.8vw, 6.2rem)", "step-6": "clamp(2.9rem, 1.3rem + 7.6vw, 9.5rem)",
  },
  restrained: {
    "step-3": "clamp(1.6rem, 1.35rem + 1.1vw, 2.3rem)", "step-4": "clamp(1.9rem, 1.5rem + 1.9vw, 3.1rem)",
    "step-5": "clamp(2.2rem, 1.6rem + 3vw, 4.4rem)", "step-6": "clamp(2.6rem, 1.6rem + 4.8vw, 6rem)",
  },
  dramatic: {
    "step-4": "clamp(2.3rem, 1.4rem + 4.2vw, 5.2rem)", "step-5": "clamp(2.9rem, 1.4rem + 7vw, 8.5rem)",
    "step-6": "clamp(3.2rem, 1rem + 10.5vw, 13rem)",
  },
};

export type Direction = {
  layout: "column" | "offset" | "rail" | "banded";
  head: "rule" | "margin" | "large" | "quiet";
  type: TypePairId;
  scale: Scale;
  /** 0.85 compact, 1 balanced, 1.2 airy */
  density: 0.85 | 1 | 1.2;
  color: ColorStrategy;
  /** hue 0-359 */
  hue: number;
  /** accent hue; defaults to hue */
  accent?: number;
  images: "natural" | "mono";
  /** corner radius in px: 0, 2 or 4 (6 is the hard maximum) */
  radius: 0 | 2 | 4 | 6;
  motion: "none" | "quiet" | "lively";
  signature: Signature;
};
export type Signature =
  | "wide-name" | "marked-phrase" | "colour-band" | "margin-notes" | "vertical-heads" | "duotone-portrait"
  | "edge-image" | "drop-cap" | "hairline-document" | "calligraphic-name" | "index-preview";

export function fontsHref(d: Direction): string {
  let q = pairs[d.type].query;
  if (d.signature === "calligraphic-name") q += "&family=Aref+Ruqaa:wght@400;700";
  return `https://fonts.googleapis.com/css2?${q}&display=swap`;
}
export const colophonFonts = (d: Direction) => pairs[d.type].colophon;

export function themeVars(d: Direction): Record<string, string> {
  if (!Number.isInteger(d.hue) || d.hue < 0 || d.hue > 359) throw new Error("direction.hue must be a whole number 0-359");
  const p = pairs[d.type];
  const v: Record<string, string> = { "font-display": p.display, "font-body": p.body, "font-meta": p.meta, ...p.vars };
  Object.assign(v, scales.confident, scales[d.scale]);
  v["density"] = String(d.density);
  const A = d.accent ?? (d.color === "saturated" ? (d.hue + 60) % 360 : d.hue);
  for (const [k, [l, c, h]] of Object.entries(colorBlocks[d.color])) {
    v[k] = `oklch(${l}% ${c} ${h === "H" ? d.hue : h === "A" ? A : 0})`;
  }
  v["radius"] = `${Math.min(d.radius, 6)}px`;
  v["image-filter"] = d.images === "mono" ? "grayscale(1) contrast(1.06)" : "none";
  if (d.signature === "calligraphic-name") v["font-name"] = '"Aref Ruqaa", serif';
  return v;
}

export function themeCss(d: Direction): string {
  // html:root outranks the neutral :root defaults in styles.css regardless of load order
  return "html:root{" + Object.entries(themeVars(d)).map(([k, val]) => `--pk-${k}:${val}`).join(";") + "}";
}
