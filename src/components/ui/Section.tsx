import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const tones = {
  cream: { className: "bg-cream text-heritage", dark: false },
  paper: { className: "bg-paper text-heritage", dark: false },
  heritage: { className: "bg-heritage text-cream", dark: true },
  forest: { className: "bg-forest text-cream", dark: true },
} as const;

const spacings = {
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-24 md:py-36",
} as const;

export type SectionTone = keyof typeof tones;

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  tone?: SectionTone;
  spacing?: keyof typeof spacings;
};

/** A full-width band of the page. Dark tones switch focus rings to gold. */
export function Section({ tone = "cream", spacing = "md", className, ...props }: SectionProps) {
  const t = tones[tone];
  return (
    <section
      data-tone={t.dark ? "dark" : "light"}
      className={cn(t.className, spacings[spacing], className)}
      {...props}
    />
  );
}
