import { cn } from "@/lib/utils";

/** Thin antique-gold rule, optionally with a centred ornament. Decorative only. */
export function Divider({ ornament = false, className }: { ornament?: boolean; className?: string }) {
  if (!ornament) {
    return <hr className={cn("border-0 border-t border-gold/70", className)} />;
  }
  return (
    <div role="separator" className={cn("flex items-center gap-4 text-gold", className)}>
      <span className="h-px flex-1 bg-gold/70" />
      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" className="fill-current">
        <rect x="5" y="0" width="7.07" height="7.07" transform="rotate(45 5 0)" />
      </svg>
      <span className="h-px flex-1 bg-gold/70" />
    </div>
  );
}
