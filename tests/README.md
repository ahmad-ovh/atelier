# Tests

| Command | What it checks |
|---|---|
| `node tools\build.mjs` | Repo validator (versions, manifest/types/registry/docs, styling rules, skills, links, personal data) + builds 6 release assets into `dist/` |
| `node tests\tools\contrast.mjs` | All 6 colour strategies at every hue: body >= 7:1, accent >= 4.5:1 |
| `node tests\smoke.mjs` | End-to-end in a path with spaces and Arabic: `doctor`, tampered kit rejected, `setup` from `dist/`, photo resize (+ EXIF rotation and HEIC on macOS), `design` (`MASTER.md`), `build` + `check`, `publish` (`publish-site.zip`), pre-rendered RTL HTML, relative URLs, tamper detection |
| `node tests\tools\serve.mjs <dir>` + `node tests\tools\shoot.mjs <url> <out>` | Full-page screenshots at 1440 / 390 / 320 px widths |
| `node tests\tools\interact.mjs <url>` | Phone menu, image lightbox, reduced motion, pre-rendered meta, zero JS errors |

`tests/sites/` holds sample configurations (`persona-en`, `persona-ar`, `gallery-en`, `gallery-ar`, using fictional profiles). CI runs validate, contrast, and smoke on Windows and macOS (Node 22.12 and 24).

## Last local run (Windows 11, 30 Nov 2026)
- **Contrast:** `CONTRAST_OK all 6 strategies pass at every hue`.
- **Build & Validator:** `VALIDATE_OK v1.0.0: 21 sections, manifest 5144 bytes (~1286 tokens)`, `BUILD_OK v1.0.0 -> dist/`.
- **Smoke suite:** `SMOKE_OK 11 checks` (macOS-only `sips` EXIF/HEIC checks skipped on Windows).
- **8-site stress simulation:** Built and visually inspected 8 end-to-end projects covering all 5 `design-systems.json` archetypes (`portfolio`, `studio`, `landing`, `editorial`, `creator`) in English LTR and Arabic RTL across media levels M0–M3; all passed `KIT design`, `KIT build`, and `KIT check`.
