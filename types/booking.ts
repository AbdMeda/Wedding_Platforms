export type BookingStatus =
  | "pending"
  | "confirmed"
  | "in-progress"
  | "completed"
  | "cancelled";

export type PaymentStatus = "unpaid" | "deposit-paid" | "partial" | "fully-paid";

export interface Booking {
  id: string;
  coupleNames: string;
  email: string;
  phone: string;
  venueName: string;
  venueId: string;
  packageName: string;
  eventDate: string;
  guestCount: number;
  totalValue: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  assignedTo: string;
  notes?: string;
  country: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  budgetRange: string;
  source: "Social" | "Direct" | "Referral" | "Search";
  status: "new" | "contacted" | "qualified" | "converted" | "lost";
  createdAt: string;
  country: string;
}
