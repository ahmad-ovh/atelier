// Source of truth for the section catalogue. `node tools/sections.mjs` writes
// kit/docs/sections/<id>.md and the "sections" array of kit/manifest.json.
// The validator checks that types.ts, App.tsx registry, docs and manifest agree.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const S = "app/src/kit/sections/";
export const sections = [
  { id: "nav-bar", for: "nav", file: S + "nav.tsx", media: "none", uses: "Radix Dialog (phone menu), Lucide Menu", fits: "default top bar",
    summary: "Name at inline-start, links at inline-end. On phones the links open in a sheet.",
    example: `nav: { kind: "nav-bar", sticky: false, links: [{ label: "Work", href: "#work" }, { label: "Contact", href: "#contact" }] },` },
  { id: "nav-rail", for: "nav", file: S + "nav.tsx", media: "none", uses: "", fits: "layout rail; 4+ sections",
    summary: "Sticky index column at inline-start on wide screens (name, role, links, contact); plain block on phones. Only with layout rail.",
    example: `nav: { kind: "nav-rail", role: "Water policy researcher", contact: { label: "name@example.com", href: "mailto:name@example.com" }, links: [{ label: "About", href: "#about" }] },` },
  { id: "intro-statement", for: "intro", file: S + "intro.tsx", media: "none", uses: "", fits: "headline-led, any field",
    summary: "Text-only opening: one very large sentence (h1); name and role small above; subline and meta in a split row below.",
    example: `{ kind: "intro-statement", name: "..", role: "..", headline: "One sentence with *a marked phrase*.", subline: "..", meta: "City. Available from ..", size: "xl", align: "start" },`,
    notes: 'size "xxl" only if the headline is 12 words or fewer. align "offset" pushes it toward inline-end. tall: true fills most of the first screen.' },
  { id: "intro-portrait", for: "intro", file: S + "intro.tsx", media: "portrait", uses: "", fits: "has a portrait",
    summary: "Asymmetric split: big name (h1), role and headline beside a cropped portrait that drops lower than the text.",
    example: `{ kind: "intro-portrait", name: "..", role: "..", headline: "..", meta: "..", image: { src: "assets/portrait.jpg", alt: "..", width: 1200, height: 1500 }, imageSide: "end", crop: "tall" },`,
    notes: 'crop "tall" | "square" | "wide". stagger: false keeps image and text aligned.' },
  { id: "intro-index", for: "intro", file: S + "intro.tsx", media: "none", uses: "", fits: "title page; text-led fields",
    summary: "Title page: the name very large (fills the width by default), then the headline beside 2-4 plain facts.",
    example: `{ kind: "intro-index", name: "..", headline: "..", facts: [{ label: "Studying", value: ".." }, { label: "Focus", value: ".." }] },`,
    notes: 'fit "natural" if the name is longer than 22 characters. Facts only from the brief.' },
  { id: "intro-banner", for: "intro", file: S + "intro.tsx", media: "one wide work image", uses: "", fits: "visual/performance, M3",
    summary: "One work image edge to edge, then name (h1), headline and caption in a row below. Never text on the photo.",
    example: `{ kind: "intro-banner", name: "..", headline: "..", caption: "Work title, material, year", image: { src: "assets/work.jpg", alt: "..", width: 2000, height: 1250 }, height: "tall", focus: "center" },` },
  { id: "about-prose", for: "about", file: S + "about.tsx", media: "none", uses: "", fits: "2+ paragraphs",
    summary: "Long text at reading width, first paragraph larger; optional pull sentence (or margin notes) beside it.",
    example: `{ kind: "about-prose", title: "About", paragraphs: ["..", ".."], pull: "One sentence copied from the paragraphs." },`,
    notes: "notes: [..] only with the margin-notes signature." },
  { id: "about-facts", for: "about", file: S + "about.tsx", media: "optional portrait", uses: "", fits: "short text + facts",
    summary: "Facts column (optional portrait above) beside short text.",
    example: `{ kind: "about-facts", title: "About", paragraphs: [".."], facts: [{ label: "Based in", value: ".." }], image: { src: "assets/portrait.jpg", alt: "..", width: 900, height: 1100 } },`,
    notes: "Never ratings or percentages in facts." },
  { id: "work-index", for: "work", file: S + "work.tsx", media: "optional thumbs", uses: "", fits: "3-8 text-led projects",
    summary: "Typographic list: year | title + text | kind. Images (optional) appear on hover with a mouse, inline on touch screens.",
    example: `{ kind: "work-index", title: "Projects", items: [{ title: "..", year: "2025", kind: "..", text: "..", link: { label: "Read more", href: "https://.." } }] },`,
    notes: 'preview "hover" | "inline" | "none" (default none, or hover with the index-preview signature). Newest first.' },
  { id: "work-feature", for: "work", file: S + "work.tsx", media: "image per item", uses: "Radix Dialog (lightbox)", fits: "2-5 projects with images",
    summary: "Editorial features: large image, caption in two parts below; each item can take a different width so the column has rhythm. Images open larger on click.",
    example: `{ kind: "work-feature", title: "Work", items: [{ title: "..", year: "2025", kind: "..", text: "..", image: { src: "assets/a.jpg", alt: "..", width: 2000, height: 1300 }, width: "full" }, { title: "..", width: "narrow", align: "end", image: { src: "assets/b.jpg", alt: "..", width: 1600, height: 1200 } }] },`,
    notes: 'width "full" | "wide" | "narrow", align "start" | "end". Vary them; never the same pair twice in a row.' },
  { id: "work-mosaic", for: "work", file: S + "work.tsx", media: "4-12 images", uses: "Radix Dialog (lightbox)", fits: "image-led portfolio",
    summary: "Image-led grid of different tile sizes, small caption under each. One column on phones. Images open larger on click.",
    example: `{ kind: "work-mosaic", title: "Work", items: [{ title: "..", year: "2025", kind: "..", size: "big", image: { src: "assets/a.jpg", alt: "..", width: 2000, height: 1333 } }] },`,
    notes: 'size "regular" | "wide" | "tall" | "big" | "full". Sets that fill rows without holes: [big, tall, regular], [wide, regular], [regular x3], [full]. "big" at most once.' },
  { id: "work-case", for: "work", file: S + "work.tsx", media: "optional", uses: "Radix Dialog (lightbox)", fits: "1-2 deep projects",
    summary: "One or two in-depth projects: summary, lead image, three labelled parts in columns, optional image strip.",
    example: `{ kind: "work-case", title: "Case study", items: [{ title: "..", year: "2025", kind: "..", summary: "..", image: { src: "assets/a.jpg", alt: "..", width: 2000, height: 1250 }, parts: [{ label: "The question", value: ".." }, { label: "What I did", value: ".." }, { label: "Result", value: ".." }] }] },`,
    notes: "Never invent results; leave a part out rather than guess." },
  { id: "cv-ledger", for: "experience, education", file: S + "lists.tsx", media: "none", uses: "", fits: "one dated list",
    summary: "Dates column, then role, organisation and one line. Newest first; end omitted = now.",
    example: `{ kind: "cv-ledger", id: "experience", title: "Experience", items: [{ role: "..", org: "..", start: "2024", note: ".." }] },` },
  { id: "cv-split", for: "experience, education", file: S + "lists.tsx", media: "none", uses: "", fits: "2-3 short lists side by side",
    summary: "Two or three short lists under one heading (e.g. Experience | Education). Counts as both sections; use once.",
    example: `{ kind: "cv-split", id: "experience", title: "Experience and education", groups: [{ label: "Experience", items: [{ role: "..", org: "..", start: "2023", end: "2024" }] }, { label: "Education", items: [] }] },` },
  { id: "skills-groups", for: "skills", file: S + "lists.tsx", media: "none", uses: "", fits: "grouped skills, no bars",
    summary: "Labelled groups, inline like a sentence or as short columns. Words only.",
    example: `{ kind: "skills-groups", title: "Skills", style: "inline", groups: [{ label: "Tools", items: ["..", ".."] }] },`,
    notes: 'style "inline" for 1-2 groups, "columns" for 3-4. No levels except language levels in words.' },
  { id: "entries-list", for: "writing, talks, awards, custom", file: S + "lists.tsx", media: "none", uses: "", fits: "titled dated entries",
    summary: "Citation-style list: title (linked if href), source in italics, year at inline-end, optional note.",
    example: `{ kind: "entries-list", id: "writing", title: "Writing", size: "normal", items: [{ title: "..", source: "..", year: "2025", href: "https://.." }] },`,
    notes: 'size "large" sets titles at display size (2-5 items).' },
  { id: "offer-list", for: "services", file: S + "lists.tsx", media: "none", uses: "", fits: "freelance offers",
    summary: "Services as large-type rows; name at display size, one sentence beside it. No icons, no boxes.",
    example: `{ kind: "offer-list", id: "services", title: "Commissions", note: "..", items: [{ name: "..", text: ".." }] },` },
  { id: "quote-pull", for: "quote", file: S + "closing.tsx", media: "none", uses: "", fits: "one real quote",
    summary: "One quotation at display size with hanging marks (added automatically) and attribution.",
    example: `{ kind: "quote-pull", quote: "..", by: "Name, role", band: "accent" },`,
    notes: "Only a real quote from the brief. Do not type quotation marks." },
  { id: "contact-large", for: "contact", file: S + "closing.tsx", media: "none", uses: "", fits: "contact is the goal",
    summary: "Invitation line, then the main contact set very large, then a row of other links.",
    example: `{ kind: "contact-large", title: "Contact", invite: "..", primary: { label: "name@example.com", href: "mailto:name@example.com" }, links: [{ label: "LinkedIn", href: "https://.." }], size: "large" },`,
    notes: 'size "huge" only if the primary label is 24 characters or fewer.' },
  { id: "contact-split", for: "contact", file: S + "closing.tsx", media: "none", uses: "", fits: "several channels, calm",
    summary: "Heading and invitation | list of channels with visible addresses.",
    example: `{ kind: "contact-split", title: "Contact", invite: "..", channels: [{ label: "Email", value: "name@example.com", href: "mailto:name@example.com" }] },` },
  { id: "footer-colophon", for: "footer", file: S + "closing.tsx", media: "none", uses: "", fits: "always (automatic)",
    summary: "Added automatically: copyright, typefaces used, back to top. Nothing to write." },
];

