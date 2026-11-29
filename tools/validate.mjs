// Repository validator (Node >= 22.12, no packages). Run: node tools/validate.mjs
// Checks: one version everywhere, manifest <-> files <-> types <-> registry <-> docs,
// component styling rules, skill frontmatter, links in docs, no personal data patterns.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { sections } from "./sections.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const errors = [];
const fail = (m) => errors.push(m);
const walk = (d) => readdirSync(join(root, d)).flatMap((n) => {
  const r = `${d}/${n}`;
  if (/node_modules|\/publish$|\/\.ssr$|^tests\/out|^dist$/.test(r)) return [];
  return statSync(join(root, r)).isDirectory() ? walk(r) : [r];
});

// 1. One version
const VERSION = read("VERSION").trim();
if (!/^\d+\.\d+\.\d+$/.test(VERSION)) fail(`VERSION '${VERSION}' is not x.y.z`);
const m = JSON.parse(read("kit/manifest.json"));
if (m.version !== VERSION) fail(`kit/manifest.json version ${m.version} != VERSION ${VERSION}`);
if (JSON.parse(read("kit/app/package.json")).version !== VERSION) fail("kit/app/package.json version != VERSION");
const kitmjs = read("skills/website-designer/scripts/kit.mjs");
if (!kitmjs.includes(`const KIT_VERSION = "${VERSION}";`)) fail("kit.mjs KIT_VERSION != VERSION");
if (!kitmjs.includes('const KIT_SHA256 = "__KIT_SHA256__";')) fail("kit.mjs KIT_SHA256 must stay a placeholder in source (build fills it)");
if (!read("CHANGELOG.md").includes(`## [${VERSION}]`)) fail(`CHANGELOG.md has no '## [${VERSION}]' entry`);
const bytes = Buffer.byteLength(read("kit/manifest.json"));
if (bytes > 6000) fail(`kit/manifest.json is ${bytes} bytes; keep it under 6000 (~1.5k tokens)`);

// 2. Sections: catalogue (tools/sections.mjs) = manifest = types.ts = registry = docs
const ids = sections.map((s) => s.id);
const mids = m.sections.map((s) => s.id);
if (JSON.stringify(ids) !== JSON.stringify(mids)) fail("manifest sections differ from tools/sections.mjs: run node tools/sections.mjs");
const types = read("kit/app/src/kit/types.ts");
const appTsx = read("kit/app/src/kit/App.tsx");
const kinds = [...types.matchAll(/kind: "([a-z-]+)"/g)].map((x) => x[1]).filter((k) => !k.startsWith("nav-"));
for (const k of kinds) {
  if (!ids.includes(k)) fail(`types.ts kind ${k} missing from catalogue`);
  if (!appTsx.includes(`"${k}":`)) fail(`App.tsx registry lacks "${k}"`);
}
for (const s of sections) {
  if (!existsSync(join(root, "kit", s.file))) fail(`${s.id}: file kit/${s.file} missing`);
  if (!existsSync(join(root, "kit/docs/sections", `${s.id}.md`))) fail(`${s.id}: doc missing (run node tools/sections.mjs)`);
  if (!["nav-bar", "nav-rail", "footer-colophon"].includes(s.id) && !kinds.includes(s.id)) fail(`${s.id}: no kind in types.ts`);
}
for (const f of readdirSync(join(root, "kit/docs/sections"))) if (!ids.includes(f.replace(/\.md$/, ""))) fail(`orphan doc kit/docs/sections/${f}`);
for (const d of m.direction) if (!existsSync(join(root, "kit", d.file))) fail(`manifest direction file missing: ${d.file}`);
for (const f of readdirSync(join(root, "kit/direction"))) if (!m.direction.some((d) => d.file === `direction/${f}`)) fail(`direction/${f} not in manifest`);

// 3. Direction ids used in docs exist in direction.ts
const dirTs = read("kit/app/src/kit/direction.ts");
const pairIds = [...read("kit/direction/type-pairs.md").matchAll(/^\| ([a-z-]+) \| [A-Z]/gm)].map((x) => x[1]);
for (const p of pairIds) if (!new RegExp(`(^|[\\s{"])"?${p}"?: \\{ query`, "m").test(dirTs)) fail(`type pair ${p} in type-pairs.md missing in direction.ts`);
for (const s of ["paper", "paper-neutral", "tinted", "deep", "saturated", "field"]) if (!read("kit/direction/color.md").includes(`- ${s}:`)) fail(`color.md does not describe ${s}`);
for (const sig of [...read("kit/direction/signatures.md").matchAll(/^\| ([a-z-]+) \|/gm)].map((x) => x[1]).filter((x) => x !== "id")) if (!dirTs.includes(`"${sig}"`)) fail(`signature ${sig} not in direction.ts`);

