import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type TextLinkProps = ComponentPropsWithoutRef<typeof Link> & { arrow?: boolean };

/** Inline editorial link with an optional arrow. */
export function TextLink({ arrow = false, className, children, ...props }: TextLinkProps) {
  return (
    <Link
      className={cn(
        "group inline-flex items-baseline gap-2 font-medium text-polish-red underline decoration-1 underline-offset-[0.3em] transition-colors hover:text-heritage in-data-[tone=dark]:text-gold in-data-[tone=dark]:hover:text-cream",
        className,
      )}
      {...props}
    >
      {children}
      {arrow && (
        <span aria-hidden="true" className="transition-transform duration-300 ease-museum group-hover:translate-x-1">
          →
        </span>
      )}
    </Link>
  );
}
