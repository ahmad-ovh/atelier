// The content contract. src/site.ts must satisfy `Site`; `npm run build` type-checks it.
// In any text, *stars* mark a phrase (used by the marked-phrase signature).
import type { Direction } from "./direction";
export type { Direction } from "./direction";

export type Img = { src: string; alt: string; width?: number; height?: number };
export type Link = { label: string; href: string };
export type Fact = { label: string; value: string };
/** Optional on every section: a full-width ground. Use at most one band per site (except layout "banded"). */
type Base = { id?: string; band?: "surface" | "accent" | "ink" };

export type WorkItem = { title: string; year?: string; kind?: string; text?: string; link?: Link; image?: Img };

export type Section =
  | (Base & { kind: "intro-statement"; name: string; role?: string; headline: string; subline?: string; meta?: string; size?: "xl" | "xxl"; align?: "start" | "offset"; tall?: boolean })
  | (Base & { kind: "intro-portrait"; name: string; role?: string; headline: string; meta?: string; image: Img; imageSide?: "end" | "start"; crop?: "tall" | "square" | "wide"; stagger?: boolean })
  | (Base & { kind: "intro-index"; name: string; headline: string; facts: Fact[]; fit?: "wide" | "natural" })
  | (Base & { kind: "intro-banner"; name: string; headline: string; image: Img; caption?: string; height?: "tall" | "medium"; focus?: "center" | "top" | "bottom" })
  | (Base & { kind: "about-prose"; title: string; paragraphs: string[]; pull?: string; notes?: string[] })
  | (Base & { kind: "about-facts"; title: string; paragraphs: string[]; facts: Fact[]; image?: Img })
  | (Base & { kind: "work-index"; title: string; items: WorkItem[]; preview?: "hover" | "inline" | "none" })
  | (Base & { kind: "work-feature"; title: string; items: (WorkItem & { width?: "full" | "wide" | "narrow"; align?: "start" | "end" })[] })
  | (Base & { kind: "work-mosaic"; title: string; items: (WorkItem & { image: Img; size?: "regular" | "wide" | "tall" | "big" | "full" })[] })
  | (Base & { kind: "work-case"; title: string; items: { title: string; year?: string; kind?: string; summary: string; image?: Img; parts: Fact[]; extra?: Img[] }[] })
  | (Base & { kind: "cv-ledger"; title: string; items: { role: string; org?: string; start: string; end?: string; note?: string }[] })
  | (Base & { kind: "cv-split"; title: string; groups: { label: string; items: { role: string; org?: string; start: string; end?: string }[] }[] })
  | (Base & { kind: "skills-groups"; title: string; style?: "inline" | "columns"; groups: { label: string; items: string[] }[] })
  | (Base & { kind: "entries-list"; title: string; size?: "normal" | "large"; items: { title: string; source?: string; year?: string; href?: string; note?: string }[] })
  | (Base & { kind: "offer-list"; title: string; note?: string; items: { name: string; text: string }[] })
  | (Base & { kind: "quote-pull"; quote: string; by: string; align?: "start" | "offset" })
  | (Base & { kind: "contact-large"; title: string; invite: string; primary: Link; links?: Link[]; size?: "large" | "huge" })
  | (Base & { kind: "contact-split"; title: string; invite?: string; channels: (Link & { value: string })[] });

export type SectionKind = Section["kind"];

export type Site = {
  lang: "en" | "ar";
  name: string;
  /** browser tab title, e.g. "Name, role" */
  title: string;
  /** 1-2 sentences for search engines and link previews */
  description: string;
  direction: Direction;
  nav: { kind: "nav-bar" | "nav-rail"; role?: string; links: Link[]; sticky?: boolean; contact?: Link };
  sections: Section[];
  /** marked-phrase only: "italic" (default) | "underline" */
  mark?: "italic" | "underline";
};
