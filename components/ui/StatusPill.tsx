import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  // Booking lifecycle
  confirmed: "bg-sage-100 text-sage-500",
  pending: "bg-champagne-100 text-champagne-700",
  "in-progress": "bg-blush-100 text-blush-400",
  completed: "bg-[#E8EEF2] text-info",
  cancelled: "bg-blush-100 text-error",
  // Payments
  unpaid: "bg-ivory-300 text-warm-gray",
  "deposit-paid": "bg-champagne-100 text-champagne-700",
  partial: "bg-blush-100 text-blush-400",
  "fully-paid": "bg-sage-100 text-sage-500",
  // Availability (luxury copy handled by label)
  available: "bg-sage-100 text-sage-500",
  limited: "bg-champagne-100 text-champagne-700",
  booked: "bg-blush-100 text-error",
  busy: "bg-blush-100 text-error",
  // Leads
  new: "bg-champagne-100 text-champagne-700",
  contacted: "bg-[#E8EEF2] text-info",
  qualified: "bg-sage-100 text-sage-500",
  converted: "bg-sage-100 text-sage-500",
  lost: "bg-ivory-300 text-muted-stone",
  // Reviews
  published: "bg-sage-100 text-sage-500",
  flagged: "bg-blush-100 text-error",
};

export function StatusPill({
  status,
  label,
  className,
}: {
  status: string;
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 font-body text-xs font-medium capitalize",
        STATUS_STYLES[status] ?? "bg-ivory-300 text-warm-gray",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" aria-hidden />
      {label ?? status.replace(/-/g, " ")}
    </span>
  );
}
