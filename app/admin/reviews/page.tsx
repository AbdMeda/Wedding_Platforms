"use client";

import { useState } from "react";
import { Check, Flag, Loader2 } from "lucide-react";
import { adminReviews as SEED } from "@/data/admin-metrics";
import type { AdminReview } from "@/types/admin";
import { useMockAction } from "@/hooks/useMockAction";
import { useToast } from "@/components/ui/Toaster";
import { Panel } from "@/components/admin/ChartPanel";
import { StatusPill } from "@/components/ui/StatusPill";
import { RatingStars } from "@/components/ui/RatingStars";

export default function AdminReviewsPage() {
  const toast = useToast();
  const { pendingId, run } = useMockAction(800);
  const [rows, setRows] = useState<AdminReview[]>(SEED);

  const setStatus = (id: string, status: AdminReview["status"], message: string) => {
    run(id, () => {
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      toast(status === "published" ? "success" : "info", message);
    });
  };

  return (
    <Panel title="Review Moderation" subtitle="Publish, hold or flag guest reviews">
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={r.id} className="rounded-xl border border-ivory-200 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium text-soft-black">{r.author}</p>
                <p className="text-xs text-warm-gray">
                  on <span className="text-champagne-700">{r.target}</span> ({r.targetType}) ·{" "}
                  <span className="font-mono text-[10px]">{r.date}</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <RatingStars rating={r.rating} size={12} showValue={false} />
                <StatusPill status={r.status} />
              </div>
            </div>
            <blockquote className="mt-3">
              <p className="font-accent text-base italic text-charcoal">&ldquo;{r.quote}&rdquo;</p>
            </blockquote>
            {r.status !== "published" && (
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setStatus(r.id, "published", `Review by ${r.author} published ✓`)}
                  disabled={pendingId === r.id}
                  className="flex items-center gap-1.5 rounded-md bg-sage-100 px-3 py-1.5 text-xs font-medium text-sage-500 transition-colors hover:bg-sage-200 disabled:opacity-60"
                >
                  {pendingId === r.id ? <Loader2 size={12} className="animate-spin" aria-hidden /> : <Check size={12} aria-hidden />}
                  Publish
                </button>
                {r.status !== "flagged" && (
                  <button
                    onClick={() => setStatus(r.id, "flagged", `Review by ${r.author} flagged for follow-up.`)}
                    disabled={pendingId === r.id}
                    className="flex items-center gap-1.5 rounded-md bg-blush-100 px-3 py-1.5 text-xs font-medium text-error transition-colors hover:bg-blush-200 disabled:opacity-60"
                  >
                    <Flag size={12} aria-hidden /> Flag
                  </button>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
