"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { differenceInSeconds } from "date-fns";
import { Input } from "@/components/ui/FormField";
import { GoldDivider } from "@/components/ui/GoldDivider";

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
}

export function CountdownTimer() {
  const [dateStr, setDateStr] = useState("2026-11-14");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const target = useMemo(() => new Date(`${dateStr}T17:00:00`), [dateStr]);
  const total = differenceInSeconds(target, now);
  const isToday = total <= 0 && total > -86400;

  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  const units = [
    { label: "Days", value: String(Math.max(0, days)) },
    { label: "Hours", value: pad(hours) },
    { label: "Minutes", value: pad(minutes) },
    { label: "Seconds", value: pad(seconds) },
  ];

  return (
    <div className="text-center">
      <div className="mx-auto max-w-xs">
        <label htmlFor="wedding-date" className="mb-2 block text-sm font-medium tracking-caps text-charcoal">
          Your Wedding Date
        </label>
        <Input id="wedding-date" type="date" value={dateStr} onChange={(e) => setDateStr(e.target.value)} className="text-center" />
      </div>

      <div className="relative mx-auto mt-12 max-w-2xl rounded-2xl bg-soft-black px-6 py-14 shadow-warm-xl">
        <div className="gold-grid absolute inset-0 rounded-2xl opacity-60" aria-hidden />
        {isToday || total <= 0 ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative font-display text-5xl font-light italic text-champagne-400 md:text-6xl"
          >
            {isToday ? "Today's the Day!" : "Happily Ever After"}
          </motion.p>
        ) : (
          <div className="relative grid grid-cols-4 gap-3 md:gap-6" role="timer" aria-live="off">
            {units.map((u, i) => (
              <div key={u.label}>
                <p className="font-display text-4xl font-semibold text-champagne-400 tabular-nums md:text-6xl">
                  {u.value}
                </p>
                <p className="mt-2 text-[10px] tracking-wide2 text-ivory-400 md:text-xs">{u.label.toUpperCase()}</p>
                {i < 3 && <span className="sr-only">·</span>}
              </div>
            ))}
          </div>
        )}
        <GoldDivider className="relative mt-10 opacity-60" />
        <p className="relative mt-4 font-accent text-sm italic text-ivory-400">
          Every second brings you closer.
        </p>
      </div>
    </div>
  );
}
