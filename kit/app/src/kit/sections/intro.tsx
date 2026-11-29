import type { Section as S } from "../types";
import { Img, Reveal, Rich, cn, useSite } from "../core";

type P<K extends S["kind"]> = Extract<S, { kind: K }>;

/** intro-statement: text-only opening; one very large sentence. */
export function IntroStatement(p: P<"intro-statement">) {
  const offset = p.align === "offset";
  return (
    <section id="top" className={cn("@container py-s6", p.band === "surface" && "bg-surface")}>
      <div className={cn("page", p.tall && "flex min-h-[min(88svh,60rem)] flex-col justify-between")}>
        <p className="mb-s5 flex flex-wrap gap-x-s3"><span className="font-semibold">{p.name}</span>{p.role && <span className="text-ink-soft">{p.role}</span>}</p>
        <h1 className={cn("display max-w-[16em]", p.size === "xxl" ? "text-step-6 max-w-[12em]" : "text-step-5", offset && "@3xl:ms-[22%] @3xl:max-w-[13em]")}><Rich text={p.headline} /></h1>
        {(p.subline || p.meta) && (
          <div className={cn("mt-s6 grid gap-s3 border-t border-line pt-s3 @3xl:grid-cols-[7fr_5fr]", offset && "@3xl:ms-[22%]")}>
            {p.subline && <p className="max-w-[34ch] text-step-1 leading-[1.4]">{p.subline}</p>}
            {p.meta && <p className="meta @3xl:justify-self-end @3xl:text-end @3xl:max-w-[28ch]">{p.meta}</p>}
          </div>
        )}
      </div>
    </section>
  );
}

/** intro-portrait: asymmetric split, big name + headline beside a cropped portrait. */
export function IntroPortrait(p: P<"intro-portrait">) {
  const { direction } = useSite();
  const start = p.imageSide === "start";
  const ratio = p.crop === "square" ? "aspect-square" : p.crop === "wide" ? "aspect-[3/2]" : "aspect-[4/5]";
  const duo = direction.signature === "duotone-portrait";
  return (
    <section id="top" className={cn("@container pt-s5", p.stagger !== false ? "pb-s7 @3xl:pb-[calc(var(--pk-s6)*2)]" : "pb-s6")}>
      <div className="page grid gap-s5 @3xl:grid-cols-12 @3xl:items-end @3xl:gap-x-s4">
        <div className={cn("@3xl:row-start-1 @3xl:pb-s4", start ? "@3xl:col-start-6 @3xl:col-end-13" : "@3xl:col-span-7")}>
          <h1 className="display text-step-5">{p.name}</h1>
          {p.role && <p className="mt-s3 text-step-1 text-ink-soft">{p.role}</p>}
          <p className="display mt-s5 max-w-[26ch] text-step-2 leading-[1.3]"><Rich text={p.headline} /></p>
          {p.meta && <p className="meta mt-s4">{p.meta}</p>}
        </div>
        <figure className={cn("max-w-[34rem] @3xl:row-start-1 @3xl:max-w-none", start ? "@3xl:col-span-5" : "@3xl:col-start-8 @3xl:col-end-13", p.stagger !== false && "@3xl:translate-y-s6")}>
          <div className={cn("overflow-hidden rounded-site", ratio, duo && "sig-duotone")}>
            <Img img={p.image} priority className="size-full rounded-none object-cover" />
          </div>
        </figure>
      </div>
    </section>
  );
}

/** intro-index: title-page opening; the name very large, then headline beside plain facts. */
export function IntroIndex(p: P<"intro-index">) {
  const { direction } = useSite();
  const wide = p.fit !== "natural";
  return (
    <section id="top" className="@container pt-s5 pb-s6">
      <div className="page @container">
        <h1 className={cn("display leading-[0.92] [html:lang(ar)_&]:leading-[1.2]", direction.signature === "calligraphic-name" && "sig-calligraphic",
          wide ? "text-[clamp(2.6rem,15cqi,4rem)] @lg:text-[clamp(2.6rem,11.5cqi,13rem)] @lg:whitespace-nowrap" : "text-step-6 [overflow-wrap:anywhere]")}>{p.name}</h1>
        <div className="mt-s5 grid gap-s5 border-t border-ink pt-s4 @3xl:grid-cols-[7fr_5fr] @3xl:gap-x-s6">
          <Reveal><p className="text-step-2 leading-[1.3] max-w-[30ch]"><Rich text={p.headline} /></p></Reveal>
          <dl className="grid content-start gap-s3">
            {p.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-s3">
                <dt className="meta pt-[0.2em]">{f.label}</dt><dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/** intro-banner: one work image edge to edge, caption row below (never text on the photo). */
export function IntroBanner(p: P<"intro-banner">) {
  const focus = p.focus === "top" ? "object-[50%_20%]" : p.focus === "bottom" ? "object-[50%_80%]" : "object-center";
  return (
    <section id="top" className="@container pb-[calc(var(--pk-s7)/2)]">
      <figure className={cn("overflow-hidden", p.height === "medium" ? "h-[clamp(16rem,56svh,40rem)]" : "h-[clamp(18rem,78svh,56rem)]")}>
        <Img img={p.image} priority className={cn("size-full rounded-none object-cover", focus)} />
      </figure>
      <div className="page grid gap-s3 pt-s4 @3xl:grid-cols-[6fr_4fr_2fr] @3xl:items-end @3xl:gap-x-s5">
        <h1 className="display text-step-6">{p.name}</h1>
        <p className="max-w-[36ch] text-step-1 leading-[1.4]"><Rich text={p.headline} /></p>
        {p.caption && <p className="meta @3xl:text-end">{p.caption}</p>}
      </div>
    </section>
  );
}
