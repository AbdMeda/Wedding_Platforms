"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { format } from "date-fns";
import { bookings as SEED } from "@/data/bookings";
import type { Booking, BookingStatus } from "@/types/booking";
import { useMockAction } from "@/hooks/useMockAction";
import { useToast } from "@/components/ui/Toaster";
import { StatusPill } from "@/components/ui/StatusPill";
import { SearchBar } from "@/components/ui/SearchBar";
import { Select } from "@/components/ui/FormField";
import { formatPrice, cn } from "@/lib/utils";

type SortKey = "eventDate" | "totalValue" | "createdAt" | "coupleNames";

const PAGE_SIZE = 8;

interface BookingsTableProps {
  compact?: boolean;
}

export function BookingsTable({ compact = false }: BookingsTableProps) {
  const toast = useToast();
  const { pendingId, run } = useMockAction(800);
  const [rows, setRows] = useState<Booking[]>(SEED);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>("all");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [confirmReject, setConfirmReject] = useState<Booking | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = rows.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (q && !`${b.coupleNames} ${b.venueName} ${b.id} ${b.country}`.toLowerCase().includes(q)) return false;
      return true;
    });
    out = [...out].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return out;
  }, [rows, query, statusFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageRows = compact ? filtered.slice(0, 6) : filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const setStatus = (id: string, status: BookingStatus) => {
    setRows((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const approve = (b: Booking) => {
    run(b.id, () => {
      setStatus(b.id, "confirmed");
      toast("success", `Booking ${b.id} confirmed ✓`);
    });
  };

  const reject = (b: Booking) => {
    setConfirmReject(null);
    run(b.id, () => {
      setStatus(b.id, "cancelled");
      toast("info", `Booking ${b.id} was declined.`);
    });
  };

  const sortHeader = (key: SortKey, label: string) => (
    <button
      onClick={() => {
        if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        else {
          setSortKey(key);
          setSortDir("desc");
        }
      }}
      className="inline-flex items-center gap-1 uppercase tracking-caps transition-colors hover:text-champagne-700"
    >
      {label}
      {sortKey === key &&
        (sortDir === "asc" ? <ChevronUp size={12} aria-hidden /> : <ChevronDown size={12} aria-hidden />)}
    </button>
  );

  return (
    <div>
      {!compact && (
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar value={query} onChange={setQuery} placeholder="Search couples, venues, IDs…" className="sm:max-w-xs" />
          <div className="flex items-center gap-3">
            <label htmlFor="status-filter" className="sr-only">Filter by status</label>
            <Select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as typeof statusFilter);
                setPage(1);
              }}
              className="!w-auto !py-2 !text-sm"
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </Select>
            <p className="whitespace-nowrap text-xs text-warm-gray tabular-nums">{filtered.length} records</p>
          </div>
        </div>
      )}

      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-xl bg-pearl shadow-warm md:block">
        <table className="w-full min-w-[860px] text-sm">
          <thead>
            <tr className="border-b border-ivory-300 text-left text-xs font-medium text-warm-gray">
              <th className="px-5 py-3.5 font-medium">{sortHeader("coupleNames", "Couple")}</th>
              <th className="px-5 py-3.5 font-medium uppercase tracking-caps">Venue</th>
              <th className="px-5 py-3.5 font-medium">{sortHeader("eventDate", "Event Date")}</th>
              <th className="px-5 py-3.5 font-medium">{sortHeader("totalValue", "Value")}</th>
              <th className="px-5 py-3.5 font-medium uppercase tracking-caps">Status</th>
              <th className="px-5 py-3.5 font-medium uppercase tracking-caps">Payment</th>
              {!compact && <th className="px-5 py-3.5 text-right font-medium uppercase tracking-caps">Actions</th>}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {pageRows.map((b) => (
                <motion.tr
                  key={b.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="group border-b border-ivory-200 transition-colors last:border-0 hover:bg-ivory-100"
                >
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-soft-black">{b.coupleNames}</p>
                    <p className="font-mono text-[10px] text-muted-stone">{b.id} · {b.country}</p>
                  </td>
                  <td className="px-5 py-3.5 text-warm-gray">{b.venueName}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-charcoal tabular-nums">
                    {format(new Date(b.eventDate), "dd MMM yyyy")}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-champagne-700 tabular-nums">{formatPrice(b.totalValue)}</td>
                  <td className="px-5 py-3.5"><StatusPill status={b.status} /></td>
                  <td className="px-5 py-3.5"><StatusPill status={b.paymentStatus} /></td>
                  {!compact && (
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                        {b.status === "pending" && (
                          <>
                            <button
                              onClick={() => approve(b)}
                              disabled={pendingId === b.id}
                              className="flex items-center gap-1 rounded-md bg-sage-100 px-2.5 py-1.5 text-xs font-medium text-sage-500 transition-colors hover:bg-sage-200 disabled:opacity-60"
                            >
                              {pendingId === b.id ? (
                                <Loader2 size={12} className="animate-spin" aria-hidden />
                              ) : (
                                <Check size={12} aria-hidden />
                              )}
                              Approve
                            </button>
                            <button
                              onClick={() => setConfirmReject(b)}
                              disabled={pendingId === b.id}
                              className="flex items-center gap-1 rounded-md bg-blush-100 px-2.5 py-1.5 text-xs font-medium text-error transition-colors hover:bg-blush-200 disabled:opacity-60"
                            >
                              <X size={12} aria-hidden /> Reject
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => toast("info", `${b.coupleNames} — ${b.packageName}, ${b.guestCount} guests, assigned to ${b.assignedTo}.${b.notes ? ` Note: ${b.notes}` : ""}`)}
                          className="rounded-md px-2.5 py-1.5 text-xs text-warm-gray transition-colors hover:bg-ivory-200 hover:text-soft-black"
                        >
                          View
                        </button>
                      </div>
                    </td>
                  )}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="space-y-3 md:hidden">
        {pageRows.map((b) => (
          <li key={b.id} className="rounded-xl bg-pearl p-4 shadow-warm-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-soft-black">{b.coupleNames}</p>
                <p className="text-xs text-warm-gray">{b.venueName}</p>
                <p className="mt-1 font-mono text-[10px] text-muted-stone">
                  {b.id} · {format(new Date(b.eventDate), "dd MMM yyyy")}
                </p>
              </div>
              <StatusPill status={b.status} />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm font-medium text-champagne-700 tabular-nums">{formatPrice(b.totalValue)}</span>
              {!compact && b.status === "pending" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => approve(b)}
                    disabled={pendingId === b.id}
                    className="rounded-md bg-sage-100 px-3 py-1.5 text-xs font-medium text-sage-500"
                  >
                    {pendingId === b.id ? "…" : "Approve"}
                  </button>
                  <button
                    onClick={() => setConfirmReject(b)}
                    className="rounded-md bg-blush-100 px-3 py-1.5 text-xs font-medium text-error"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* Pagination */}
      {!compact && totalPages > 1 && (
        <nav className="mt-5 flex items-center justify-center gap-1.5" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              aria-current={page === i + 1 ? "page" : undefined}
              className={cn(
                "h-8 w-8 rounded-md text-xs font-medium transition-colors tabular-nums",
                page === i + 1 ? "bg-champagne-500 text-ivory-50 shadow-gold" : "text-warm-gray hover:bg-ivory-200"
              )}
            >
              {i + 1}
            </button>
          ))}
        </nav>
      )}

      {/* Reject confirmation */}
      <AnimatePresence>
        {confirmReject && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4" role="alertdialog" aria-modal="true" aria-label="Confirm rejection">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-soft-black/50 backdrop-blur-sm"
              onClick={() => setConfirmReject(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              className="relative w-full max-w-sm rounded-xl bg-ivory-50 p-7 shadow-warm-xl"
            >
              <h3 className="font-display text-2xl font-medium text-soft-black">Decline this booking?</h3>
              <p className="mt-2 text-sm text-warm-gray">
                {confirmReject.coupleNames} — {confirmReject.venueName}. The couple will be notified
                gracefully. This can be reversed by re-approving later.
              </p>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setConfirmReject(null)}
                  className="rounded-lg px-4 py-2 text-sm text-warm-gray transition-colors hover:bg-ivory-200"
                >
                  Keep Pending
                </button>
                <button
                  onClick={() => reject(confirmReject)}
                  className="rounded-lg bg-error px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9d5f5f]"
                >
                  Yes, Decline
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
