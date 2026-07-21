"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { packages } from "@/data/packages";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PriceTag } from "@/components/ui/PriceTag";
import { cn } from "@/lib/utils";

export function PackagesTeaser() {
  const teaser = [packages[1], packages[2], packages[3]];

  return (
    <section className="section-padding relative overflow-hidden bg-ivory-200">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Curated Packages"
          title="Every Detail, Perfectly Placed"
          subtitle="Five compositions, from an intimate fifty to a royal seven hundred — each one refined across hundreds of celebrations."
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-8 lg:grid-cols-3"
        >
          {teaser.map((pkg) => (
            <motion.article
              key={pkg.id}
              variants={staggerItem}
              className={cn(
                "relative flex flex-col rounded-xl bg-pearl p-8 shadow-warm transition-shadow duration-slow hover:shadow-warm-lg",
                pkg.popular && "border border-champagne-400/60 shadow-gold lg:-translate-y-3"
              )}
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-gold px-4 py-1 text-xs font-medium uppercase tracking-caps text-ivory-50 shadow-gold">
                  Most Chosen
                </span>
              )}
              <p className="eyebrow">{pkg.guestRange}</p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-soft-black">{pkg.name}</h3>
              <p className="mt-1 font-accent text-base italic text-warm-gray">{pkg.tagline}</p>
              <div className="mt-5">
                <PriceTag amount={pkg.price.startingFrom} size="lg" />
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-ivory-300 pt-6">
                {pkg.highlights.slice(0, 4).map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-warm-gray">
                    <Check size={15} className="mt-0.5 shrink-0 text-champagne-600" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href="/packages"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-caps text-champagne-700 transition-colors hover:text-champagne-800"
              >
                Explore Package <ArrowRight size={14} aria-hidden />
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
