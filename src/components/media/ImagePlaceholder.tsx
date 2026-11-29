import { site } from "@/content/strings";
import { cn } from "@/lib/utils";

const ratios = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "1/1": "aspect-square",
  "21/9": "aspect-[21/9]",
} as const;

/**
 * Neutral stand-in until the museum supplies a real, sourced image.
 * Deliberately plain so it can never be mistaken for an archival photograph.
 */
export function ImagePlaceholder({
  ratio = "4/3",
  label = site.imagePlaceholder,
  className,
}: {
  ratio?: keyof typeof ratios;
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex w-full items-center justify-center border border-dashed border-line bg-[repeating-linear-gradient(135deg,#ece3d3_0_1px,transparent_1px_14px)] bg-paper",
        ratios[ratio],
        className,
      )}
    >
      <span className="px-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted">{label}</span>
    </div>
  );
}
