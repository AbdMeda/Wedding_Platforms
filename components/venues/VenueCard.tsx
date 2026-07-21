"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Users, ArrowRight } from "lucide-react";
import type { Venue } from "@/types/venue";
import { staggerItem, cardHover } from "@/lib/animations";
import { PremiumBadge } from "@/components/ui/PremiumBadge";
import { RatingStars } from "@/components/ui/RatingStars";
import { PriceTag } from "@/components/ui/PriceTag";
import { BookingModal } from "@/components/ui/BookingModal";

export function VenueCard({ venue }: { venue: Venue }) {
  const [enquireOpen, setEnquireOpen] = useState(false);

  return (
    <>
      <motion.article
        variants={staggerItem}
        whileHover={cardHover}
        className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-pearl shadow-warm"
        data-cursor="view"
      >
        {/* Image */}
        <Link href={`/venues/${venue.slug}`} className="relative block aspect-[16/10] overflow-hidden">
          <Image
            src={venue.thumbnailImage}
            alt={`${venue.name} — ${venue.style[0]} venue in ${venue.location.city}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-slower ease-luxury group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-soft-black/60 via-transparent to-soft-black/10 transition-opacity duration-slow" aria-hidden />

          {/* Floating badges */}
          <span className="glass-dark absolute left-4 top-4 rounded-full px-3 py-1 text-xs tracking-caps text-ivory-100">
            {venue.style[0]}
          </span>
          {venue.badge && <PremiumBadge label={venue.badge} className="absolute right-4 top-4" />}
          <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs text-ivory-100">
            <MapPin size={12} className="text-champagne-400" aria-hidden />
            {venue.location.city}, {venue.location.country}
          </span>
        </Link>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-semibold text-soft-black">
            <Link href={`/venues/${venue.slug}`} className="transition-colors hover:text-champagne-700">
              {venue.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-warm-gray">{venue.location.area}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-warm-gray">
            <span className="flex items-center gap-1.5">
              <Users size={13} className="text-champagne-600" aria-hidden />
              {venue.capacity.min}–{venue.capacity.max} guests
            </span>
            <RatingStars rating={venue.rating} count={venue.reviewCount} size={12} />
          </div>

          <div className="mt-3">
            <PriceTag amount={venue.pricing.startingFrom} currency={venue.pricing.currency} />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {venue.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full border border-ivory-400 px-2.5 py-0.5 text-xs text-warm-gray">
                {tag}
              </span>
            ))}
          </div>

          {/* Hover CTA row */}
          <div className="mt-auto flex items-center justify-between pt-5 lg:translate-y-2 lg:opacity-0 lg:transition-all lg:duration-slow lg:ease-smooth lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            <Link
              href={`/venues/${venue.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-champagne-600 transition-colors hover:text-champagne-700"
            >
              View Venue <ArrowRight size={14} aria-hidden />
            </Link>
            <button
              onClick={() => setEnquireOpen(true)}
              className="rounded-lg px-3 py-1.5 text-sm text-warm-gray transition-colors hover:bg-ivory-200 hover:text-soft-black"
            >
              Quick Enquire
            </button>
          </div>
        </div>
      </motion.article>

      <BookingModal open={enquireOpen} onClose={() => setEnquireOpen(false)} contextName={venue.name} />
    </>
  );
}
