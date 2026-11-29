import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "./ui/icons";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Site, Img as ImgT } from "./types";

export const cn = (...v: ClassValue[]) => twMerge(clsx(v));
export const SiteCtx = createContext<Site>(null as unknown as Site);
export const useSite = () => useContext(SiteCtx);

/** Renders *marked* phrases; nothing else is interpreted (no HTML injection). */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return <>{parts.map((p, i) => (i % 2 ? <em key={i} className="sig-mark">{p}</em> : p))}</>;
}

/** Reveal: rises in once when scrolled into view. Only kit components use it, only on
 *  headings, never above the fold, never with motion "none" or reduced motion.
 *  The server-rendered HTML is always fully visible. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const site = useSite();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight) setAnimate(true);
  }, []);
  if (site.direction.motion === "none" || reduce || !animate) return <div ref={ref} className={className}>{children}</div>;
  return (
    <LazyMotion features={domAnimation} strict><m.div className={className} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </m.div></LazyMotion>
  );
}

export function Img({ img, className, priority, sizes }: { img: ImgT; className?: string; priority?: boolean; sizes?: string }) {
  return <img src={img.src} alt={img.alt} width={img.width} height={img.height} className={className}
    loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" sizes={sizes} />;
}

export function SmartLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const external = /^https?:/.test(href);
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
      {external && <ArrowUpRight aria-hidden className="ms-1 inline size-[0.8em] align-baseline rtl:-scale-x-100" strokeWidth={1.75} />}
    </a>
  );
}

const bands = { surface: "bg-surface", accent: "bg-accent text-on-accent [&_.meta]:text-on-accent/80 [&_a:hover]:text-on-accent", ink: "bg-ink text-ground [&_.meta]:text-ground/75 [&_a:hover]:text-ground" };

/** Section shell: spacing, optional band, container for container queries, heading style. */
export function Section({ id, band, title, note, children, className, label }: {
  id: string; band?: keyof typeof bands; title?: string; note?: string; children: ReactNode; className?: string; label?: string;
}) {
  const site = useSite();
  const head = site.direction.head;
  const hid = `${id}-title`;
  return (
    <section id={id} aria-labelledby={title ? hid : undefined} aria-label={!title ? label : undefined}
      className={cn("@container py-[calc(var(--pk-s7)/2)]", band && bands[band], className)}>
      <div className={cn("page", // offset layout: content pushed toward inline-end; with margin heads the head column is the offset
        site.direction.layout === "offset" && !(title && head === "margin") && "lg:ps-[calc(var(--pk-gutter)+16%)]",
        title && head === "margin" && "@[60rem]:grid @[60rem]:grid-cols-[3fr_9fr] @[60rem]:gap-x-s5")}>
        {title && <SectionHead id={hid} title={title} note={note} />}
        <div className="@container min-w-0">{children}</div>
      </div>
    </section>
  );
}

function SectionHead({ id, title, note }: { id: string; title: string; note?: string }) {
  const site = useSite();
  const head = site.direction.head;
  const vertical = site.direction.signature === "vertical-heads" && head === "margin" && site.lang !== "ar";
  return (
    <header className={cn("mb-s5", head === "rule" && "border-t border-line pt-s3", head === "margin" && "@[60rem]:mb-0")}>
      <Reveal>
        <h2 id={id} className={cn(
          head === "quiet" ? "font-meta text-step-0 font-medium normal-case [font-stretch:100%]" : "display",
          head === "rule" && "text-step-2",
          head === "large" && "text-step-4",
          head === "margin" && "text-step-3 @[60rem]:sticky @[60rem]:top-s5 @[60rem]:text-step-2",
          vertical && "@[60rem]:[writing-mode:vertical-rl] @[60rem]:rotate-180 @[60rem]:text-step-4",
        )}>{title}</h2>
      </Reveal>
      {note && <p className="mt-s2 max-w-[64ch] text-ink-soft">{note}</p>}
    </header>
  );
}
