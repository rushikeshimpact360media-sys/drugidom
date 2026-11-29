import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/** Long-form reading column for CMS text. Styles direct HTML descendants. */
export function Prose({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "max-w-[68ch] space-y-6 text-pretty",
        "[&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-h2 [&_h3]:mt-10 [&_h3]:font-serif [&_h3]:text-h3",
        "[&_a]:text-polish-red [&_a]:underline [&_a]:underline-offset-4",
        "[&_blockquote]:border-l-2 [&_blockquote]:border-gold [&_blockquote]:pl-6 [&_blockquote]:font-display [&_blockquote]:text-2xl [&_blockquote]:italic",
        "[&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6",
        className,
      )}
      {...props}
    />
  );
}
