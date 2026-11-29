// Dev/test-only static server. Usage: node tests/tools/serve.mjs <dir> [port]
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, normalize, extname, resolve } from "node:path";
const dir = resolve(process.argv[2]), port = +(process.argv[3] || 8765);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".zip": "application/zip", ".json": "application/json", ".webp": "image/webp" };
createServer(async (req, res) => {
  let p = normalize(join(dir, decodeURIComponent(req.url.split("?")[0])));
  if (!p.startsWith(dir)) { res.writeHead(403); return res.end(); }
  if (p.endsWith("\\") || p.endsWith("/")) p = join(p, "index.html");
  try { const b = await readFile(p); res.writeHead(200, { "content-type": types[extname(p)] || "application/octet-stream" }); res.end(b); }
  catch { res.writeHead(404); res.end("not found"); }
}).listen(port, "127.0.0.1", () => console.log(`serving ${dir} on http://127.0.0.1:${port}/`));
