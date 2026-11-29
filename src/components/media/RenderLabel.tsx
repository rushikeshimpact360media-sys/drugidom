import { site } from "@/content/strings";
import { cn } from "@/lib/utils";

/** Badge that marks an image as a conceptual render or a real project photograph. */
export function RenderLabel({ kind, className }: { kind: "render" | "photograph"; className?: string }) {
  const isRender = kind === "render";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em]",
        isRender ? "bg-heritage/90 text-gold" : "bg-forest/90 text-cream",
        className,
      )}
    >
      {isRender ? site.conceptualRender : site.projectPhotograph}
    </span>
  );
}
