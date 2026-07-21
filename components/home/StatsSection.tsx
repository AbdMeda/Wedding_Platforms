"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionReveal } from "@/components/ui/SectionReveal";

const STATS = [
  { value: 2400, suffix: "+", label: "Celebrations Curated" },
  { value: 98.4, suffix: "%", decimals: 1, label: "Client Satisfaction" },
  { value: 62, suffix: "", label: "Premium Venues" },
  { value: 2.8, prefix: "$", suffix: "M+", decimals: 1, label: "Events Managed Monthly" },
];

export function StatsSection() {
  return (
    <section className="gold-grid relative bg-soft-black py-20 md:py-28" aria-label="Our numbers">
      <div className="absolute inset-x-0 top-0 mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-champagne-500/60 to-transparent" aria-hidden />
      <div className="container-luxe">
        <SectionReveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <dd className="font-display text-5xl font-bold text-champagne-400 md:text-6xl">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </dd>
                <dt className="mt-3 font-body text-sm font-light tracking-caps text-ivory-300">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </SectionReveal>
      </div>
    </section>
  );
}
