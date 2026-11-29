import type { Site } from "./kit/types";
import { App as KitApp } from "./kit/App";

/**
 * Main site entry component.
 * By default this renders the structured sections from src/site.ts.
 * The Designer may replace this file with a custom composition using
 * components from ./components/ui/*, ./components/magic/*, and ./kit/sections/*.
 */
export function App({ site }: { site: Site }) {
  return <KitApp site={site} />;
}
