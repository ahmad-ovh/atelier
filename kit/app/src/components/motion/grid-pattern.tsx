import { useId } from "react";
import { cn } from "../../lib/utils";

export function GridPattern({
  width = 28,
  height = 28,
  className,
}: {
  width?: number;
  height?: number;
  className?: string;
}) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 size-full stroke-border/70 [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]",
        className
      )}
    >
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse">
          <path d={`M ${width} 0 L 0 0 0 ${height}`} fill="none" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
