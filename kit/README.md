# atelier (the design kit)

Downloaded by the Website Designer skill as `atelier-kit.zip` from the
GitHub release matching its version. Readers: start with `manifest.json`.

- `app/`: Vite + React + TypeScript + Tailwind CSS v4 site template. Run
  `npm ci`, then `npm run build` to type-check, bundle, and pre-render static
  HTML into `publish/` (relative URLs: works on Netlify Drop and GitHub Pages).
- `app/src/site.ts`, `app/src/App.tsx`, `app/src/styles.css`, `app/src/sections/`:
  site-editable files for each generated website (`site.ts` ships with example
  content).
- `app/src/components/{ui,magic,motion}/`: vendored, token-themed UI building
  blocks (shadcn/ui, Magic UI, Motion Primitives, Lucide SVG icons).
- `app/src/kit/direction.ts`: type pairs, high-contrast colour strategies, and
  scales that turn `direction` choices into CSS variables.
- `design-systems.json`: 5 curated site-type systems (`portfolio`, `studio`,
  `landing`, `editorial`, `creator`) used by `KIT design` to write `MASTER.md`.
- `direction/*.md`: colour, typography, and signature rules.
- `docs/components.md`, `docs/patterns.md`, `docs/sections/*.md`: component props
  and composable pattern recipes.

License: Atelier Personal & Non-Commercial ShareAlike License (`LICENSE`);
third-party open-source notices in `THIRD-PARTY.md`.
