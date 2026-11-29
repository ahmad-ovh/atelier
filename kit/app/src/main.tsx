import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles.css";
import siteData from "./site";
import type { Site } from "./kit/types";
const site: Site = siteData;
import { App } from "./App";
import { headHtml } from "./kit/head";

const root = document.getElementById("root")!;
const app = <StrictMode><App site={site} /></StrictMode>;
if (root.firstElementChild) {
  hydrateRoot(root, app); // built site: HTML was pre-rendered by scripts/prerender.mjs
} else {
  // `npm run dev`: no pre-rendered HTML yet, so set the head here
  document.documentElement.lang = site.lang;
  document.documentElement.dir = site.lang === "ar" ? "rtl" : "ltr";
  document.head.insertAdjacentHTML("beforeend", headHtml(site));
  createRoot(root).render(app);
}
