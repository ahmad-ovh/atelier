# Third-party software and fonts

This project's own skills, kit structure, and documentation are licensed under
the Atelier Personal & Non-Commercial ShareAlike License (free for singular
personal/non-commercial use; modifications must carry the same license with
attribution to `ahmad-ovh` and the modifier; commercial and company use require
permission and attribution from `ahmad-ovh` — see `LICENSE`). It uses or adapts
the following third-party open-source packages and components. Versions are
pinned in `kit/app/package-lock.json`.

| what | how it is used | licence |
|---|---|---|
| React, React DOM | npm dependency | MIT |
| Vite, @vitejs/plugin-react | npm build tool | MIT |
| Tailwind CSS, @tailwindcss/vite | npm build tool | MIT |
| TypeScript | npm build tool (type-check only) | Apache-2.0 |
| Radix UI (`radix-ui`) | npm dependency: Accordion, Avatar, Dialog, Direction, Separator, Slot, Tabs, Tooltip | MIT |
| shadcn/ui | vendored & themed in `kit/app/src/components/ui/` (Button, Card, Badge, Tabs, Accordion, Dialog, Sheet, Separator, Avatar, Tooltip) | MIT, (c) shadcn |
| Magic UI | vendored & themed in `kit/app/src/components/magic/` (BentoGrid, BlurFade, BorderBeam, Dock, Marquee, NumberTicker, TextAnimate) | MIT, (c) Magic UI Design |
| Motion Primitives | patterns adapted in `kit/app/src/components/motion/` (Spotlight, AnimatedBackground, Magnetic, Tilt, GridPattern) | MIT, (c) ibelick |
| Motion (`motion`) | npm dependency: reveal, dock, and text animations | MIT |
| Lucide | icon SVG paths inlined in `kit/app/src/components/ui/icons.tsx` (the full package is not installed) | ISC, (c) Lucide Contributors |
| class-variance-authority, clsx, tailwind-merge | npm dependencies | Apache-2.0 / MIT / MIT |
| Google Fonts families listed in `kit/direction/type-pairs.md` | loaded from fonts.googleapis.com when a site is viewed | SIL Open Font License 1.1 |

Considered and not included: React Bits (MIT + Commons Clause: no
redistribution of its components) and Aceternity UI (licence forbids
redistributing source files).

Fonts are not bundled. Sites built with the kit request them from Google
Fonts, which means visitors' browsers contact Google's servers. Mention this
in a privacy note if your context requires it.
