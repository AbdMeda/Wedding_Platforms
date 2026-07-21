export type VenueCategory =
  | "ballroom"
  | "garden"
  | "rooftop"
  | "beachfront"
  | "palace"
  | "villa"
  | "modern"
  | "heritage"
  | "desert";

export type AvailabilityStatus = "available" | "limited" | "booked";

export interface PricingTier {
  name: string;
  price: number;
  per: string;
  includes: string[];
}

export interface VenueTestimonial {
  coupleNames: string;
  quote: string;
  date: string;
  rating: number;
}

export interface VenueFAQ {
  question: string;
  answer: string;
}

export interface Venue {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  location: {
    city: string;
    country: string;
    area: string;
    coordinates: { lat: number; lng: number };
    mapEmbedUrl: string;
  };
  category: VenueCategory;
  style: string[];
  images: string[];
  thumbnailImage: string;
  rating: number;
  reviewCount: number;
  capacity: { min: number; max: number; seated: number; cocktail: number };
  pricing: {
    startingFrom: number;
    currency: "USD" | "AED" | "SAR" | "QAR";
    per: "event" | "day" | "hour";
    packages: PricingTier[];
  };
  amenities: string[];
  amenityCategories: { category: string; items: string[] }[];
  includedServices: string[];
  features: { icon: string; label: string; value: string }[];
  availability: {
    status: AvailabilityStatus;
    nextAvailable?: string;
    blackoutDates?: string[];
  };
  tags: string[];
  indoor: boolean;
  outdoor: boolean;
  hasParking: boolean;
  hasAccommodation: boolean;
  description: string;
  shortDescription: string;
  testimonials: VenueTestimonial[];
  faq: VenueFAQ[];
  similarVenueIds: string[];
  featured: boolean;
  badge?: "Editor's Choice" | "Most Popular" | "New" | "Exclusive";
}
