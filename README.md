# Atelier

> Turn a short AI chat into a custom personal website — portfolios, solo studios, freelance landing pages, and academic hubs — with zero coding required.

[العربية](README.ar.md)

Atelier walks you through making a real website in three simple parts: have a quick conversation with Claude to gather your words, let Google Antigravity design and build the pages on your computer, and drag one ready-made ZIP file onto Netlify Drop to put it online for free.

| | |
|---|---|
| ![Systems engineer portfolio: crisp light mode, Bento project cards, live metrics](docs/screenshots/example-engineer-en.jpg) | ![Infrastructure engineer portfolio: obsidian dark mode, no-photo focus card, Bento + marquee](docs/screenshots/example-portfolio-dark.jpg) |
| ![Architectural photography studio: obsidian dark mode, work-first 21:9 hero, zero SaaS clutter](docs/screenshots/example-studio-dark.jpg) | ![Arabic illustration studio: crisp light RTL layout, emerald accent, botanical print plates](docs/screenshots/example-studio-ar.jpg) |
| ![UX sprint landing page: conversion hero, fixed-scope offers, FAQ accordion](docs/screenshots/example-landing-en.jpg) | ![Academic bioethics dossier: obsidian dark mode, calm reading hierarchy, tabbed papers](docs/screenshots/example-editorial-dark.jpg) |

*Shown with fictional profiles and sample photography.*

## Downloads

[Browse all files on the Latest Release page](https://github.com/ahmad-ovh/atelier/releases/latest) or grab what you need directly:

| File | What it is for |
|---|---|
| [website-planner.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner.zip) | **Step 1 (Claude):** Upload in Claude (`Customize > Skills`) to plan your website text. |
| [website-planner-prompt.txt](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner-prompt.txt) | **Step 1 backup:** Copy-paste into any Claude chat if you cannot upload skills. |
| [my-website.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/my-website.zip) | **Step 2 (Antigravity):** Ready-to-use project folder with the Designer assistant already inside *(recommended for most people)*. |
| [website-designer.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-designer.zip) | **Optional:** Standalone Designer skill if you prefer installing it globally in Antigravity. |
| [atelier-kit.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/atelier-kit.zip) | **Automatic / Offline:** Downloaded automatically on first run; only download manually if you have slow or restricted internet ([Offline Setup](docs/offline-setup.md)). |

## Quick Start (3 Easy Steps)

**Before you begin:** You only need free personal accounts on [Claude](https://claude.ai) and [Google Antigravity](https://antigravity.google), plus [Node.js (LTS)](https://nodejs.org) installed on your computer using the default installer options.

1. **Plan your words** — In Claude, turn on *Code execution and file creation*, upload `website-planner.zip` (or paste `website-planner-prompt.txt`), and write **"Plan my personal website."** Upload your resume or answer two short rounds of questions, then download `site-brief.md`.
2. **Build your site** — Unzip `my-website.zip`, put `site-brief.md` inside the folder and your photos inside `assets/`, open that folder in Antigravity, and type `/website-designer`. Click **Allow / Accept** when Antigravity asks to run setup.
3. **Go live in seconds** — Atelier builds your site and packs **`publish-site.zip`** right inside your project folder. Open [Netlify Drop](https://app.netlify.com/drop) (or `https://netlify.app/go`), sign in for free, and drag `publish-site.zip` onto the page.

Need detailed screenshots and plain-language instructions? Read the **[Full Step-by-Step Guide (EN)](docs/guide-en.md)** · **[دليل الاستخدام الكامل (AR)](docs/guide-ar.md)** · **[Offline & Slow Internet Setup](docs/offline-setup.md)**

## What You Can Make

Atelier automatically shapes your site around what you actually do, rather than squeezing everyone into the same template:

- **Portfolio & Builder** — highlight projects in clean Bento cards, pop-up case studies, and experience timelines.
- **Solo Studio & Gallery** — wide showcase photography and zoomable lightboxes with zero tech clutter.
- **Freelance & Indie Landing Page** — clear headline, service/offer cards, 3-step process, and an interactive FAQ.
- **Editorial & Academic Dossier** — calm, book-like reading hierarchy with tabbed papers, talks, and CV entries.
- **Creator & Maker Hub** — spotlight newsletters, tools, downloads, and social links in one personal space.

## Why Atelier

- **No generic AI templates** — Picks readable high-contrast color palettes, curated font pairs, and tailored section layouts automatically instead of purple gradients and cookie-cutter 3-column boxes.
- **English & Arabic (RTL)** — Built-in right-to-left layout, proper spacing, and crisp Arabic + Latin font pairings.
- **Safety & polish built in** — Automatically optimizes large photos, checks spelling/layout issues, and shows you a privacy summary of every email, link, or file that will be public before you publish. *(Under the hood: React, TypeScript, Tailwind CSS, shadcn/ui, Magic UI, and Motion Primitives.)*

## License

Licensed under the **Atelier Personal & Non-Commercial ShareAlike License** — see [LICENSE](LICENSE).

- **Free for personal use:** Anyone may use Atelier for personal, educational, or non-commercial purposes, including building a personal website for a single individual (company, agency, and brand websites are not covered as personal sites).
- **ShareAlike & attribution on modifications:** Modified or forked distributions must use the exact same license and retain clear attribution to both `ahmad-ovh` and the modifier.
- **Commercial use:** Commercial, client, or organizational use requires prior written permission and attribution from `ahmad-ovh`.

Third-party open-source packages and vendored UI components remain under their respective licenses; see [THIRD-PARTY.md](THIRD-PARTY.md).
