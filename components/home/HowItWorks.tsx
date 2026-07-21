"use client";

import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { staggerContainer, staggerItem } from "@/lib/animations";

const PHASES = [
  {
    step: "I",
    title: "Discover",
    copy: "Browse a collection of venues and artisans curated the hard way — in person, one by one.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" className="h-12 w-12" aria-hidden>
        <circle cx="21" cy="21" r="12" />
        <path d="M30 30l9 9M21 15v12M15 21h12" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    step: "II",
    title: "Design",
    copy: "Your concierge translates your story into palettes, menus and moments — every detail sketched before it's built.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" className="h-12 w-12" aria-hidden>
        <path d="M10 38l3-10L33 8a4 4 0 016 6L19 34l-9 4z" strokeLinejoin="round" />
        <path d="M28 13l7 7" />
      </svg>
    ),
  },
  {
    step: "III",
    title: "Confirm",
    copy: "One transparent proposal, one signature, one date held in gold. No surprises between here and the aisle.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" className="h-12 w-12" aria-hidden>
        <rect x="9" y="12" width="30" height="28" rx="3" />
        <path d="M9 20h30M17 8v8M31 8v8" strokeLinecap="round" />
        <path d="M18 30l4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    step: "IV",
    title: "Celebrate",
    copy: "Arrive as guests of your own celebration. Our team runs the evening; you simply live it.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" className="h-12 w-12" aria-hidden>
        <path d="M24 6l3.5 7 7.5 1-5.5 5.5L31 27l-7-3.5L17 27l1.5-7.5L13 14l7.5-1L24 6z" strokeLinejoin="round" />
        <path d="M10 36c4-3 8-3 12 0s8 3 12 0" strokeLinecap="round" />
        <path d="M8 42c4-3 10-3 16 0s12 3 16 0" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  // Animated dot traversal along the dashed connector
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".journey-dot",
        { left: "0%" },
        {
          left: "100%",
          duration: 6,
          repeat: -1,
          ease: "power1.inOut",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="section-padding bg-ivory-200">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="The Maison Method"
          title="From First Glance to Final Dance"
          subtitle="Four movements, one seamless composition — this is how a Maison Éternel celebration comes to life."
        />

        <div className="relative">
          {/* Dashed gold connector (desktop) */}
          <div className="absolute left-[12%] right-[12%] top-10 hidden lg:block" aria-hidden>
            <div className="h-px w-full border-t border-dashed border-champagne-400/60" />
            <span className="journey-dot absolute -top-[3px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-champagne-500 shadow-gold" />
          </div>

          <motion.ol
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PHASES.map((phase) => (
              <motion.li key={phase.title} variants={staggerItem} className="relative text-center lg:px-4">
                <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-champagne-400/50 bg-ivory-100 text-champagne-600 shadow-warm-sm">
                  {phase.icon}
                </div>
                <p className="mt-5 font-accent text-sm italic text-champagne-600">Phase {phase.step}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-soft-black">{phase.title}</h3>
                <p className="mx-auto mt-3 max-w-[38ch] text-sm font-light leading-relaxed text-warm-gray">
                  {phase.copy}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
