"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toaster";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const CONFIRMED = 87;
const TOTAL = 120;

const DIETARY = [
  { label: "No restrictions", count: 58, color: "#C4A46E" },
  { label: "Vegetarian", count: 14, color: "#7A9E7E" },
  { label: "Vegan", count: 6, color: "#CDDAC5" },
  { label: "Gluten-free", count: 5, color: "#E4AEAE" },
  { label: "Allergies (noted)", count: 4, color: "#7A8FA0" },
];

const MEALS = [
  { label: "Wagyu short rib", count: 41 },
  { label: "Wild sea bass", count: 28 },
  { label: "Truffle risotto", count: 18 },
];

export function RSVPSummary() {
  const toast = useToast();
  const pct = Math.round((CONFIRMED / TOTAL) * 100);
  const R = 62;
  const C = 2 * Math.PI * R;

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Circular stat */}
      <div className="flex flex-col items-center justify-center rounded-xl bg-pearl p-8 shadow-warm-sm">
        <svg viewBox="0 0 160 160" className="h-44 w-44" role="img" aria-label={`${CONFIRMED} of ${TOTAL} guests confirmed`}>
          <circle cx="80" cy="80" r={R} fill="none" stroke="#EDE8DC" strokeWidth="12" />
          <circle
            cx="80"
            cy="80"
            r={R}
            fill="none"
            stroke="#C4A46E"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(pct / 100) * C} ${C}`}
            transform="rotate(-90 80 80)"
          />
          <text x="80" y="76" textAnchor="middle" fontSize="26" fontWeight="600" className="fill-soft-black font-body">
            {CONFIRMED}/{TOTAL}
          </text>
          <text x="80" y="98" textAnchor="middle" fontSize="10" className="fill-warm-gray font-body">
            CONFIRMED · {pct}%
          </text>
        </svg>
        <Button
          variant="secondary"
          size="sm"
          className="mt-6"
          onClick={() => toast("success", "Guest list exported — check your downloads. (Prototype)")}
        >
          <Download size={13} aria-hidden /> Export Guest Data
        </Button>
      </div>

      {/* Dietary */}
      <div className="rounded-xl bg-pearl p-8 shadow-warm-sm">
        <h3 className="font-display text-xl font-semibold text-soft-black">Dietary Notes</h3>
        <ul className="mt-5 space-y-3.5">
          {DIETARY.map((d) => (
            <li key={d.label}>
              <div className="flex justify-between text-sm">
                <span className="text-charcoal">{d.label}</span>
                <span className="font-medium text-warm-gray tabular-nums">{d.count}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ivory-300">
                <div
                  className="h-full rounded-full transition-all duration-slower"
                  style={{ width: `${(d.count / CONFIRMED) * 100}%`, background: d.color }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Meals */}
      <div className="rounded-xl bg-pearl p-8 shadow-warm-sm">
        <h3 className="font-display text-xl font-semibold text-soft-black">Meal Choices</h3>
        <ul className="mt-5 space-y-4">
          {MEALS.map((m) => (
            <li key={m.label} className="flex items-center justify-between border-b border-ivory-200 pb-3 last:border-0">
              <span className="text-sm text-charcoal">{m.label}</span>
              <span className="font-display text-2xl font-semibold text-champagne-600 tabular-nums">
                <AnimatedCounter value={m.count} duration={900} />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-muted-stone">
          Table assignments: 12 of 14 tables seated · 2 awaiting RSVPs
        </p>
      </div>
    </div>
  );
}
