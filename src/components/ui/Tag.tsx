import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "border-line text-muted",
  red: "border-polish-red/40 text-polish-red",
  green: "border-forest/40 text-forest",
  /** Use for anything that is a plan or proposal, never confirmed history. */
  proposal: "border-gold-deep border-dashed text-gold-deep",
} as const;

type TagProps = ComponentPropsWithoutRef<"span"> & { tone?: keyof typeof tones };

export function Tag({ tone = "neutral", className, ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2.5 py-1 text-xs font-medium uppercase tracking-[0.14em]",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
