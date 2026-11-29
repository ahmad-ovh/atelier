import * as React from "react";
import { cn } from "../../lib/utils";

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
}

export function BorderBeam({ className, size = 180, duration = 10 }: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      style={
        {
          "--beam-size": `${size}px`,
          "--beam-duration": `${duration}s`,
        } as React.CSSProperties
      }
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]",
        "after:absolute after:aspect-square after:w-[var(--beam-size)] after:animate-border-beam after:bg-[radial-gradient(circle,var(--pk-accent)_0%,transparent_70%)] after:[offset-path:rect(0_auto_auto_0_round_var(--beam-size))] motion-reduce:hidden",
        className
      )}
    />
  );
}
