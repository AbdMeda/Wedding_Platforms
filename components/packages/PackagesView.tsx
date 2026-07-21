"use client";

import { motion } from "framer-motion";
import { packages } from "@/data/packages";
import { staggerContainer } from "@/lib/animations";
import { PackageCard } from "@/components/packages/PackageCard";
import { PackageComparison } from "@/components/packages/PackageComparison";
import { SectionReveal } from "@/components/ui/SectionReveal";

export function PackagesView() {
  return (
    <div className="container-luxe section-padding !pt-16 space-y-20">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid gap-10 lg:grid-cols-2"
      >
        {packages.slice(0, 4).map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
        <div className="lg:col-span-2">
          <PackageCard pkg={packages[4]} />
        </div>
      </motion.div>

      <SectionReveal>
        <PackageComparison />
      </SectionReveal>
    </div>
  );
}
