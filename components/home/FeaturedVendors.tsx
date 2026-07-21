"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { featuredVendors } from "@/data/vendors";
import { VENDOR_CATEGORY_LABELS } from "@/types/vendor";
import { staggerContainer, staggerItem, cardHover } from "@/lib/animations";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RatingStars } from "@/components/ui/RatingStars";
import { PriceTag } from "@/components/ui/PriceTag";

export function FeaturedVendors() {
  return (
    <section className="section-padding bg-ivory-100">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="The Artisans"
          title="Masters of Every Craft"
          subtitle="Photographers, chefs, florists and designers — auditioned in person, verified continuously, adored by our couples."
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featuredVendors.slice(0, 6).map((vendor) => (
            <motion.article
              key={vendor.id}
              variants={staggerItem}
              whileHover={cardHover}
              className="group flex items-center gap-5 rounded-xl bg-pearl p-5 shadow-warm"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-champagne-400/40">
                <Image src={vendor.logo} alt="" fill sizes="80px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs tracking-caps text-champagne-600">
                  {VENDOR_CATEGORY_LABELS[vendor.category]}
                </p>
                <h3 className="mt-0.5 flex items-center gap-1.5 font-display text-lg font-semibold text-soft-black">
                  <Link href={`/vendors/${vendor.slug}`} className="truncate transition-colors hover:text-champagne-700">
                    {vendor.name}
                  </Link>
                  {vendor.verified && (
                    <BadgeCheck size={15} className="shrink-0 text-champagne-500" aria-label="Verified professional" />
                  )}
                </h3>
                <RatingStars rating={vendor.rating} count={vendor.reviewCount} size={11} className="mt-1" />
                <PriceTag amount={vendor.startingPrice} per={vendor.priceUnit} size="sm" className="mt-1 block" />
              </div>
              <ArrowRight
                size={16}
                className="shrink-0 text-ivory-500 transition-all duration-normal group-hover:translate-x-1 group-hover:text-champagne-600"
                aria-hidden
              />
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            href="/vendors"
            className="group inline-flex items-center gap-2 font-body text-sm font-medium uppercase tracking-caps text-champagne-700 transition-colors hover:text-champagne-800"
          >
            Meet All Vendors
            <ArrowRight size={15} className="transition-transform duration-normal group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
