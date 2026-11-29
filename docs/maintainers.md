# Maintainers: validate, release, CI

## 1. Local verification (Windows PowerShell, Node 22.12+)

Run the full validation, build, contrast, and end-to-end smoke suite before tagging:

```powershell
node tests\tools\contrast.mjs  # colour contrast at every hue
node tools\build.mjs           # validates repo & builds 6 assets into dist/
node tests\smoke.mjs           # end-to-end: setup, design, photos, build, publish
```

*(Note: `tools\build.mjs` syncs `docs/site-brief-format.md` into both skills before running `tools/validate.mjs`.)*

## 2. Publishing a release

Ensure:
- `VERSION`, `kit/manifest.json`, `kit/app/package.json`, `KIT_VERSION` in `skills/website-designer/scripts/kit.mjs`, and `## [<VERSION>] - YYYY-MM-DD` in `CHANGELOG.md` all match.
- `ci` workflow is green on `main`.

Then create and push the release tag (`v<VERSION>`):

```powershell
git tag -a v1.0.0 -m "Atelier v1.0.0"
git push origin v1.0.0
```

The `.github/workflows/release.yml` workflow triggers on `v*` tags (and can also be triggered manually with `workflow_dispatch`), runs CI, verifies the tag matches `VERSION`, extracts the matching `CHANGELOG.md` section as release notes, and publishes 6 assets:
- `website-planner.zip`
- `website-planner-prompt.txt`
- `my-website.zip`
- `website-designer.zip`
- `atelier-kit.zip`
- `SHA256SUMS.txt`

After the release workflow finishes, verify:
- `https://github.com/ahmad-ovh/atelier/releases/latest` shows the release marked **Latest** with all 6 downloadable files.
- `https://github.com/ahmad-ovh/atelier/releases/latest/download/my-website.zip` downloads cleanly.
- `https://github.com/ahmad-ovh/atelier/releases/download/v1.0.0/atelier-kit.zip` downloads cleanly (this exact pinned URL is embedded inside `kit.mjs`).

Never move or delete a published tag: existing copies of the Designer skill depend on the exact checksummed `atelier-kit.zip` at their pinned release tag.

## 3. Repository settings checklist (GitHub)

- **Settings > General > Description:** *"Turn a short AI chat into a custom personal website — portfolios, solo studios, freelance landing pages, and academic hubs — with zero coding required."*
- **Topics:** `personal-website`, `portfolio`, `claude`, `agent-skills`, `antigravity`, `react`, `tailwindcss`, `shadcn`, `rtl`, `arabic`.
- **Settings > Actions > General > Workflow permissions:** Keep default `Read repository contents` (`release.yml` requests `contents: write` only in its publish job).

## 4. How the pieces stay in sync

- One version (`VERSION`) checked against manifest, app, skill script, changelog, and (during release builds) the Git tag.
- `atelier-kit.zip` is deterministic; `tools/build.mjs` injects its SHA-256 into the packaged `kit.mjs`, which rejects tampered downloads. Source checkouts keep the `__KIT_SHA256__` placeholder and skip hash checks when running with `KIT_SOURCE`.
- Public download links use `releases/latest/download/<name>` so filenames stay constant across releases. `tools/validate.mjs` rejects broken Markdown links and unknown release asset filenames.

## 5. Updating dependencies

In `kit/app`, pin exact versions in `package.json` (no `^` or `~`), run `npm install`, run `node tools\build.mjs` and `node tests\smoke.mjs`, verify third-party licenses in `THIRD-PARTY.md`, and inspect rendered test sites before releasing.
