import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PriceTagProps {
  amount: number | null;
  currency?: string;
  per?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/** "From $32,000" — always "From", never "Starting at". */
export function PriceTag({ amount, currency = "USD", per, size = "md", className }: PriceTagProps) {
  const sizes = { sm: "text-sm", md: "text-base", lg: "text-2xl" };
  if (amount === null) {
    return (
      <span className={cn("font-body font-semibold text-champagne-600", sizes[size], className)}>
        Price on application
      </span>
    );
  }
  return (
    <span className={cn("font-body", className)}>
      <span className={cn("text-warm-gray", size === "lg" ? "text-sm" : "text-xs")}>From </span>
      <span className={cn("font-semibold text-champagne-600", sizes[size])}>
        {formatPrice(amount, currency)}
      </span>
      {per && <span className="text-xs text-warm-gray"> / {per}</span>}
    </span>
  );
}
