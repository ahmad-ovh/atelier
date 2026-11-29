# Quality checklist (step 6)

Answer each line yes/no while looking at the screenshots or the page. Every
"no" is a fix in `site.ts` (other text, other option, other component), never
in other files.

## Content
- [ ] Every sentence comes from the brief. No invented numbers, clients,
      testimonials, awards, skill levels or "years of experience".
- [ ] No empty sections, empty labels or links that go nowhere.
- [ ] Name visible in the first screen; headline readable in 5 seconds.

## Type and composition
- [ ] Headings look like the chosen pair, not Times or Arial (if they do, the
      computer is offline: say so, do not change fonts).
- [ ] Clear size steps: intro headline >> section titles >> text >> small text.
- [ ] One idea you can point at: the signature from direction.md.
- [ ] Sections differ in structure; no run of three that look alike.
- [ ] Arabic: text aligned right, no letter-spacing, no italics.

## Colour and images
- [ ] Only the kit's colours (you never wrote any), and `bg-card` lifts cleanly off `bg-ground`.
- [ ] At most one coloured band (unless layout banded).
- [ ] Photos sharp, not stretched, and cohesive in colour temperature with the palette (use `images: "mono"` if lighting clashes).
- [ ] No floating `Dock` or sticky header overlapping cards or text.

## Phone (390 px)
- [ ] No sideways scrolling; long emails wrap at @ or dots.
- [ ] Menu button opens the links; nothing overlaps; the name is not cut off.

## Banned (never present; the kit cannot produce them unless files are edited)
- Card grids, glass, gradients, glow, neon on black, shadows.
- Cream background with terracotta accent; near-black with acid green.
- Small uppercase "eyebrow" labels above every heading; 01 / 02 / 03 numbering.
- Animation on everything; parallax; typing effects; custom cursors; carousels.
- Skill bars, percentages, star ratings; emoji or icon rows as decoration.
- "Hi, I'm", "Welcome to my website", "passionate about", "crafting digital experiences".
