// Builds the release assets into dist/ (Node >= 22.12, no packages).
//   node tools/build.mjs           build + verify
// Assets (names are stable so /releases/latest/download/<name> links never change):
//   website-planner.zip, website-planner-prompt.txt, website-designer.zip,
//   my-website.zip, atelier-kit.zip, SHA256SUMS.txt
// The kit ZIP is deterministic; its SHA-256 is written into the released kit.mjs,
// so the Designer only accepts the exact kit published with the same version.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, statSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import zlib from "node:zlib";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const read = (p) => readFileSync(join(root, p), "utf8");
const VERSION = read("VERSION").trim();

// Tag must match VERSION when building a release
const ref = process.env.GITHUB_REF_NAME || process.env.RELEASE_TAG || "";
if (ref.startsWith("v") && ref !== `v${VERSION}`) { console.error(`tag ${ref} does not match VERSION ${VERSION}`); process.exit(1); }

// 1. shared brief format -> each skill (no cross-skill dependency)
for (const s of ["website-planner", "website-designer"]) copyFileSync(join(root, "docs/site-brief-format.md"), join(root, `skills/${s}/references/site-brief-format.md`));

// 2. validate everything
try { execFileSync(process.execPath, [join(root, "tools/validate.mjs")], { stdio: "inherit" }); } catch { process.exit(1); }

// 3. zip writer (stored names use '/', fixed timestamps, sorted entries => reproducible)
function zip(entries) {
  const locals = [], centrals = []; let off = 0;
  for (const { name, data } of entries.sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const n = Buffer.from(name, "utf8"), comp = zlib.deflateRawSync(data, { level: 9 }), crc = zlib.crc32(data) >>> 0;
    const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8);
    h.writeUInt16LE(0, 10); h.writeUInt16LE(0x21, 12); h.writeUInt32LE(crc, 14); h.writeUInt32LE(comp.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(n.length, 26);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(0x031e, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
    c.writeUInt16LE(0, 12); c.writeUInt16LE(0x21, 14); c.writeUInt32LE(crc, 16); c.writeUInt32LE(comp.length, 20); c.writeUInt32LE(data.length, 24); c.writeUInt16LE(n.length, 28);
    c.writeUInt32LE((0o100644 << 16) >>> 0, 38); c.writeUInt32LE(off, 42);
    locals.push(h, n, comp); centrals.push(c, n); off += 30 + n.length + comp.length;
  }
  const cd = Buffer.concat(centrals), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat([...locals, cd, end]);
}
const files = (dir, prefix, skip = () => false) => {
  const out = [];
  const walk = (d) => { for (const n of readdirSync(join(root, d))) {
    const r = `${d}/${n}`;
    if (skip(r)) continue;
    if (statSync(join(root, r)).isDirectory()) walk(r);
    else out.push({ name: prefix + r.slice(dir.length + 1), data: readFileSync(join(root, r)) });
  } };
  walk(dir);
  return out;
};
const text = (b) => Buffer.from(b.toString("utf8").replace(/\r\n/g, "\n"), "utf8"); // LF everywhere

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);

// 4. kit
const kitSkip = (r) => /\/(node_modules|publish|\.ssr)$/.test(r) || /kit\/app\/public\/assets\/(?!\.gitkeep$)/.test(r) || /\.kit-hashes\.json$/.test(r);
const kitEntries = files("kit", "atelier-kit/", kitSkip).map((e) => ({ ...e, data: /\.(png|jpg|woff2?)$/.test(e.name) ? e.data : text(e.data) }));
kitEntries.push({ name: "atelier-kit/LICENSE", data: text(readFileSync(join(root, "LICENSE"))) });
kitEntries.push({ name: "atelier-kit/THIRD-PARTY.md", data: text(readFileSync(join(root, "THIRD-PARTY.md"))) });
const kitZip = zip(kitEntries);
const kitSha = createHash("sha256").update(kitZip).digest("hex");
writeFileSync(join(dist, "atelier-kit.zip"), kitZip);

