import type {
  AdminMetrics,
  MonthlyRevenuePoint,
  StatusDistribution,
  RankedEntity,
  LeadSource,
  RegionBreakdown,
  AdminNotification,
  AdminReview,
} from "@/types/admin";

export const adminMetrics: AdminMetrics = {
  totalBookings: 847,
  pendingApprovals: 23,
  activeVenues: 62,
  activeVendors: 184,
  monthlyRevenue: 284500,
  revenueGrowth: 18.4,
  conversionRate: 68.4,
  averageRating: 4.87,
  upcomingEvents: 41,
  newLeadsThisWeek: 28,
  customerSatisfaction: 96.2,
  repeatBookingRate: 34.7,
};

export const monthlyRevenue: MonthlyRevenuePoint[] = [
  { month: "Aug", revenue: 152000, bookings: 38 },
  { month: "Sep", revenue: 168400, bookings: 44 },
  { month: "Oct", revenue: 214800, bookings: 57 },
  { month: "Nov", revenue: 238100, bookings: 63 },
  { month: "Dec", revenue: 291600, bookings: 72 },
  { month: "Jan", revenue: 265300, bookings: 66 },
  { month: "Feb", revenue: 244900, bookings: 61 },
  { month: "Mar", revenue: 258700, bookings: 64 },
  { month: "Apr", revenue: 231500, bookings: 55 },
  { month: "May", revenue: 209800, bookings: 49 },
  { month: "Jun", revenue: 246200, bookings: 58 },
  { month: "Jul", revenue: 284500, bookings: 67 },
];

export const statusDistribution: StatusDistribution[] = [
  { status: "Confirmed", count: 412, color: "#7A9E7E" },
  { status: "Pending", count: 96, color: "#C4A46E" },
  { status: "Completed", count: 289, color: "#7A8FA0" },
  { status: "Cancelled", count: 50, color: "#B07070" },
];

export const topVenues: RankedEntity[] = [
  { name: "Château des Lumières", metric: "bookings", value: 84, change: 12.4 },
  { name: "The Royal Pavilion", metric: "bookings", value: 61, change: 8.7 },
  { name: "Coral Bay Beach Club", metric: "bookings", value: 57, change: 15.2 },
  { name: "Ivory & Gold Ballroom", metric: "bookings", value: 49, change: -2.1 },
  { name: "The Sapphire Ballroom", metric: "bookings", value: 44, change: 5.9 },
];

export const topVendors: RankedEntity[] = [
  { name: "Éclat Photography Studio", metric: "bookings", value: 92, change: 9.3 },
  { name: "Beauté Atelier", metric: "bookings", value: 78, change: 14.1 },
  { name: "Chef Laurent & Co.", metric: "bookings", value: 66, change: 6.8 },
  { name: "Lumière Décor", metric: "bookings", value: 58, change: 11.5 },
  { name: "Golden Hour Videography", metric: "bookings", value: 51, change: 3.2 },
];

export const leadSources: LeadSource[] = [
  { source: "Social", percentage: 38, count: 322 },
  { source: "Referral", percentage: 27, count: 229 },
  { source: "Search", percentage: 21, count: 178 },
  { source: "Direct", percentage: 14, count: 118 },
];

export const regionBreakdown: RegionBreakdown[] = [
  { region: "UAE", bookings: 342, revenue: 1284000 },
  { region: "KSA", bookings: 218, revenue: 1462000 },
  { region: "Qatar", bookings: 126, revenue: 588000 },
  { region: "Kuwait", bookings: 84, revenue: 462000 },
  { region: "Oman", bookings: 46, revenue: 138000 },
  { region: "Bahrain", bookings: 31, revenue: 174000 },
];

export const adminNotifications: AdminNotification[] = [
  { id: "n-1", title: "New booking request", body: "Amira & Saleh — Château des Lumières, 14 Nov 2026", time: "8 min ago", type: "booking", unread: true },
  { id: "n-2", title: "Lead assigned to you", body: "High-value enquiry: Royal Gala tier, Riyadh", time: "32 min ago", type: "lead", unread: true },
  { id: "n-3", title: "Review pending moderation", body: "5★ review for Beauté Atelier awaits approval", time: "1 h ago", type: "review", unread: true },
  { id: "n-4", title: "Payment received", body: "BK-2026-0834 — deposit cleared ($11,250)", time: "3 h ago", type: "booking", unread: false },
  { id: "n-5", title: "Venue calendar updated", body: "The Royal Pavilion released two March dates", time: "Yesterday", type: "system", unread: false },
];

export const adminReviews: AdminReview[] = [
  { id: "r-1", author: "Sarah & Ahmed", target: "Château des Lumières", targetType: "venue", rating: 5, quote: "Every decision had already been perfected — our mothers cried at the entrance moment.", date: "2026-07-02", status: "published" },
  { id: "r-2", author: "Dana & Alexander", target: "Chef Laurent & Co.", targetType: "vendor", rating: 5, quote: "Twelve courses in, my father-in-law stood up and applauded.", date: "2026-07-05", status: "published" },
  { id: "r-3", author: "Reem & Yousef", target: "Lumière Décor", targetType: "vendor", rating: 5, quote: "Guests photographed the ceiling more than the cake.", date: "2026-07-06", status: "pending" },
  { id: "r-4", author: "Anonymous", target: "Velvet Rope Events", targetType: "vendor", rating: 2, quote: "Setup ran late and communication was poor in the final week.", date: "2026-07-07", status: "flagged" },
  { id: "r-5", author: "Lina & Rashid", target: "The Heritage Courtyard", targetType: "venue", rating: 5, quote: "Our guests flew home feeling they had been somewhere, not just at something.", date: "2026-07-08", status: "pending" },
  { id: "r-6", author: "Hessa & Mohammed", target: "The Sapphire Ballroom", targetType: "venue", rating: 5, quote: "Not one promise was missed, from consultation to fireworks.", date: "2026-07-09", status: "published" },
];
