// Test-only: checks hydration-dependent behaviour in headless Chrome over CDP.
//  - phone menu (Radix Dialog sheet) opens and contains the links
//  - first image lightbox opens
//  - with prefers-reduced-motion: reduce, no element is left transparent after scrolling
// Usage: node tests/tools/interact.mjs <url>
import { spawn } from "node:child_process";
import { mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const url = process.argv[2];
const exe = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find(existsSync);
const port = 9800 + Math.floor(Math.random() * 100);
const proc = spawn(exe, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "ia-"))}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let page; for (let i = 0; i < 60 && !page; i++) { try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page"); } catch { await sleep(200); } }
const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let seq = 0; const pend = new Map(); const errors = [];
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } };
const S = (method, params = {}) => new Promise((r) => { const id = ++seq; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const ev = async (expression) => (await S("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result.value;
const results = [];
const ok = (name, pass, detail = "") => { results.push(pass); console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail ? " - " + detail : ""}`); };
await S("Runtime.enable");

await S("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await S("Page.navigate", { url }); await sleep(3000);
const menu = await ev(`(() => { const b = [...document.querySelectorAll('header button')].find(b => b.offsetParent); if (!b) return 'no-button'; b.click(); return 'clicked'; })()`);
await sleep(600);
const sheet = await ev(`(() => { const d = document.querySelector('[role=dialog]'); return d ? d.querySelectorAll('a').length : -1; })()`);
ok("phone menu opens with links", menu === "clicked" ? sheet > 0 : menu === "no-button", menu === "no-button" ? "no menu button (nav-rail)" : `${sheet} links`);
await ev(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`); await sleep(400);

await S("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await S("Page.navigate", { url }); await sleep(3000);
const zoom = await ev(`(() => { const t = document.querySelector('button.cursor-zoom-in'); if (!t) return 'none'; t.click(); return 'clicked'; })()`);
await sleep(600);
const lb = await ev(`!!document.querySelector('[role=dialog] img')`);
ok("image lightbox opens", zoom === "none" ? true : lb, zoom === "none" ? "no zoomable images on this page" : "");

await S("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await S("Page.navigate", { url }); await sleep(2500);
const hidden = await ev(`(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } return [...document.querySelectorAll('main *')].filter(e => getComputedStyle(e).opacity === '0').length; })()`);
ok("reduced motion: nothing left transparent", hidden === 0, `${hidden} hidden elements`);
const html = await (await fetch(url)).text();
ok("pre-rendered HTML has content and meta", /<h1[\s>]/.test(html) && /<meta name="description"/.test(html) && /<title>[^<]+<\/title>/.test(html));
ok("no JS exceptions", errors.length === 0, errors.join("; "));
proc.kill(); ws.close();
setTimeout(() => process.exit(results.every(Boolean) ? 0 : 1), 300); // deferred: avoids a libuv teardown assert on Windows
