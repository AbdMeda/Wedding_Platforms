"use client";

import { ArrowDownRight, ArrowUpRight, CalendarCheck, CircleDollarSign, Landmark, Star } from "lucide-react";
import { adminMetrics } from "@/data/admin-metrics";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Sparkline } from "@/components/admin/ChartPanel";

const KPIS = [
  {
    label: "Total Bookings",
    value: adminMetrics.totalBookings,
    prefix: "",
    suffix: "",
    decimals: 0,
    change: 18.4,
    icon: CalendarCheck,
    trend: [30, 34, 31, 40, 44, 42, 51, 56, 60, 63, 61, 67],
  },
  {
    label: "Monthly Revenue",
    value: adminMetrics.monthlyRevenue,
    prefix: "$",
    suffix: "",
    decimals: 0,
    change: 22.1,
    icon: CircleDollarSign,
    trend: [152, 168, 214, 238, 291, 265, 244, 258, 231, 209, 246, 284],
  },
  {
    label: "Active Venues",
    value: adminMetrics.activeVenues,
    prefix: "",
    suffix: "",
    decimals: 0,
    change: 6.9,
    icon: Landmark,
    trend: [48, 50, 52, 52, 55, 56, 57, 58, 59, 60, 61, 62],
  },
  {
    label: "Average Rating",
    value: adminMetrics.averageRating,
    prefix: "",
    suffix: " ★",
    decimals: 2,
    change: 1.2,
    icon: Star,
    trend: [4.7, 4.72, 4.75, 4.74, 4.78, 4.8, 4.81, 4.83, 4.84, 4.85, 4.86, 4.87],
  },
];

export function KPIGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {KPIS.map((kpi) => {
        const Icon = kpi.icon;
        const positive = kpi.change >= 0;
        return (
          <article key={kpi.label} className="rounded-xl bg-pearl p-5 shadow-warm md:p-6">
            <div className="flex items-start justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                <Icon size={17} aria-hidden />
              </span>
              <span
                className={`flex items-center gap-1 text-xs font-medium ${positive ? "text-success" : "text-error"}`}
              >
                {positive ? <ArrowUpRight size={13} aria-hidden /> : <ArrowDownRight size={13} aria-hidden />}
                {Math.abs(kpi.change)}%
              </span>
            </div>
            <p className="mt-4 font-body text-3xl font-bold text-soft-black tabular-nums">
              <AnimatedCounter value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} decimals={kpi.decimals} duration={1400} />
            </p>
            <div className="mt-2 flex items-end justify-between gap-3">
              <p className="text-sm text-warm-gray">{kpi.label}</p>
              <Sparkline points={kpi.trend} positive={positive} />
            </div>
          </article>
        );
      })}
    </div>
  );
}
