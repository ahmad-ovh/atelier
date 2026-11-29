# Manual test on real accounts (about 60-90 minutes)

Run after the first release. Use the fictional answers in
`examples/site-brief-en.md` and `examples/site-brief-ar.md` so results can be
compared. Record exact error texts.

## 1. Planner on claude.ai Free (Windows)
1. Fresh free account; Settings > Capabilities > Code execution ON.
2. Upload `website-planner.zip`. Expected: accepted.
3. New chat, write in **Arabic**: «خطّط لموقعي الشخصي». Expected: one welcome
   line and 7 questions in ONE message, in Arabic.
4. Answer as the Arabic example person. Expected: at most 5 follow-up
   questions (or none), still in Arabic; then one `site-brief.md` with Arabic
   copy, `language: ar`, `direction: rtl`.
5. Repeat in English with the English example, choosing an Arabic site:
   conversation in English, copy in Arabic.
6. Check each file: frontmatter, `sections` match the `##` headings, no
   invented facts, "Open gaps" present. Count messages until the file appeared.
7. Paste-in fallback: new chat, paste `website-planner-prompt.txt`.

## 2. Designer in Antigravity desktop (free plan, Windows; then a Mac)
1. Machine with Node.js LTS. Unzip `my-website.zip`; add a brief (keep a
   `.md.txt` name if Windows adds it) and 4-6 real photos, one taken
   upright on a phone, one HEIC on the Mac.
2. Type `/website-designer`. Expected: the skill loads, runs `doctor`.
3. Expected: one approval prompt for `setup`; `SETUP_OK` within ~3 minutes.
   Note if more approvals were needed or the network was blocked.
4. Watch the files it reads: `manifest.json`, `procedure.md` and the three
   direction files, the example `site.ts`, and only the chosen section docs.
   Note anything else it opened.
5. Expected: it writes only `website/src/site.ts` and `direction.md`, runs
   `build` until `CHECK_OK`, does a visual check, and sends a short final
   message in the language you used, with the `PUBLIC:` line.
6. Judge `website/publish/index.html` with
   `skills/website-designer/references/quality-checklist.md`, at full width
   and at phone width (browser F12 > device toolbar, 390 px).
7. Ask for one change ("shorter about text"). Expected: edit + build.
8. Failure path: delete `.kit` and `website`, disconnect Wi-Fi, type
   `/website-designer` again. Expected: `SETUP_FAIL`, then a simpler site in
   `site-fallback/`.
9. Node missing: on a machine without Node.js, expected a plain message
   telling the person to install it.

## 3. Publish
Drag `website/publish` onto https://app.netlify.com/drop; open the link on a
phone; test the menu and the image zoom.

| step | pass/fail | minutes | notes (exact text) |
|---|---|---|---|
