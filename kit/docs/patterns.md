# Composable Section Patterns

Read **only** the block IDs listed in `MASTER.md` and compose them in `website/src/App.tsx`.
Every block shares the kit's surface tokens (`bg-ground`, `bg-card`, `bg-surface`, `text-ink`, `text-ink-soft`, `border-line`, `bg-accent`) and logical RTL properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`).

## Global Shell

Wrap the app in `<RadixDirection.Provider dir={isRtl ? "rtl" : "ltr"}>` and `<div className="min-h-screen bg-ground text-ink" dir={isRtl ? "rtl" : "ltr"} lang={site.lang}>`.
Keep every nav `#anchor` pointing to a top-level `<section id="...">` (never inside an inactive `<TabsContent>`).

---

## Navigation

### `nav-builder` (portfolio, landing, creator)
Sticky top bar (`h-16`) with `Avatar` (omit `AvatarImage` if M0), `site.name`, compact mono role `Badge`, desktop links + primary `Button variant="accent"`, and mobile `Sheet` drawer.

### `nav-minimal` (studio, editorial)
Clean hairline header (`border-b border-line bg-ground`): `site.name` on start, 2–3 plain text links + single text/button inquiry CTA on end. No avatar, no status badge.

---

## Heroes (pick exact ID from `MASTER.md`; exactly one `<h1>`)

### `hero-split-portrait` (M1+ portfolio / editorial)
```tsx
<section className="relative py-12 md:py-16 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center overflow-hidden">
  <GridPattern width={32} height={32} className="opacity-45" />
  <div className="relative z-10 flex flex-col gap-5">
    {/* Status badge, <h1> display text-[clamp(2.3rem,4.4vw,4.1rem)], 2-line subline, primary/copy CTAs, optional 3-col metrics */}
  </div>
  <div className="relative z-10 overflow-hidden rounded-xl border border-line bg-card aspect-[4/5] max-w-sm mx-auto lg:ms-auto shadow-sm">
    <img src="assets/portrait.jpg" alt={site.name} className="size-full object-cover object-top" />
    <div className="absolute inset-x-3 bottom-3 rounded-lg border border-line bg-ground/90 p-3 backdrop-blur-md flex items-center justify-between gap-2">
      <div><div className="text-sm font-semibold text-ink">{site.name}</div><div className="meta">Role</div></div>
      <Badge variant="accent">Status</Badge>
    </div>
  </div>
</section>
```

### `hero-split-focus` (M0 no-photo split hero)
Same `lg:grid-cols-[1.25fr_0.75fr]` split over `GridPattern`, replacing the portrait column with a crisp `Card className="relative z-10 bg-card"` holding a structured Focus Snapshot (current role, location, availability, and 2–3 factual highlights from the brief).

### `hero-work-first` (studio — vivid photography, zero overlaid text)
```tsx
<section className="pt-12 pb-10">
  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
    <h1 className="display text-[clamp(2.5rem,5vw,4.6rem)] leading-[0.98] max-w-3xl">{/* Headline */}</h1>
    <p className="max-w-xs text-sm text-ink-soft leading-relaxed">{/* Practice + location */}</p>
  </div>
  <button type="button" onClick={() => setLightbox(lead)} className="block w-full text-start group cursor-pointer">
    <div className="overflow-hidden border border-line bg-card aspect-[21/9]">
      <img src="assets/lead.jpg" alt={lead.alt} className="size-full object-cover transition-opacity duration-300 group-hover:opacity-90" />
    </div>
    <div className="flex flex-wrap items-baseline justify-between gap-2 pt-3">
      <span className="display text-lg text-ink">{lead.title}</span>
      <span className="meta">{lead.year} · {lead.kind}</span>
    </div>
  </button>
</section>
```

### `hero-conversion` (landing / creator)
Tight above-the-fold hero with `GridPattern` backdrop, value-proposition `<h1>`, 2-line outcome subline, prominent primary CTA + secondary anchor CTA, and a clean 3-item proof/outcome bar (`border-t border-line`).

---

## Showcases

### `showcase-bento` (portfolio / creator)
`BentoGrid` with featured item (`md:col-span-2`) wrapped with `<BorderBeam size={220} duration={11} />` and `<Spotlight size={200} />`, plus `Dialog` on click.
*Rules:*
- Keep `BentoCard` `background` visuals subtle or aligned at `bottom-4` so they never collide with top-end `meta`.
- Grid balance: in a 3-column `BentoGrid`, use 2 or 4 cards—or if you have 3 cards, span item 1 (`md:col-span-2`) and item 3 (`md:col-span-3`) so row 2 has no empty gap.

### `showcase-studio-plates` (studio)
Asymmetric or 3-column vivid unwashed image plates (`aspect-[4/3]`, `border border-line bg-card`, zero `opacity-20` overlays) with title, year, and 1–2 sentence caption cleanly *under* the image, opening a full `Dialog` lightbox on click.

### `showcase-offers` (landing)
2–3 structured `Card className="relative bg-card"` offer/feature cards with clear scope, deliverables list, `<BorderBeam />` on the primary offer, and direct action button.

### `showcase-dossier` (editorial)
`<Tabs>` switching between **Writing / Research** and **Experience / CV**, rendering clean elevated `Card className="bg-card"` entries with venue, year, and concise abstract.

---

## Supporting Blocks

- `support-marquee`: `<Marquee pauseOnHover>` wrapping `Badge variant="outline" className="bg-card px-4 py-1.5 text-sm font-mono"` for tools/topics.
- `support-process`: 3-step horizontal grid (`md:grid-cols-3`) of clean `Card className="bg-card"` steps (`01`, `02`, `03` or plain step titles).
- `support-ledger`: Hairline-divided rows (`border-t border-line py-4 flex flex-wrap justify-between gap-2`) for exhibitions, press, or dated CV entries.
- `support-faq`: `<Accordion type="single" collapsible>` inside `Card className="bg-card"` for FAQ or coursework details.
- `closing-cta`: Clean `Card className="bg-card"` with invitation headline + direct `mailto:` / link `Button variant="accent"`.
