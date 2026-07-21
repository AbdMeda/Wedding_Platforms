import { cn } from "@/lib/utils";

/** Thin centered gold rule with a diamond — the brand's signature divider. */
export function GoldDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-champagne-400" />
      <span className="text-[10px] text-champagne-500">◆</span>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-champagne-400" />
    </div>
  );
}
