"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { featuredVenues } from "@/data/venues";
import { staggerContainer } from "@/lib/animations";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VenueCard } from "@/components/venues/VenueCard";

export function FeaturedVenues() {
  return (
    <section className="section-padding bg-ivory-100">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Discover Our Venues"
          title="Extraordinary Spaces for Extraordinary Moments"
          subtitle="Each address in our collection is walked, tasted and tested by our venue directors — fewer than one in nine applicants is accepted."
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {featuredVenues.slice(0, 3).map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </motion.div>

        <div className="mt-14 text-center">
          <Link
            href="/venues"
            className="group inline-flex items-center gap-2 font-body text-sm font-medium uppercase tracking-caps text-champagne-700 transition-colors hover:text-champagne-800"
          >
            Explore All Venues
            <ArrowRight size={15} className="transition-transform duration-normal group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
