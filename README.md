# Atelier

> Turn a 10-minute AI interview into a bespoke personal website — portfolios, solo studios, freelance landing pages, and editorial hubs, with zero coding.

[العربية](README.ar.md)

Atelier pairs two specialized AI skills that take you from a casual conversation to a deployed React site tailored to what you're actually building:

1. **Website Planner** *(Claude)* — asks two quick, human-friendly rounds of questions (or reads your uploaded CV/resume), picks the right site format (`portfolio`, `studio`, `landing`, `editorial`, or `creator`), writes all final copy, and exports `site-brief.md`.
2. **Website Designer** *(Google Antigravity)* — runs a local design-system generator (`KIT design`) to lock in a high-contrast palette, typography, and composable **shadcn/ui**, **Magic UI**, and **Motion Primitives** blocks tailored to your site type—no generic AI slop and no mismatched developer clichés on creative sites.

| | |
|---|---|
| ![Systems engineer portfolio: crisp light mode, Bento project cards, live metrics](docs/screenshots/example-engineer-en.jpg) | ![Infrastructure engineer portfolio: obsidian dark mode, no-photo focus card, Bento + marquee](docs/screenshots/example-portfolio-dark.jpg) |
| ![Architectural photography studio: obsidian dark mode, work-first 21:9 hero, zero SaaS clutter](docs/screenshots/example-studio-dark.jpg) | ![Arabic illustration studio: crisp light RTL layout, emerald accent, botanical print plates](docs/screenshots/example-studio-ar.jpg) |
| ![UX sprint landing page: conversion hero, fixed-scope offers, FAQ accordion](docs/screenshots/example-landing-en.jpg) | ![Academic bioethics dossier: obsidian dark mode, calm reading hierarchy, tabbed papers](docs/screenshots/example-editorial-dark.jpg) |

*Shown with fictional profiles and sample photography.*

## What You Can Build

`KIT design` matches your brief to one of five focused personal site systems:

- **Portfolio & Builder** — split hero, asymmetric Bento projects, case-study modals, and stack marquee.
- **Solo Studio & Gallery** — minimal header, full-bleed `21:9` lead photography, and image lightboxes with zero tech clichés.
- **Freelance & Indie Landing Page** — above-the-fold value prop, sprint/offer cards, 3-step process, and FAQ accordion.
- **Editorial & Academic Dossier** — calm reading hierarchy, tabbed publications/CV, and zero flashy motion.
- **Creator & Maker Hub** — newsletter/product showcase with Bento highlights and direct links.

## Downloads

Grab the latest release files:

| File | Purpose |
|---|---|
| [website-planner.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner.zip) | Planner skill — upload to Claude (`Customize > Skills`) |
| [website-planner-prompt.txt](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner-prompt.txt) | Plain-text Planner prompt if skill uploads aren't available |
| [my-website.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/my-website.zip) | Ready-to-use project folder with the Designer skill pre-installed |
| [website-designer.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-designer.zip) | Standalone Designer skill (for global Antigravity installation) |

The design kit (`atelier-kit.zip`) is fetched and verified automatically by the Designer on first run.

## Quick Start

**Prerequisites:** [Node.js](https://nodejs.org) (LTS) and [Google Antigravity](https://antigravity.google) installed.

1. **Plan your content** — In Claude, enable *Code execution and file creation*, upload `website-planner.zip` (or paste `website-planner-prompt.txt`), and say **"Plan my personal website."** Upload your resume or answer two short rounds, then download `site-brief.md`.
2. **Build your site** — Unzip `my-website.zip`, drop `site-brief.md` in the folder and your photos into `assets/`, open the folder in Antigravity, and run `/website-designer`. Approve the kit setup command when prompted.
3. **Publish** — Atelier automatically packs your built site into `publish-site.zip` right inside your project folder. Open [Netlify Drop](https://app.netlify.com/drop), sign in for free, and drag `publish-site.zip` onto the page to go live in seconds.

Full walkthrough: [Step-by-step Guide (EN)](docs/guide-en.md) · [دليل الاستخدام (AR)](docs/guide-ar.md)

## Features

- **Zero generic AI slop** — No purple gradients or cookie-cutter 3-column icon cards; distinct archetypes (`BentoGrid`, split studio, RTL academic dossier) with real interactive `Dialog` modals, `Tabs`, `Accordion`, `Marquee`, and `Spotlight` micro-interactions.
- **English & Arabic (RTL)** — Full right-to-left layout, logical CSS spacing, and curated Arabic + Latin font pairings.
- **Built-in guardrails** — Automatic TypeScript checks, image resizing & EXIF orientation fixes, pre-rendered HTML for fast loading and link previews, and a pre-publish privacy summary listing any public emails, numbers, or PDFs.

## License

Licensed under the **Atelier Personal & Non-Commercial ShareAlike License** — see [LICENSE](LICENSE).

- **Free for personal use:** Anyone may use Atelier for personal, educational, or non-commercial purposes, including building a personal website for a single individual (company, agency, and brand websites are not covered as personal sites).
- **ShareAlike & attribution on modifications:** Modified or forked distributions must use the exact same license and retain clear attribution to both `ahmad-ovh` and the modifier.
- **Commercial use:** Commercial, client, or organizational use requires prior written permission and attribution from `ahmad-ovh`.

Third-party open-source packages and vendored UI components remain under their respective licenses; see [THIRD-PARTY.md](THIRD-PARTY.md).
