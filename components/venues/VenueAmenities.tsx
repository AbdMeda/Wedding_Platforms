"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import type { Venue } from "@/types/venue";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function VenueAmenities({ venue }: { venue: Venue }) {
  return (
    <div className="space-y-8">
      {venue.amenityCategories.map((group) => (
        <div key={group.category}>
          <h3 className="mb-4 font-body text-sm font-medium tracking-caps text-champagne-700">
            {group.category}
          </h3>
          <motion.ul
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="grid gap-2.5 sm:grid-cols-2"
          >
            {group.items.map((item) => (
              <motion.li
                key={item}
                variants={staggerItem}
                className="flex items-center gap-3 rounded-lg bg-ivory-200/60 px-4 py-2.5 text-sm text-charcoal"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                  <Check size={11} strokeWidth={3} aria-hidden />
                </span>
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      ))}
    </div>
  );
}
