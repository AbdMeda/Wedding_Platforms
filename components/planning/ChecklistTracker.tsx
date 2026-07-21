"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";

interface Item {
  id: string;
  label: string;
  done: boolean;
}

interface Section {
  title: string;
  items: Item[];
}

const INITIAL: Section[] = [
  {
    title: "12+ Months Out",
    items: [
      { id: "a1", label: "Set your budget & guest count", done: true },
      { id: "a2", label: "Shortlist and tour venues", done: true },
      { id: "a3", label: "Reserve your date", done: true },
      { id: "a4", label: "Book photographer & videographer", done: true },
    ],
  },
  {
    title: "6–9 Months",
    items: [
      { id: "b1", label: "Choose your package & menu direction", done: true },
      { id: "b2", label: "Book florist, décor & entertainment", done: false },
      { id: "b3", label: "Order the gown & begin fittings", done: false },
      { id: "b4", label: "Send save-the-dates", done: false },
    ],
  },
  {
    title: "3–6 Months",
    items: [
      { id: "c1", label: "Menu tasting with your chef", done: false },
      { id: "c2", label: "Finalise invitations & website", done: false },
      { id: "c3", label: "Book hair & makeup trials", done: false },
      { id: "c4", label: "Arrange guest accommodation blocks", done: false },
    ],
  },
  {
    title: "1–3 Months",
    items: [
      { id: "d1", label: "Send invitations & track RSVPs", done: false },
      { id: "d2", label: "Confirm timeline with all vendors", done: false },
      { id: "d3", label: "Final gown fitting", done: false },
      { id: "d4", label: "Write your vows", done: false },
    ],
  },
  {
    title: "Week Of",
    items: [
      { id: "e1", label: "Final venue walkthrough", done: false },
      { id: "e2", label: "Confirm transport schedule", done: false },
      { id: "e3", label: "Pack the emergency kit", done: false },
      { id: "e4", label: "Breathe. Everything is handled.", done: false },
    ],
  },
];

function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 18 }, (_, i) => (
        <motion.span
          key={i}
          initial={{ y: -10, x: `${(i * 37) % 100}%`, opacity: 1, rotate: 0 }}
          animate={{ y: 140, opacity: 0, rotate: 220 }}
          transition={{ duration: 1.2 + (i % 5) * 0.15, ease: "easeIn" }}
          className="absolute top-0 h-2 w-1.5 rounded-sm"
          style={{ background: ["#C4A46E", "#E4AEAE", "#7A9E7E", "#D4B483"][i % 4] }}
        />
      ))}
    </div>
  );
}

export function ChecklistTracker() {
  const [sections, setSections] = useState(INITIAL);
  const [celebrating, setCelebrating] = useState<string | null>(null);

  const overall = useMemo(() => {
    const all = sections.flatMap((s) => s.items);
    return Math.round((all.filter((i) => i.done).length / all.length) * 100);
  }, [sections]);

  const toggle = (sectionTitle: string, id: string) => {
    setSections((prev) =>
      prev.map((s) => {
        if (s.title !== sectionTitle) return s;
        const items = s.items.map((i) => (i.id === id ? { ...i, done: !i.done } : i));
        const nowComplete = items.every((i) => i.done) && !s.items.every((i) => i.done);
        if (nowComplete) {
          setCelebrating(sectionTitle);
          window.setTimeout(() => setCelebrating(null), 1600);
        }
        return { ...s, items };
      })
    );
  };

  return (
    <div>
      {/* Overall progress */}
      <div className="mb-10 rounded-xl bg-pearl p-6 shadow-warm-sm">
        <div className="flex items-baseline justify-between">
          <p className="font-body text-sm font-medium tracking-caps text-charcoal">Overall Progress</p>
          <p className="font-display text-3xl font-semibold text-champagne-600 tabular-nums">{overall}%</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-ivory-300">
          <motion.div
            className="h-full rounded-full bg-gradient-gold"
            animate={{ width: `${overall}%` }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {sections.map((section) => {
          const pct = Math.round((section.items.filter((i) => i.done).length / section.items.length) * 100);
          return (
            <div key={section.title} className="relative overflow-hidden rounded-xl bg-pearl p-6 shadow-warm-sm">
              <AnimatePresence>{celebrating === section.title && <Confetti />}</AnimatePresence>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-soft-black">{section.title}</h3>
                {pct === 100 && <PartyPopper size={17} className="text-champagne-600" aria-label="Section complete" />}
              </div>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-ivory-300">
                <motion.div
                  className="h-full rounded-full bg-champagne-500"
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <ul className="mt-5 space-y-3">
                {section.items.map((item) => (
                  <li key={item.id}>
                    <label className="flex cursor-pointer items-start gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={item.done}
                        onChange={() => toggle(section.title, item.id)}
                        className="mt-0.5 h-4 w-4 rounded border-ivory-400 accent-champagne-500"
                      />
                      <span className={cn("transition-colors", item.done ? "text-muted-stone line-through" : "text-charcoal")}>
                        {item.label}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
