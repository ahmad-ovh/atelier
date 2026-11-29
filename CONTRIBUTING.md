# Contributing

## Layout

```text
kit/                  design kit downloaded by the Designer (released as atelier-kit.zip)
  app/                Vite + React + TypeScript + Tailwind v4 site template (pinned versions + lockfile)
    src/site.ts       example site data and direction object
    src/App.tsx       page composition & navigation (editable per site)
    src/styles.css    theme tokens & overrides (editable per site)
    src/sections/     per-site custom composed sections (editable per site)
    src/components/   vendored UI blocks: ui/ (shadcn), magic/ (Magic UI), motion/ (Motion Primitives)
    src/kit/          core direction engine, types, primitive helpers, and section components
  design-systems.json 5 curated site-type systems read by KIT design
  direction/          palette, typography, signatures, and procedure docs
  docs/               components.md, patterns.md, and sections/*.md
  manifest.json       compact kit index (generated sections)
skills/               website-planner (Claude) and website-designer (Antigravity), independent
template/             files of the my-website.zip project folder
docs/                 user guides, offline setup, handoff format, and maintainer notes
tools/                sections.mjs (catalogue), validate.mjs, build.mjs
tests/                smoke.mjs (CI), sites/ (persona and gallery configs), tools/
```

## Rules for components
- Tokens only: Tailwind classes built on the `--pk-*` variables (`bg-ground`,
  `bg-card`, `text-ink`, `text-step-3`, `gap-s4`, `display`, `meta`). No raw
  colour literals, no default Tailwind palette colours (`zinc`, `slate`, ...),
  no gradients, heavy shadows, blur, or large radii inside `kit/app/src/kit/`.
- Logical directions only (`ms-`, `pe-`, `start-`, `border-s`, `text-start`),
  so Arabic (RTL) works without extra code.
- Content always visible without JavaScript; respect `prefers-reduced-motion`.
- No new npm dependency without a licence check that allows redistribution,
  an entry in `THIRD-PARTY.md`, and a size check of `node_modules`.

## Add a section to `kit/app/src/kit/sections/`
1. Add the kind and its props to `Section` in `kit/app/src/kit/types.ts`.
2. Write the component in `kit/app/src/kit/sections/` (use `Section` from
   `core.tsx`) and register it in `registry` in `kit/app/src/kit/App.tsx`.
3. Add an entry to `tools/sections.mjs` (summary, fits, example) and run
   `node tools/sections.mjs` (updates the doc and `manifest.json` entry).
4. Test it in `tests/sites/gallery-en.ts` and `gallery-ar.ts`; inspect both
   builds at 1440, 390, and 320 px wide.
5. Run `node tools/build.mjs` (runs `tools/validate.mjs`) and `node tests/smoke.mjs`.

## Validator
`node tools/validate.mjs` checks: one version everywhere; catalogue =
manifest = types = registry = docs; styling rules above; skill frontmatter
and language rule; relative links and release asset names in Markdown; no
real emails or unexpected GitHub identities.

## Changes to skills
Keep both skills concise, explicit, and easy for non-technical users: numbered
steps, clear checks, one status line per command. Update the handoff format only
in `docs/site-brief-format.md` (`node tools/build.mjs` copies it into both
skills automatically).
