import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import siteData from "./site";
import type { Site } from "./kit/types";
const site: Site = siteData;
import { App } from "./App";
import { headHtml } from "./kit/head";

export function render() {
  return {
    html: renderToString(<StrictMode><App site={site} /></StrictMode>),
    head: headHtml(site),
    lang: site.lang,
    dir: site.lang === "ar" ? "rtl" : "ltr",
  };
}
