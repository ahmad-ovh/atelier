// End-to-end smoke test, run by CI on Windows and macOS (and locally).
// Needs: `node tools/build.mjs` first (uses dist/). Network: npm registry only.
//  1. unpack dist/my-website.zip into a folder whose path has spaces and Arabic
//  2. add the Arabic example brief + generated photos (big PNG; on macOS also JPEG with EXIF rotation and HEIC via sips)
//  3. tampered kit -> SETUP_FAIL; real kit from dist -> SETUP_OK; photos resized/converted
//  4. write site.ts from tests/sites/persona-ar.ts -> build -> CHECK_OK; pre-rendered HTML is RTL
//  5. negative checks: edited kit file and the untouched example are rejected
import { mkdtempSync, writeFileSync, readFileSync, mkdirSync, copyFileSync, existsSync, appendFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import zlib from "node:zlib";
import { readZip } from "../skills/website-designer/scripts/kit.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const results = [];
const ok = (name, pass, detail = "") => { results.push(pass); console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail ? ": " + detail : ""}`); };
const mac = process.platform === "darwin";

const proj = join(mkdtempSync(join(tmpdir(), "pk-")), "مشروع تجربة", "my website");
mkdirSync(proj, { recursive: true });
for (const e of readZip(readFileSync(join(root, "dist/my-website.zip")))) { mkdirSync(dirname(join(proj, e.name)), { recursive: true }); writeFileSync(join(proj, e.name), e.bytes); }
copyFileSync(join(root, "docs/examples/site-brief-ar.md"), join(proj, "site-brief.md"));

// noisy 2400x1600 PNG (> 900 KB, so setup must shrink it)
function png(w, h) {
  const raw = Buffer.alloc(h * (w * 3 + 1));
  for (let i = 0; i < raw.length; i++) raw[i] = (i % (w * 3 + 1)) === 0 ? 0 : (Math.random() * 255) | 0;
  const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(zlib.crc32(td) >>> 0); return Buffer.concat([l, td, c]); };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ih), chunk("IDAT", zlib.deflateSync(raw, { level: 1 })), chunk("IEND", Buffer.alloc(0))]);
}
writeFileSync(join(proj, "assets", "Big Photo.PNG"), png(2400, 1600));
if (mac) {
  spawnSync("sips", ["-s", "format", "jpeg", join(proj, "assets", "Big Photo.PNG"), "--out", join(proj, "work.jpg")]);
  spawnSync(process.execPath, [join(root, "tests/tools/make-exif.mjs"), join(proj, "work.jpg"), join(proj, "assets", "phone shot.jpg"), "6"]);
  spawnSync("sips", ["-s", "format", "heic", join(proj, "work.jpg"), "--out", join(proj, "assets", "IMG_0002.HEIC")]);
}
const kit = (cmd, env = {}) => spawnSync(process.execPath, [join(proj, ".agents/skills/website-designer/scripts/kit.mjs"), cmd], { cwd: proj, encoding: "utf8", env: { ...process.env, ...env } });

const doc = kit("doctor");
ok("doctor", doc.status === 0, doc.stdout.trim().split("\n").pop());

const bad = Buffer.from(readFileSync(join(root, "dist/atelier-kit.zip"))); bad[300] ^= 1;
writeFileSync(join(proj, "..", "tampered.zip"), bad);
const t = kit("setup", { KIT_SOURCE: join(proj, "..", "tampered.zip") });
ok("tampered kit rejected", t.status !== 0 && /checksum/.test(t.stdout));

const s = kit("setup", { KIT_SOURCE: join(root, "dist/atelier-kit.zip") });
console.log(s.stdout.split("\n").filter((l) => /Photo:|SEED|Installed|SETUP/.test(l)).join("\n"));
ok("setup", s.status === 0 && /SETUP_OK/.test(s.stdout), s.status !== 0 ? s.stdout.slice(-400) + s.stderr.slice(-400) : "");
const dim = (name) => (new RegExp(`-> assets/${name}\\s+(\\d+)x(\\d+)`).exec(s.stdout) || []).slice(1).map(Number);
const [bw, bh] = dim("big-photo.png");
ok("big photo shrunk to 2000 px", bw === 2000 && bh === 1333, `${bw}x${bh}`);
if (mac) {
  const [pw, ph] = dim("phone-shot.jpg");
  ok("EXIF-rotated photo upright", pw === 1333 && ph === 2000, `${pw}x${ph}`);
  ok("HEIC converted to JPEG", /IMG_0002.HEIC -> assets\/img_0002\.jpg/.test(s.stdout));
}

const web = join(proj, "website");
const d = kit("design");
ok("design generates MASTER.md", d.status === 0 && /DESIGN_OK/.test(d.stdout) && existsSync(join(proj, "MASTER.md")), d.stdout.slice(-300));
const ex = kit("check");
ok("untouched example rejected", /still the kit example/.test(ex.stdout));
copyFileSync(join(root, "tests/sites/persona-ar.ts"), join(web, "src/site.ts"));
const b = kit("build");
ok("build + check (Arabic site)", b.status === 0 && /CHECK_OK/.test(b.stdout), b.status !== 0 ? b.stdout.slice(-600) : "");
const pub = kit("publish");
const pubEntries = existsSync(join(proj, "publish-site.zip")) ? readZip(readFileSync(join(proj, "publish-site.zip"))) : [];
ok("publish packs publish-site.zip for Netlify", pub.status === 0 && /PUBLISH_OK/.test(pub.stdout) && pubEntries.some((x) => x.name === "index.html"));
const html = existsSync(join(web, "publish/index.html")) ? readFileSync(join(web, "publish/index.html"), "utf8") : "";
ok("pre-rendered RTL HTML", /<html lang="ar" dir="rtl">/.test(html) && /<h1[\s>]/.test(html) && /سلمى العطار/.test(html));
ok("relative asset URLs (Netlify Drop / GitHub Pages)", /src="\.\/static\//.test(html) && !/src="\/static/.test(html));
appendFileSync(join(web, "src/main.tsx"), "\n// tamper\n");
const e = kit("check");
ok("edited kit file rejected", /kit file changed: website\/src\/main\.tsx/.test(e.stdout));
console.log(`project: ${proj}`);
console.log(results.every(Boolean) ? `SMOKE_OK ${results.length} checks` : `SMOKE_FAIL ${results.filter((x) => !x).length} of ${results.length}`);
process.exit(results.every(Boolean) ? 0 : 1);
