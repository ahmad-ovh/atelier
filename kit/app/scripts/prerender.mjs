// Pre-renders the page into publish/index.html, so it has real content and meta tags
// before any JavaScript runs (search engines, link previews, slow phones).
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const out = resolve("publish/index.html");
const { render } = await import(pathToFileURL(resolve(".ssr/entry-server.js")).href);
const { html, head, lang, dir } = render();
let page = readFileSync(out, "utf8");
for (const marker of ['<html lang="en" dir="ltr">', "<!--site-head-->", "<!--site-html-->"]) {
  if (!page.includes(marker)) throw new Error(`prerender: marker ${marker} missing in index.html`);
}
page = page
  .replace('<html lang="en" dir="ltr">', `<html lang="${lang}" dir="${dir}">`)
  .replace("<!--site-head-->", head)
  .replace("<!--site-html-->", html);
writeFileSync(out, page);
rmSync(resolve(".ssr"), { recursive: true, force: true });
console.log(`BUILD_OK publish/index.html (${Math.round(page.length / 1024)} KB, lang=${lang})`);
