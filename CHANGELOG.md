# Changelog

All notable changes. Versions follow `VERSION`; release tags are `v<version>`.

## [1.0.0] - 2026-11-30

First public release of **Atelier**.

### What to download

- **`website-planner.zip`** — Upload to Claude (`Customize > Skills`) to plan your website text in a short chat.
- **`website-planner-prompt.txt`** — Paste-in backup for Claude if skill upload is unavailable.
- **`my-website.zip`** — Ready-to-use project folder with the Designer skill pre-installed *(recommended for most people)*.
- **`website-designer.zip`** — Standalone Designer skill (for global installation in Google Antigravity).
- **`atelier-kit.zip`** — Design kit downloaded automatically by the Designer on first run (only download manually for offline or restricted networks).
- **`SHA256SUMS.txt`** — File checksums for verification.

Need help getting started? Read the [English Guide](https://github.com/ahmad-ovh/atelier/blob/main/docs/guide-en.md), [Arabic Guide (دليل الاستخدام)](https://github.com/ahmad-ovh/atelier/blob/main/docs/guide-ar.md), or [Offline Setup](https://github.com/ahmad-ovh/atelier/blob/main/docs/offline-setup.md).

### What is new in 1.0.0

- **Website Planner (Claude skill + paste-in prompt):** Two quick, user-friendly interview rounds (or resume/CV upload), automatic choice among 5 personal site systems (`portfolio`, `studio`, `landing`, `editorial`, `creator`), and structured copy exported as `site-brief.md`.
- **Website Designer (Antigravity skill + `kit.mjs`):** Includes `doctor`, `setup`, `design`, `build`, `check`, `preview`, and `publish`, with pinned, SHA-256 verified kit download, automatic image sizing/EXIF rotation, and pre-publish privacy summary.
- **Design System Generator (`KIT design` -> `MASTER.md`):** Generates tailored palettes, EN/AR typography pairings, layout dials, and composable block selections from `kit/design-systems.json`.
- **UI Architecture:** React 19, Vite, TypeScript, Tailwind CSS v4, and vendored **shadcn/ui**, **Magic UI**, **Motion Primitives**, and **Lucide** icons with full pre-rendered HTML and English LTR / Arabic RTL support.
- **One-Drag Publishing (`KIT publish`):** Packs `website/publish/` into `publish-site.zip` ready to drag straight onto Netlify Drop.
