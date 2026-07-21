"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, MapPin, ArrowRight } from "lucide-react";
import type { Vendor } from "@/types/vendor";
import { VENDOR_CATEGORY_LABELS } from "@/types/vendor";
import { staggerItem, cardHover } from "@/lib/animations";
import { RatingStars } from "@/components/ui/RatingStars";
import { PriceTag } from "@/components/ui/PriceTag";
import { BookingModal } from "@/components/ui/BookingModal";
import { cn } from "@/lib/utils";

const AVAILABILITY_DOT: Record<Vendor["availability"], { dot: string; label: string }> = {
  available: { dot: "bg-success", label: "Accepting Bookings" },
  limited: { dot: "bg-warning", label: "Limited Dates" },
  busy: { dot: "bg-error", label: "Waitlist Only" },
};

export function VendorCard({ vendor }: { vendor: Vendor }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const availability = AVAILABILITY_DOT[vendor.availability];

  return (
    <>
      <motion.article
        variants={staggerItem}
        whileHover={cardHover}
        className="group flex h-full flex-col overflow-hidden rounded-xl bg-pearl shadow-warm"
      >
        {/* Portfolio strip */}
        <Link href={`/vendors/${vendor.slug}`} className="grid grid-cols-3 gap-0.5" data-cursor="view">
          {vendor.portfolioImages.slice(0, 3).map((src, i) => (
            <span key={i} className="relative block aspect-square overflow-hidden">
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 640px) 33vw, 15vw"
                className="object-cover transition-transform duration-slower ease-luxury group-hover:scale-105"
              />
            </span>
          ))}
        </Link>

        <div className="relative flex flex-1 flex-col p-6 pt-10">
          {/* Overlapping avatar */}
          <span className="absolute -top-8 left-6 h-16 w-16 overflow-hidden rounded-full border-4 border-pearl shadow-warm-sm">
            <Image src={vendor.logo} alt="" fill sizes="64px" className="object-cover" />
          </span>

          <p className="text-xs tracking-caps text-champagne-600">
            {VENDOR_CATEGORY_LABELS[vendor.category]}
            {vendor.subcategory ? ` · ${vendor.subcategory}` : ""}
          </p>
          <h3 className="mt-1 flex items-center gap-1.5 font-display text-xl font-semibold text-soft-black">
            <Link href={`/vendors/${vendor.slug}`} className="transition-colors hover:text-champagne-700">
              {vendor.name}
            </Link>
            {vendor.verified && (
              <BadgeCheck size={16} className="shrink-0 text-champagne-500" aria-label="Verified professional" />
            )}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-warm-gray">
            <MapPin size={12} className="text-champagne-600" aria-hidden />
            {vendor.location.city}, {vendor.location.country}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <RatingStars rating={vendor.rating} count={vendor.reviewCount} size={12} />
            <span className="flex items-center gap-1.5 text-xs text-warm-gray">
              <span className={cn("h-1.5 w-1.5 rounded-full", availability.dot)} aria-hidden />
              {availability.label}
            </span>
          </div>

          <PriceTag amount={vendor.startingPrice} per={vendor.priceUnit} className="mt-2" />

          <div className="mt-4 flex flex-wrap gap-2">
            {vendor.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full border border-ivory-400 px-2.5 py-0.5 text-xs text-warm-gray">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between pt-5">
            <Link
              href={`/vendors/${vendor.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-champagne-600 transition-colors hover:text-champagne-700"
            >
              View Portfolio <ArrowRight size={14} aria-hidden />
            </Link>
            <button
              onClick={() => setQuoteOpen(true)}
              className="rounded-lg px-3 py-1.5 text-sm text-warm-gray transition-colors hover:bg-ivory-200 hover:text-soft-black"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </motion.article>

      <BookingModal open={quoteOpen} onClose={() => setQuoteOpen(false)} contextName={vendor.name} />
    </>
  );
}