// 5. skills (released kit.mjs carries the kit checksum)
const skillEntries = (s, prefix) => files(`skills/${s}`, prefix).map((e) => ({
  ...e, data: e.name.endsWith("kit.mjs") ? Buffer.from(text(e.data).toString().replace("__KIT_SHA256__", kitSha)) : text(e.data),
}));
writeFileSync(join(dist, "website-planner.zip"), zip(skillEntries("website-planner", "website-planner/")));
writeFileSync(join(dist, "website-designer.zip"), zip(skillEntries("website-designer", "website-designer/")));
writeFileSync(join(dist, "my-website.zip"), zip([...files("template", "").map((e) => ({ ...e, data: text(e.data) })), ...skillEntries("website-designer", ".agents/skills/website-designer/")]));

// 6. paste-in planner prompt (one file, same rules as the skill)
const planner = read("skills/website-planner/SKILL.md").replace(/^---[\s\S]*?---\s*/, "")
  .replace("`references/site-brief-format.md`", "the FORMAT part below").replace("`references/writing-guide.md`", "the WRITING GUIDE part below")
  .replace("1. Create `site-brief.md` with your file tool (one file, created once).", "1. Create `site-brief.md` as a downloadable file if you can (one file, created once).");
const prompt = "Act as my Website Planner for the rest of this chat. Follow these instructions exactly. Start with Round 1 now, in the language I write in.\n\n"
  + planner.trim() + "\n\n=== WRITING GUIDE ===\n\n" + read("skills/website-planner/references/writing-guide.md").trim()
  + "\n\n=== FORMAT ===\n\n" + read("docs/site-brief-format.md").trim() + "\n";
writeFileSync(join(dist, "website-planner-prompt.txt"), prompt.replace(/\r\n/g, "\n"));

// 7. checksums + verification
const names = ["website-planner.zip", "website-planner-prompt.txt", "website-designer.zip", "my-website.zip", "atelier-kit.zip"];
writeFileSync(join(dist, "SHA256SUMS.txt"), names.map((n) => `${createHash("sha256").update(readFileSync(join(dist, n))).digest("hex")}  ${n}`).join("\n") + "\n");
const must = {
  "website-planner.zip": ["website-planner/SKILL.md", "website-planner/references/site-brief-format.md", "website-planner/references/writing-guide.md"],
  "website-designer.zip": ["website-designer/SKILL.md", "website-designer/scripts/kit.mjs", "website-designer/references/fallback.md"],
  "my-website.zip": ["START-HERE.txt", "assets/PUT-PHOTOS-HERE.txt", ".agents/skills/website-designer/SKILL.md", ".agents/skills/website-designer/scripts/kit.mjs"],
  "atelier-kit.zip": ["atelier-kit/manifest.json", "atelier-kit/app/package-lock.json", "atelier-kit/app/src/site.ts", "atelier-kit/LICENSE"],
};
for (const [z, req] of Object.entries(must)) {
  const b = readFileSync(join(dist, z));
  const listed = []; let p = b.length - 22; while (b.readUInt32LE(p) !== 0x06054b50) p--;
  let q = b.readUInt32LE(p + 16);
  for (let i = 0; i < b.readUInt16LE(p + 10); i++) { const nl = b.readUInt16LE(q + 28); listed.push(b.toString("utf8", q + 46, q + 46 + nl)); q += 46 + nl + b.readUInt16LE(q + 30) + b.readUInt16LE(q + 32); }
  for (const r of req) if (!listed.includes(r)) { console.error(`${z}: missing ${r}`); process.exit(1); }
  if (listed.some((n) => n.includes("\\") || n.includes("node_modules"))) { console.error(`${z}: bad entry`); process.exit(1); }
  console.log(`${z}: ${listed.length} entries, ${(b.length / 1024).toFixed(1)} KB`);
}
console.log(`kit sha256 ${kitSha}`);
console.log(`BUILD_OK v${VERSION} -> dist/`);
