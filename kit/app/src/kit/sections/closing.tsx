import type { Section as S } from "../types";
import { Reveal, Rich, Section, SmartLink, cn, useSite } from "../core";
import { colophonFonts } from "../direction";
import { useLabels } from "./nav";

type P<K extends S["kind"]> = Extract<S, { kind: K }>;

/** quote-pull: one real quote at display size with hanging marks. Never invented. */
export function QuotePull(p: P<"quote-pull">) {
  const { lang } = useSite();
  const [o, c] = lang === "ar" ? ["«", "»"] : ["“", "”"];
  return (
    <Section id={p.id ?? "quote"} band={p.band} label={p.by} className="py-s7">
      <figure className={cn(p.align !== "start" && "@3xl:ms-[25%]")}>
        <Reveal>
          <blockquote className="display max-w-[22em] text-step-4 leading-[1.12] [html:lang(ar)_&]:leading-[1.5]">
            <p><span aria-hidden className="-ms-[0.45em] inline-block w-[0.45em]">{o}</span><Rich text={p.quote} />{c}</p>
          </blockquote>
        </Reveal>
        <figcaption className="meta mt-s4">— {p.by}</figcaption>
      </figure>
    </Section>
  );
}

/** Long addresses may wrap only after @ or a dot, never mid-word. */
const breakable = (s: string) => s.split(/(?<=[@.\/])/).flatMap((part, i) => (i ? [<wbr key={i} />, part] : [part]));

/** contact-large: invitation line, then the main contact set very large. */
export function ContactLarge(p: P<"contact-large">) {
  return (
    <Section id={p.id ?? "contact"} band={p.band} label={p.title} className="py-s7">
      <h2 className="sr-only">{p.title}</h2>
      <Reveal><p className="max-w-[30ch] text-step-2 leading-[1.3]">{p.invite}</p></Reveal>
      <p className={cn("display mt-s4 leading-[1.05] [overflow-wrap:normal] break-normal", p.size === "huge" ? "text-[clamp(1.8rem,7cqi,7rem)]" : "text-[clamp(1.6rem,5.5cqi,5rem)]")}>
        <a href={p.primary.href} className="underline decoration-[0.06em] underline-offset-[0.12em] hover:decoration-accent"><bdi>{breakable(p.primary.label)}</bdi></a>
      </p>
      {p.links && p.links.length > 0 && (
        <ul className="mt-s5 flex flex-wrap gap-x-s5 gap-y-s2">
          {p.links.map((l) => <li key={l.href}><SmartLink href={l.href} className="font-meta">{l.label}</SmartLink></li>)}
        </ul>
      )}
    </Section>
  );
}

/** contact-split: calm two-part block; heading + invitation | list of channels. */
export function ContactSplit(p: P<"contact-split">) {
  return (
    <Section id={p.id ?? "contact"} band={p.band} label={p.title}>
      <div className="grid gap-s5 border-t border-ink pt-s4 @3xl:grid-cols-[5fr_7fr] @3xl:gap-x-s6">
        <div>
          <Reveal><h2 className="display text-step-4">{p.title}</h2></Reveal>
          {p.invite && <p className="mt-s3 max-w-[36ch] text-ink-soft">{p.invite}</p>}
        </div>
        <dl>
          {p.channels.map((c) => (
            <div key={c.href} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-s3 border-b border-line py-s2">
              <dt className="meta pt-[0.2em]">{c.label}</dt>
              <dd className="[overflow-wrap:anywhere]"><SmartLink href={c.href}><bdi>{c.value}</bdi></SmartLink></dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

/** footer-colophon: always last; generated from the site (no slots). */
export function FooterColophon() {
  const site = useSite();
  const t = useLabels();
  return (
    <footer className="border-t border-line py-s4 text-step--1">
      <div className="page flex flex-wrap justify-between gap-x-s5 gap-y-s2">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="meta">{t.set} {colophonFonts(site.direction)}</p>
        <p><a href="#top">{t.top}</a></p>
      </div>
    </footer>
  );
}

export { Rich };
