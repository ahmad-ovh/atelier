# Contributing

## Layout

```
kit/            the design kit downloaded by the Designer (released as atelier-kit.zip)
  app/          Vite + React + TypeScript + Tailwind v4 site template (exact versions + lockfile)
    src/site.ts           the only file a site author writes (example content)
    src/kit/              components, typed art direction, vendored UI (shadcn/Radix patterns)
  direction/    rules that turn a person into an art direction (read by the Designer)
  docs/sections/  one short doc per component (generated)
  manifest.json   compact index (generated sections)
skills/         website-planner (claude.ai) and website-designer (Antigravity), independent
template/       files of the my-website.zip project folder
docs/           guides, handoff format, maintainers and organisers notes
tools/          sections.mjs (catalogue), validate.mjs, build.mjs
tests/          smoke.mjs (CI), sites/ (persona and gallery site.ts), tools/
```

## Rules for components
- Tokens only: Tailwind classes built on the `--pk-*` variables (`bg-ground`,
  `text-ink`, `text-step-3`, `gap-s4`, `display`, `meta`). No colour values,
  no default palette (zinc, slate...), no gradients, shadows, blur or large radii.
- Logical directions only (`ms-`, `pe-`, `start-`, `border-s`, `text-start`),
  so Arabic (RTL) works without extra code.
- Content always visible without JavaScript; animation only through `Reveal`
  (headings), respecting reduced motion.
- No new npm dependency without a licence check that allows redistribution,
  an entry in `THIRD-PARTY.md` and a size check of `node_modules`.

## Add a section
1. Add the kind and its props to `Section` in `kit/app/src/kit/types.ts`.
2. Write the component in `kit/app/src/kit/sections/` (use `Section` from
   `core.tsx`) and register it in `registry` in `App.tsx`.
3. Add an entry to `tools/sections.mjs` (summary, fits, example) and run
   `node tools/sections.mjs` (writes the doc and manifest entry).
4. Use it in `tests/sites/gallery-en.ts` and `gallery-ar.ts`; build both
   and look at them at 1440, 390 and 320 px wide.
5. Run `node tools/build.mjs` (includes `tools/validate.mjs`) and `node tests/smoke.mjs`.

## Validator
`node tools/validate.mjs` checks: one version everywhere; catalogue =
manifest = types = registry = docs; styling rules above; skill frontmatter
and language rule; relative links and release asset names in Markdown; no
real-looking emails or GitHub identities other than `ahmad-ovh`.

## Changes to skills
Keep both skills short, explicit and testable by a weaker model: numbered
steps, concrete checks, one status line per command. Update the handoff
format only in `docs/site-brief-format.md` (the build copies it into both skills).
