"use client";

import { motion } from "framer-motion";
import type { Venue } from "@/types/venue";
import { getSimilarVenues } from "@/data/venues";
import { staggerContainer } from "@/lib/animations";
import { VenueCard } from "@/components/venues/VenueCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SimilarVenues({ venue }: { venue: Venue }) {
  const similar = getSimilarVenues(venue);
  if (similar.length === 0) return null;

  return (
    <section className="section-padding bg-ivory-200" aria-label="Similar venues">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Continue Exploring"
          title="Venues in a Similar Spirit"
          align="left"
          className="!mb-10"
        />
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {similar.slice(0, 3).map((v) => (
            <VenueCard key={v.id} venue={v} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
