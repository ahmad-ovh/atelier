# Maintainers: publish, release, CI

Nothing in this file has been executed by the author of the repository
contents; run it yourself.

## 1. First publish

Check locally first (Node 22.12+):

```bash
node tools/build.mjs          # validates everything, writes dist/
node tests/tools/contrast.mjs # colour contrast at every hue
node tests/smoke.mjs          # end-to-end: setup, photos, build, checks (needs npm registry)
```

### A. The GitHub repository does not exist yet
Create it on github.com: owner `ahmad-ovh`, name `atelier`,
**Public**, and do NOT add a README, .gitignore or licence. Then, in this folder:

```bash
git init -b main
git add .
git status            # dist/, node_modules/, tests/out/ must NOT be listed
git commit -m "atelier 1.0.0"
git remote add origin https://github.com/ahmad-ovh/atelier.git
git push -u origin main
```

### B. You already created it WITH a README or licence
Use the same commands, but before `git push`:

```bash
git pull origin main --allow-unrelated-histories   # resolve conflicts: keep this folder's README.md and LICENSE
git push -u origin main
```

(Or, if the remote only has GitHub's default files and you do not need them:
`git push -u origin main --force` replaces them. Only do this on a new repository.)

### On GitHub after the push
- Actions tab: the `ci` workflow runs `validate` and `smoke` on Windows and
  macOS (Node 22.12 and 24). It must be green before you tag.
- Settings > General: description *"Two AI skills (Claude + Antigravity)
  that plan and build a distinctive one-page personal website. English and
  Arabic."*; topics: `personal-website`, `portfolio`, `claude`, `agent-skills`,
  `antigravity`, `react`, `tailwindcss`, `shadcn`, `rtl`, `arabic`, `workshop`.
- Settings > Actions > General > Workflow permissions: leave "Read" (the
  release job asks for write itself).

## 2. Release (how students get files)

```bash
# CHANGELOG.md: change "## [1.0.0] - unreleased" to today's date, commit, push
git tag -a v1.0.0 -m "v1.0.0"
git push origin v1.0.0
```

The `release` workflow runs CI again, rebuilds, checks that the tag equals
`v` + `VERSION`, and publishes a release with: `website-planner.zip`,
`website-planner-prompt.txt`, `website-designer.zip`, `my-website.zip`,
`atelier-kit.zip`, `SHA256SUMS.txt`.

Then check:
- https://github.com/ahmad-ovh/atelier/releases/latest/download/my-website.zip downloads.
- https://github.com/ahmad-ovh/atelier/releases/download/v1.0.0/atelier-kit.zip downloads
  (this exact URL is pinned inside the Designer skill).
- The release is marked "Latest".

## 3. Next versions

1. Change `VERSION`, `kit/manifest.json` `version`, `kit/app/package.json`
   `version`, `KIT_VERSION` in `skills/website-designer/scripts/kit.mjs`, and
   add a `## [x.y.z]` CHANGELOG entry. `node tools/validate.mjs` fails until
   all agree.
2. Commit, push, wait for green CI, tag `vx.y.z`, push the tag.
3. Never move or delete a published tag: old skills keep downloading their
   own pinned kit, verified by checksum.

## How the pieces stay in sync
- One version (`VERSION`), checked against manifest, app, skill script,
  changelog and (in CI) the tag.
- The kit ZIP is reproducible; its SHA-256 is written into the released
  `kit.mjs`, which refuses any other kit file. Source checkouts carry a
  placeholder and skip the check.
- Student links use `releases/latest/download/<name>`; asset names never
  change. The validator rejects links to unknown asset names.

## Updating dependencies
In `kit/app`: change exact versions in `package.json`, run `npm install`,
then `node tools/build.mjs` and `node tests/smoke.mjs`, and look at the
gallery sites (`tests/sites/`) before releasing. Keep exact versions (no `^`).
