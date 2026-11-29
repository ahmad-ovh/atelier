import * as React from "react";
import { cn } from "../../lib/utils";

export function Dock({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <nav
      aria-label="Quick navigation"
      className={cn(
        "inline-flex h-12 items-center gap-1.5 rounded-full border border-border bg-background/85 px-2.5 backdrop-blur-md shadow-sm",
        className
      )}
    >
      {children}
    </nav>
  );
}

export function DockIcon({
  children,
  className,
  href,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
  label: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-all duration-200 hover:scale-110 hover:bg-secondary hover:text-foreground no-underline",
        className
      )}
    >
      {children}
    </a>
  );
}
