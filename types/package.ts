export type PackageTier = "essential" | "premium" | "luxury" | "royal" | "bespoke";

export interface PackageService {
  icon: string;
  label: string;
}

export interface PackageAddon {
  name: string;
  price: string;
}

export interface WeddingPackage {
  id: string;
  name: string;
  tier: PackageTier;
  tagline: string;
  price: { startingFrom: number | null; currency: string; note: string };
  color: string;
  icon: string;
  bestFor: string;
  guestRange: string;
  duration: string;
  highlights: string[];
  includedServices: PackageService[];
  notIncluded: string[];
  addOns: PackageAddon[];
  popular?: boolean;
  exclusive?: boolean;
}
