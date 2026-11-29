import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/** Small uppercase label above headings. Gold on dark, deep gold on light. */
export function Eyebrow({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className={cn(
        "font-sans text-eyebrow font-semibold uppercase tracking-[0.22em] text-gold-deep in-data-[tone=dark]:text-gold",
        className,
      )}
      {...props}
    />
  );
}
