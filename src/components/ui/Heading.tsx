import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const styles = {
  display: "font-display text-display font-medium tracking-[-0.01em]",
  h1: "font-display text-h1 font-medium tracking-[-0.01em]",
  h2: "font-display text-h2 font-medium",
  h3: "font-serif text-h3 font-normal",
  h4: "font-serif text-h4 font-normal",
} as const;

type Level = 1 | 2 | 3 | 4 | 5 | 6;

type HeadingProps = ComponentPropsWithoutRef<"h2"> & {
  /** Semantic level (h1–h6). Keep one h1 per page. */
  level: Level;
  /** Visual size, independent of the semantic level. */
  variant?: keyof typeof styles;
};

const defaultVariant: Record<Level, keyof typeof styles> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h4",
  6: "h4",
};

/** Cormorant Garamond for display/h1/h2, Playfair Display for h3/h4. */
export function Heading({ level, variant, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return <Tag className={cn("text-balance", styles[variant ?? defaultVariant[level]], className)} {...props} />;
}
