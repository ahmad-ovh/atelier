import type { Site } from "./types";
import { fontsHref, themeCss } from "./direction";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Everything that goes in <head>: title, description, link previews, favicon, fonts, theme. */
export function headHtml(site: Site): string {
  const v = themeCss(site.direction);
  const initial = [...site.name.trim()][0] ?? "·";
  const ground = /--pk-ground:([^;]+)/.exec(v)?.[1] ?? "white";
  const ink = /--pk-ink:([^;]+)/.exec(v)?.[1] ?? "black";
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='${ground}'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Georgia,serif' font-size='40' fill='${ink}'>${esc(initial)}</text></svg>`;
  return [
    `<title>${esc(site.title)}</title>`,
    `<meta name="description" content="${esc(site.description)}">`,
    `<meta property="og:title" content="${esc(site.title)}">`,
    `<meta property="og:description" content="${esc(site.description)}">`,
    `<meta property="og:type" content="website">`,
    `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(svg)}">`,
    `<link rel="preconnect" href="https://fonts.googleapis.com">`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`,
    `<link rel="stylesheet" href="${esc(fontsHref(site.direction))}">`,
    `<style id="pk-theme">${v}</style>`,
  ].join("\n    ");
}
