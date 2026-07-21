"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { formatPrice, cn } from "@/lib/utils";

interface Category {
  name: string;
  recommended: number; // percentage
  color: string;
}

const CATEGORIES: Category[] = [
  { name: "Venue", recommended: 34, color: "#C4A46E" },
  { name: "Catering", recommended: 22, color: "#D4B483" },
  { name: "Photography & Film", recommended: 10, color: "#9A7840" },
  { name: "Décor & Flowers", recommended: 12, color: "#E4AEAE" },
  { name: "Music & Entertainment", recommended: 7, color: "#7A9E7E" },
  { name: "Attire & Beauty", recommended: 8, color: "#8B847C" },
  { name: "Stationery & Details", recommended: 3, color: "#7A8FA0" },
  { name: "Contingency", recommended: 4, color: "#DDD7C9" },
];

function Donut({ values }: { values: { pct: number; color: string; name: string }[] }) {
  const R = 70;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <svg viewBox="0 0 180 180" className="h-56 w-56" role="img" aria-label="Budget allocation chart">
      <circle cx="90" cy="90" r={R} fill="none" stroke="#EDE8DC" strokeWidth="22" />
      {values.map((v) => {
        const len = (v.pct / 100) * C;
        const el = (
          <circle
            key={v.name}
            cx="90"
            cy="90"
            r={R}
            fill="none"
            stroke={v.color}
            strokeWidth="22"
            strokeDasharray={`${len} ${C - len}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 90 90)"
            className="transition-all duration-slower ease-luxury"
          />
        );
        offset += len;
        return el;
      })}
      <text x="90" y="86" textAnchor="middle" className="fill-charcoal font-body" fontSize="11">
        Allocated
      </text>
      <text x="90" y="104" textAnchor="middle" className="fill-champagne-600 font-body" fontSize="16" fontWeight="600">
        {values.reduce((a, b) => a + b.pct, 0).toFixed(0)}%
      </text>
    </svg>
  );
}

export function BudgetPlanner() {
  const [total, setTotal] = useState(45000);
  const [alloc, setAlloc] = useState<number[]>(CATEGORIES.map((c) => c.recommended));

  const allocated = alloc.reduce((a, b) => a + b, 0);
  const remaining = 100 - allocated;
  const remainingTone =
    remaining >= 0 && remaining <= 5 ? "text-success" : remaining > 5 ? "text-warning" : "text-error";

  const donutValues = useMemo(
    () => CATEGORIES.map((c, i) => ({ name: c.name, pct: Math.max(0, alloc[i]), color: c.color })),
    [alloc]
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr,300px]">
      <div>
        <div className="mb-8 max-w-sm">
          <label htmlFor="budget-total" className="block font-body text-sm font-medium tracking-caps text-charcoal">
            Total Budget (USD)
          </label>
          <div className="relative mt-2">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-gray">$</span>
            <input
              id="budget-total"
              type="number"
              min={1000}
              step={500}
              value={total}
              onChange={(e) => setTotal(Math.max(0, +e.target.value))}
              className="w-full rounded-lg border-[1.5px] border-ivory-400 bg-ivory-100 py-3 pl-8 pr-4 font-body text-lg font-semibold text-soft-black focus:border-champagne-400 focus:outline-none focus:ring-2 focus:ring-champagne-400/20"
            />
          </div>
        </div>

        <ul className="space-y-5">
          {CATEGORIES.map((cat, i) => (
            <li key={cat.name}>
              <div className="mb-1.5 flex items-baseline justify-between gap-4">
                <span className="flex items-center gap-2.5 text-sm text-charcoal">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: cat.color }} aria-hidden />
                  {cat.name}
                  <span className="text-xs text-muted-stone">(rec. {cat.recommended}%)</span>
                </span>
                <span className="font-body text-sm font-semibold text-champagne-700 tabular-nums">
                  {formatPrice(Math.round((alloc[i] / 100) * total))}
                  <span className="ml-1.5 text-xs font-normal text-warm-gray">{alloc[i]}%</span>
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                value={alloc[i]}
                aria-label={`${cat.name} allocation percentage`}
                onChange={(e) => setAlloc((prev) => prev.map((v, j) => (j === i ? +e.target.value : v)))}
                className="h-1.5 w-full appearance-none rounded-full bg-ivory-300 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-champagne-500 [&::-webkit-slider-thumb]:bg-ivory-50 [&::-webkit-slider-thumb]:shadow-warm-sm"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-center gap-6">
        <Donut values={donutValues} />
        <motion.div
          layout
          className={cn("w-full rounded-xl bg-pearl p-5 text-center shadow-warm-sm")}
          aria-live="polite"
        >
          <p className="text-xs tracking-caps text-warm-gray">Unallocated</p>
          <p className={cn("mt-1 font-display text-3xl font-semibold tabular-nums", remainingTone)}>
            {remaining}% · {formatPrice(Math.round((remaining / 100) * total))}
          </p>
          <p className="mt-2 text-xs text-muted-stone">
            {remaining < 0
              ? "You're over budget — ease a category back."
              : remaining === 0
                ? "Perfectly balanced. Bravo."
                : "Room to dream a little bigger."}
          </p>
        </motion.div>
        <button
          onClick={() => setAlloc(CATEGORIES.map((c) => c.recommended))}
          className="text-xs font-medium tracking-caps text-champagne-700 underline-offset-4 hover:underline"
        >
          Reset to recommended
        </button>
      </div>
    </div>
  );
}
