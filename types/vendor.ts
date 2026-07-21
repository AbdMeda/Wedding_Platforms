export type VendorCategory =
  | "photography"
  | "videography"
  | "decoration"
  | "catering"
  | "music"
  | "makeup"
  | "flowers"
  | "transport"
  | "invitations"
  | "cake"
  | "lighting"
  | "planning";

export interface VendorPackage {
  name: string;
  price: number;
  unit?: string;
  includes: string[];
}

export interface VendorReview {
  author: string;
  date: string;
  rating: number;
  quote: string;
}

export interface Vendor {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: VendorCategory;
  subcategory?: string;
  logo: string;
  coverImage: string;
  portfolioImages: string[];
  rating: number;
  reviewCount: number;
  yearsExperience: number;
  eventsCompleted: number;
  location: { city: string; country: string; servesRegion: string[] };
  startingPrice: number;
  priceUnit?: string;
  pricing: {
    currency: string;
    packages: VendorPackage[];
  };
  availability: "available" | "limited" | "busy";
  tags: string[];
  specializations: string[];
  languages: string[];
  about: string;
  services: string[];
  awards?: string[];
  featured: boolean;
  verified: boolean;
  reviews: VendorReview[];
  relatedVendorIds: string[];
}

export const VENDOR_CATEGORY_LABELS: Record<VendorCategory, string> = {
  photography: "Photography",
  videography: "Videography",
  decoration: "Decoration",
  catering: "Catering",
  music: "Music",
  makeup: "Makeup",
  flowers: "Flowers",
  transport: "Transport",
  invitations: "Invitations",
  cake: "Cake",
  lighting: "Lighting",
  planning: "Planning",
};
