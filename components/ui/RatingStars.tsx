import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}

export function RatingStars({ rating, count, size = 14, className, showValue = true }: RatingStarsProps) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.25 && rating - full < 0.85;

  return (
    <span
      className={cn("inline-flex items-center gap-1.5", className)}
      aria-label={`Rated ${rating} out of 5${count ? ` from ${count} reviews` : ""}`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => {
          if (i < full || (i === full && rating - full >= 0.85)) {
            return <Star key={i} size={size} className="fill-champagne-500 text-champagne-500" />;
          }
          if (i === full && half) {
            return (
              <span key={i} className="relative inline-flex">
                <Star size={size} className="text-ivory-400" />
                <StarHalf size={size} className="absolute inset-0 fill-champagne-500 text-champagne-500" />
              </span>
            );
          }
          return <Star key={i} size={size} className="text-ivory-400" />;
        })}
      </span>
      {showValue && (
        <span className="text-sm text-warm-gray">
          {rating.toFixed(1)}
          {typeof count === "number" && <span className="text-muted-stone"> ({count})</span>}
        </span>
      )}
    </span>
  );
}
