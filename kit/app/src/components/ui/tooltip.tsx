import * as React from "react";
import { Tooltip as RadixTooltip } from "radix-ui";
import { cn } from "../../lib/utils";

export const TooltipProvider = RadixTooltip.Provider;
export const Tooltip = RadixTooltip.Root;
export const TooltipTrigger = RadixTooltip.Trigger;

export function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixTooltip.Content>) {
  return (
    <RadixTooltip.Portal>
      <RadixTooltip.Content
        sideOffset={sideOffset}
        className={cn(
          "z-50 rounded-md border border-border bg-primary px-2.5 py-1 text-xs text-primary-foreground shadow-md",
          className
        )}
        {...props}
      />
    </RadixTooltip.Portal>
  );
}
