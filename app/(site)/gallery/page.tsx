import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { MasonryGrid } from "@/components/gallery/MasonryGrid";
import { img } from "@/data/images";

export const metadata: Metadata = {
  title: "Inspiration Gallery",
  description:
    "Ceremonies, receptions, florals and palettes from real Maison Éternel celebrations — find your aesthetic.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Find Your Aesthetic"
        eyebrow="The Lookbook"
        subtitle="Real celebrations, styled by our ateliers and captured by our partner studios. Save what moves you."
        image={img("florals", 0, 2000)}
        crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <MasonryGrid />
    </>
  );
}
