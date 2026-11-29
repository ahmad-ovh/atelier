# Quality checklist (step 6)

Answer each line yes/no while looking at the page or preview. Every "no" is a fix
in your site files (`website/src/site.ts`, `website/src/App.tsx`,
`website/src/styles.css`, or `website/src/sections/*`) — never in core kit
files.

## Content
- [ ] Every sentence comes from the brief. No invented numbers, clients,
      testimonials, awards, skill levels or "years of experience".
- [ ] No empty sections, empty labels or links that go nowhere.
- [ ] Name visible in the first screen; headline readable in 5 seconds.

## Type and composition
- [ ] Headings look like the chosen pair, not Times or Arial (if they do, the
      computer is offline: say so, do not change fonts).
- [ ] Clear size steps: intro headline >> section titles >> text >> small text.
- [ ] Matches `MASTER.md` (site type, palette, font pair, target cadence, dials).
- [ ] Sections differ in structure; no run of three that look alike.
- [ ] Arabic: text aligned right, no letter-spacing, no italics.

## Colour and images
- [ ] Only the kit's colours (`bg-ground`, `bg-card`, `text-ink`, `text-accent`, etc.) and `bg-card` lifts cleanly off `bg-ground`.
- [ ] Photos sharp, not stretched, and cohesive in colour temperature with the palette (use `images: "mono"` if lighting clashes).
- [ ] No floating `Dock` or sticky header overlapping cards or text.

## Phone (390 px)
- [ ] No sideways scrolling; long emails wrap at `@` or dots.
- [ ] Menu button opens the links; nothing overlaps; the name is not cut off.

## Banned
- Purple/violet-cyan neon gradients, heavy glassmorphism, or dark-mode neon glow.
- Cream background with terracotta accent; near-black with acid green.
- Developer clichés (`>_` prompts, fake terminal headers, KPI stat bars) on non-technical/studio sites.
- Unrequested decorative badges/eyebrows above every heading or `01 / 02 / 03` numbering.
- Animation on everything, parallax scroll hijacking, typing effects, or custom cursors.
- Skill progress bars, percentages, star ratings, or decorative emoji rows.
- Generic filler intros ("Hi, I'm", "Welcome to my website", "passionate about", "crafting digital experiences").
