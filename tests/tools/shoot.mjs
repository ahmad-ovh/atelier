// Dev-only: full-page screenshots with headless Chrome/Edge over the DevTools
// protocol (Node 22+, no packages). Device emulation gives REAL narrow widths
// (window-size flags can be clamped by the browser); the page reports its own
// innerWidth so the narrow check is verifiable. captureBeyondViewport hung on
// these pages, so the page is captured in viewport slices while scrolling and
// the slices are stitched in Node (minimal PNG decode/encode with zlib).
// Usage: node tests/tools/shoot.mjs <index.html> <outPrefix> [widths=1440,390,320]
import { spawn } from "node:child_process";
import { writeFileSync, mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import zlib from "node:zlib";

const [file, prefix, widthsArg] = process.argv.slice(2);
const widths = (widthsArg || "1440,390,320").split(",").map(Number);
const exe = [process.env.SHOOT_BROWSER, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].filter(Boolean).find(existsSync);
const port = 9300 + Math.floor(Math.random() * 500);
const proc = spawn(exe, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "shoot-"))}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- minimal PNG (8-bit RGB/RGBA, non-interlaced) ----
function decodePng(buf) {
  let p = 8, w, h, ct; const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), type = buf.toString("ascii", p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + len);
    if (type === "IHDR") { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; }
    if (type === "IDAT") idat.push(d);
    p += 12 + len;
  }
  const bpp = ct === 6 ? 4 : 3, stride = w * bpp, raw = zlib.inflateSync(Buffer.concat(idat)), out = Buffer.alloc(h * w * 4);
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], line = Buffer.from(raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)));
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? line[x - bpp] : 0, b = prev[x], c = x >= bpp ? prev[x - bpp] : 0;
      let v = line[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      line[x] = v & 255;
    }
    for (let x = 0; x < w; x++) { const o = (y * w + x) * 4; out[o] = line[x * bpp]; out[o + 1] = line[x * bpp + 1]; out[o + 2] = line[x * bpp + 2]; out[o + 3] = bpp === 4 ? line[x * bpp + 3] : 255; }
    prev = line;
  }
  return { w, h, data: out };
}
function encodePng(w, h, rgba) {
  const raw = Buffer.alloc(h * (w * 4 + 1));
  for (let y = 0; y < h; y++) rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(td) >>> 0); return Buffer.concat([len, td, crc]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw, { level: 6 })), chunk("IEND", Buffer.alloc(0))]);
}

let ws, seq = 0; const pending = new Map();
const S = (method, params = {}) => new Promise((res, rej) => {
  const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params }));
  setTimeout(() => pending.has(id) && (pending.delete(id), rej(new Error("timeout " + method))), 45000);
});
const ev = async (expression, awaitPromise = false) => (await S("Runtime.evaluate", { expression, awaitPromise, returnByValue: true })).result.value;

try {
  let page;
  for (let i = 0; i < 60 && !page; i++) { try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page"); } catch { await sleep(200); } }
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  const errors = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description?.split("\n")[0] || m.params.exceptionDetails.text); if (m.method === "Runtime.consoleAPICalled" && (m.params.type === "error" || m.params.type === "warning")) errors.push(m.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 200)); const p = m.id && pending.get(m.id); if (p) { pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } };
  await S("Page.enable"); await S("Runtime.enable");
  const report = {};
  for (const w of widths) {
    const mobile = w < 600, vh = mobile ? 844 : 900;
    await S("Emulation.setDeviceMetricsOverride", { width: w, height: vh, deviceScaleFactor: 1, mobile });
    await S("Page.navigate", { url: /^https?:/.test(file) ? file : pathToFileURL(resolve(file)).href });
    await sleep(2500);
    for (let i = 0; i < 20 && (await ev("document.fonts.status")) !== "loaded"; i++) await sleep(300);
    await sleep(2600); // motion.js safety net reveals everything after 2.5 s
    const m = await ev(`(() => {
      const de = document.documentElement, vw = de.clientWidth;
      const over = [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); return r.width && (r.right > vw + 1 || r.left < -1) && !el.closest('.visually-hidden, .skip-link'); })
        .slice(0, 8).map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.') + ' [' + Math.round(el.getBoundingClientRect().left) + '..' + Math.round(el.getBoundingClientRect().right) + ']');
      const fonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, ''));
      return { innerWidth, clientWidth: vw, scrollWidth: de.scrollWidth, height: de.scrollHeight, hScroll: de.scrollWidth > vw, overflowing: over, fontsLoaded: [...new Set(fonts)] };
    })()`);
    const total = Math.min(m.height, 15000);
    const canvas = Buffer.alloc(w * total * 4);
    for (let y = 0; ; y += vh) {
      await ev(`scrollTo(0, ${y})`); await sleep(400);
      const at = await ev("scrollY");
      const img = decodePng(Buffer.from((await S("Page.captureScreenshot", { format: "png" })).data, "base64"));
      for (let row = 0; row < img.h && at + row < total; row++) img.data.copy(canvas, (at + row) * w * 4, row * img.w * 4, row * img.w * 4 + w * 4);
      if (at + vh >= total) break;
    }
    const out = `${prefix}-${w}.png`;
    writeFileSync(out, encodePng(w, total, canvas));
    report[w] = { ...m, consoleErrors: errors.splice(0), screenshot: out };
    console.log(`${w}px: innerWidth=${m.innerWidth} height=${m.height} hScroll=${m.hScroll} overflowing=${m.overflowing.length} fonts=${m.fontsLoaded.join("|")} consoleErrors=${report[w].consoleErrors.length}`); for (const e of report[w].consoleErrors) console.log("   ! " + e);
    if (m.overflowing.length) console.log("   " + m.overflowing.join("\n   "));
  }
  writeFileSync(`${prefix}-report.json`, JSON.stringify(report, null, 2));
} finally { try { ws && ws.close(); } catch {} proc.kill(); }
process.exit(0);
