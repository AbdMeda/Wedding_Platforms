"use client";

import { useState } from "react";
import { Panel } from "@/components/admin/ChartPanel";
import { FieldWrapper, Input, Select } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toaster";
import { useMockAction } from "@/hooks/useMockAction";
import { BRAND } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NOTIF_PREFS = [
  { id: "n-bookings", label: "New booking requests", desc: "Instant email + dashboard alert", default: true },
  { id: "n-leads", label: "High-value leads", desc: "Enquiries above $50K budget", default: true },
  { id: "n-reviews", label: "Reviews awaiting moderation", desc: "Daily digest at 9:00", default: true },
  { id: "n-payments", label: "Payment events", desc: "Deposits, settlements and refunds", default: false },
  { id: "n-digest", label: "Weekly performance digest", desc: "Sunday morning summary", default: true },
];

export default function AdminSettingsPage() {
  const toast = useToast();
  const { pendingId, run } = useMockAction(800);
  const [prefs, setPrefs] = useState<Record<string, boolean>>(
    Object.fromEntries(NOTIF_PREFS.map((p) => [p.id, p.default]))
  );

  const save = (what: string) => {
    run(what, () => toast("success", `${what} saved ✓`));
  };

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Panel title="Organisation" subtitle="How the Maison presents itself">
        <div className="space-y-4">
          <FieldWrapper label="Brand Name" htmlFor="s-name">
            <Input id="s-name" defaultValue={BRAND.name} />
          </FieldWrapper>
          <FieldWrapper label="Concierge Email" htmlFor="s-email">
            <Input id="s-email" type="email" defaultValue={BRAND.email} />
          </FieldWrapper>
          <FieldWrapper label="Concierge Phone" htmlFor="s-phone">
            <Input id="s-phone" defaultValue={BRAND.phone} />
          </FieldWrapper>
          <div className="grid grid-cols-2 gap-4">
            <FieldWrapper label="Default Currency" htmlFor="s-currency">
              <Select id="s-currency" defaultValue="USD">
                {["USD", "AED", "SAR", "QAR", "KWD", "OMR", "BHD"].map((c) => <option key={c}>{c}</option>)}
              </Select>
            </FieldWrapper>
            <FieldWrapper label="Timezone" htmlFor="s-tz">
              <Select id="s-tz" defaultValue="GST (UTC+4)">
                {["GST (UTC+4)", "AST (UTC+3)", "UTC"].map((t) => <option key={t}>{t}</option>)}
              </Select>
            </FieldWrapper>
          </div>
          <Button onClick={() => save("Organisation settings")} disabled={pendingId === "Organisation settings"}>
            {pendingId === "Organisation settings" ? "Saving…" : "Save Changes"}
          </Button>
        </div>
      </Panel>

      <div className="space-y-6">
        <Panel title="Notifications" subtitle="What reaches your inbox">
          <ul className="space-y-4">
            {NOTIF_PREFS.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-soft-black">{p.label}</p>
                  <p className="text-xs text-muted-stone">{p.desc}</p>
                </div>
                <button
                  role="switch"
                  aria-checked={prefs[p.id]}
                  aria-label={p.label}
                  onClick={() => setPrefs((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                  className={cn(
                    "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-normal",
                    prefs[p.id] ? "bg-champagne-500" : "bg-ivory-400"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-5 w-5 rounded-full bg-ivory-50 shadow-warm-sm transition-all duration-normal",
                      prefs[p.id] ? "left-[22px]" : "left-0.5"
                    )}
                  />
                </button>
              </li>
            ))}
          </ul>
          <Button className="mt-6" variant="secondary" onClick={() => save("Notification preferences")} disabled={pendingId === "Notification preferences"}>
            {pendingId === "Notification preferences" ? "Saving…" : "Save Preferences"}
          </Button>
        </Panel>

        <Panel title="Booking Policy" subtitle="Defaults applied to new reservations">
          <div className="grid grid-cols-2 gap-4">
            <FieldWrapper label="Reservation Deposit" htmlFor="s-deposit">
              <Select id="s-deposit" defaultValue="25%">
                {["15%", "20%", "25%", "30%", "50%"].map((d) => <option key={d}>{d}</option>)}
              </Select>
            </FieldWrapper>
            <FieldWrapper label="Final Balance Due" htmlFor="s-balance">
              <Select id="s-balance" defaultValue="14 days before">
                {["7 days before", "14 days before", "30 days before"].map((d) => <option key={d}>{d}</option>)}
              </Select>
            </FieldWrapper>
            <FieldWrapper label="Courtesy Hold" htmlFor="s-hold">
              <Select id="s-hold" defaultValue="14 days">
                {["7 days", "14 days", "21 days"].map((d) => <option key={d}>{d}</option>)}
              </Select>
            </FieldWrapper>
            <FieldWrapper label="Auto-decline After" htmlFor="s-decline">
              <Select id="s-decline" defaultValue="Never">
                {["Never", "30 days", "60 days"].map((d) => <option key={d}>{d}</option>)}
              </Select>
            </FieldWrapper>
          </div>
          <Button className="mt-5" variant="secondary" onClick={() => save("Booking policy")} disabled={pendingId === "Booking policy"}>
            {pendingId === "Booking policy" ? "Saving…" : "Save Policy"}
          </Button>
        </Panel>
      </div>
    </div>
  );
}
