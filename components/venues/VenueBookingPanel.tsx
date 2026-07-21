"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Download } from "lucide-react";
import type { Venue } from "@/types/venue";
import { RatingStars } from "@/components/ui/RatingStars";
import { PriceTag } from "@/components/ui/PriceTag";
import { Button } from "@/components/ui/Button";
import { BookingModal } from "@/components/ui/BookingModal";
import { FieldWrapper, Input, Textarea } from "@/components/ui/FormField";
import { useToast } from "@/components/ui/Toaster";
import { EASE_SMOOTH } from "@/lib/animations";

const AVAILABILITY_COPY: Record<string, { dot: string; label: string }> = {
  available: { dot: "bg-success", label: "Accepting Bookings" },
  limited: { dot: "bg-warning", label: "Limited Dates Available" },
  booked: { dot: "bg-error", label: "Fully Booked for 2026" },
};

export function VenueBookingPanel({ venue }: { venue: Venue }) {
  const toast = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const availability = AVAILABILITY_COPY[venue.availability.status];

  return (
    <>
      {/* Desktop sticky sidebar */}
      <motion.aside
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.3, ease: EASE_SMOOTH } }}
        className="glass-light sticky top-28 hidden rounded-xl p-8 shadow-warm-xl lg:block"
        aria-label="Booking enquiry"
      >
        <p className="flex items-center gap-2 text-sm text-charcoal">
          <span className={`h-2 w-2 rounded-full ${availability.dot} animate-pulse-soft`} aria-hidden />
          {availability.label}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <PriceTag amount={venue.pricing.startingFrom} currency={venue.pricing.currency} per={venue.pricing.per} size="lg" />
        </div>
        <div className="mt-2 flex items-center justify-between text-sm text-warm-gray">
          <RatingStars rating={venue.rating} count={venue.reviewCount} size={12} />
          <span className="flex items-center gap-1.5">
            <Users size={13} className="text-champagne-600" aria-hidden /> Up to {venue.capacity.max} guests
          </span>
        </div>

        <form
          className="mt-6 space-y-4 border-t border-ivory-300 pt-6"
          onSubmit={(e) => {
            e.preventDefault();
            setModalOpen(true);
          }}
        >
          <FieldWrapper label="Preferred Date" htmlFor="panel-date">
            <Input id="panel-date" type="date" />
          </FieldWrapper>
          <FieldWrapper label="Guest Count" htmlFor="panel-guests">
            <Input id="panel-guests" type="number" min={venue.capacity.min} max={venue.capacity.max} placeholder={`${venue.capacity.min}–${venue.capacity.max}`} />
          </FieldWrapper>
          <FieldWrapper label="Your Name" htmlFor="panel-name">
            <Input id="panel-name" placeholder="e.g. Sarah & Ahmed" />
          </FieldWrapper>
          <FieldWrapper label="Email" htmlFor="panel-email">
            <Input id="panel-email" type="email" placeholder="you@example.com" />
          </FieldWrapper>
          <FieldWrapper label="Message" htmlFor="panel-message">
            <Textarea id="panel-message" className="!min-h-[80px]" placeholder="Tell us about your celebration…" />
          </FieldWrapper>

          <Button type="submit" variant="luxury" size="lg" className="w-full">
            Request a Booking
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => toast("success", `The ${venue.name} brochure is on its way to your inbox.`)}
          >
            <Download size={14} aria-hidden /> Download Brochure
          </Button>
        </form>
        <p className="mt-4 text-center text-xs text-muted-stone">Our concierge will respond within 24 hours</p>
      </motion.aside>

      {/* Mobile bottom bar */}
      <div className="glass-navbar fixed inset-x-0 bottom-0 z-[70] flex items-center justify-between gap-4 px-5 py-3 lg:hidden">
        <div>
          <PriceTag amount={venue.pricing.startingFrom} currency={venue.pricing.currency} size="sm" />
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-warm-gray">
            <span className={`h-1.5 w-1.5 rounded-full ${availability.dot}`} aria-hidden />
            {availability.label}
          </p>
        </div>
        <Button size="md" onClick={() => setModalOpen(true)}>
          Book Now
        </Button>
      </div>

      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} contextName={venue.name} />
    </>
  );
}
