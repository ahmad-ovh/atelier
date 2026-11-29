#!/usr/bin/env node
// website-designer helper. Cross-platform, Node.js >= 22.12, no packages.
//   node <this file> doctor          check Node, npm and the project folder
//   node <this file> setup           download the pinned kit, create website/, copy photos, install (one network step)
//   node <this file> design          generate MASTER.md from site-brief.md and .kit/design-systems.json
//   node <this file> build           type-check, build, pre-render, then run check
//   node <this file> check           checks on website/src/{site.ts,App.tsx,styles.css} and website/publish/
//   node <this file> publish         pack website/publish/ into publish-site.zip for Netlify Drop
//   node <this file> preview         start local preview server at http://localhost:4173
//   node <this file> seed            print SEED (0-59) used by the art-direction rules
// Every command ends with one status line: *_OK, *_FAIL or CHECK_FIX.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, statSync, rmSync, renameSync, copyFileSync, cpSync } from "node:fs";
import { join, resolve, dirname, basename, extname, sep, isAbsolute, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { homedir, tmpdir } from "node:os";
import zlib from "node:zlib";

const KIT_VERSION = "1.0.0";
const KIT_SHA256 = "__KIT_SHA256__"; // replaced by tools/build.mjs in released copies
const KIT_URL = `https://github.com/ahmad-ovh/atelier/releases/download/v${KIT_VERSION}/atelier-kit.zip`;
const NODE_MIN = [22, 12];
const say = (s) => console.log(s);
const isWin = process.platform === "win32";

// ---------- project folder (never act outside it) ----------
function findProject() {
  const here = dirname(fileURLToPath(import.meta.url));
  const marker = `${sep}.agents${sep}skills${sep}`;
  const i = here.indexOf(marker);
  const p = resolve(i > 0 ? here.slice(0, i) : process.env.KIT_PROJECT || process.cwd());
  return p;
}
const PROJECT = findProject();
const KIT = join(PROJECT, ".kit");
const WEB = join(PROJECT, "website");
function projectProblem() {
  if (PROJECT === resolve(homedir()) || PROJECT === resolve(PROJECT, "/") || dirname(PROJECT) === PROJECT) return "this is your home or a drive root, not a project folder";
  const names = existsSync(PROJECT) ? readdirSync(PROJECT) : [];
  if (!names.some((n) => /^site-brief.*\.md(\.txt)?$/i.test(n) || n === "START-HERE.txt")) return "no site-brief.md here: run the command from the project folder";
  return null;
}
/** Deletes only known folders inside the project. */
function safeRemove(p) {
  const rel = relative(PROJECT, p);
  if (!rel || rel.startsWith("..") || isAbsolute(rel)) throw new Error(`refusing to delete outside the project: ${p}`);
  if (![".kit", ".kit-download", join("website", "publish"), join("website", ".ssr")].includes(rel)) throw new Error(`refusing to delete ${rel}`);
  rmSync(p, { recursive: true, force: true });
}

// ---------- doctor ----------
function nodeOk() {
  const [a, b] = process.versions.node.split(".").map(Number);
  return a > NODE_MIN[0] || (a === NODE_MIN[0] && b >= NODE_MIN[1]);
}
function npm(args, cwd) {
  // shell on Windows runs npm.cmd, which is not blocked by the PowerShell execution policy (npm.ps1 is).
  const env = { ...process.env, npm_config_update_notifier: "false", npm_config_fund: "false", npm_config_audit: "false" };
  if (!isWin) return spawnSync("npm", args, { cwd, stdio: "inherit", env });
  const q = (a) => (/[\s"&|<>^()]/.test(a) ? `"${a.replace(/"/g, '""')}"` : a); // paths may contain spaces or Arabic
  return spawnSync(`npm ${args.map(q).join(" ")}`, { cwd, stdio: "inherit", env, shell: true });
}
function doctor() {
  let bad = 0;
  if (nodeOk()) say(`OK   Node.js ${process.versions.node}`);
  else { bad++; say(`FAIL Node.js ${process.versions.node} is too old. Install the LTS version from https://nodejs.org (22.12 or newer), restart Antigravity, try again.`); }
  const v = isWin ? spawnSync("npm --version", { encoding: "utf8", shell: true }) : spawnSync("npm", ["--version"], { encoding: "utf8" });
  if (v.status === 0) say(`OK   npm ${v.stdout.trim()}`);
  else { bad++; say("FAIL npm not found. Reinstall Node.js LTS from https://nodejs.org with default options, then restart Antigravity."); }
  const prob = projectProblem();
  if (prob) { bad++; say(`FAIL project folder ${PROJECT}: ${prob}`); } else say(`OK   project folder ${PROJECT}`);
  if (isWin && PROJECT.length > 150) say(`WARN the folder path is long (${PROJECT.length} characters). If installing fails, move the folder to e.g. C:\\sites\\my-website.`);
  say(bad ? `DOCTOR_FAIL ${bad} problem(s) above` : "DOCTOR_OK ready");
  return bad ? 1 : 0;
}

// ---------- zip (read, safe) ----------
function readZip(buf) {
  let e = buf.length - 22;
  while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error("not a ZIP file");
  const count = buf.readUInt16LE(e + 10);
  let p = buf.readUInt32LE(e + 16);
  if (count > 3000) throw new Error("ZIP has too many entries");
  const out = []; let total = 0;
  for (let i = 0; i < count; i++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error("bad ZIP directory");
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20), usize = buf.readUInt32LE(p + 24);
    const nlen = buf.readUInt16LE(p + 28), xlen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32), off = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nlen);
    p += 46 + nlen + xlen + clen;
    if (name.endsWith("/")) continue;
    if (name.includes("\\") || name.startsWith("/") || /^[A-Za-z]:/.test(name) || name.split("/").includes("..")) throw new Error(`unsafe path in ZIP: ${name}`);
    total += usize; if (total > 40 * 1024 * 1024) throw new Error("ZIP unpacks to more than 40 MB");
    const lnlen = buf.readUInt16LE(off + 26), lxlen = buf.readUInt16LE(off + 28);
    const data = buf.subarray(off + 30 + lnlen + lxlen, off + 30 + lnlen + lxlen + csize);
    const bytes = method === 0 ? data : method === 8 ? zlib.inflateRawSync(data) : null;
    if (!bytes || bytes.length !== usize) throw new Error(`cannot unpack ${name}`);
    out.push({ name, bytes });
  }
  return out;
}

// ---------- fetch ----------
async function getKitZip() {
  const local = [process.env.KIT_SOURCE, join(PROJECT, "atelier-kit.zip")].filter(Boolean);
  for (const src of local) {
    if (/^https?:/.test(src)) return { buf: await download(src), from: src };
    if (existsSync(src)) return { buf: readFileSync(src), from: src };
  }
  return { buf: await download(KIT_URL), from: KIT_URL };
}
async function download(url) {
  let last;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(90000) });
      if (r.status === 404) throw new Error(`kit v${KIT_VERSION} is not published at ${url} (404)`);
      if (!r.ok) throw new Error(`download failed: HTTP ${r.status}`);
      const b = Buffer.from(await r.arrayBuffer());
      if (b.length > 20 * 1024 * 1024) throw new Error("download larger than 20 MB");
      return b;
    } catch (e) { last = e; if (String(e.message).includes("404")) break; }
  }
  throw new Error(`${last.message}${/fetch failed|ENOTFOUND|EAI_AGAIN|ECONN/.test(String(last.cause ?? last)) ? " (no network: allow the command network access, or ask the organiser for atelier-kit.zip)" : ""}`);
}
async function ensureKit() {
  const mf = join(KIT, "manifest.json");
  if (existsSync(mf) && JSON.parse(readFileSync(mf, "utf8")).version === KIT_VERSION) return "cached";
  const { buf, from } = await getKitZip();
  const hash = createHash("sha256").update(buf).digest("hex");
  if (!KIT_SHA256.startsWith("__") && hash !== KIT_SHA256) throw new Error(`kit file does not match the expected checksum (got ${hash.slice(0, 12)}...). Download it again; do not use a modified copy.`);
  const entries = readZip(buf);
  const prefix = entries.every((e) => e.name.startsWith("atelier-kit/")) ? "atelier-kit/" : "";
  const work = join(PROJECT, ".kit-download");
  safeRemove(work);
  for (const e of entries) {
    const target = resolve(work, e.name.slice(prefix.length));
    if (!target.startsWith(work + sep)) throw new Error(`unsafe path in ZIP: ${e.name}`);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, e.bytes);
  }
  const m = JSON.parse(readFileSync(join(work, "manifest.json"), "utf8"));
  if (m.version !== KIT_VERSION) throw new Error(`kit version ${m.version} does not match this skill (${KIT_VERSION})`);
  safeRemove(KIT);
  renameSync(work, KIT);
  return `downloaded from ${from.startsWith("http") ? from : basename(from)}`;
}

