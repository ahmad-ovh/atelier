import type { Section as S } from "../types";
import { Section, SmartLink, cn, useSite } from "../core";
import { useLabels } from "./nav";

type P<K extends S["kind"]> = Extract<S, { kind: K }>;
const span = (a: string, b: string | undefined, now: string) => <><time>{a}</time>–<time>{b ?? now}</time></>;

/** cv-ledger: dates column, then role, organisation, one line. */
export function CvLedger(p: P<"cv-ledger">) {
  const t = useLabels();
  const { direction } = useSite();
  return (
    <Section id={p.id ?? "experience"} band={p.band} title={p.title}>
      <ol className={cn("divide-y divide-line", direction.signature === "hairline-document" && "border-y border-line")}>
        {p.items.map((e) => (
          <li key={e.role + e.start} className="grid gap-x-s4 gap-y-1 py-s3 @xl:grid-cols-[10rem_minmax(0,1fr)]">
            <p className="meta whitespace-nowrap pt-[0.3em]">{span(e.start, e.end, t.now)}</p>
            <div>
              <h3 className="text-step-1 font-semibold">{e.role}</h3>
              {e.org && <p className="text-ink-soft">{e.org}</p>}
              {e.note && <p className="mt-1 max-w-[60ch] @2xl:col-start-1">{e.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** cv-split: two or three short lists side by side (e.g. Experience | Education). */
export function CvSplit(p: P<"cv-split">) {
  const t = useLabels();
  return (
    <Section id={p.id ?? "experience"} band={p.band} title={p.title}>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-s5">
        {p.groups.map((g) => (
          <div key={g.label}>
            <h3 className="meta border-b border-ink pb-s2">{g.label}</h3>
            <ul>
              {g.items.map((e) => (
                <li key={e.role + e.start} className="border-b border-line py-s3">
                  <p className="font-semibold">{e.role}</p>
                  {e.org && <p className="text-ink-soft">{e.org}</p>}
                  <p className="meta">{span(e.start, e.end, t.now)}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** skills-groups: labelled groups, inline (like a sentence) or in columns. Words only: no bars or levels. */
export function SkillsGroups(p: P<"skills-groups">) {
  const cols = p.style === "columns";
  return (
    <Section id={p.id ?? "skills"} band={p.band} title={p.title}>
      <dl className={cn("grid gap-s4", cols && "grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-x-s5")}>
        {p.groups.map((g) => (
          <div key={g.label} className={cn(!cols && "@2xl:grid @2xl:grid-cols-[12rem_minmax(0,1fr)] @2xl:items-baseline @2xl:gap-x-s4")}>
            <dt className={cn("meta mb-1", cols && "mb-s2 border-b border-line pb-s2")}>{g.label}</dt>
            <dd>
              <ul className={cn(!cols && "flex flex-wrap text-step-1 leading-[1.45]")}>
                {g.items.map((it, i) => (
                  <li key={it} className={cn(cols && "py-0.5")}>
                    {it}{!cols && i < g.items.length - 1 && <span aria-hidden className="mx-[0.45em] text-ink-soft">/</span>}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/** entries-list: citation-style list for writing, talks, awards, exhibitions. */
export function EntriesList(p: P<"entries-list">) {
  const large = p.size === "large";
  return (
    <Section id={p.id ?? "writing"} band={p.band} title={p.title}>
      <ul>
        {p.items.map((e) => (
          <li key={e.title} className="grid gap-x-s4 border-t border-line py-s3 @2xl:grid-cols-[minmax(0,1fr)_6rem]">
            <p className={cn(large ? "display text-step-3 leading-[1.1]" : "text-step-1 font-semibold leading-[1.3]")}>
              {e.href ? <SmartLink href={e.href}>{e.title}</SmartLink> : e.title}
            </p>
            <p className="meta @2xl:col-start-2 @2xl:row-start-1 @2xl:pt-[0.25em] @2xl:text-end"><time>{e.year}</time></p>
            {e.source && <p className="italic text-ink-soft @2xl:col-start-1 [html:lang(ar)_&]:not-italic">{e.source}</p>}
            {e.note && <p className="mt-1 max-w-[60ch] @2xl:col-start-1">{e.note}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** offer-list: services as large-type rows; no icons, no boxes. */
export function OfferList(p: P<"offer-list">) {
  return (
    <Section id={p.id ?? "services"} band={p.band} title={p.title} note={p.note}>
      <ul className="border-b border-line">
        {p.items.map((o) => (
          <li key={o.name} className="grid gap-x-s5 gap-y-s2 border-t border-line py-s4 @3xl:grid-cols-[7fr_5fr] @3xl:items-baseline">
            <h3 className="display text-step-3">{o.name}</h3>
            <p className="max-w-[44ch] text-ink-soft">{o.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
