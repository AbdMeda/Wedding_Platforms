import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedVenues } from "@/components/home/FeaturedVenues";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PackagesTeaser } from "@/components/home/PackagesTeaser";
import { StatsSection } from "@/components/home/StatsSection";
import { FeaturedVendors } from "@/components/home/FeaturedVendors";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { CTABlock } from "@/components/home/CTABlock";

export const metadata: Metadata = {
  title: { absolute: "Maison Éternel — Luxury Weddings & Celebrations" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedVenues />
      <HowItWorks />
      <StatsSection />
      <FeaturedVendors />
      <PackagesTeaser />
      <TestimonialsSection />
      <GalleryStrip />
      <CTABlock />
    </>
  );
}
