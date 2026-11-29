# Offline and Slow-Internet Setup

If your internet connection is slow, unreliable, or behind a strict school or office firewall, you can pre-download everything Atelier needs so setting up a project takes seconds with zero downloads.

## Option A — Only the design kit download is blocked

If Antigravity says it could not download `atelier-kit.zip`:

1. Download [atelier-kit.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/atelier-kit.zip) from the [Latest Release page](https://github.com/ahmad-ovh/atelier/releases/latest).
2. Move `atelier-kit.zip` directly into your project folder, right next to `START-HERE.txt` (do **not** unzip it).
3. Run `/website-designer` again — the setup step will find and verify the local ZIP automatically.

## Option B — Full offline / slow Wi-Fi pre-cache (recommended for restricted networks)

During normal online setup, Atelier installs about **35 MB** of build packages (typically 20–60 seconds on a good connection). You can pre-cache those packages once on a computer with internet access and copy the cache to any number of projects or USB drives.

### Windows (PowerShell)

1. Unzip `my-website.zip` into a short temporary folder, such as `C:\sites\cache-prep`.
2. Copy `atelier-kit.zip` (from the [Latest Release page](https://github.com/ahmad-ovh/atelier/releases/latest)) and any brief file (for example, [`docs/examples/site-brief-en.md`](examples/site-brief-en.md) renamed to `site-brief.md`) into that folder.
3. Open **PowerShell** inside that folder and run:

```powershell
$env:KIT_NPM_CACHE = "$PWD\npm-cache"
node .agents\skills\website-designer\scripts\kit.mjs setup
```

*(Prefer Command Prompt instead of PowerShell? Run `set KIT_NPM_CACHE=%CD%\npm-cache` then `node .agents\skills\website-designer\scripts\kit.mjs setup`.)*

### macOS (Terminal)

Using the same prepared folder on a Mac, open **Terminal** inside it and run:

```bash
KIT_NPM_CACHE="$PWD/npm-cache" node .agents/skills/website-designer/scripts/kit.mjs setup
```

> **Note on Windows + Mac:** Native build tools differ by operating system. If you are preparing a shared USB drive for both Windows and Mac users, run the step once on Windows and once on a Mac pointing at the same `npm-cache` folder.

### Using the pre-cached files

Copy both **`npm-cache\`** and **`atelier-kit.zip`** into your real website project folder (right next to `START-HERE.txt`) **before** typing `/website-designer` in Antigravity.

The Designer automatically detects both `atelier-kit.zip` and `npm-cache` in your project folder and installs offline.

## Network allowlist (for school or office IT teams)

If an administrator manages network firewall rules, allow HTTPS access to these domains for normal online planning, setup, font loading, and publishing:

- `claude.ai` (Website Planner chat)
- `github.com` and `*.githubusercontent.com` (`atelier-kit.zip` download)
- `registry.npmjs.org` (initial package install)
- `fonts.googleapis.com` and `fonts.gstatic.com` (typography loading)
- `app.netlify.com` (publishing via Netlify Drop)
