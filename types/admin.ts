export interface AdminMetrics {
  totalBookings: number;
  pendingApprovals: number;
  activeVenues: number;
  activeVendors: number;
  monthlyRevenue: number;
  revenueGrowth: number;
  conversionRate: number;
  averageRating: number;
  upcomingEvents: number;
  newLeadsThisWeek: number;
  customerSatisfaction: number;
  repeatBookingRate: number;
}

export interface MonthlyRevenuePoint {
  month: string;
  revenue: number;
  bookings: number;
}

export interface StatusDistribution {
  status: string;
  count: number;
  color: string;
}

export interface RankedEntity {
  name: string;
  metric: string;
  value: number;
  change: number;
}

export interface LeadSource {
  source: string;
  percentage: number;
  count: number;
}

export interface RegionBreakdown {
  region: string;
  bookings: number;
  revenue: number;
}

export interface AdminNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  type: "booking" | "lead" | "review" | "system";
  unread: boolean;
}

export interface AdminReview {
  id: string;
  author: string;
  target: string;
  targetType: "venue" | "vendor";
  rating: number;
  quote: string;
  date: string;
  status: "published" | "pending" | "flagged";
}
