"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Table {
  id: number;
  name: string;
  seats: number;
  filled: number;
  x: number; // percentage position
  y: number;
}

const TABLES: Table[] = [
  { id: 1, name: "Head Table", seats: 12, filled: 12, x: 50, y: 14 },
  { id: 2, name: "Table 2 — Family", seats: 10, filled: 10, x: 22, y: 38 },
  { id: 3, name: "Table 3 — Family", seats: 10, filled: 9, x: 78, y: 38 },
  { id: 4, name: "Table 4 — Friends", seats: 10, filled: 10, x: 14, y: 66 },
  { id: 5, name: "Table 5 — Friends", seats: 10, filled: 7, x: 42, y: 70 },
  { id: 6, name: "Table 6 — Colleagues", seats: 10, filled: 6, x: 66, y: 70 },
  { id: 7, name: "Table 7 — VIP", seats: 8, filled: 8, x: 88, y: 64 },
];

export function SeatingPreview() {
  const [selected, setSelected] = useState<Table | null>(TABLES[0]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr,280px]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-soft-black shadow-warm-md">
        <div className="gold-grid absolute inset-0 opacity-70" aria-hidden />
        {/* Dance floor */}
        <div className="absolute left-1/2 top-[42%] h-[22%] w-[26%] -translate-x-1/2 rounded-md border border-champagne-500/40 bg-champagne-500/10">
          <p className="flex h-full items-center justify-center text-[10px] tracking-wide2 text-champagne-400">
            DANCE FLOOR
          </p>
        </div>
        {/* Stage */}
        <div className="absolute left-1/2 top-[4%] h-[6%] w-[36%] -translate-x-1/2 rounded-sm bg-champagne-500/25" aria-hidden />

        {TABLES.map((t) => {
          const full = t.filled === t.seats;
          return (
            <motion.button
              key={t.id}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelected(t)}
              aria-label={`${t.name}: ${t.filled} of ${t.seats} seats filled`}
              aria-pressed={selected?.id === t.id}
              className={cn(
                "absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-medium transition-colors md:h-14 md:w-14",
                selected?.id === t.id
                  ? "border-champagne-400 bg-champagne-500 text-ivory-50 shadow-gold"
                  : full
                    ? "border-champagne-500/60 bg-champagne-500/20 text-champagne-300"
                    : "border-ivory-400/40 bg-ivory-50/10 text-ivory-300"
              )}
              style={{ left: `${t.x}%`, top: `${t.y}%` }}
            >
              {t.id === 1 ? "♥" : t.id}
            </motion.button>
          );
        })}
      </div>

      <div className="rounded-xl bg-pearl p-6 shadow-warm-sm">
        {selected ? (
          <>
            <h3 className="font-display text-xl font-semibold text-soft-black">{selected.name}</h3>
            <p className="mt-1 text-sm text-warm-gray">
              {selected.filled} of {selected.seats} seats assigned
            </p>
            <div className="mt-4 grid grid-cols-5 gap-2" aria-hidden>
              {Array.from({ length: selected.seats }, (_, i) => (
                <span
                  key={i}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-[10px]",
                    i < selected.filled ? "bg-champagne-100 text-champagne-700" : "border border-dashed border-ivory-400 text-muted-stone"
                  )}
                >
                  {i < selected.filled ? "✓" : ""}
                </span>
              ))}
            </div>
            <p className="mt-5 text-xs text-muted-stone">
              Full drag-and-drop seating opens with your concierge once RSVPs close.
            </p>
          </>
        ) : (
          <p className="text-sm text-warm-gray">Select a table to preview its seats.</p>
        )}
      </div>
    </div>
  );
}
