"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { Vendor } from "@/types/vendor";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { BookingModal } from "@/components/ui/BookingModal";

export function VendorPackages({ vendor }: { vendor: Vendor }) {
  const [enquireOpen, setEnquireOpen] = useState(false);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {vendor.pricing.packages.map((pkg, i) => (
          <div
            key={pkg.name}
            className={cn(
              "flex flex-col rounded-xl bg-pearl p-6",
              i === 1 ? "border border-champagne-400/60 shadow-gold" : "shadow-warm-sm"
            )}
          >
            {i === 1 && (
              <span className="mb-3 self-start rounded-full bg-champagne-100 px-3 py-1 text-xs font-medium tracking-caps text-champagne-700">
                Most Chosen
              </span>
            )}
            <h3 className="font-display text-xl font-semibold text-soft-black">{pkg.name}</h3>
            <p className="mt-2 font-body text-2xl font-semibold text-champagne-600">
              {formatPrice(pkg.price)}
              {pkg.unit && <span className="text-xs font-normal text-warm-gray"> {pkg.unit}</span>}
            </p>
            <ul className="mt-4 flex-1 space-y-2">
              {pkg.includes.map((inc) => (
                <li key={inc} className="flex items-start gap-2 text-sm text-warm-gray">
                  <Check size={14} className="mt-0.5 shrink-0 text-champagne-600" aria-hidden />
                  {inc}
                </li>
              ))}
            </ul>
            <Button
              variant={i === 1 ? "primary" : "secondary"}
              size="sm"
              className="mt-6 w-full"
              onClick={() => setEnquireOpen(true)}
            >
              Enquire
            </Button>
          </div>
        ))}
      </div>

      <BookingModal open={enquireOpen} onClose={() => setEnquireOpen(false)} contextName={vendor.name} />
    </>
  );
}
