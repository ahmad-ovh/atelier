# Fallback: a simpler site without the kit

Use only if `KIT setup` failed twice (no download, or the install failed).
You write ONE file: `<project>/site-fallback/index.html` with the CSS inside a
`<style>` tag. Copy the photos you use into `site-fallback/assets/` (lowercase
names, no spaces). No React, no install, works when double-clicked.
`KIT check` does not apply; use the quality checklist.

## Choose (write into direction.md)

Fonts (one Google Fonts link in `<head>`, spaces in names become `+`):
- visual/performance: Bodoni Moda + Hanken Grotesk
- tech/business: Archivo + JetBrains Mono
- science/humanities: Newsreader + IBM Plex Mono
- health/education: Petrona + Public Sans
- Arabic: Reem Kufi + IBM Plex Sans Arabic (visual, tech, business), else Amiri + Noto Naskh Arabic
e.g. `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,300..700;1,300..700&family=IBM+Plex+Mono:wght@400;500&display=swap">`

Colour: H = visual 30, tech 255, science 230, humanities 20, business 250,
health 185, education 80, performance 345, or the colour they like.
`--ground: oklch(98.6% 0.004 H); --ink: oklch(22% 0.018 H); --soft: oklch(44% 0.02 H); --line: oklch(86% 0.012 H); --accent: oklch(50% 0.16 H);`

## CSS starter (then at most 50 lines of your own; same bans as the checklist)

```css
:root { --display: "Newsreader", Georgia, serif; --body: "Newsreader", Georgia, serif; --meta: "IBM Plex Mono", monospace; /* colour line */ --gutter: clamp(1rem, 5vw, 3.5rem); }
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--ground); color: var(--ink); font: 400 clamp(1rem, .96rem + .2vw, 1.125rem)/1.6 var(--body); overflow-x: clip; }
:lang(ar) body { line-height: 1.85; }
img { display: block; max-inline-size: 100%; block-size: auto; }
header, main, footer { max-inline-size: 72rem; margin-inline: auto; padding-inline: var(--gutter); }
section { padding-block: clamp(3rem, 8vw, 6.5rem); border-block-start: 1px solid var(--line); }
h1, h2, h3 { font-family: var(--display); line-height: 1.05; margin: 0 0 .5em; text-wrap: balance; }
h1 { font-size: clamp(2.6rem, 1.4rem + 6vw, 7rem); letter-spacing: -.02em; }
h2 { font-size: clamp(1.6rem, 1.3rem + 1.4vw, 2.6rem); }
:lang(ar) h1, :lang(ar) h2 { letter-spacing: 0; line-height: 1.3; }
p { max-inline-size: 64ch; margin: 0 0 1em; }
.meta { font: .875rem/1.45 var(--meta); color: var(--soft); }
a { color: inherit; text-underline-offset: .2em; } a:hover { color: var(--accent); }
.entry { display: grid; gap: .25rem 1.5rem; padding-block: 1rem; border-block-start: 1px solid var(--line); }
@media (min-width: 40rem) { .entry { grid-template-columns: 9rem 1fr; } }
.contact a { font: 400 clamp(1.6rem, 5vw, 4.5rem)/1.1 var(--display); overflow-wrap: anywhere; }
```

## Page

`<html lang dir>`, `<title>`, meta description, one `<h1>` (name or
headline), sections in the brief's order with `id`s, a small top nav,
`<footer>` with © year and name. Work and CV entries are `.entry` rows (date
in `.meta`, then title and text). Publishing: drag `site-fallback` to Netlify Drop.
