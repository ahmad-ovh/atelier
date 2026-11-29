# atelier (the design kit)

Downloaded by the Website Designer skill as `atelier-kit.zip` from the
release matching its version. Readers: start with `manifest.json`.

- `app/`: a Vite + React + TypeScript + Tailwind CSS v4 site. `npm ci`, then
  `npm run build` type-checks `src/site.ts`, builds, and pre-renders into
  `publish/` (relative paths: works on Netlify Drop and GitHub Pages).
- `app/src/site.ts`: example content; the only file a site author writes.
- `app/src/kit/direction.ts`: type pairs, tested colour strategies and scales
  that turn `direction` choices into CSS variables.
- `direction/*.md`: rules to derive those choices from a person.
- `docs/sections/*.md`: props and an example for each of the 21 components.

Licence: MIT (`LICENSE`); third-party notices in `THIRD-PARTY.md`.
