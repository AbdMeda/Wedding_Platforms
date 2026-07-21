import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PlanningHub } from "@/components/planning/PlanningHub";
import { img } from "@/data/images";

export const metadata: Metadata = {
  title: "Planning Tools",
  description:
    "Budget planner, guest list, timeline, checklist, countdown and RSVP dashboard — your wedding concierge toolkit.",
};

export default function PlanningPage() {
  return (
    <>
      <PageHero
        title="Planning Atelier"
        eyebrow="Your Concierge Toolkit"
        subtitle="Six instruments, one calm mind. Everything your celebration needs to stay beautifully on course."
        image={img("details", 0, 2000)}
        crumbs={[{ label: "Home", href: "/" }, { label: "Planning" }]}
      />
      <PlanningHub />
    </>
  );
}
