import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-polish-red text-cream hover:bg-[#74272b] border border-polish-red",
  secondary:
    "border border-heritage text-heritage hover:bg-heritage hover:text-cream in-data-[tone=dark]:border-cream in-data-[tone=dark]:text-cream in-data-[tone=dark]:hover:bg-cream in-data-[tone=dark]:hover:text-heritage",
  quiet: "border border-transparent text-heritage underline-offset-4 hover:underline in-data-[tone=dark]:text-cream",
} as const;

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-[0.08em] uppercase transition-colors duration-300 ease-museum disabled:cursor-not-allowed disabled:opacity-60";

type Variant = keyof typeof variants;

type ButtonAsButton = ComponentPropsWithoutRef<"button"> & { variant?: Variant; href?: undefined };
type ButtonAsLink = ComponentPropsWithoutRef<typeof Link> & { variant?: Variant; href: string };

/** Renders a link when given href, otherwise a button. */
export function Button(props: ButtonAsButton | ButtonAsLink) {
  if (props.href !== undefined) {
    const { variant = "primary", className, ...rest } = props as ButtonAsLink;
    return <Link className={cn(base, variants[variant], className)} {...rest} />;
  }
  const { variant = "primary", className, type = "button", ...rest } = props as ButtonAsButton;
  return <button type={type} className={cn(base, variants[variant], className)} {...rest} />;
}
