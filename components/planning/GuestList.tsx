"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import { StatusPill } from "@/components/ui/StatusPill";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/FormField";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

type RSVP = "attending" | "pending" | "declined";

interface Guest {
  id: number;
  name: string;
  relation: string;
  rsvp: RSVP;
}

const INITIAL: Guest[] = [
  { id: 1, name: "Mona Al Rashid", relation: "Family — Bride", rsvp: "attending" },
  { id: 2, name: "Hassan Al Rashid", relation: "Family — Bride", rsvp: "attending" },
  { id: 3, name: "Sophie Laurent", relation: "Friend — Bride", rsvp: "pending" },
  { id: 4, name: "Tariq Mansour", relation: "Family — Groom", rsvp: "attending" },
  { id: 5, name: "Aisha Mansour", relation: "Family — Groom", rsvp: "attending" },
  { id: 6, name: "James Whitfield", relation: "Colleague", rsvp: "declined" },
  { id: 7, name: "Nadia Karim", relation: "Friend — Groom", rsvp: "pending" },
  { id: 8, name: "Omar Haddad", relation: "Friend — Groom", rsvp: "attending" },
];

const RSVP_STATUS: Record<RSVP, string> = {
  attending: "confirmed",
  pending: "pending",
  declined: "cancelled",
};

export function GuestList() {
  const [guests, setGuests] = useState<Guest[]>(INITIAL);
  const [filter, setFilter] = useState<"all" | RSVP>("all");
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("Friend — Bride");

  const counts = useMemo(
    () => ({
      attending: guests.filter((g) => g.rsvp === "attending").length,
      pending: guests.filter((g) => g.rsvp === "pending").length,
      declined: guests.filter((g) => g.rsvp === "declined").length,
    }),
    [guests]
  );

  const visible = filter === "all" ? guests : guests.filter((g) => g.rsvp === filter);

  const addGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setGuests((prev) => [{ id: Date.now(), name: name.trim(), relation, rsvp: "pending" }, ...prev]);
    setName("");
  };

  const cycleRsvp = (id: number) => {
    const order: RSVP[] = ["pending", "attending", "declined"];
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...g, rsvp: order[(order.indexOf(g.rsvp) + 1) % 3] } : g))
    );
  };

  return (
    <div>
      {/* Stats */}
      <div className="mb-8 grid grid-cols-3 gap-4">
        {(
          [
            { key: "attending", label: "Confirmed", tone: "text-success" },
            { key: "pending", label: "Pending", tone: "text-warning" },
            { key: "declined", label: "Declined", tone: "text-error" },
          ] as const
        ).map((s) => (
          <div key={s.key} className="rounded-xl bg-pearl p-5 text-center shadow-warm-sm">
            <p className={cn("font-display text-4xl font-semibold tabular-nums", s.tone)}>
              <AnimatedCounter value={counts[s.key]} duration={600} />
            </p>
            <p className="mt-1 text-xs tracking-caps text-warm-gray">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Add + filter */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <form onSubmit={addGuest} className="flex flex-1 flex-wrap items-end gap-3">
          <div className="min-w-[180px] flex-1">
            <label htmlFor="guest-name" className="mb-1.5 block text-sm font-medium tracking-caps text-charcoal">
              Guest Name
            </label>
            <Input id="guest-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
          </div>
          <div className="min-w-[160px]">
            <label htmlFor="guest-relation" className="mb-1.5 block text-sm font-medium tracking-caps text-charcoal">
              Relation
            </label>
            <Select id="guest-relation" value={relation} onChange={(e) => setRelation(e.target.value)}>
              <option>Family — Bride</option>
              <option>Family — Groom</option>
              <option>Friend — Bride</option>
              <option>Friend — Groom</option>
              <option>Colleague</option>
              <option>VIP</option>
            </Select>
          </div>
          <Button type="submit" size="md">
            <Plus size={15} aria-hidden /> Add
          </Button>
        </form>

        <div className="flex gap-2" role="tablist" aria-label="Filter guests">
          {(["all", "attending", "pending", "declined"] as const).map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs capitalize transition-all",
                filter === f
                  ? "border-champagne-500 bg-champagne-500 text-ivory-50"
                  : "border-ivory-400 text-warm-gray hover:border-champagne-400"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl bg-pearl shadow-warm-sm">
        <ul>
          <AnimatePresence initial={false}>
            {visible.map((g) => (
              <motion.li
                key={g.id}
                layout
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                className="flex items-center justify-between gap-4 border-b border-ivory-200 px-5 py-3.5 last:border-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-soft-black">{g.name}</p>
                  <p className="text-xs text-muted-stone">{g.relation}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => cycleRsvp(g.id)} aria-label={`Change RSVP for ${g.name}`}>
                    <StatusPill status={RSVP_STATUS[g.rsvp]} label={g.rsvp} />
                  </button>
                  <button
                    onClick={() => setGuests((prev) => prev.filter((x) => x.id !== g.id))}
                    aria-label={`Remove ${g.name}`}
                    className="text-muted-stone transition-colors hover:text-error"
                  >
                    <Trash2 size={15} aria-hidden />
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {visible.length === 0 && (
          <p className="p-8 text-center text-sm text-warm-gray">No guests in this view yet.</p>
        )}
      </div>
      <p className="mt-3 text-xs text-muted-stone">Tip: click a status pill to cycle RSVP.</p>
    </div>
  );
}
