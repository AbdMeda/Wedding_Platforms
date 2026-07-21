"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";

type Track = "Preparation" | "Ceremony" | "Reception" | "Transport";

interface Slot {
  id: number;
  time: string;
  title: string;
  track: Track;
}

const TRACK_STYLES: Record<Track, { dot: string; chip: string }> = {
  Preparation: { dot: "bg-sage-500", chip: "bg-sage-100 text-sage-500" },
  Ceremony: { dot: "bg-blush-400", chip: "bg-blush-100 text-blush-400" },
  Reception: { dot: "bg-champagne-500", chip: "bg-champagne-100 text-champagne-700" },
  Transport: { dot: "bg-info", chip: "bg-[#E8EEF2] text-info" },
};

const INITIAL: Slot[] = [
  { id: 1, time: "10:00", title: "Bridal suite — hair & makeup begins", track: "Preparation" },
  { id: 2, time: "14:00", title: "Photographer arrives · detail shots", track: "Preparation" },
  { id: 3, time: "16:30", title: "Guest transport departs hotels", track: "Transport" },
  { id: 4, time: "17:30", title: "Ceremony — vows at golden hour", track: "Ceremony" },
  { id: 5, time: "18:30", title: "Champagne hour on the terrace", track: "Reception" },
  { id: 6, time: "20:00", title: "Grand entrance & first dance", track: "Reception" },
  { id: 7, time: "21:00", title: "Dinner service begins", track: "Reception" },
  { id: 8, time: "23:30", title: "Cake cutting & fireworks", track: "Reception" },
  { id: 9, time: "01:30", title: "Farewell — bridal car departs", track: "Transport" },
];

export function EventTimeline() {
  const [slots, setSlots] = useState<Slot[]>(INITIAL);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ time: "19:00", title: "", track: "Reception" as Track });

  const move = (index: number, dir: -1 | 1) => {
    setSlots((prev) => {
      const next = [...prev];
      const j = index + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });
  };

  const addSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    setSlots((prev) => [...prev, { id: Date.now(), ...draft, title: draft.title.trim() }]);
    setDraft((d) => ({ ...d, title: "" }));
    setAdding(false);
  };

  return (
    <div>
      {/* Legend */}
      <div className="mb-8 flex flex-wrap gap-2">
        {(Object.keys(TRACK_STYLES) as Track[]).map((t) => (
          <span key={t} className={cn("rounded-full px-3 py-1 text-xs font-medium", TRACK_STYLES[t].chip)}>
            {t}
          </span>
        ))}
      </div>

      <ol className="relative ml-3 space-y-1 border-l border-dashed border-champagne-400/50 pl-8">
        <AnimatePresence initial={false}>
          {slots.map((slot, i) => (
            <motion.li
              key={slot.id}
              layout
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="group relative rounded-lg py-3 pr-3 transition-colors hover:bg-ivory-200/60"
            >
              <span
                className={cn(
                  "absolute -left-[38px] top-4 h-3 w-3 rounded-full ring-4 ring-ivory-100",
                  TRACK_STYLES[slot.track].dot
                )}
                aria-hidden
              />
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-baseline gap-4">
                  <span className="shrink-0 font-mono text-sm text-champagne-700 tabular-nums">{slot.time}</span>
                  <p className="truncate text-sm text-charcoal">{slot.title}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                  <button onClick={() => move(i, -1)} aria-label="Move earlier" className="rounded p-1.5 text-muted-stone hover:bg-ivory-300 hover:text-soft-black">
                    <ArrowUp size={13} aria-hidden />
                  </button>
                  <button onClick={() => move(i, 1)} aria-label="Move later" className="rounded p-1.5 text-muted-stone hover:bg-ivory-300 hover:text-soft-black">
                    <ArrowDown size={13} aria-hidden />
                  </button>
                  <button
                    onClick={() => setSlots((prev) => prev.filter((s) => s.id !== slot.id))}
                    aria-label={`Remove ${slot.title}`}
                    className="rounded p-1.5 text-muted-stone hover:bg-ivory-300 hover:text-error"
                  >
                    <Trash2 size={13} aria-hidden />
                  </button>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      <div className="mt-8">
        {adding ? (
          <form onSubmit={addSlot} className="flex flex-wrap items-end gap-3 rounded-xl bg-pearl p-5 shadow-warm-sm">
            <div>
              <label htmlFor="slot-time" className="mb-1.5 block text-sm font-medium tracking-caps text-charcoal">Time</label>
              <Input id="slot-time" type="time" value={draft.time} onChange={(e) => setDraft((d) => ({ ...d, time: e.target.value }))} className="!w-32" />
            </div>
            <div className="min-w-[200px] flex-1">
              <label htmlFor="slot-title" className="mb-1.5 block text-sm font-medium tracking-caps text-charcoal">Moment</label>
              <Input id="slot-title" value={draft.title} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} placeholder="e.g. Oud trio welcomes guests" />
            </div>
            <div>
              <label htmlFor="slot-track" className="mb-1.5 block text-sm font-medium tracking-caps text-charcoal">Track</label>
              <Select id="slot-track" value={draft.track} onChange={(e) => setDraft((d) => ({ ...d, track: e.target.value as Track }))}>
                {Object.keys(TRACK_STYLES).map((t) => <option key={t}>{t}</option>)}
              </Select>
            </div>
            <div className="flex gap-2">
              <Button type="submit" size="md">Add</Button>
              <Button type="button" variant="ghost" size="md" onClick={() => setAdding(false)}>Cancel</Button>
            </div>
          </form>
        ) : (
          <Button variant="secondary" onClick={() => setAdding(true)}>
            <Plus size={15} aria-hidden /> Add a Moment
          </Button>
        )}
      </div>
    </div>
  );
}
