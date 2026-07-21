import { Crown, Flame, Sparkles, Gem } from "lucide-react";
import { cn } from "@/lib/utils";

const BADGE_STYLES: Record<string, { icon: typeof Crown; classes: string }> = {
  "Editor's Choice": { icon: Crown, classes: "bg-gradient-gold text-ivory-50 shadow-gold" },
  "Most Popular": { icon: Flame, classes: "bg-soft-black/85 text-champagne-300 border border-champagne-500/30" },
  New: { icon: Sparkles, classes: "bg-sage-100 text-sage-500 border border-sage-200" },
  Exclusive: { icon: Gem, classes: "bg-charcoal text-ivory-100 border border-champagne-500/40" },
};

export function PremiumBadge({ label, className }: { label: string; className?: string }) {
  const style = BADGE_STYLES[label] ?? BADGE_STYLES["New"];
  const Icon = style.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-caps uppercase",
        style.classes,
        className
      )}
    >
      <Icon size={12} aria-hidden />
      {label}
    </span>
  );
}
