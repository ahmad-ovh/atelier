// Adapted from shadcn/ui Dialog and Sheet (MIT, https://ui.shadcn.com) on Radix primitives (MIT).
// Restyled to the art direction: flat, no shadow, no blur/glass overlay, logical properties for RTL.
import type { ComponentProps, ReactNode } from "react";
import { Dialog as D } from "radix-ui";
import { X } from "./icons";
import { cn } from "../core";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogTitle = D.Title;

function Overlay() {
  return <D.Overlay data-slot="overlay" className="fixed inset-0 z-50 bg-ink/85" />;
}

/** Centered panel, used as the image lightbox. */
export function DialogContent({ className, children, closeLabel, ...props }: ComponentProps<typeof D.Content> & { closeLabel: string }) {
  return (
    <D.Portal>
      <Overlay />
      <D.Content data-slot="dialog" aria-describedby={undefined}
        className={cn("fixed inset-0 z-50 grid place-items-center p-gutter outline-none", className)} {...props}>
        {children}
        <D.Close className="absolute end-s4 top-s4 inline-flex items-center gap-s2 font-meta text-step--1 text-ground underline underline-offset-4">
          {closeLabel}<X aria-hidden className="size-4" />
        </D.Close>
      </D.Content>
    </D.Portal>
  );
}

/** Panel dropping from the top, used as the phone navigation. */
export function Sheet({ trigger, title, children }: { trigger: ReactNode; title: string; children: ReactNode }) {
  return (
    <D.Root>
      <D.Trigger asChild>{trigger}</D.Trigger>
      <D.Portal>
        <Overlay />
        <D.Content data-slot="sheet" aria-describedby={undefined}
          className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ground px-gutter pt-s4 pb-s5 text-ink outline-none">
          <D.Title className="meta">{title}</D.Title>
          {children}
          <D.Close className="absolute end-gutter top-s4 inline-flex items-center"><X aria-hidden className="size-5" /><span className="sr-only">Close</span></D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
export const SheetClose = D.Close;
