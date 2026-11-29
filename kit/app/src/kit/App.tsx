import type { ComponentType } from "react";
import { Direction as RadixDirection } from "radix-ui";
import type { Section, Site } from "./types";
import { SiteCtx, cn } from "./core";
import { NavBar, NavRail, labels } from "./sections/nav";
import { IntroBanner, IntroIndex, IntroPortrait, IntroStatement } from "./sections/intro";
import { AboutFacts, AboutProse } from "./sections/about";
import { WorkCase, WorkFeature, WorkIndex, WorkMosaic } from "./sections/work";
import { CvLedger, CvSplit, EntriesList, OfferList, SkillsGroups } from "./sections/lists";
import { ContactLarge, ContactSplit, FooterColophon, QuotePull } from "./sections/closing";

// Registry: section kind -> component. Every kind in types.ts must be here (validator checks).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const registry: Record<Section["kind"], ComponentType<any>> = {
  "intro-statement": IntroStatement, "intro-portrait": IntroPortrait, "intro-index": IntroIndex, "intro-banner": IntroBanner,
  "about-prose": AboutProse, "about-facts": AboutFacts,
  "work-index": WorkIndex, "work-feature": WorkFeature, "work-mosaic": WorkMosaic, "work-case": WorkCase,
  "cv-ledger": CvLedger, "cv-split": CvSplit, "skills-groups": SkillsGroups, "entries-list": EntriesList, "offer-list": OfferList,
  "quote-pull": QuotePull, "contact-large": ContactLarge, "contact-split": ContactSplit,
};

export function App({ site }: { site: Site }) {
  const dir = site.lang === "ar" ? "rtl" : "ltr";
  const d = site.direction;
  const rail = site.nav.kind === "nav-rail";
  let n = 0;
  const sections = site.sections.map((s, i) => {
    const C = registry[s.kind];
    // layout "banded": every second non-intro section on the surface ground (unless a band is set)
    const band = s.band ?? (d.layout === "banded" && !s.kind.startsWith("intro") && n++ % 2 === 1 ? "surface" : undefined);
    return <C key={i} {...s} band={band} />;
  });
  const main = <main id="main" className="min-w-0">{sections}</main>;
  return (
    <SiteCtx.Provider value={site}>
      <RadixDirection.Provider dir={dir}>
        <div data-signature={d.signature} data-mark={site.mark ?? "italic"} className="min-h-screen">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-s3 focus:top-s3 focus:z-50 focus:bg-ink focus:px-s3 focus:py-s2 focus:text-ground">{labels[site.lang].skip}</a>
          {rail ? (
            <div className={cn("lg:grid lg:grid-cols-[minmax(13rem,19rem)_minmax(0,1fr)]")}>
              <NavRail />
              <div className="min-w-0">{main}<FooterColophon /></div>
            </div>
          ) : (
            <>
              <NavBar />
              {main}
              <FooterColophon />
            </>
          )}
        </div>
      </RadixDirection.Provider>
    </SiteCtx.Provider>
  );
}
