# Organiser checklist

## Two weeks before
- [ ] The release exists: open
      https://github.com/ahmad-ovh/atelier/releases/latest/download/my-website.zip
      in a browser; it must download. (Before the first release no link works.)
- [ ] Run [manual-test.md](manual-test.md) once on real free accounts, on
      Windows and, if you can, a Mac. Nothing has been verified on the real
      services yet.
- [ ] Send students [guide-en.md](guide-en.md) / [guide-ar.md](guide-ar.md):
      personal accounts, 18+, install Antigravity and Node.js LTS, run `node -v`.
      Ask them to bring a CV and 1-6 photos (JPG/PNG).

## The day before
- [ ] Network allows: claude.ai, github.com and *.githubusercontent.com
      (kit download), registry.npmjs.org (install), fonts.googleapis.com,
      fonts.gstatic.com, app.netlify.com.
- [ ] Optional, for slow or shared Wi-Fi: prepare a USB stick (below).

## Pre-cache for slow Wi-Fi (optional, 10 minutes per OS)
Each student otherwise downloads about 35 MB of npm packages (measured on Windows), and the install takes 20-60 s on a good connection.
1. On one Windows laptop: unzip `my-website.zip`, add any `site-brief.md`
   (e.g. `docs/examples/site-brief-en.md`), copy `atelier-kit.zip` from
   the release into the folder, open a terminal in the folder and run:
   - Windows (Command Prompt): `set KIT_NPM_CACHE=%CD%\npm-cache` then
     `node .agents\skills\website-designer\scripts\kit.mjs setup`
   - Mac (Terminal): `KIT_NPM_CACHE="$PWD/npm-cache" node .agents/skills/website-designer/scripts/kit.mjs setup`
2. Repeat on a Mac into the same `npm-cache` folder if Mac users attend
   (each OS needs its own native build tools in the cache).
3. Copy `npm-cache` and `atelier-kit.zip` to the USB stick.
4. Students copy both into their project folder (next to `START-HERE.txt`)
   before typing `/website-designer`. Setup then uses them automatically.

## On the day (first 5 minutes)
- [ ] "When Antigravity asks to run a command, click Allow."
- [ ] "Personal accounts only. No phone number or home address on the site."
- [ ] "Keep the project folder path short, e.g. C:\sites\my-website."

## Common problems
| symptom | fix |
|---|---|
| Skill upload refused | Code execution must be ON; upload the ZIP, not the folder; else use the prompt file |
| `SETUP_FAIL ... 404` | The release is missing or the skill is newer than the release; give students `atelier-kit.zip` from the release |
| `SETUP_FAIL ... no network` | The command needs network approval; or use the USB pre-cache |
| npm errors on Windows mentioning long paths | Move the folder to `C:\sites\...` |
| "running scripts is disabled" | Not from this kit (it calls npm through cmd); a student typed npm in PowerShell themselves: use Command Prompt |
| Free model quota reached | Wait or continue another day; the folder keeps all progress |
| Built-in browser missing | The designer asks the student to open `website/publish/index.html` |
