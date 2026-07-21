import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { VenueGrid } from "@/components/venues/VenueGrid";
import { img } from "@/data/images";

export const metadata: Metadata = {
  title: "Our Venues",
  description:
    "Ballrooms, gardens, rooftops and palaces — the Middle East's most extraordinary celebration venues, curated by Maison Éternel.",
};

export default function VenuesPage({
  searchParams,
}: {
  searchParams?: { category?: string };
}) {
  return (
    <>
      <PageHero
        title="Our Venues"
        eyebrow="The Collection"
        subtitle="Sixty-two addresses across six countries — each one walked, tasted and tested before it earns a place here."
        image={img("ballroom", 1, 2000)}
        crumbs={[{ label: "Home", href: "/" }, { label: "Venues" }]}
      />
      <VenueGrid initialCategory={searchParams?.category} />
    </>
  );
}
