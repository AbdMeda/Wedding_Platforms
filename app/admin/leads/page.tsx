"use client";

import { useState } from "react";
import { UserCheck, Loader2 } from "lucide-react";
import { leads as SEED } from "@/data/bookings";
import type { Lead } from "@/types/booking";
import { useMockAction } from "@/hooks/useMockAction";
import { useToast } from "@/components/ui/Toaster";
import { Panel } from "@/components/admin/ChartPanel";
import { StatusPill } from "@/components/ui/StatusPill";

export default function AdminLeadsPage() {
  const toast = useToast();
  const { pendingId, run } = useMockAction(800);
  const [rows, setRows] = useState<Lead[]>(SEED);

  const advance = (lead: Lead) => {
    const next: Record<Lead["status"], Lead["status"]> = {
      new: "contacted",
      contacted: "qualified",
      qualified: "converted",
      converted: "converted",
      lost: "lost",
    };
    run(lead.id, () => {
      setRows((prev) => prev.map((l) => (l.id === lead.id ? { ...l, status: next[l.status] } : l)));
      toast("success", `${lead.name} moved to "${next[lead.status]}".`);
    });
  };

  return (
    <Panel title="Enquiry Pipeline" subtitle="New consultation requests, warmest first">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-ivory-300 text-left text-xs font-medium uppercase tracking-caps text-warm-gray">
              <th className="px-4 py-3 font-medium">Lead</th>
              <th className="px-4 py-3 font-medium">Event</th>
              <th className="px-4 py-3 font-medium">Guests</th>
              <th className="px-4 py-3 font-medium">Budget</th>
              <th className="px-4 py-3 font-medium">Source</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((l) => (
              <tr key={l.id} className="group border-b border-ivory-200 transition-colors last:border-0 hover:bg-ivory-100">
                <td className="px-4 py-3">
                  <p className="font-medium text-soft-black">{l.name}</p>
                  <p className="font-mono text-[10px] text-muted-stone">{l.id} · {l.country}</p>
                </td>
                <td className="px-4 py-3 text-warm-gray">
                  {l.eventType}
                  <span className="block font-mono text-[10px] text-muted-stone">{l.eventDate}</span>
                </td>
                <td className="px-4 py-3 text-warm-gray">{l.guestCount}</td>
                <td className="px-4 py-3 font-medium text-champagne-700">{l.budgetRange}</td>
                <td className="px-4 py-3 text-warm-gray">{l.source}</td>
                <td className="px-4 py-3"><StatusPill status={l.status} /></td>
                <td className="px-4 py-3 text-right">
                  {l.status !== "converted" && l.status !== "lost" && (
                    <button
                      onClick={() => advance(l)}
                      disabled={pendingId === l.id}
                      className="inline-flex items-center gap-1.5 rounded-md bg-champagne-100 px-3 py-1.5 text-xs font-medium text-champagne-700 opacity-0 transition-all hover:bg-champagne-200 group-hover:opacity-100 focus:opacity-100 disabled:opacity-60"
                    >
                      {pendingId === l.id ? (
                        <Loader2 size={12} className="animate-spin" aria-hidden />
                      ) : (
                        <UserCheck size={12} aria-hidden />
                      )}
                      Advance
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