// 4. Component styling rules: tokens only, no banned effects, logical properties
for (const f of walk("kit/app/src/kit").filter((f) => f.endsWith(".tsx"))) {
  const t = read(f);
  if (/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|oklch\(/.test(t)) fail(`${f}: colour literal (use token classes)`);
  if (/\b(bg-gradient|bg-linear|bg-radial|from-|via-|backdrop-blur|shadow-(sm|md|lg|xl|2xl)|blur-|rounded-(lg|xl|2xl|3xl|full))\b/.test(t)) fail(`${f}: banned effect class (gradient/shadow/blur/large radius)`);
  if (/\b(ml|mr|pl|pr|left|right|text-left|text-right|border-l|border-r|rounded-l|rounded-r)-/.test(t)) fail(`${f}: physical direction class; use logical (ms/me/ps/pe/start/end/border-s/border-e)`);
  if (/\b(zinc|slate|gray|neutral|stone)-\d/.test(t)) fail(`${f}: default palette colour; use tokens`);
}

// 5. Skills: frontmatter, references, language rule
for (const s of ["website-planner", "website-designer"]) {
  const md = read(`skills/${s}/SKILL.md`);
  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(md);
  if (!fm) { fail(`${s}: no frontmatter`); continue; }
  const name = /^name:\s*(.+)$/m.exec(fm[1])?.[1].trim(), desc = /^description:\s*(.+)$/m.exec(fm[1])?.[1].trim() ?? "";
  if (name !== s || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || /claude|anthropic/.test(name)) fail(`${s}: bad name`);
  if (!desc || desc.length > 200 || /[<>]/.test(desc)) fail(`${s}: description must be 1-200 chars without < > (is ${desc.length})`);
  if (md.split("\n").length >= 500) fail(`${s}: SKILL.md too long`);
  for (const r of md.matchAll(/`((?:references|scripts)\/[\w.-]+)`/g)) if (!existsSync(join(root, "skills", s, r[1]))) fail(`${s}: mentions missing ${r[1]}`);
  if (!/language the person (writes|uses)/i.test(md)) fail(`${s}: must say to talk in the person's language`);
}
if (existsSync(join(root, "skills/website-planner/references/site-brief-format.md")) && read("skills/website-planner/references/site-brief-format.md") !== read("docs/site-brief-format.md")) fail("planner brief format copy is stale: run node tools/build.mjs");

// 6. Docs: relative links resolve; release links use known asset names
const ASSETS = ["website-planner.zip", "website-planner-prompt.txt", "website-designer.zip", "my-website.zip", "atelier-kit.zip", "SHA256SUMS.txt"];
for (const f of walk(".").map((p) => p.replace(/^\.\//, "")).filter((f) => f.endsWith(".md") && !f.startsWith("kit/app/node_modules"))) {
  const t = read(f);
  for (const l of t.matchAll(/\]\((?!https?:|mailto:|#)([^)#\s]+)/g)) if (!existsSync(join(root, dirname(f), l[1]))) fail(`${f}: broken link ${l[1]}`);
  for (const l of t.matchAll(/releases\/(?:latest\/download|download\/v[\d.]+)\/([\w.-]+)/g)) if (!ASSETS.includes(l[1])) fail(`${f}: unknown release asset ${l[1]}`);
  for (const l of t.matchAll(/releases\/download\/v([\d.]+)\//g)) if (l[1] !== VERSION) fail(`${f}: pinned release link v${l[1]} != VERSION`);
}

// 7. No personal data: only example.com emails, only the ahmad-ovh identity
for (const f of walk(".").map((p) => p.replace(/^\.\//, "")).filter((f) => /\.(md|ts|tsx|mjs|js|json|txt|yml|css|html)$/.test(f) && !f.includes("package-lock"))) {
  const t = read(f);
  for (const e of t.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/gi) || []) if (!/@example\.com$/i.test(e) && !/noreply@/.test(e) && !/^[\w.-]+@\d/.test(e)) fail(`${f}: email ${e} (use example.com)`);
  for (const u of t.match(/github\.com\/([\w-]+)/g) || []) if (!/github\.com\/(ahmad-ovh|google|actions|shadcn-ui|radix-ui|DavidHDev|magicuidesign|lucide-icons|motiondivision|tailwindlabs|vitejs|nodejs)$/.test(u)) fail(`${f}: unexpected GitHub identity ${u}`);
}

if (errors.length) { console.log(`FAIL (${errors.length})`); for (const e of errors) console.log(" - " + e); process.exit(1); }
console.log(`VALIDATE_OK v${VERSION}: ${sections.length} sections, manifest ${bytes} bytes (~${Math.round(bytes / 4)} tokens)`);
