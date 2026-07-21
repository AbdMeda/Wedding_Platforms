"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Wallet, Users, CalendarClock, ListChecks, Timer, PieChart, Armchair,
} from "lucide-react";
import { BudgetPlanner } from "@/components/planning/BudgetPlanner";
import { GuestList } from "@/components/planning/GuestList";
import { EventTimeline } from "@/components/planning/EventTimeline";
import { ChecklistTracker } from "@/components/planning/ChecklistTracker";
import { CountdownTimer } from "@/components/planning/CountdownTimer";
import { RSVPSummary } from "@/components/planning/RSVPSummary";
import { SeatingPreview } from "@/components/planning/SeatingPreview";
import { EASE_SMOOTH } from "@/lib/animations";
import { cn } from "@/lib/utils";

const TOOLS = [
  { id: "budget", label: "Budget Planner", icon: Wallet, blurb: "Allocate every dollar with intention.", component: BudgetPlanner },
  { id: "guests", label: "Guest List", icon: Users, blurb: "Who's coming, who's pending, who sends love.", component: GuestList },
  { id: "timeline", label: "Event Timeline", icon: CalendarClock, blurb: "The day, minute by beautiful minute.", component: EventTimeline },
  { id: "checklist", label: "Checklist", icon: ListChecks, blurb: "From twelve months out to the week of.", component: ChecklistTracker },
  { id: "countdown", label: "Countdown", icon: Timer, blurb: "Every second brings you closer.", component: CountdownTimer },
  { id: "rsvp", label: "RSVP Summary", icon: PieChart, blurb: "Confirmations, meals and tables at a glance.", component: RSVPSummary },
  { id: "seating", label: "Seating Preview", icon: Armchair, blurb: "The room, arranged with care.", component: SeatingPreview },
] as const;

export function PlanningHub() {
  const [active, setActive] = useState<(typeof TOOLS)[number]["id"]>("budget");
  const tool = TOOLS.find((t) => t.id === active)!;
  const ActiveComponent = tool.component;

  return (
    <div className="container-luxe section-padding !pt-12">
      <div className="lg:grid lg:grid-cols-[260px,1fr] lg:gap-12">
        {/* Tool nav */}
        <nav aria-label="Planning tools" className="mb-8 lg:mb-0">
          <ul className="flex gap-2 overflow-x-auto pb-2 no-scrollbar lg:sticky lg:top-28 lg:flex-col lg:overflow-visible lg:pb-0">
            {TOOLS.map((t) => {
              const Icon = t.icon;
              const isActive = active === t.id;
              return (
                <li key={t.id} className="shrink-0">
                  <button
                    onClick={() => setActive(t.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex w-full items-center gap-3 whitespace-nowrap rounded-lg border px-4 py-3 text-left text-sm transition-all duration-normal",
                      isActive
                        ? "border-champagne-400/60 bg-soft-black text-ivory-100 shadow-warm-md"
                        : "border-ivory-300 bg-pearl text-warm-gray hover:border-champagne-400/50 hover:text-soft-black"
                    )}
                  >
                    <Icon size={16} className={isActive ? "text-champagne-400" : "text-champagne-600"} aria-hidden />
                    {t.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Active tool */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.section
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_SMOOTH } }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              aria-label={tool.label}
            >
              <header className="mb-8">
                <h2 className="font-display text-3xl font-medium text-soft-black">{tool.label}</h2>
                <p className="mt-1 font-accent text-base italic text-warm-gray">{tool.blurb}</p>
              </header>
              <ActiveComponent />
            </motion.section>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
