import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PackagesView } from "@/components/packages/PackagesView";
import { img } from "@/data/images";

export const metadata: Metadata = {
  title: "Our Packages",
  description:
    "Five curated celebration packages — from an intimate fifty to a royal seven hundred, each refined across hundreds of weddings.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        title="Our Packages"
        eyebrow="Curated Compositions"
        subtitle="Five ways to say yes — each composition refined across hundreds of celebrations, each priced without a single hidden line."
        image={img("wedding", 2, 2000)}
        crumbs={[{ label: "Home", href: "/" }, { label: "Packages" }]}
      />
      <PackagesView />
    </>
  );
}
