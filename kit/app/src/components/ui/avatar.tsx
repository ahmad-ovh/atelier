import * as React from "react";
import { Avatar as RadixAvatar } from "radix-ui";
import { cn } from "../../lib/utils";

export function Avatar({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixAvatar.Root>) {
  return (
    <RadixAvatar.Root
      className={cn("relative flex size-10 shrink-0 overflow-hidden rounded-full border border-border", className)}
      {...props}
    />
  );
}

export function AvatarImage({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixAvatar.Image>) {
  return <RadixAvatar.Image className={cn("aspect-square size-full object-cover", className)} {...props} />;
}

export function AvatarFallback({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixAvatar.Fallback>) {
  return (
    <RadixAvatar.Fallback
      className={cn("flex size-full items-center justify-center rounded-full bg-secondary text-secondary-foreground text-sm font-medium", className)}
      {...props}
    />
  );
}
