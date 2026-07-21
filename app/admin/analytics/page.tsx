"use client";

import { adminMetrics, monthlyRevenue, regionBreakdown, leadSources, statusDistribution } from "@/data/admin-metrics";
import { Panel, LineChart, BarChart, DonutChart } from "@/components/admin/ChartPanel";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const SECONDARY = [
  { label: "Conversion Rate", value: adminMetrics.conversionRate, suffix: "%", decimals: 1 },
  { label: "Customer Satisfaction", value: adminMetrics.customerSatisfaction, suffix: "%", decimals: 1 },
  { label: "Repeat Booking Rate", value: adminMetrics.repeatBookingRate, suffix: "%", decimals: 1 },
  { label: "New Leads This Week", value: adminMetrics.newLeadsThisWeek, suffix: "", decimals: 0 },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SECONDARY.map((s) => (
          <div key={s.label} className="rounded-xl bg-pearl p-6 shadow-warm">
            <p className="font-body text-3xl font-bold text-soft-black tabular-nums">
              <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.decimals} duration={1200} />
            </p>
            <p className="mt-1 text-sm text-warm-gray">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Bookings Trend" subtitle="Monthly bookings, trailing 12 months" className="xl:col-span-2">
          <LineChart
            data={monthlyRevenue.map((m) => ({ label: m.month, value: m.bookings }))}
            formatValue={(v) => `${v}`}
          />
        </Panel>
        <Panel title="Status Mix" subtitle="All bookings by outcome">
          <DonutChart data={statusDistribution.map((s) => ({ label: s.status, value: s.count, color: s.color }))} />
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Revenue by Region" subtitle="Trailing 12 months (USD)">
          <BarChart data={regionBreakdown.map((r) => ({ label: r.region, value: r.revenue }))} />
        </Panel>
        <Panel title="Bookings by Region" subtitle="Where celebrations happen">
          <BarChart
            data={regionBreakdown.map((r) => ({ label: r.region, value: r.bookings }))}
            formatValue={(v) => `${v}`}
          />
        </Panel>
      </div>

      <Panel title="Lead Sources" subtitle="Attribution across all enquiries">
        <BarChart
          data={leadSources.map((l) => ({ label: `${l.source} — ${l.percentage}%`, value: l.count }))}
          formatValue={(v) => `${v} leads`}
        />
      </Panel>
    </div>
  );
}
