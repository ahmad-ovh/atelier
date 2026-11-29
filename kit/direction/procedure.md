# Art direction procedure

Goal: ONE direction derived from this person's field, material and words, so
two people never get the same site recoloured. Each step fills one field of
`direction` in `src/site.ts` (the build checks the values). Record the
answers in `direction.md` (template at the end). Do not code before step L.

## A. Read the person (site-brief.md)

- **F** = `field_family`; if missing map `field`: art, design, photo,
  architecture, fashion = visual; software, data, engineering = tech;
  biology, chemistry, physics, maths = science; history, literature, law,
  politics, journalism, languages = humanities; business, marketing,
  finance = business; medicine, nursing, pharmacy, psychology = health;
  teaching, social work, NGO = education; music, theatre, film, sport = performance.
- **M**: M0 no images; M1 portrait only; M2 one to three work images; M3 four or more.
- **S** = number of entries in `sections`.
- **SEED** = the number printed by `KIT setup` (0-59, from the name).
- **pick(list, k)** = item number (SEED + k) mod (list length), counting from 0.
  Example: SEED 37, list of 3, k = 2: 39 mod 3 = 0, the first item.
- `likes`, `avoid` and "Notes for the designer" override any table when they clearly point somewhere.

## B. layout

| F | options |
|---|---|
| visual | offset, column, banded |
| tech | offset, rail, column |
| science | column, rail |
| humanities | column, rail, offset |
| business | banded, offset |
| health | column, banded |
| education | banded, column |
| performance | banded, offset |

S <= 4: never rail. S >= 6 and F tech/science/humanities: rail. Else `pick(options, 0)`.
rail needs `nav.kind: "nav-rail"`; every other layout uses `"nav-bar"`.

## C. head (section heading style)

column: rule, large - offset: margin, rule - rail: rule, quiet - banded: large, quiet. `pick(options, 1)`.

## D. type -> type-pairs.md (k = 2)

## E. scale

`restrained` for science, health, humanities with S >= 6; `dramatic` for
visual, performance, or an intro headline of 10 words or fewer; else `confident`.

## F. density

`1.2` if S <= 4 or tone/likes say calm, quiet, minimal, space; `0.85` if
S >= 7 or 6+ CV entries; else `1`.

## G. color, hue, accent -> color.md (k = 3, 4)

## H. images, radius

`images: "mono"` when photos differ in quality or lighting, or for paper
colour with science/humanities; else `"natural"`. `radius: 0`; `4` only if
tone says soft/friendly/warm. Never above 6.

## I. motion

`none` for science, humanities, health, or tone calm/serious; `lively` for
visual, performance, tech with M2+; else `quiet`. You never add animation
yourself: the kit animates section titles only, and never under reduced motion.

## J. composition & patterns (run `KIT design` -> read `MASTER.md` + `.kit/docs/patterns.md`)

`KIT design` reads `site-brief.md` and `.kit/design-systems.json`, resolves the
site type (`portfolio`, `studio`, `landing`, `editorial`, or `creator`), sets the
3 dials (`DESIGN_VARIANCE`, `VISUAL_DENSITY`, `MOTION_INTENSITY`), and writes
`<project>/MASTER.md` with:
1. The exact `direction` object for `website/src/site.ts`.
2. The exact block IDs (`nav`, `hero`, `showcase`, `support`) to read from `.kit/docs/patterns.md`.
3. The explicit **Banned** list for that site type.

Read **only** the block IDs named in `MASTER.md`, never full unrelated templates.
Hero rule: the intro (name, role/headline, primary CTA, and lead image/card) MUST fit comfortably inside a `1440x900` first screen without awkward overflow.

Craft rules (apply on every site):
- Card elevation: always use `bg-card` on cards (never `bg-ground` on dark/tinted pages) so surfaces lift cleanly off the page ground.
- Navigation clarity: never combine a sticky top navbar with a fixed bottom `Dock`, and only link `#anchors` to top-level `<section id="...">` elements (never inside inactive `TabsContent`).
- Photo cohesion: if photos have clashing or neon lighting against the palette, set `direction.images: "mono"` or use neutral framing.
- Arabic polish: always use `contemporary` (`Alexandria` + `IBM Plex Sans Arabic`) or `kufi-modern` (`IBM Plex Sans Arabic`) with `1.3` heading leading, `1.8` body leading, and generous card padding.

Fallback preset mapping (only if building a `site.ts`-only page):
| brief section | component |
|---|---|
| intro | M3 + F visual/performance: intro-banner; a portrait: intro-portrait; M0 + F science/humanities/tech: intro-index; else intro-statement |
| about | portrait not used by the intro: about-facts with image; 2+ paragraphs: about-prose; else about-facts |
| work | M3 + F visual/performance: work-mosaic; 2-5 items with images: work-feature; 1-2 deep projects: work-case; else work-index |
| experience + education | both with <= 4 entries: one cv-split; else cv-ledger each |
| skills | skills-groups (inline <= 2 groups, columns 3-4) |
| writing, talks, awards, custom | entries-list |
| services | offer-list |
| quote | quote-pull (only a real quote) |
| contact | goal jobs/commissions/clients: contact-large; else contact-split |

intro-banner uses the strongest work image; do not repeat it in work.
Two list-like sections next to each other: give one `size: "large"` or a band.
At most one `band` per site (layout banded adds its own).

## K. signature -> signatures.md (k = 5)

## L. direction.md, then critique

```markdown
# Direction for <name>
F: ..  M: ..  S: ..  SEED: ..
layout .. / head .. / type .. / scale .. / density .. / color .. hue .. accent ..
images .. / radius .. / motion .. / signature ..
Sections: intro=<id>, ..., contact=<id>
Why it fits (2 sentences: their field, material, words):
Critique: 1) avoid respected? 2) banned look? 3) one thing from THIS person:
```

Critique: change anything that contradicts `avoid` or lands on a banned look
(color.md, quality checklist). If nothing comes from this person's own
material or words, make the signature come from their content.
