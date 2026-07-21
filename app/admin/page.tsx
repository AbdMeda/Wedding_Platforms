"use client";

import Link from "next/link";
import { ArrowUpRight, TrendingUp, TrendingDown } from "lucide-react";
import { format } from "date-fns";
import {
  monthlyRevenue, statusDistribution, topVenues, topVendors, leadSources,
} from "@/data/admin-metrics";
import { upcomingEvents } from "@/data/bookings";
import { KPIGrid } from "@/components/admin/KPIGrid";
import { Panel, LineChart, DonutChart, BarChart } from "@/components/admin/ChartPanel";
import { BookingsTable } from "@/components/admin/BookingsTable";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <KPIGrid />

      {/* Charts row */}
      <div className="grid gap-6 xl:grid-cols-3">
        <Panel
          title="Revenue"
          subtitle="Trailing 12 months (USD)"
          className="xl:col-span-2"
          action={
            <Link href="/admin/analytics" className="flex items-center gap-1 text-xs font-medium text-champagne-700 hover:text-champagne-800">
              Analytics <ArrowUpRight size={12} aria-hidden />
            </Link>
          }
        >
          <LineChart data={monthlyRevenue.map((m) => ({ label: m.month, value: m.revenue }))} />
        </Panel>
        <Panel title="Booking Status" subtitle="All-time distribution">
          <DonutChart data={statusDistribution.map((s) => ({ label: s.status, value: s.count, color: s.color }))} />
        </Panel>
      </div>

      {/* Tables row */}
      <div className="grid gap-6 xl:grid-cols-3">
        <Panel
          title="Recent Bookings"
          subtitle="Latest requests across all venues"
          className="xl:col-span-2"
          action={
            <Link href="/admin/bookings" className="flex items-center gap-1 text-xs font-medium text-champagne-700 hover:text-champagne-800">
              Manage all <ArrowUpRight size={12} aria-hidden />
            </Link>
          }
        >
          <BookingsTable compact />
        </Panel>
        <Panel title="Upcoming Events" subtitle="Next confirmed celebrations">
          <ul className="space-y-3">
            {upcomingEvents.map((b) => (
              <li key={b.id} className="flex items-center gap-4 rounded-lg border border-ivory-200 p-3">
                <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-champagne-100 text-champagne-700">
                  <span className="text-sm font-semibold leading-none tabular-nums">
                    {format(new Date(b.eventDate), "dd")}
                  </span>
                  <span className="text-[9px] uppercase">{format(new Date(b.eventDate), "MMM")}</span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-soft-black">{b.coupleNames}</p>
                  <p className="truncate text-xs text-warm-gray">{b.venueName} · {b.guestCount} guests</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Secondary metrics */}
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { title: "Top Venues", subtitle: "By bookings, this quarter", rows: topVenues },
          { title: "Top Vendors", subtitle: "By bookings, this quarter", rows: topVendors },
        ].map((panel) => (
          <Panel key={panel.title} title={panel.title} subtitle={panel.subtitle}>
            <ol className="space-y-3">
              {panel.rows.map((r, i) => (
                <li key={r.name} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ivory-200 font-mono text-xs text-warm-gray">
                    {i + 1}
                  </span>
                  <p className="min-w-0 flex-1 truncate text-sm text-charcoal">{r.name}</p>
                  <span className="text-sm font-medium text-soft-black tabular-nums">{r.value}</span>
                  <span className={`flex w-14 items-center justify-end gap-0.5 text-xs tabular-nums ${r.change >= 0 ? "text-success" : "text-error"}`}>
                    {r.change >= 0 ? <TrendingUp size={12} aria-hidden /> : <TrendingDown size={12} aria-hidden />}
                    {Math.abs(r.change)}%
                  </span>
                </li>
              ))}
            </ol>
          </Panel>
        ))}
        <Panel title="Lead Sources" subtitle="Where enquiries begin">
          <BarChart
            data={leadSources.map((l) => ({ label: `${l.source} · ${l.percentage}%`, value: l.count }))}
            formatValue={(v) => `${v}`}
          />
        </Panel>
      </div>
    </div>
  );
}
