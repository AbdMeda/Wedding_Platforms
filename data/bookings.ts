import type { Booking, Lead } from "@/types/booking";

const STAFF = ["Layla Haddad", "Marcus Chen", "Omar Farsi", "Isabelle Moreau", "Rania Al Maktoum"];

interface BookingSeed {
  couple: string;
  venue: string;
  venueId: string;
  pkg: string;
  date: string;
  guests: number;
  value: number;
  status: Booking["status"];
  payment: Booking["paymentStatus"];
  created: string;
  country: string;
  notes?: string;
}

const SEEDS: BookingSeed[] = [
  { couple: "Amira & Saleh", venue: "Château des Lumières", venueId: "venue-1", pkg: "The Grand Celebration", date: "2026-11-14", guests: 420, value: 68500, status: "pending", payment: "unpaid", created: "2026-07-10", country: "UAE", notes: "Requested cold-spark entrance and drone permission." },
  { couple: "Sarah & Ahmed", venue: "Château des Lumières", venueId: "venue-1", pkg: "The Grand Celebration", date: "2026-10-09", guests: 380, value: 61200, status: "confirmed", payment: "deposit-paid", created: "2026-06-28", country: "UAE" },
  { couple: "Fatima & Khalid", venue: "The Royal Pavilion", venueId: "venue-4", pkg: "The Royal Gala", date: "2026-12-18", guests: 780, value: 142000, status: "confirmed", payment: "partial", created: "2026-06-15", country: "KSA", notes: "Dual-hall programme; protocol team briefed." },
  { couple: "Elena & Marco", venue: "Dunes & Stars Desert Venue", venueId: "venue-15", pkg: "The Classic Affair", date: "2026-10-24", guests: 140, value: 38400, status: "in-progress", payment: "partial", created: "2026-05-30", country: "Italy" },
  { couple: "Noora & James", venue: "Skyline Terrace by the Gulf", venueId: "venue-3", pkg: "The Classic Affair", date: "2026-09-12", guests: 130, value: 33800, status: "confirmed", payment: "deposit-paid", created: "2026-06-02", country: "Qatar" },
  { couple: "Aisha & Omar", venue: "The Jasmine Garden Estate", venueId: "venue-2", pkg: "The Intimate Celebration", date: "2026-09-26", guests: 90, value: 21500, status: "confirmed", payment: "fully-paid", created: "2026-04-19", country: "UAE" },
  { couple: "Reem & Yousef", venue: "Ivory & Gold Ballroom", venueId: "venue-7", pkg: "The Grand Celebration", date: "2026-11-06", guests: 540, value: 89700, status: "pending", payment: "unpaid", created: "2026-07-08", country: "Kuwait" },
  { couple: "Chloe & Faisal", venue: "Villas del Mar", venueId: "venue-11", pkg: "The Grand Celebration", date: "2026-10-16", guests: 260, value: 74300, status: "confirmed", payment: "partial", created: "2026-05-11", country: "Bahrain", notes: "Full weekend takeover, 9 villas." },
  { couple: "Mariam & Hassan", venue: "Rose Garden Palace", venueId: "venue-13", pkg: "The Royal Gala", date: "2027-01-22", guests: 650, value: 118000, status: "pending", payment: "unpaid", created: "2026-07-06", country: "KSA" },
  { couple: "Dana & Alexander", venue: "The Marble Atrium", venueId: "venue-12", pkg: "The Grand Celebration", date: "2026-09-05", guests: 310, value: 71800, status: "in-progress", payment: "partial", created: "2026-03-27", country: "UAE" },
  { couple: "Lina & Rashid", venue: "The Heritage Courtyard", venueId: "venue-6", pkg: "The Classic Affair", date: "2026-08-21", guests: 180, value: 29600, status: "confirmed", payment: "fully-paid", created: "2026-02-14", country: "Oman" },
  { couple: "Yasmin & Daniel", venue: "Le Ciel Rooftop Venue", venueId: "venue-9", pkg: "The Classic Affair", date: "2026-08-28", guests: 150, value: 41200, status: "confirmed", payment: "deposit-paid", created: "2026-04-03", country: "UAE" },
  { couple: "Hessa & Mohammed", venue: "The Sapphire Ballroom", venueId: "venue-14", pkg: "The Grand Celebration", date: "2026-12-04", guests: 400, value: 66900, status: "pending", payment: "unpaid", created: "2026-07-09", country: "Qatar" },
  { couple: "Grace & Sultan", venue: "Coral Bay Beach Club", venueId: "venue-5", pkg: "The Classic Affair", date: "2026-10-30", guests: 220, value: 47500, status: "confirmed", payment: "deposit-paid", created: "2026-06-21", country: "UAE" },
  { couple: "Salma & Ibrahim", venue: "The Greenhouse at Sunset", venueId: "venue-8", pkg: "The Intimate Celebration", date: "2026-09-18", guests: 80, value: 17800, status: "confirmed", payment: "fully-paid", created: "2026-05-05", country: "UAE" },
  { couple: "Victoria & Hamad", venue: "The Grand Meridian Hall", venueId: "venue-10", pkg: "The Royal Gala", date: "2027-02-12", guests: 1100, value: 196000, status: "pending", payment: "unpaid", created: "2026-07-07", country: "KSA", notes: "Broadcast suite requested for overseas family." },
  { couple: "Jana & Tariq", venue: "The Jasmine Garden Estate", venueId: "venue-2", pkg: "The Intimate Celebration", date: "2026-06-12", guests: 70, value: 16200, status: "completed", payment: "fully-paid", created: "2026-01-20", country: "UAE" },
  { couple: "Maya & Adam", venue: "Coral Bay Beach Club", venueId: "venue-5", pkg: "The Classic Affair", date: "2026-05-22", guests: 190, value: 44800, status: "completed", payment: "fully-paid", created: "2025-12-08", country: "UAE" },
  { couple: "Rita & Nasser", venue: "Skyline Terrace by the Gulf", venueId: "venue-3", pkg: "The Intimate Celebration", date: "2026-04-17", guests: 110, value: 26300, status: "completed", payment: "fully-paid", created: "2025-11-24", country: "Qatar" },
  { couple: "Farah & Ali", venue: "Ivory & Gold Ballroom", venueId: "venue-7", pkg: "The Grand Celebration", date: "2026-03-13", guests: 480, value: 81500, status: "completed", payment: "fully-paid", created: "2025-10-02", country: "Kuwait" },
  { couple: "Sofia & Zayed", venue: "The Marble Atrium", venueId: "venue-12", pkg: "The Classic Affair", date: "2026-06-27", guests: 240, value: 52700, status: "cancelled", payment: "deposit-paid", created: "2026-01-31", country: "UAE", notes: "Postponed to 2027 — deposit transferred." },
  { couple: "Hind & Majid", venue: "Rose Garden Palace", venueId: "venue-13", pkg: "The Royal Gala", date: "2026-02-20", guests: 600, value: 109000, status: "completed", payment: "fully-paid", created: "2025-08-18", country: "KSA" },
];