// ---------- seed ----------
function briefName() {
  const f = readdirSync(PROJECT).find((n) => /^site-brief.*\.md(\.txt)?$/i.test(n));
  if (!f) return null;
  const raw = readFileSync(join(PROJECT, f), "utf8").replace(/^\uFEFF/, "");
  const m = /^name:\s*["']?(.*?)["']?\s*$/m.exec(raw);
  return m ? m[1].trim() : null;
}
/** FNV-1a 32-bit over the UTF-8 name, mod 60 (60 divides evenly by 2, 3, 4, 5, 6). */
export function seedOf(name) {
  let h = 0x811c9dc5;
  for (const b of Buffer.from(name, "utf8")) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h % 60;
}

// ---------- images ----------
function jpegInfo(b) {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  let p = 2, orient = 1, w = 0, h = 0;
  while (p < b.length - 9) {
    if (b[p] !== 0xff) { p++; continue; }
    const mk = b[p + 1], len = b.readUInt16BE(p + 2);
    if (mk === 0xe1 && b.toString("ascii", p + 4, p + 8) === "Exif") {
      const t = p + 10, le = b.toString("ascii", t, t + 2) === "II";
      const u16 = (o) => (le ? b.readUInt16LE(o) : b.readUInt16BE(o)), u32 = (o) => (le ? b.readUInt32LE(o) : b.readUInt32BE(o));
      const ifd = t + u32(t + 4), n = u16(ifd);
      for (let i = 0; i < n; i++) if (u16(ifd + 2 + i * 12) === 0x0112) orient = u16(ifd + 2 + i * 12 + 8);
    }
    if (mk >= 0xc0 && mk <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(mk)) { h = b.readUInt16BE(p + 5); w = b.readUInt16BE(p + 7); break; }
    p += 2 + len;
  }
  return orient >= 5 && orient <= 8 ? { w: h, h: w, orient } : { w, h, orient };
}
function imgSize(file) {
  const b = readFileSync(file);
  if (b.toString("ascii", 1, 4) === "PNG") return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  return jpegInfo(b);
}
function shrink(src, dst, toJpeg) {
  // Large photos: 2000 px on the long edge, EXIF rotation applied. Windows: built-in .NET; macOS: sips.
  if (isWin) {
    const ps = `$ErrorActionPreference='Stop'; Add-Type -AssemblyName PresentationCore
$s=[IO.File]::OpenRead($env:PK_SRC); $d=[Windows.Media.Imaging.BitmapDecoder]::Create($s,'PreservePixelFormat','OnLoad'); $f=$d.Frames[0]; $s.Close()
$o=1; try { $q=$f.Metadata.GetQuery('/app1/ifd/{ushort=274}'); if ($q) { $o=[int]$q } } catch {}
$sc=[Math]::Min(1.0, 2000/[Math]::Max($f.PixelWidth,$f.PixelHeight))
$t=New-Object Windows.Media.TransformGroup; $t.Children.Add((New-Object Windows.Media.ScaleTransform $sc,$sc))
$r=@{3=180;4=180;5=90;6=90;7=270;8=270}[$o]; if ($r) { $t.Children.Add((New-Object Windows.Media.RotateTransform $r)) }
if (2,4,5,7 -contains $o) { $t.Children.Add((New-Object Windows.Media.ScaleTransform -1,1)) }
$b=New-Object Windows.Media.Imaging.TransformedBitmap $f,$t
$e= if ($env:PK_DST -like '*.png') { New-Object Windows.Media.Imaging.PngBitmapEncoder } else { $x=New-Object Windows.Media.Imaging.JpegBitmapEncoder; $x.QualityLevel=82; $x }
$e.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($b)); $w=[IO.File]::Create($env:PK_DST); $e.Save($w); $w.Close()`;
    const r = spawnSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-EncodedCommand", Buffer.from(ps, "utf16le").toString("base64")], { env: { ...process.env, PK_SRC: src, PK_DST: dst }, encoding: "utf8" });
    return r.status === 0 && existsSync(dst);
  }
  if (process.platform === "darwin") {
    const args = toJpeg ? ["-s", "format", "jpeg", "-Z", "2000", src, "--out", dst] : ["-Z", "2000", src, "--out", dst];
    return spawnSync("sips", args, { encoding: "utf8" }).status === 0 && existsSync(dst);
  }
  return false;
}
function copyAssets() {
  const from = join(PROJECT, "assets"), to = join(WEB, "public", "assets");
  mkdirSync(to, { recursive: true });
  if (!existsSync(from)) return ["(no assets folder)"];
  const lines = []; let k = 0;
  for (const name of readdirSync(from)) {
    const src = join(from, name);
    if (!statSync(src).isFile()) continue;
    const ext = extname(name).toLowerCase();
    if (![".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg", ".pdf", ".heic", ".heif"].includes(ext)) continue;
    k++;
    const heic = ext === ".heic" || ext === ".heif";
    const stem = name.slice(0, -ext.length).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || `image-${k}`;
    const outExt = heic ? ".jpg" : ext === ".jpeg" ? ".jpg" : ext;
    const dst = join(to, stem + outExt);
    let note = "";
    if (heic) {
      if (!shrink(src, dst, true)) { lines.push(`SKIPPED ${name}: HEIC photos cannot be used here. Open it and save/export as JPG, put the JPG in assets/, run setup again.`); continue; }
      note = " (converted from HEIC)";
    } else if ((ext === ".jpg" || ext === ".jpeg" || ext === ".png") && statSync(src).size > 900 * 1024 && shrink(src, dst, false)) note = " (made smaller)";
    else copyFileSync(src, dst);
    const sz = [".jpg", ".png"].includes(outExt) ? imgSize(dst) : null;
    lines.push(`${name} -> assets/${stem + outExt}${sz && sz.w ? `  ${sz.w}x${sz.h}` : ""}${note}`);
  }
  return lines.length ? lines : ["(no photos found in assets/)"];
}

// ---------- setup ----------
async function setup() {
  if (!nodeOk()) { say(`SETUP_FAIL Node.js ${process.versions.node} is too old: install the LTS version from https://nodejs.org`); return 1; }
  const prob = projectProblem();
  if (prob) { say(`SETUP_FAIL ${prob}`); return 1; }
  try { say(`Kit v${KIT_VERSION}: ${await ensureKit()}`); }
  catch (e) { say(`SETUP_FAIL ${e.message}`); say("Next: run setup once more. If it fails again, follow references/fallback.md."); return 1; }
  if (!existsSync(join(WEB, "package.json"))) {
    cpSync(join(KIT, "app"), WEB, { recursive: true, filter: (s) => !/[\\/](node_modules|publish|\.ssr)([\\/]|$)/.test(s) });
    writeFileSync(join(WEB, ".kit-hashes.json"), JSON.stringify(hashTree(WEB)));
    say("Created website/ from the kit.");
  }
  for (const l of copyAssets()) say("Photo: " + l);
  const cache = process.env.KIT_NPM_CACHE || (existsSync(join(PROJECT, "npm-cache")) ? join(PROJECT, "npm-cache") : null);
  const t0 = Date.now();
  say(`Installing (one download, usually 1-3 minutes)${cache ? " from the local cache" : ""}...`);
  const r = npm(["ci", "--no-audit", "--no-fund", "--loglevel=error", ...(cache ? ["--cache", cache, "--prefer-offline"] : [])], WEB);
  if (r.status !== 0) { say("SETUP_FAIL npm install failed (see the lines above). Next: run setup once more; if it fails again, follow references/fallback.md."); return 1; }
  say(`Installed in ${Math.round((Date.now() - t0) / 1000)} s.`);
  const name = briefName();
  say(`SEED ${name ? seedOf(name) : 0}${name ? "" : " (no name found in site-brief.md)"}`);
  say("SETUP_OK Next: run `design` to generate MASTER.md, then read .kit/docs/patterns.md for the blocks listed in MASTER.md");
  return 0;
}

// ---------- design (local design-system generator) ----------
function readBriefMeta() {
  const f = readdirSync(PROJECT).find((n) => /^site-brief.*\.md(\.txt)?$/i.test(n));
  if (!f) return null;
  const raw = readFileSync(join(PROJECT, f), "utf8").replace(/^\uFEFF/, "");
  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw)?.[1] || "";
  const val = (k) => {
    const m = new RegExp(`^${k}:\\s*(.+)$`, "m").exec(fm);
    return m ? m[1].trim().replace(/^["']|["']$/g, "") : "";
  };
  const listVal = (k) => {
    const v = val(k);
    if (!v.startsWith("[")) return v ? [v] : [];
    return v.slice(1, -1).split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
  };
  const workAssets = (fm.match(/kind:\s*project/gi) || []).length;
  const hasPortrait = /kind:\s*portrait/i.test(fm);
  const pubAssets = existsSync(join(WEB, "public", "assets"))
    ? readdirSync(join(WEB, "public", "assets")).filter((n) => /\.(jpg|jpeg|png|webp|avif)$/i.test(n)).length
    : 0;
  return {
    file: f,
    name: val("name") || "Site",
    language: val("language").toLowerCase() === "ar" ? "ar" : "en",
    field: val("field"),
    field_family: val("field_family").toLowerCase(),
    site_type: val("site_type").toLowerCase(),
    goal: val("goal"),
    likes: listVal("likes").join(" ").toLowerCase(),
    avoid: listVal("avoid").join(" ").toLowerCase(),
    sections: listVal("sections"),
    hasMedia: hasPortrait || workAssets > 0 || pubAssets > 0,
    workMediaCount: workAssets || pubAssets,
  };
}
function design() {
  const catalogPath = join(KIT, "design-systems.json");
  if (!existsSync(catalogPath)) { say("DESIGN_FAIL run setup first (.kit/design-systems.json missing)"); return 1; }
  const brief = readBriefMeta();
  if (!brief) { say("DESIGN_FAIL site-brief.md not found in project folder"); return 1; }
  const catalog = JSON.parse(readFileSync(catalogPath, "utf8")).systems;
  const seed = seedOf(brief.name);
  const pick = (arr, k) => arr[(seed + k) % arr.length];

  // 1. Resolve site_type
  let st = brief.site_type in catalog ? brief.site_type : "";
  if (!st) {
    const g = `${brief.goal} ${brief.field}`.toLowerCase();
    if (/client|freelance|hire me|launch|product|app|course|book|newsletter|service|عملاء|مستقل|خدم/.test(g)) st = "landing";
    else if (["visual", "performance"].includes(brief.field_family) && brief.workMediaCount >= 2) st = "studio";
    else if (/creator|maker|youtube|podcast|newsletter|مدون|محتوى/.test(g)) st = "creator";
    else if (["science", "humanities", "health"].includes(brief.field_family) || /research|fellowship|grad|academic|writer|author|باحث|دكتوراه|أكاديم/.test(g)) st = "editorial";
    else st = "portfolio";
  }
  const sys = catalog[st];

  // 2. Color & hue (honoring likes / avoid)
  let colors = [...sys.color_options];
  if (/dark|black|night|داكن|أسود/.test(brief.avoid)) colors = colors.filter((c) => c !== "deep");
  if (!colors.length) colors = ["paper-neutral"];
  let color = pick(colors, 3);
  if (/dark|moody|black|داكن/.test(brief.likes) && colors.includes("deep")) color = "deep";
  if (/white|light|clean|minimal|فاتح|أبيض/.test(brief.likes)) color = colors.includes("paper-neutral") ? "paper-neutral" : "paper";

  const colorMap = [
    [/red|crimson|أحمر/, 350], [/terracotta|rust|clay|طين/, 25], [/amber|orange|gold|برتقالي|ذهبي/, 38],
    [/emerald|green|forest|أخضر/, 162], [/teal|sea|تركواز/, 185], [/blue|cobalt|sky|أزرق/, 222], [/indigo|violet|purple|بنفسجي/, 255],
  ];
  let hue = pick(sys.hues, 4);
  for (const [re, h] of colorMap) if (re.test(brief.likes)) { hue = h; break; }

  // 3. Typography & dials
  const typeList = brief.language === "ar" ? sys.type_arabic : sys.type_latin;
  const type = pick(typeList, 2);
  const noAnim = /anim|motion|flashy|cheesy|حرك/.test(brief.avoid);
  const motionDial = noAnim ? 0 : sys.dials.motion;
  const motion = motionDial === 0 ? "none" : motionDial >= 6 ? "lively" : "quiet";
  const hero = brief.hasMedia ? sys.hero_media : sys.hero_nomedia;
  const layout = st === "editorial" ? "rail" : st === "studio" ? "column" : "offset";
  const scale = st === "studio" ? "dramatic" : st === "editorial" ? "restrained" : "confident";

  const master = [
    `# MASTER Design System — ${brief.name}`,
    ``,
    `- **Site Type:** \`${st}\` (${sys.label})`,
    `- **Language:** \`${brief.language}\` (${brief.language === "ar" ? "RTL" : "LTR"}) | **Seed:** \`${seed}\``,
    `- **Dials:** \`DESIGN_VARIANCE=${sys.dials.variance}\` · \`VISUAL_DENSITY=${sys.dials.density}\` · \`MOTION_INTENSITY=${motionDial}\``,
    ``,
    `## 1. Direction Object (put in \`website/src/site.ts\`)`,
    "```ts",
    `direction: {`,
    `  layout: "${layout}",`,
    `  head: "${st === "studio" ? "quiet" : "rule"}",`,
    `  type: "${type}",`,
    `  scale: "${scale}",`,
    `  density: 1,`,
    `  color: "${color}",`,
    `  hue: ${hue},`,
    `  accent: ${hue},`,
    `  images: "natural",`,
    `  radius: ${st === "studio" ? 4 : 6},`,
    `  motion: "${motion}",`,
    `  signature: "wide-name",`,
    `}`,
    "```",
    ``,
    `## 2. Pattern Blocks to Read (\`.kit/docs/patterns.md\`)`,
    `- **Nav:** \`${sys.nav}\``,
    `- **Hero:** \`${hero}\``,
    `- **Showcase:** \`${sys.showcase}\``,
    `- **Supporting:** ${sys.support.map((s) => `\`${s}\``).join(", ")}`,
    `- **Target Cadence:** ${sys.cadence.join(" → ")}`,
    ``,
    `## 3. Banned for \`${st}\` (Self-Critique Before Build)`,
    ...sys.ban.map((b) => `- NEVER: ${b}`),
    `- Always use \`bg-card\` on cards so surfaces lift off \`bg-ground\`.`,
    `- Keep nav \`#anchors\` on top-level \`<section id="...">\` elements only.`,
    ``,
  ].join("\n");

  writeFileSync(join(PROJECT, "MASTER.md"), master, "utf8");
  say(`DESIGN_OK Wrote MASTER.md (type=${st}, color=${color}, hue=${hue}, font=${type}, hero=${hero}, showcase=${sys.showcase})`);
  return 0;
}

