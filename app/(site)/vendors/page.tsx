import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { VendorGrid } from "@/components/vendors/VendorGrid";
import { img } from "@/data/images";

export const metadata: Metadata = {
  title: "Our Vendors",
  description:
    "Photographers, chefs, florists, musicians and designers — 184 verified artisans curated by Maison Éternel.",
};

export default function VendorsPage({
  searchParams,
}: {
  searchParams?: { category?: string };
}) {
  return (
    <>
      <PageHero
        title="The Artisans"
        eyebrow="Verified Professionals"
        subtitle="Every studio, kitchen and atelier here has been auditioned in person. Fewer than one in five applicants earns the Maison mark."
        image={img("dining", 0, 2000)}
        crumbs={[{ label: "Home", href: "/" }, { label: "Vendors" }]}
      />
      <VendorGrid initialCategory={searchParams?.category} />
    </>
  );
}
