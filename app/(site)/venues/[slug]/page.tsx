import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MapPin, Users, Landmark, Clock, Check, Navigation } from "lucide-react";
import { venues, getVenueBySlug } from "@/data/venues";
import { formatPrice } from "@/lib/utils";
import { VenueGallery } from "@/components/venues/VenueGallery";
import { VenueAmenities } from "@/components/venues/VenueAmenities";
import { VenueBookingPanel } from "@/components/venues/VenueBookingPanel";
import { SimilarVenues } from "@/components/venues/SimilarVenues";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { RatingStars } from "@/components/ui/RatingStars";
import { PremiumBadge } from "@/components/ui/PremiumBadge";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return venues.map((v) => ({ slug: v.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const venue = getVenueBySlug(params.slug);
  if (!venue) return { title: "Venue Not Found" };
  return {
    title: venue.name,
    description: venue.shortDescription,
  };
}

export default function VenueDetailPage({ params }: { params: { slug: string } }) {
  const venue = getVenueBySlug(params.slug);
  if (!venue) notFound();

  const capacityRows = [
    { label: "Banquet (seated)", value: venue.capacity.seated },
    { label: "Theatre / Ceremony", value: venue.capacity.max },
    { label: "Cocktail (standing)", value: venue.capacity.cocktail },
    { label: "Minimum booking", value: venue.capacity.min },
  ];

  const featureIcons = { Users, Landmark, MapPin, Clock } as const;

  return (
    <>
      <VenueGallery images={venue.images} name={venue.name} />

      <div className="container-luxe section-padding !pt-14 pb-28 lg:pb-0">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Main content */}
          <div className="space-y-14 lg:col-span-8">
            {/* Overview */}
            <SectionReveal>
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-1.5 text-xs tracking-caps text-muted-stone">
                  <li><Link href="/" className="hover:text-champagne-600">Home</Link></li>
                  <li className="flex items-center gap-1.5"><ChevronRight size={11} aria-hidden /><Link href="/venues" className="hover:text-champagne-600">Venues</Link></li>
                  <li className="flex items-center gap-1.5"><ChevronRight size={11} aria-hidden /><span className="text-champagne-600">{venue.name}</span></li>
                </ol>
              </nav>

              <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">{venue.style.join(" · ")}</p>
                  <h1 className="mt-2 font-display text-4xl font-medium text-soft-black md:text-5xl">{venue.name}</h1>
                  <p className="mt-2 font-accent text-lg italic text-warm-gray">{venue.tagline}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-warm-gray">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-champagne-600" aria-hidden />
                      {venue.location.area}, {venue.location.city}, {venue.location.country}
                    </span>
                    <RatingStars rating={venue.rating} count={venue.reviewCount} size={13} />
                  </div>
                </div>
                {venue.badge && <PremiumBadge label={venue.badge} />}
              </div>

              {/* Key stats bar */}
              <div className="mt-8 flex gap-3 overflow-x-auto no-scrollbar">
                {venue.features.map((f) => {
                  const Icon = featureIcons[f.icon as keyof typeof featureIcons] ?? Landmark;
                  return (
                    <div key={f.label} className="flex min-w-[150px] shrink-0 items-center gap-3 rounded-lg bg-pearl px-4 py-3 shadow-warm-xs">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                        <Icon size={15} aria-hidden />
                      </span>
                      <div>
                        <p className="text-xs text-muted-stone">{f.label}</p>
                        <p className="text-sm font-medium text-soft-black">{f.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionReveal>

            {/* About */}
            <SectionReveal>
              <h2 className="font-display text-3xl font-medium text-soft-black">About This Venue</h2>
              <GoldDivider className="!justify-start mt-3" />
              <p className="mt-6 max-w-prose text-base font-light leading-relaxed text-warm-gray">{venue.description}</p>
            </SectionReveal>

            {/* Amenities */}
            <SectionReveal>
              <h2 className="font-display text-3xl font-medium text-soft-black">Amenities</h2>
              <GoldDivider className="!justify-start mt-3 mb-8" />
              <VenueAmenities venue={venue} />
            </SectionReveal>

            {/* Capacity */}
            <SectionReveal>
              <h2 className="font-display text-3xl font-medium text-soft-black">Capacity</h2>
              <GoldDivider className="!justify-start mt-3 mb-8" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {capacityRows.map((row) => (
                  <div key={row.label} className="rounded-lg bg-pearl p-5 text-center shadow-warm-xs">
                    <p className="font-display text-4xl font-semibold text-champagne-600">{row.value}</p>
                    <p className="mt-1 text-xs tracking-caps text-warm-gray">{row.label}</p>
                  </div>
                ))}
              </div>
            </SectionReveal>

            {/* Pricing packages */}
            <SectionReveal>
              <h2 className="font-display text-3xl font-medium text-soft-black">Pricing</h2>
              <GoldDivider className="!justify-start mt-3 mb-8" />
              <div className="grid gap-6 md:grid-cols-3">
                {venue.pricing.packages.map((tier, i) => (
                  <div
                    key={tier.name}
                    className={
                      i === 1
                        ? "rounded-xl border border-champagne-400/60 bg-pearl p-6 shadow-gold"
                        : "rounded-xl bg-pearl p-6 shadow-warm-sm"
                    }
                  >
                    <h3 className="font-display text-xl font-semibold text-soft-black">{tier.name}</h3>
                    <p className="mt-2 font-body text-2xl font-semibold text-champagne-600">
                      {formatPrice(tier.price, venue.pricing.currency)}
                      <span className="text-xs font-normal text-warm-gray"> / {tier.per}</span>
                    </p>
                    <ul className="mt-4 space-y-2">
                      {tier.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2 text-sm text-warm-gray">
                          <Check size={14} className="mt-0.5 shrink-0 text-champagne-600" aria-hidden />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SectionReveal>

            {/* What's included */}
            <SectionReveal>
              <h2 className="font-display text-3xl font-medium text-soft-black">What&apos;s Included</h2>
              <GoldDivider className="!justify-start mt-3 mb-8" />
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {venue.includedServices.map((s) => (
                  <li key={s} className="flex items-center gap-3 text-sm text-charcoal">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                      <Check size={11} strokeWidth={3} aria-hidden />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </SectionReveal>

            {/* Reviews */}
            <SectionReveal>
              <h2 className="font-display text-3xl font-medium text-soft-black">From Our Couples</h2>
              <GoldDivider className="!justify-start mt-3 mb-8" />
              <div className="grid gap-6 md:grid-cols-2">
                {venue.testimonials.map((t) => (
                  <figure key={t.coupleNames} className="rounded-xl bg-pearl p-6 shadow-warm-sm">
                    <RatingStars rating={t.rating} size={12} showValue={false} />
                    <blockquote className="mt-3">
                      <p className="font-accent text-base italic leading-relaxed text-charcoal">&ldquo;{t.quote}&rdquo;</p>
                    </blockquote>
                    <figcaption className="mt-4 text-sm text-warm-gray">
                      <span className="font-medium text-soft-black">{t.coupleNames}</span> · {t.date}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </SectionReveal>

            {/* Map */}
            <SectionReveal>
              <h2 className="font-display text-3xl font-medium text-soft-black">Where You&apos;ll Find Us</h2>
              <GoldDivider className="!justify-start mt-3 mb-8" />
              <div className="overflow-hidden rounded-xl bg-pearl shadow-warm-sm">
                <div className="dot-grid relative flex h-64 items-center justify-center bg-ivory-200">
                  <span className="absolute flex h-12 w-12 items-center justify-center rounded-full bg-champagne-500/20">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-champagne-500 text-ivory-50 shadow-gold">
                      <MapPin size={13} aria-hidden />
                    </span>
                  </span>
                  <span className="absolute bottom-4 right-4 rounded bg-ivory-50/80 px-2 py-1 font-mono text-[10px] text-muted-stone">
                    {venue.location.coordinates.lat.toFixed(4)}°N, {venue.location.coordinates.lng.toFixed(4)}°E
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                  <p className="text-sm text-warm-gray">
                    <span className="font-medium text-soft-black">{venue.name}</span>
                    <br />
                    {venue.location.area}, {venue.location.city}, {venue.location.country}
                  </p>
                  <Button variant="secondary" size="sm" href={venue.location.mapEmbedUrl}>
                    <Navigation size={13} aria-hidden /> Driving Directions
                  </Button>
                </div>
              </div>
            </SectionReveal>

            {/* FAQ */}
            <SectionReveal>
              <h2 className="font-display text-3xl font-medium text-soft-black">Questions, Answered</h2>
              <GoldDivider className="!justify-start mt-3 mb-8" />
              <FAQAccordion items={venue.faq} />
            </SectionReveal>
          </div>

          {/* Sticky booking sidebar */}
          <div className="mt-14 lg:col-span-4 lg:mt-0">
            <VenueBookingPanel venue={venue} />
          </div>
        </div>
      </div>

      <SimilarVenues venue={venue} />
    </>
  );
}
