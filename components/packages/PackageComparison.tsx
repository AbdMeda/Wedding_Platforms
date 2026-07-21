"use client";

import { useMemo, useState } from "react";
import { Check, X } from "lucide-react";
import { packages } from "@/data/packages";
import { cn } from "@/lib/utils";

/** Union of every service across packages → row per service, ✓/× per column. */
export function PackageComparison() {
  const [diffOnly, setDiffOnly] = useState(false);

  const rows = useMemo(() => {
    const labels: string[] = [];
    for (const pkg of packages) {
      for (const s of pkg.includedServices) {
        // Merge near-identical labels by their leading noun for a readable matrix
        if (!labels.includes(s.label)) labels.push(s.label);
      }
    }
    return labels.map((label) => ({
      label,
      included: packages.map((pkg) => pkg.includedServices.some((s) => s.label === label)),
    }));
  }, []);

  const visibleRows = diffOnly
    ? rows.filter((r) => r.included.some(Boolean) && !r.included.every(Boolean))
    : rows;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h3 className="font-display text-2xl font-medium text-soft-black">Side by Side</h3>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-warm-gray">
          Show differences only
          <span
            role="switch"
            aria-checked={diffOnly}
            tabIndex={0}
            onClick={() => setDiffOnly((d) => !d)}
            onKeyDown={(e) => e.key === "Enter" && setDiffOnly((d) => !d)}
            className={cn(
              "relative h-6 w-11 rounded-full transition-colors duration-normal",
              diffOnly ? "bg-champagne-500" : "bg-ivory-400"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-5 w-5 rounded-full bg-ivory-50 shadow-warm-sm transition-all duration-normal",
                diffOnly ? "left-[22px]" : "left-0.5"
              )}
            />
          </span>
        </label>
      </div>

      <div className="overflow-x-auto rounded-xl bg-pearl shadow-warm">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-ivory-300">
              <th scope="col" className="sticky left-0 bg-pearl p-4 text-left font-body text-xs font-medium uppercase tracking-caps text-warm-gray">
                Included Service
              </th>
              {packages.map((pkg) => (
                <th
                  key={pkg.id}
                  scope="col"
                  className={cn(
                    "p-4 text-center font-display text-base font-semibold text-soft-black",
                    pkg.popular && "bg-champagne-50"
                  )}
                >
                  {pkg.name.replace("The ", "")}
                  <span className="mt-1 block font-body text-xs font-normal text-champagne-600">
                    {pkg.price.startingFrom ? `From $${pkg.price.startingFrom.toLocaleString()}` : "POA"}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.label} className="border-b border-ivory-200 transition-colors hover:bg-ivory-100">
                <th scope="row" className="sticky left-0 bg-pearl p-4 text-left font-normal text-charcoal">
                  {row.label}
                </th>
                {row.included.map((inc, i) => (
                  <td key={i} className={cn("p-4 text-center", packages[i].popular && "bg-champagne-50/60")}>
                    {inc ? (
                      <Check size={16} className="mx-auto text-champagne-600" aria-label="Included" />
                    ) : (
                      <X size={14} className="mx-auto text-ivory-500" aria-label="Not included" />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
