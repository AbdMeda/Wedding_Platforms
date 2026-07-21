import type { Metadata } from "next";
import Image from "next/image";
import { img } from "@/data/images";
import { team, pressQuotes, partnerNames } from "@/data/team";
import { PageHero } from "@/components/ui/PageHero";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Maison Éternel — the house built on one belief: a celebration should be lived, not managed.",
};

const NUMBERS = [
  { value: 2400, suffix: "+", label: "Celebrations" },
  { value: 6, suffix: "", label: "Countries" },
  { value: 246, suffix: "", label: "Curated Partners" },
  { value: 11, suffix: "%", label: "Venue Acceptance Rate" },
];

const HOW = [
  {
    title: "Curation",
    copy: "We say no beautifully and often. Every venue is walked, every chef tasted, every photographer's full gallery reviewed — not their highlight reel. What remains is a collection we would book for our own families.",
  },
  {
    title: "Planning",
    copy: "One concierge holds your whole celebration — budget, vendors, timeline, traditions. You make the decisions that matter and delegate the two hundred that don't.",
  },
  {
    title: "Celebration",
    copy: "On the day, our production team runs the room from a quiet corner. Courses land on time, music swells on cue, and you experience your wedding the way your guests do: completely.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Our Story"
        eyebrow="Maison Éternel"
        subtitle="A house built on one belief: a celebration should be lived, not managed."
        image={img("wedding", 3, 2000)}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Mission pull quote */}
      <section className="section-padding bg-ivory-100">
        <SectionReveal className="container-luxe text-center">
          <GoldDivider />
          <blockquote className="mx-auto mt-10 max-w-4xl">
            <p className="font-accent text-3xl font-normal italic leading-snug text-charcoal text-balance md:text-4xl">
              &ldquo;We founded Maison Éternel because the most important day of a family&apos;s
              life deserved better than a folder of quotes and a prayer. It deserved a house.&rdquo;
            </p>
          </blockquote>
          <p className="mt-8 font-body text-sm tracking-caps text-warm-gray">
            CAMILLE DEVEREAUX · FOUNDER
          </p>
        </SectionReveal>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-ivory-200">
        <div className="container-luxe">
          <SectionHeader eyebrow="The Philosophy" title="Luxury Is Attention" align="left" />
          <div className="grid gap-10 md:grid-cols-2">
            <SectionReveal>
              <p className="max-w-prose text-base font-light leading-relaxed text-warm-gray">
                Anyone can rent a ballroom. What cannot be rented is the certainty that every
                detail — the temperature of the room, the timing of the toast, the name of your
                grandmother&apos;s favourite flower — has been considered by someone who cares
                about your evening as much as you do. That certainty is what we sell, and it is
                the only thing we sell.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.15}>
              <p className="max-w-prose text-base font-light leading-relaxed text-warm-gray">
                We built the Maison across six countries and two hundred partners, but our unit
                of work has never changed: one couple, one date, one room full of people they
                love. Every tool on this platform — every venue page, every checklist — exists
                to protect the only thing that matters about a wedding: being present at it.
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="gold-grid bg-soft-black py-20" aria-label="By the numbers">
        <div className="container-luxe">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {NUMBERS.map((n) => (
              <div key={n.label} className="text-center">
                <dd className="font-display text-5xl font-bold text-champagne-400">
                  <AnimatedCounter value={n.value} suffix={n.suffix} />
                </dd>
                <dt className="mt-2 text-sm font-light tracking-caps text-ivory-300">{n.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How we work */}
      <section className="section-padding bg-ivory-100">
        <div className="container-luxe">
          <SectionHeader eyebrow="How We Work" title="Three Acts, One Standard" />
          <div className="grid gap-8 md:grid-cols-3">
            {HOW.map((h, i) => (
              <SectionReveal key={h.title} delay={i * 0.12}>
                <article className="h-full rounded-xl bg-pearl p-8 shadow-warm-sm">
                  <p className="font-accent text-sm italic text-champagne-600">Act {i + 1}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-soft-black">{h.title}</h3>
                  <p className="mt-4 text-sm font-light leading-relaxed text-warm-gray">{h.copy}</p>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-ivory-200">
        <div className="container-luxe">
          <SectionHeader
            eyebrow="The House"
            title="The People Behind the Curtain"
            subtitle="Producers, designers and hosts — the team your guests never see and your evening cannot run without."
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => (
              <SectionReveal key={member.id} delay={i * 0.08}>
                <article className="group h-full rounded-xl bg-pearl p-6 text-center shadow-warm-sm transition-shadow hover:shadow-warm-md">
                  <span className="relative mx-auto block h-28 w-28 overflow-hidden rounded-full ring-2 ring-champagne-400/40">
                    <Image src={member.photo} alt={member.name} fill sizes="112px" className="object-cover" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-soft-black">{member.name}</h3>
                  <p className="text-xs tracking-caps text-champagne-600">{member.title}</p>
                  <p className="mt-3 text-sm font-light leading-relaxed text-warm-gray">{member.bio}</p>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners + press */}
      <section className="section-padding bg-ivory-100">
        <div className="container-luxe">
          <SectionHeader eyebrow="In Good Company" title="Partners & Press" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {partnerNames.map((name) => (
              <div
                key={name}
                className="flex h-20 items-center justify-center rounded-lg border border-ivory-300 bg-pearl px-4 text-center font-display text-base italic text-muted-stone transition-colors hover:border-champagne-400/60 hover:text-champagne-700"
              >
                {name}
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {pressQuotes.map((q) => (
              <SectionReveal key={q.outlet}>
                <figure className="rounded-xl border-l-2 border-champagne-500 bg-pearl p-6 shadow-warm-xs">
                  <blockquote>
                    <p className="font-accent text-lg italic text-charcoal">&ldquo;{q.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-3 text-xs tracking-wide2 text-warm-gray">
                    {q.outlet.toUpperCase()}
                  </figcaption>
                </figure>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