// ---------- build + check ----------
const EDITABLE = /^(src\/site\.ts|src\/App\.tsx|src\/styles\.css|src\/sections\/.+\.tsx?)$/;
function hashTree(dir) {
  const out = {};
  const walk = (d) => { for (const n of readdirSync(d)) {
    const p = join(d, n), r = relative(dir, p).split(sep).join("/");
    if (/^(node_modules|publish|\.ssr|public\/assets)(\/|$)/.test(r) || r === ".kit-hashes.json" || EDITABLE.test(r)) continue;
    if (statSync(p).isDirectory()) walk(p); else out[r] = createHash("sha256").update(readFileSync(p)).digest("hex");
  } };
  walk(dir);
  return out;
}
function build() {
  if (!existsSync(join(WEB, "node_modules"))) { say("BUILD_FAIL run setup first"); return 1; }
  safeRemove(join(WEB, ".ssr"));
  const r = npm(["run", "build", "--silent"], WEB);
  if (r.status !== 0) { say("BUILD_FAIL Read the error lines above and fix website/src/App.tsx or website/src/site.ts, then run build again."); return 1; }
  return check();
}
function editableSources() {
  const files = [];
  for (const rel of ["src/site.ts", "src/App.tsx"]) {
    const p = join(WEB, rel);
    if (existsSync(p)) files.push({ rel, text: readFileSync(p, "utf8") });
  }
  const secDir = join(WEB, "src", "sections");
  if (existsSync(secDir)) {
    for (const n of readdirSync(secDir)) {
      if (/\.(ts|tsx)$/.test(n)) files.push({ rel: `src/sections/${n}`, text: readFileSync(join(secDir, n), "utf8") });
    }
  }
  return files;
}
function check() {
  const fix = [], warn = [];
  const sitePath = join(WEB, "src", "site.ts"), appPath = join(WEB, "src", "App.tsx"), out = join(WEB, "publish", "index.html");
  if (!existsSync(sitePath)) { say("CHECK_FIX website/src/site.ts is missing (run setup)"); return 1; }
  const site = readFileSync(sitePath, "utf8");
  const app = existsSync(appPath) ? readFileSync(appPath, "utf8") : "";
  const exSite = existsSync(join(KIT, "app", "src", "site.ts")) ? readFileSync(join(KIT, "app", "src", "site.ts"), "utf8") : "";
  const exApp = existsSync(join(KIT, "app", "src", "App.tsx")) ? readFileSync(join(KIT, "app", "src", "App.tsx"), "utf8") : "";
  if (site === exSite && app === exApp) fix.push("site.ts and App.tsx are still the kit examples: write this person's site");
  const hp = join(WEB, ".kit-hashes.json");
  if (existsSync(hp)) {
    const before = JSON.parse(readFileSync(hp, "utf8")), now = hashTree(WEB);
    for (const f of Object.keys(before)) if (now[f] !== before[f]) fix.push(`kit file changed: website/${f}. Only src/site.ts, src/App.tsx, src/styles.css, and src/sections/* may be edited; restore it from .kit/app/${f}`);
    for (const f of Object.keys(now)) if (!(f in before)) fix.push(`new file website/${f}: only src/site.ts, src/App.tsx, src/styles.css, and src/sections/* may be created; delete it`);
  }
  for (const { rel, text: src } of editableSources()) {
    const clean = src.replace(/\/\/.*$/gm, "");
    if (/lorem|ipsum|your name|TODO|["']\.\.["']/i.test(clean)) fix.push(`placeholder text (lorem / TODO / "..") in ${rel}`);
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(src)) fix.push(`emoji in ${rel}: remove`);
    if (rel === "src/site.ts" && /["'`]\s*0[1-9]\s*[.\/:]?\s*["'`]/.test(src)) fix.push("numbered labels like 01 / 02 in site.ts: remove");
    if (src.split("\n").some((l) => /\d{1,3}\s*%/.test(l) && /\b(skill|proficiency|fluent)\b/i.test(l))) fix.push(`percentages next to skills in ${rel}: use plain words`);
    for (const m of src.matchAll(/(?:src\s*[:=]\s*|["'])(assets\/[^"'\s)]+)["']/g)) {
      if (!existsSync(join(WEB, "public", m[1]))) fix.push(`image not found: ${m[1]} in ${rel} (use the names printed by setup)`);
    }
    for (const m of src.matchAll(/\balt\s*[:=]\s*["']\s*["']/g)) fix.push(`empty alt text in ${rel}: describe the photo in the site language`);
  }
  if (!existsSync(out)) fix.push("website/publish/index.html missing: run build");
  else {
    const html = readFileSync(out, "utf8");
    if (!/<title>[^<]{3,}<\/title>/.test(html)) fix.push("missing title");
    if ((html.match(/<h1[\s>]/g) || []).length !== 1) fix.push("the page must have exactly one h1 (one intro section)");
    for (const m of html.matchAll(/href="#([\w-]+)"/g)) if (!html.includes(`id="${m[1]}"`)) fix.push(`link to missing section #${m[1]}: fix nav links or section ids`);
    if (/href="#"/.test(html)) fix.push('empty link href="#"');
    if (/lang="ar"/.test(html) && !/dir="rtl"/.test(html)) fix.push("Arabic site must be right-to-left (lang: \"ar\")");
    const pub = join(WEB, "publish", "assets");
    if (existsSync(pub)) for (const n of readdirSync(pub)) { const s = statSync(join(pub, n)).size; if (s > 1.5 * 1024 * 1024) warn.push(`large file ${n} (${(s / 1048576).toFixed(1)} MB) loads slowly`); }
    const text = html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<link[^>]*>/g, "");
    const emails = [...new Set(text.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[A-Za-z]{2,}/g) || [])];
    const phones = [...new Set((text.replace(/<[^>]+>/g, "\n").match(/\+?\d[\d ()-]{8,}\d/g) || []).map((s) => s.trim()).filter((s) => !/^\d{4}\s*[-–]\s*\d{4}$/.test(s)))];
    const docs = existsSync(pub) ? readdirSync(pub).filter((n) => /\.pdf$/i.test(n)) : [];
    say(`PUBLIC: emails: ${emails.join(", ") || "none"} | phone-like numbers: ${phones.join(", ") || "none"} | documents: ${docs.join(", ") || "none"}`);
  }
  for (const w of warn) say("WARN " + w);
  if (fix.length) { for (const f of [...new Set(fix)]) say("FIX " + f); say(`CHECK_FIX ${new Set(fix).size} problem(s): fix them, then run build again`); return 1; }
  say("CHECK_OK Built site: website/publish/. Run `publish` to pack publish-site.zip for Netlify Drop.");
  return 0;
}

function writeZip(entries) {
  const locals = [], centrals = [];
  let off = 0;
  for (const { name, data } of entries.sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const n = Buffer.from(name, "utf8"), comp = zlib.deflateRawSync(data, { level: 9 }), crc = zlib.crc32(data) >>> 0;
    const h = Buffer.alloc(30);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8);
    h.writeUInt16LE(0, 10); h.writeUInt16LE(0x21, 12); h.writeUInt32LE(crc, 14); h.writeUInt32LE(comp.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(n.length, 26);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(0x031e, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
    c.writeUInt16LE(0, 12); c.writeUInt16LE(0x21, 14); c.writeUInt32LE(crc, 16); c.writeUInt32LE(comp.length, 20); c.writeUInt32LE(data.length, 24); c.writeUInt16LE(n.length, 28);
    c.writeUInt32LE((0o100644 << 16) >>> 0, 38); c.writeUInt32LE(off, 42);
    locals.push(h, n, comp); centrals.push(c, n); off += 30 + n.length + comp.length;
  }
  const cd = Buffer.concat(centrals), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat([...locals, cd, end]);
}

function publish() {
  const pubDir = join(WEB, "publish");
  if (!existsSync(join(pubDir, "index.html"))) {
    if (build() !== 0) { say("PUBLISH_FAIL fix build errors first"); return 1; }
  }
  const entries = [];
  const walk = (d) => {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      if (statSync(p).isDirectory()) walk(p);
      else entries.push({ name: relative(pubDir, p).split(sep).join("/"), data: readFileSync(p) });
    }
  };
  walk(pubDir);
  const outZip = join(PROJECT, "publish-site.zip");
  const buf = writeZip(entries);
  writeFileSync(outZip, buf);
  say(`PUBLISH_OK Created publish-site.zip (${entries.length} files, ${Math.max(1, Math.round(buf.length / 1024))} KB). Drag publish-site.zip onto https://app.netlify.com/drop to go live.`);
  return 0;
}

function preview() {
  if (!existsSync(join(WEB, "publish", "index.html"))) { say("PREVIEW_FAIL run build first"); return 1; }
  say("Starting local preview at http://localhost:4173 (press Ctrl+C to stop)...");
  const r = npm(["run", "preview"], WEB);
  return r.status ?? 0;
}

// ---------- main ----------
export { readZip };
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const cmd = process.argv[2] || "doctor";
  const run = { doctor, setup, design, build, check, publish, preview, seed: () => { const n = briefName(); say(n ? `SEED ${seedOf(n)} (from "${n}")` : "SEED 0 (no name in site-brief.md)"); return 0; } }[cmd];
  if (!run) { say("usage: node kit.mjs doctor | setup | design | build | check | publish | preview | seed"); process.exit(2); }
  process.exitCode = await run();
}
