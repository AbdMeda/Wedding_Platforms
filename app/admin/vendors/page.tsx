"use client";

import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { vendors } from "@/data/vendors";
import { VENDOR_CATEGORY_LABELS } from "@/types/vendor";
import { Panel } from "@/components/admin/ChartPanel";
import { StatusPill } from "@/components/ui/StatusPill";
import { RatingStars } from "@/components/ui/RatingStars";
import { formatPrice } from "@/lib/utils";

export default function AdminVendorsPage() {
  return (
    <Panel title="Vendor Directory" subtitle={`${vendors.length} verified artisans across twelve disciplines`}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-ivory-300 text-left text-xs font-medium uppercase tracking-caps text-warm-gray">
              <th className="px-4 py-3 font-medium">Vendor</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">From</th>
              <th className="px-4 py-3 font-medium">Rating</th>
              <th className="px-4 py-3 font-medium">Events</th>
              <th className="px-4 py-3 font-medium">Availability</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((v) => (
              <tr key={v.id} className="border-b border-ivory-200 transition-colors last:border-0 hover:bg-ivory-100">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Image src={v.logo} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
                    <div>
                      <p className="flex items-center gap-1.5 font-medium text-soft-black">
                        {v.name}
                        {v.verified && <BadgeCheck size={13} className="text-champagne-500" aria-label="Verified" />}
                      </p>
                      <p className="text-xs text-muted-stone">{v.location.city}, {v.location.country}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-warm-gray">{VENDOR_CATEGORY_LABELS[v.category]}</td>
                <td className="px-4 py-3 font-medium text-champagne-700 tabular-nums">
                  {formatPrice(v.startingPrice)}
                  {v.priceUnit ? <span className="text-xs font-normal text-warm-gray"> {v.priceUnit}</span> : null}
                </td>
                <td className="px-4 py-3"><RatingStars rating={v.rating} count={v.reviewCount} size={11} /></td>
                <td className="px-4 py-3 text-warm-gray tabular-nums">{v.eventsCompleted}</td>
                <td className="px-4 py-3"><StatusPill status={v.availability} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
