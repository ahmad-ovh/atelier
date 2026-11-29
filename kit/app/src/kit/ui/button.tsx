// Adapted from shadcn/ui (MIT, https://ui.shadcn.com). Restyled: tokens only, no shadows,
// radius from the art direction, no default zinc palette.
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "../core";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-s2 whitespace-nowrap font-meta text-step--1 transition-colors disabled:opacity-50 cursor-pointer [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        line: "underline underline-offset-[0.25em] decoration-[0.07em] hover:text-accent",
        solid: "rounded-site bg-ink px-s3 py-s2 text-ground hover:bg-accent hover:text-on-accent",
        outline: "rounded-site border border-current px-s3 py-s2 hover:text-accent",
      },
    },
    defaultVariants: { variant: "line" },
  },
);

export function Button({ className, variant, asChild, ...props }: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant }), className)} {...props} />;
}
