"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameDay,
  isSameMonth, startOfMonth, startOfWeek,
} from "date-fns";
import { bookings } from "@/data/bookings";
import { Panel } from "@/components/admin/ChartPanel";
import { StatusPill } from "@/components/ui/StatusPill";
import { cn, formatPrice } from "@/lib/utils";

export default function AdminCalendarPage() {
  const [cursor, setCursor] = useState(new Date(2026, 10, 1)); // November 2026 — busy month
  const [selected, setSelected] = useState<Date | null>(null);

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(cursor), { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [cursor]);

  const eventsOn = (day: Date) => bookings.filter((b) => isSameDay(new Date(b.eventDate), day));
  const selectedEvents = selected ? eventsOn(selected) : [];

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <Panel
        title="Event Calendar"
        subtitle="Every booked celebration at a glance"
        className="xl:col-span-2"
        action={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCursor((c) => addMonths(c, -1))}
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-warm-gray transition-colors hover:bg-ivory-200"
            >
              <ChevronLeft size={15} aria-hidden />
            </button>
            <span className="min-w-[130px] text-center font-display text-base font-semibold text-soft-black">
              {format(cursor, "MMMM yyyy")}
            </span>
            <button
              onClick={() => setCursor((c) => addMonths(c, 1))}
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-warm-gray transition-colors hover:bg-ivory-200"
            >
              <ChevronRight size={15} aria-hidden />
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border border-ivory-300 bg-ivory-300">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="bg-ivory-200 py-2 text-center text-[10px] font-medium tracking-caps text-warm-gray">
              {d.toUpperCase()}
            </div>
          ))}
          {days.map((day) => {
            const events = eventsOn(day);
            const inMonth = isSameMonth(day, cursor);
            const isSelected = selected && isSameDay(day, selected);
            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelected(day)}
                aria-label={`${format(day, "d MMMM yyyy")}${events.length ? ` — ${events.length} event${events.length > 1 ? "s" : ""}` : ""}`}
                className={cn(
                  "flex min-h-[64px] flex-col items-start gap-1 p-2 text-left transition-colors md:min-h-[84px]",
                  inMonth ? "bg-ivory-50 hover:bg-champagne-50" : "bg-ivory-100 text-muted-stone",
                  isSelected && "!bg-champagne-100"
                )}
              >
                <span className={cn("text-xs tabular-nums", inMonth ? "text-charcoal" : "text-muted-stone")}>
                  {format(day, "d")}
                </span>
                <span className="flex flex-wrap gap-1">
                  {events.slice(0, 3).map((e) => (
                    <span
                      key={e.id}
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        e.status === "confirmed" ? "bg-success" : e.status === "pending" ? "bg-warning" : "bg-info"
                      )}
                      aria-hidden
                    />
                  ))}
                </span>
                {events.length > 0 && (
                  <span className="mt-auto hidden truncate text-[10px] text-warm-gray md:block">
                    {events[0].coupleNames}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-3 flex gap-4 text-[10px] text-muted-stone">
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-success" /> Confirmed</span>
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-warning" /> Pending</span>
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-info" /> Other</span>
        </p>
      </Panel>

      <Panel
        title={selected ? format(selected, "EEEE, d MMMM") : "Select a Date"}
        subtitle={selected ? `${selectedEvents.length} event${selectedEvents.length === 1 ? "" : "s"}` : "Click any day to see its events"}
      >
        {selectedEvents.length > 0 ? (
          <ul className="space-y-4">
            {selectedEvents.map((e) => (
              <li key={e.id} className="rounded-lg border border-ivory-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-soft-black">{e.coupleNames}</p>
                  <StatusPill status={e.status} />
                </div>
                <p className="mt-1 text-xs text-warm-gray">{e.venueName}</p>
                <p className="mt-2 text-xs text-muted-stone">
                  {e.guestCount} guests · {formatPrice(e.totalValue)} · {e.assignedTo}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-10 text-center text-sm text-muted-stone">
            {selected ? "A quiet day — no celebrations booked." : "The room awaits your selection."}
          </p>
        )}
      </Panel>
    </div>
  );
}
