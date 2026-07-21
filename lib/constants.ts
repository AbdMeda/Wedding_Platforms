export const BRAND = {
  name: "Maison Éternel",
  wordmark: ["MAISON", "ÉTERNEL"] as const,
  tagline: "Luxury weddings & celebrations, curated across the Middle East.",
  est: "est. 2024",
  email: "concierge@maisoneternel.com",
  phone: "+971 4 880 2400",
  whatsapp: "+971 50 880 2400",
  address: "Boulevard Crescent, Downtown Dubai, UAE",
  hours: "Sunday – Friday · 9:00 – 19:00 GST",
};

export const NAV_LINKS = [
  { label: "Venues", href: "/venues" },
  { label: "Vendors", href: "/vendors" },
  { label: "Packages", href: "/packages" },
  { label: "Planning", href: "/planning" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
] as const;

export const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Pinterest", href: "https://pinterest.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
] as const;

export const REGIONS = [
  "UAE",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Oman",
  "Bahrain",
] as const;

export const TRUST_STATS = [
  { value: 62, suffix: "", label: "Premium Venues" },
  { value: 184, suffix: "", label: "Verified Vendors" },
  { value: 2400, suffix: "+", label: "Celebrations" },
] as const;
