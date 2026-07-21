"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { featuredTestimonials } from "@/data/testimonials";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RatingStars } from "@/components/ui/RatingStars";
import type { Testimonial } from "@/types/content";

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="glass-light relative flex h-full w-[min(420px,85vw)] shrink-0 flex-col rounded-xl p-8 shadow-warm">
      <span className="pointer-events-none absolute -top-2 left-6 font-display text-8xl italic leading-none text-champagne-500/20" aria-hidden>
        &ldquo;
      </span>
      <blockquote className="relative mt-6 flex-1">
        <p className="font-accent text-base italic leading-relaxed text-charcoal">{t.quote}</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-ivory-400/50 pt-5">
        <Image
          src={t.avatar}
          alt=""
          width={56}
          height={56}
          className="h-14 w-14 rounded-full object-cover ring-2 ring-champagne-400/40"
        />
        <div>
          <p className="font-accent text-lg italic text-soft-black">{t.coupleNames}</p>
          <p className="text-xs text-warm-gray">
            {t.weddingStyle} · {t.location} · {t.date}
          </p>
          <RatingStars rating={t.rating} size={11} showValue={false} className="mt-1" />
        </div>
      </figcaption>
    </figure>
  );
}

/** Pinned horizontal scroll on desktop; natural swipe strip on touch. */
export function TestimonialsSection() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const stripEl = strip.current!;
      const scrollWidth = () => stripEl.scrollWidth - window.innerWidth + 160;
      const tween = gsap.to(stripEl, {
        x: () => -scrollWidth(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${scrollWidth()}`,
          invalidateOnRefresh: true,
        },
      });
      return () => tween.scrollTrigger?.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-champagne-100 py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center"
      aria-label="Testimonials"
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="container-luxe relative">
        <SectionHeader
          eyebrow="Love Letters"
          title="Celebrations, In Their Own Words"
          align="left"
          className="!mb-10"
        />
      </div>
      <div
        ref={strip}
        className="relative flex gap-6 overflow-x-auto px-4 pb-4 no-scrollbar sm:px-6 lg:overflow-visible lg:px-20"
      >
        {featuredTestimonials.map((t) => (
          <TestimonialCard key={t.id} t={t} />
        ))}
      </div>
      <p className="container-luxe relative mt-6 hidden text-xs tracking-caps text-warm-gray lg:block" aria-hidden>
        Keep scrolling — the stories continue →
      </p>
    </section>
  );
}
