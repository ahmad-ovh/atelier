import type { Section as S } from "../types";
import { Img, Rich, Section, cn, useSite } from "../core";

type P<K extends S["kind"]> = Extract<S, { kind: K }>;

/** about-prose: long-form text at reading width; optional pull sentence and margin notes. */
export function AboutProse(p: P<"about-prose">) {
  const { direction } = useSite();
  const notes = direction.signature === "margin-notes" && p.notes?.length;
  return (
    <Section id={p.id ?? "about"} band={p.band} title={p.title}>
      <div className={cn("grid gap-s5", (p.pull || notes) && "@3xl:grid-cols-[8fr_4fr] @3xl:gap-x-s6 @3xl:items-start")}>
        <div className={cn("prose-site", direction.signature === "drop-cap" && "sig-dropcap")}>
          {p.paragraphs.map((t, i) => <p key={i}><Rich text={t} /></p>)}
        </div>
        {p.pull && !notes && (
          <blockquote className="display max-w-[22ch] border-s-2 border-accent ps-s4 text-step-2 leading-[1.25] @3xl:mt-s6">
            <p><Rich text={p.pull} /></p>
          </blockquote>
        )}
        {notes && (
          <aside className="grid gap-s4 @3xl:pt-[0.4em]">
            {p.notes!.map((n, i) => <p key={i} className="meta border-s border-line ps-s3">{n}</p>)}
          </aside>
        )}
      </div>
    </Section>
  );
}

/** about-facts: facts column (optional portrait) beside short text. */
export function AboutFacts(p: P<"about-facts">) {
  return (
    <Section id={p.id ?? "about"} band={p.band} title={p.title}>
      <div className="grid gap-s5 @3xl:grid-cols-[minmax(14rem,4fr)_8fr] @3xl:gap-x-s6">
        <div className="grid content-start gap-s4">
          {p.image && <div className="aspect-[4/5] max-w-64 overflow-hidden rounded-site"><Img img={p.image} className="size-full rounded-none object-cover" /></div>}
          <dl className="border-t border-line">
            {p.facts.map((f) => (
              <div key={f.label} className="border-b border-line py-s2"><dt className="meta">{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </div>
        <div className="prose-site">{p.paragraphs.map((t, i) => <p key={i}><Rich text={t} /></p>)}</div>
      </div>
    </Section>
  );
}
