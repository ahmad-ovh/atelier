# Manual test on real accounts (about 60–90 minutes)

Run after publishing a release. You can use the fictional profiles in
[`examples/site-brief-en.md`](examples/site-brief-en.md) and
[`examples/site-brief-ar.md`](examples/site-brief-ar.md) so results are easy
to compare.

## 1. Planner on claude.ai Free (Windows)
1. Fresh free account; **Settings > Capabilities > Code execution and file creation** ON.
2. Upload `website-planner.zip`. Expected: accepted.
3. New chat, write in **Arabic**: «خطّط لموقعي الشخصي». Expected: Round 1 asks calm, plain-language questions in one message, in Arabic.
4. Answer as the Arabic example person. Expected: short Round 2 follow-up (or none), still in Arabic; then one `site-brief.md` with Arabic copy, `language: ar`, `direction: rtl`, and an accurate `site_type`.
5. Repeat in English with the English example, choosing an Arabic site: conversation in English, copy in Arabic.
6. Check each brief: valid frontmatter, `sections` match the `##` headings, no invented facts, "Open gaps" present.
7. Paste-in fallback: new chat, paste `website-planner-prompt.txt`.

## 2. Designer in Google Antigravity (Windows; and macOS if available)
1. Machine with Node.js LTS installed. Unzip `my-website.zip` into a short path (`C:\sites\my-website`); add a `site-brief.md` (test keeping `.md.txt` if Windows added it) and 4–6 real photos.
2. Open the folder in Antigravity and type `/website-designer`. Expected: runs `doctor`.
3. Approve setup once prompted; expected `SETUP_OK` within ~3 minutes. Note if extra approvals were needed or network was blocked.
4. Watch it run `design` -> `MASTER.md`, read `.kit/docs/patterns.md` + `components.md`, edit only the site files (`website/src/site.ts`, `website/src/App.tsx`, `website/src/styles.css`, `website/src/sections/*`), and run `build` until `CHECK_OK`.
5. Confirm it runs `publish` -> creates `publish-site.zip` in the project root, checks the preview, and prints a friendly summary in the user's language including the `PUBLIC:` privacy check line.
6. Judge `website/publish/index.html` with `skills/website-designer/references/quality-checklist.md` at desktop (1440 px) and phone (390 px).
7. Ask for one tweak (*"shorter bio"*). Expected: edit + `build` + refreshed `publish-site.zip`.
8. Failure path: delete `.kit` and `website`, disconnect Wi-Fi, run `/website-designer`. Expected: `SETUP_FAIL`, then fallback page in `site-fallback/`.
9. Node missing test: on a machine without Node.js, verify a clear message instructs the user to install Node.js LTS.

## 3. Publish
Drag `publish-site.zip` onto https://app.netlify.com/drop; open the live URL on a phone; verify menus, tabs, modals, and image lightboxes work smoothly.

| Step | Pass/Fail | Minutes | Notes |
|---|---|---|---|
