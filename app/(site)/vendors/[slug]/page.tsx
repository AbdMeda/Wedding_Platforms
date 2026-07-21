import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight, MapPin, BadgeCheck, Award, Globe2, Calendar, Camera } from "lucide-react";
import { vendors, getVendorBySlug, getRelatedVendors } from "@/data/vendors";
import { VENDOR_CATEGORY_LABELS } from "@/types/vendor";
import { VendorPortfolio } from "@/components/vendors/VendorPortfolio";
import { VendorPackages } from "@/components/vendors/VendorPackages";
import { VendorCard } from "@/components/vendors/VendorCard";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { RatingStars } from "@/components/ui/RatingStars";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function generateStaticParams() {
  return vendors.map((v) => ({ slug: v.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const vendor = getVendorBySlug(params.slug);
  if (!vendor) return { title: "Vendor Not Found" };
  return { title: vendor.name, description: vendor.tagline };
}

export default function VendorDetailPage({ params }: { params: { slug: string } }) {
  const vendor = getVendorBySlug(params.slug);
  if (!vendor) notFound();
  const related = getRelatedVendors(vendor);

  const stats = [
    { icon: Calendar, value: vendor.yearsExperience, suffix: " yrs", label: "Experience" },
    { icon: Camera, value: vendor.eventsCompleted, suffix: "+", label: "Events Completed" },
    { icon: Globe2, value: vendor.languages.length, suffix: "", label: "Languages" },
  ];

  return (
    <>
      {/* Cover */}
      <section className="relative flex min-h-[420px] items-end overflow-hidden bg-soft-black pb-12 pt-36">
        <Image src={vendor.coverImage} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-soft-black via-soft-black/40 to-soft-black/20" aria-hidden />
        <div className="container-luxe relative">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-xs tracking-caps text-ivory-400">
              <li><Link href="/" className="hover:text-champagne-400">Home</Link></li>
              <li className="flex items-center gap-1.5"><ChevronRight size={11} aria-hidden /><Link href="/vendors" className="hover:text-champagne-400">Vendors</Link></li>
              <li className="flex items-center gap-1.5"><ChevronRight size={11} aria-hidden /><span className="text-champagne-400">{vendor.name}</span></li>
            </ol>
          </nav>

          <div className="mt-8 flex flex-wrap items-end gap-6">
            <span className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-ivory-50/20 shadow-warm-xl md:h-28 md:w-28">
              <Image src={vendor.logo} alt="" fill sizes="112px" className="object-cover" />
            </span>
            <div>
              <p className="eyebrow !text-champagne-400">
                {VENDOR_CATEGORY_LABELS[vendor.category]}
                {vendor.subcategory ? ` · ${vendor.subcategory}` : ""}
              </p>
              <h1 className="mt-1 flex items-center gap-2.5 font-display text-4xl font-medium text-ivory-50 md:text-5xl">
                {vendor.name}
                {vendor.verified && (
                  <BadgeCheck size={26} className="text-champagne-400" aria-label="Verified professional" />
                )}
              </h1>
              <p className="mt-2 font-accent text-lg italic text-ivory-300">{vendor.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-ivory-300">
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-champagne-400" aria-hidden />
                  {vendor.location.city}, {vendor.location.country}
                </span>
                <RatingStars rating={vendor.rating} count={vendor.reviewCount} size={13} className="[&_span]:!text-ivory-300" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-luxe section-padding space-y-16 !pt-14">
        {/* Stats + about */}
        <SectionReveal>
          <div className="grid gap-10 lg:grid-cols-[1fr,320px]">
            <div>
              <h2 className="font-display text-3xl font-medium text-soft-black">The Studio</h2>
              <GoldDivider className="!justify-start mt-3" />
              <p className="mt-6 max-w-prose text-base font-light leading-relaxed text-warm-gray">{vendor.about}</p>

              <div className="mt-8 flex flex-wrap gap-2">
                {vendor.specializations.map((s) => (
                  <span key={s} className="rounded-full border border-ivory-400 px-3 py-1.5 text-xs text-warm-gray">
                    {s}
                  </span>
                ))}
              </div>

              {vendor.awards && vendor.awards.length > 0 && (
                <ul className="mt-8 space-y-2">
                  {vendor.awards.map((a) => (
                    <li key={a} className="flex items-center gap-2.5 text-sm text-charcoal">
                      <Award size={15} className="text-champagne-600" aria-hidden /> {a}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="grid content-start gap-4">
              {stats.map(({ icon: Icon, value, suffix, label }) => (
                <div key={label} className="flex items-center gap-4 rounded-xl bg-pearl p-5 shadow-warm-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                    <Icon size={17} aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-2xl font-semibold text-soft-black">
                      <AnimatedCounter value={value} suffix={suffix} />
                    </p>
                    <p className="text-xs tracking-caps text-warm-gray">{label}</p>
                  </div>
                </div>
              ))}
              <div className="rounded-xl bg-pearl p-5 shadow-warm-sm">
                <p className="text-xs tracking-caps text-warm-gray">Languages</p>
                <p className="mt-1 text-sm text-charcoal">{vendor.languages.join(" · ")}</p>
                <p className="mt-3 text-xs tracking-caps text-warm-gray">Serves</p>
                <p className="mt-1 text-sm text-charcoal">{vendor.location.servesRegion.join(" · ")}</p>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Portfolio */}
        <SectionReveal>
          <h2 className="font-display text-3xl font-medium text-soft-black">Selected Work</h2>
          <GoldDivider className="!justify-start mt-3 mb-8" />
          <VendorPortfolio images={vendor.portfolioImages} name={vendor.name} />
        </SectionReveal>

        {/* Packages */}
        <SectionReveal>
          <h2 className="font-display text-3xl font-medium text-soft-black">Engagements</h2>
          <GoldDivider className="!justify-start mt-3 mb-8" />
          <VendorPackages vendor={vendor} />
        </SectionReveal>

        {/* Reviews */}
        <SectionReveal>
          <h2 className="font-display text-3xl font-medium text-soft-black">Kind Words</h2>
          <GoldDivider className="!justify-start mt-3 mb-8" />
          <div className="grid gap-6 md:grid-cols-2">
            {vendor.reviews.map((r) => (
              <figure key={r.author} className="rounded-xl bg-pearl p-6 shadow-warm-sm">
                <RatingStars rating={r.rating} size={12} showValue={false} />
                <blockquote className="mt-3">
                  <p className="font-accent text-base italic leading-relaxed text-charcoal">&ldquo;{r.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-4 text-sm text-warm-gray">
                  <span className="font-medium text-soft-black">{r.author}</span> · {r.date}
                </figcaption>
              </figure>
            ))}
          </div>
        </SectionReveal>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="section-padding bg-ivory-200" aria-label="Related vendors">
          <div className="container-luxe">
            <h2 className="mb-10 font-display text-3xl font-medium text-soft-black">You May Also Adore</h2>
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {related.slice(0, 3).map((v) => (
                <VendorCard key={v.id} vendor={v} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
