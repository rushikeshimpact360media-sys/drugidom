import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  href: string;
  title: string;
  media: ReactNode;
  eyebrow?: string;
  meta?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** Editorial card: image, label, title, short text. The whole card is one link. */
export function Card({ href, title, media, eyebrow, meta, children, className }: CardProps) {
  return (
    <article className={cn("group relative flex flex-col bg-paper", className)}>
      <div className="overflow-hidden">
        <div className="transition-transform duration-700 ease-museum group-hover:scale-[1.02]">{media}</div>
      </div>
      <div className="flex flex-1 flex-col gap-3 border-x border-b border-line p-6">
        {eyebrow && (
          <p className="text-eyebrow font-semibold uppercase tracking-[0.22em] text-gold-deep">{eyebrow}</p>
        )}
        <h3 className="font-serif text-h4">
          <Link href={href} className="after:absolute after:inset-0 hover:text-polish-red">
            {title}
          </Link>
        </h3>
        {children && <div className="text-muted">{children}</div>}
        {meta && <div className="mt-auto pt-2 text-sm text-muted">{meta}</div>}
      </div>
    </article>
  );
}