export const bookings: Booking[] = SEEDS.map((s, i) => ({
  id: `BK-2026-${String(834 + i).padStart(4, "0")}`,
  coupleNames: s.couple,
  email: `${s.couple.split(" ")[0].toLowerCase().replace(/[^a-z]/g, "")}@example.com`,
  phone: `+971 50 ${String(1000000 + i * 73211).slice(0, 7)}`,
  venueName: s.venue,
  venueId: s.venueId,
  packageName: s.pkg,
  eventDate: s.date,
  guestCount: s.guests,
  totalValue: s.value,
  status: s.status,
  paymentStatus: s.payment,
  createdAt: s.created,
  assignedTo: STAFF[i % STAFF.length],
  notes: s.notes,
  country: s.country,
}));

export const leads: Lead[] = [
  { id: "LD-1042", name: "Alia Mansour", email: "alia.m@example.com", phone: "+971 55 210 4471", eventType: "Wedding", eventDate: "2027-03-19", guestCount: "201–500", budgetRange: "$50K–$100K", source: "Social", status: "new", createdAt: "2026-07-10", country: "UAE" },
  { id: "LD-1041", name: "Hassan Al Thani", email: "h.thani@example.com", phone: "+974 33 84 2210", eventType: "Wedding", eventDate: "2027-01-08", guestCount: "500+", budgetRange: "$100K+", source: "Referral", status: "qualified", createdAt: "2026-07-09", country: "Qatar" },
  { id: "LD-1040", name: "Emily Watson", email: "emily.w@example.com", phone: "+44 7700 900123", eventType: "Wedding", eventDate: "2026-12-28", guestCount: "51–100", budgetRange: "$25K–$50K", source: "Search", status: "contacted", createdAt: "2026-07-08", country: "UK" },
  { id: "LD-1039", name: "Khalifa Al Sabah", email: "k.sabah@example.com", phone: "+965 6600 8812", eventType: "Engagement", eventDate: "2026-10-02", guestCount: "101–200", budgetRange: "$25K–$50K", source: "Social", status: "new", createdAt: "2026-07-08", country: "Kuwait" },
  { id: "LD-1038", name: "Priya Sharma", email: "priya.s@example.com", phone: "+91 98200 44556", eventType: "Wedding", eventDate: "2027-02-14", guestCount: "201–500", budgetRange: "$50K–$100K", source: "Search", status: "qualified", createdAt: "2026-07-07", country: "India" },
  { id: "LD-1037", name: "Mohammed Al Harbi", email: "m.harbi@example.com", phone: "+966 55 442 9081", eventType: "Wedding", eventDate: "2026-11-27", guestCount: "500+", budgetRange: "$100K+", source: "Referral", status: "converted", createdAt: "2026-07-05", country: "KSA" },
  { id: "LD-1036", name: "Charlotte Dubois", email: "c.dubois@example.com", phone: "+33 6 12 44 78 90", eventType: "Anniversary", eventDate: "2026-09-30", guestCount: "1–50", budgetRange: "$10K–$25K", source: "Direct", status: "contacted", createdAt: "2026-07-04", country: "France" },
  { id: "LD-1035", name: "Omar Bin Rashid", email: "omar.br@example.com", phone: "+971 50 998 1123", eventType: "Corporate Event", eventDate: "2026-10-15", guestCount: "201–500", budgetRange: "$50K–$100K", source: "Direct", status: "lost", createdAt: "2026-07-02", country: "UAE" },
  { id: "LD-1034", name: "Sara Al Balushi", email: "sara.b@example.com", phone: "+968 92 33 4415", eventType: "Wedding", eventDate: "2027-04-09", guestCount: "101–200", budgetRange: "$25K–$50K", source: "Social", status: "new", createdAt: "2026-07-01", country: "Oman" },
  { id: "LD-1033", name: "Daniel Kim", email: "d.kim@example.com", phone: "+82 10 5522 8890", eventType: "Wedding", eventDate: "2026-12-12", guestCount: "51–100", budgetRange: "$25K–$50K", source: "Search", status: "contacted", createdAt: "2026-06-30", country: "South Korea" },
];

export const upcomingEvents = bookings
  .filter((b) => (b.status === "confirmed" || b.status === "in-progress") && b.eventDate >= "2026-07-11")
  .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
  .slice(0, 6);
