import type { Img as ImgT, Section as S, WorkItem } from "../types";
import { Img, Section, SmartLink, cn, useSite } from "../core";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../ui/dialog";
import { useLabels } from "./nav";

type P<K extends S["kind"]> = Extract<S, { kind: K }>;

/** Image that opens larger in a lightbox (Radix Dialog). Without JS it is a plain image. */
function Zoomable({ img, className, imgClass }: { img: ImgT; className?: string; imgClass?: string }) {
  const t = useLabels();
  return (
    <Dialog>
      <DialogTrigger className={cn("block w-full cursor-zoom-in", className)} aria-label={img.alt}>
        <Img img={img} className={imgClass} />
      </DialogTrigger>
      <DialogContent closeLabel={t.close}>
        <DialogTitle className="sr-only">{img.alt}</DialogTitle>
        <img src={img.src} alt={img.alt} className="max-h-[86svh] w-auto max-w-full rounded-none object-contain" />
      </DialogContent>
    </Dialog>
  );
}

const meta = (w: { year?: string; kind?: string }) => [w.year, w.kind].filter(Boolean).join(" · ");

/** work-index: typographic list; year | title + text | kind. Optional hover preview. */
export function WorkIndex(p: P<"work-index">) {
  const { direction } = useSite();
  const preview = p.preview ?? (direction.signature === "index-preview" ? "hover" : "none");
  return (
    <Section id={p.id ?? "work"} band={p.band} title={p.title}>
      <ol className="border-b border-line">
        {p.items.map((w) => (
          <li key={w.title} className="group relative grid gap-x-s4 gap-y-1 border-t border-line py-s4 @2xl:grid-cols-[5.5rem_minmax(0,1fr)_minmax(8rem,13rem)] @2xl:items-baseline">
            <p className="meta"><time>{w.year}</time></p>
            <div>
              <h3 className="display text-step-2">{w.link ? <SmartLink href={w.link.href} className="no-underline hover:underline">{w.title}</SmartLink> : w.title}</h3>
              {w.text && <p className="mt-s2 max-w-[52ch] text-ink-soft">{w.text}</p>}
            </div>
            <p className="meta @2xl:text-end">{w.kind}</p>
            {w.image && preview !== "none" && (
              <Img img={w.image} className={cn("mt-s2 aspect-[4/3] w-36 object-cover",
                preview === "hover" && "pointer-fine:pointer-events-none pointer-fine:absolute pointer-fine:end-[16%] pointer-fine:top-1/2 pointer-fine:z-10 pointer-fine:mt-0 pointer-fine:w-[clamp(12rem,22vw,20rem)] pointer-fine:-translate-y-1/2 pointer-fine:scale-95 pointer-fine:opacity-0 pointer-fine:transition pointer-fine:duration-300 pointer-fine:group-hover:scale-100 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100")} />
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** work-feature: editorial features; large image, caption in two parts; widths vary for rhythm. */
export function WorkFeature(p: P<"work-feature">) {
  const { direction } = useSite();
  const span = (w?: string, a?: string) =>
    w === "wide" ? (a === "end" ? "@3xl:col-start-4 @3xl:col-end-13" : "@3xl:col-span-9")
      : w === "narrow" ? (a === "end" ? "@3xl:col-start-6 @3xl:col-end-13" : "@3xl:col-span-7") : "@3xl:col-span-12";
  return (
    <Section id={p.id ?? "work"} band={p.band} title={p.title}>
      <div className="grid gap-s7">
        {p.items.map((w, i) => (
          <article key={w.title} className="grid gap-s3 @3xl:grid-cols-12 @3xl:gap-x-s4">
            {w.image && (
              <figure className={cn(span(w.width, w.align), i === 0 && direction.signature === "edge-image" && "@5xl:-me-[calc(var(--pk-gutter)+max(0px,(100vw-84rem)/2))]")}>
                <Zoomable img={w.image} imgClass="max-h-[82svh] w-full object-cover" />
              </figure>
            )}
            <div className={cn("grid gap-s3 @3xl:grid-cols-[5fr_7fr] @3xl:gap-x-s4", span(w.width, w.align))}>
              <div><h3 className="display text-step-3">{w.title}</h3><p className="meta mt-s2">{meta(w)}</p></div>
              <div className="max-w-[54ch] space-y-s2">
                {w.text && <p>{w.text}</p>}
                {w.link && <p><SmartLink href={w.link.href}>{w.link.label}</SmartLink></p>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

const tile = { regular: "", wide: "@2xl:col-span-4", tall: "@2xl:row-span-2", big: "@2xl:col-span-4 @2xl:row-span-3", full: "@2xl:col-span-6 @2xl:row-span-2" };

/** work-mosaic: image-led grid. Sets that fill rows: [big,tall,regular] [wide,regular] [regular x3] [full]. */
export function WorkMosaic(p: P<"work-mosaic">) {
  return (
    <Section id={p.id ?? "work"} band={p.band} title={p.title}>
      <ul className="grid gap-s5 @2xl:grid-flow-dense @2xl:auto-rows-[clamp(8rem,15cqi,15rem)] @2xl:grid-cols-6 @2xl:gap-x-s4">
        {p.items.map((w) => (
          <li key={w.title} className={cn("min-h-0 @2xl:col-span-2", tile[w.size ?? "regular"])}>
            <figure className="grid gap-s2 @2xl:h-full @2xl:grid-rows-[minmax(0,1fr)_auto]">
              <Zoomable img={w.image} className="@2xl:h-full @2xl:min-h-0"
                imgClass={cn("w-full object-cover @2xl:h-full @2xl:aspect-auto", w.size === "tall" ? "aspect-[4/5]" : "aspect-[4/3]")} />
              <figcaption className="flex flex-wrap gap-x-s2 text-step--1 leading-[1.35]"><span className="font-semibold">{w.title}</span><span className="meta">{meta(w)}</span></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** work-case: one or two in-depth projects: summary, lead image, three labelled parts, image strip. */
export function WorkCase(p: P<"work-case">) {
  return (
    <Section id={p.id ?? "work"} band={p.band} title={p.title}>
      <div className="grid gap-s7">
        {p.items.map((c) => (
          <article key={c.title} className="grid gap-s5">
            <header>
              <p className="meta">{meta(c)}</p>
              <h3 className="display mt-s2 text-step-4">{c.title}</h3>
              <p className="mt-s3 max-w-[44ch] text-step-1 leading-[1.4]">{c.summary}</p>
            </header>
            {c.image && <Zoomable img={c.image} imgClass="aspect-[16/10] w-full object-cover" />}
            <dl className="grid gap-s4 @3xl:grid-cols-3 @3xl:gap-x-s5">
              {c.parts.map((part) => (
                <div key={part.label} className="border-t border-ink pt-s3"><dt className="mb-s2 font-semibold">{part.label}</dt><dd className="text-ink-soft">{part.value}</dd></div>
              ))}
            </dl>
            {c.extra && c.extra.length > 0 && (
              <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-s3">
                {c.extra.map((img) => <li key={img.src}><Zoomable img={img} imgClass="aspect-[4/3] w-full object-cover" /></li>)}
              </ul>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}

export type { WorkItem };
