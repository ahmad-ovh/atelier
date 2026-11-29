# Tests

| command | what it checks |
|---|---|
| `node tools/build.mjs` | validator (versions, manifest/types/registry/docs, styling rules, skills, links, personal data) + release assets |
| `node tests/tools/contrast.mjs` | all 6 colour strategies at every hue: body >= 7:1, accent >= 4.5:1 |
| `node tests/smoke.mjs` | end to end in a folder path with spaces and Arabic: doctor, tampered kit rejected, setup from `dist/`, photo shrinking (+ EXIF rotation and HEIC on macOS), Arabic build, pre-rendered RTL HTML, relative URLs, edit protection |
| `node tests/tools/serve.mjs <dir>` + `node tests/tools/shoot.mjs <url> <out>` | full-page screenshots at real 1440/390/320 px widths (stitched viewport captures: seams can show a 1 px line, sticky bars repeat) |
| `node tests/tools/interact.mjs <url>` | phone menu, image lightbox, reduced motion, pre-rendered meta, no JS errors |

`tests/sites/` holds the `site.ts` files used for the persona and gallery
builds (all people fictional). CI runs build, contrast and smoke on Windows
and macOS (Node 22.12 and 24).

## Last local run (Windows 11, Node 25.9, npm 11.12, Chrome headless; 29 Nov 2026)
- Build: VALIDATE_OK, BUILD_OK, kit ZIP reproducible; contrast OK.
- Smoke: 9/9 PASS. macOS-only checks (sips resize, EXIF, HEIC) not run locally.
- Two personas end to end (English ceramicist, Arabic RTL researcher) and two
  galleries (all components not used by the personas, LTR and RTL): build
  CHECK_OK; no horizontal scroll or overflowing elements at 1440/390/320 px;
  fonts loaded; no console errors; interaction checks all PASS.
- Install: 123 packages, 23-53 s (cold cache 23 s), npm download ~34 MB,
  `node_modules` ~110 MB; build + check ~5 s; JS 133 kB gzip.
- Designer reading per build: ~9.5k tokens (17 files incl. SKILL.md and brief).
- Not run: real claude.ai, real Antigravity, Gemini models, real GitHub release
  download, macOS, Linux, CI itself.
