import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { img } from "@/data/images";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Begin your journey — request a consultation with the Maison Éternel concierge team.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's Begin"
        eyebrow="The First Conversation"
        subtitle="Tell us a little about the day you're dreaming of. We'll take it from there."
        image={img("wedding", 6, 2000)}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <ConsultationForm />
    </>
  );
}