/** One entry per line: readable, and about half the tokens of pretty JSON. */
export function compact(m) {
  const v = (x) => Array.isArray(x) && x.length && typeof x[0] === "object" ? "[\n    " + x.map((e) => JSON.stringify(e)).join(",\n    ") + "\n  ]" : JSON.stringify(x);
  return "{\n" + Object.entries(m).map(([k, x]) => "  " + JSON.stringify(k) + ": " + v(x)).join(",\n") + "\n}\n";
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const dir = join(root, "kit/docs/sections");
  mkdirSync(dir, { recursive: true });
  for (const s of sections) {
    const md = [`# ${s.id}`, "", s.summary, "", `- for: ${s.for}`, `- fits: ${s.fits}`, `- media: ${s.media}`, s.uses ? `- uses: ${s.uses}` : null,
      s.notes ? `- notes: ${s.notes}` : null, "", s.example ? "In `src/site.ts`:\n\n```ts\n" + s.example + "\n```" : null].filter((l) => l !== null).join("\n");
    writeFileSync(join(dir, `${s.id}.md`), md.trim() + "\n");
  }
  const mp = join(root, "kit/manifest.json");
  const m = JSON.parse(readFileSync(mp, "utf8"));
  m.sections = sections.map((s) => ({ id: s.id, for: s.for, media: s.media, fits: s.fits, doc: `docs/sections/${s.id}.md` }));
  writeFileSync(mp, compact(m));
  console.log(`wrote ${sections.length} section docs and manifest sections`);
}
