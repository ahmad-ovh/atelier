import * as React from "react";
import { Dialog as RadixDialog } from "radix-ui";
import { cn } from "../../lib/utils";
import { X } from "./icons";

export const Sheet = RadixDialog.Root;
export const SheetTrigger = RadixDialog.Trigger;
export const SheetClose = RadixDialog.Close;

export function SheetContent({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixDialog.Content>) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs" />
      <RadixDialog.Content
        className={cn(
          "fixed inset-y-0 end-0 z-50 flex w-72 max-w-[85vw] flex-col gap-4 border-s border-border bg-background p-6 text-foreground shadow-xl outline-none",
          className
        )}
        {...props}
      >
        <RadixDialog.Close
          aria-label="Close"
          className="self-end inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          <X className="size-4" />
        </RadixDialog.Close>
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}

export function SheetTitle({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixDialog.Title>) {
  return <RadixDialog.Title className={cn("text-base font-semibold", className)} {...props} />;
}
