import * as React from "react";
import { cn } from "../../lib/utils";
import { ArrowRight } from "../ui/icons";

export function BentoGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[minmax(14rem,auto)] grid-cols-1 gap-4 md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BentoCardProps {
  name: string;
  description: string;
  className?: string;
  background?: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  cta?: string;
  onClick?: () => void;
  tags?: string[];
  meta?: string;
}

export function BentoCard({
  name,
  description,
  className,
  background,
  icon,
  href,
  cta,
  onClick,
  tags,
  meta,
}: BentoCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card text-card-foreground p-6 transition-all duration-300 hover:border-foreground/30",
        className
      )}
    >
      {background && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-90 transition-transform duration-500 group-hover:scale-[1.02]">
          {background}
        </div>
      )}
      <div className="relative z-10 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          {icon && <div className="text-muted-foreground">{icon}</div>}
          {meta && <span className="meta">{meta}</span>}
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-prose">{description}</p>
      </div>
      <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-2 pt-2">
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-background/80 px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        )}
        {cta &&
          (onClick ? (
            <button
              type="button"
              onClick={onClick}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-accent cursor-pointer"
            >
              {cta}
              <ArrowRight className="size-3.5 rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </button>
          ) : href ? (
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-accent no-underline"
            >
              {cta}
              <ArrowRight className="size-3.5 rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </a>
          ) : null)}
      </div>
    </div>
  );
}
