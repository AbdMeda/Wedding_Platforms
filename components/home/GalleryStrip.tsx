"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { galleryItems } from "@/data/gallery";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const HEIGHTS = ["h-72", "h-96", "h-64", "h-80", "h-72", "h-96", "h-64", "h-80"];

export function GalleryStrip() {
  const root = useRef<HTMLElement>(null);
  const items = galleryItems.filter((g) => g.category === "ceremonies" || g.category === "receptions").slice(0, 8);

  // Clip-path wipe reveal on scroll entry
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".strip-img",
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 1.0,
          ease: "power4.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        }
      );
      gsap.fromTo(
        ".strip-img img",
        { scale: 1.15 },
        {
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="section-padding bg-ivory-100">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Real Celebrations"
          title="Moments Worth a Thousand Toasts"
          align="left"
        />
      </div>
      <div className="flex gap-4 overflow-x-auto px-4 pb-6 no-scrollbar sm:px-6 lg:px-8">
        {items.map((item, i) => (
          <Link
            key={item.id}
            href="/gallery"
            className={cn(
              "strip-img group relative w-64 shrink-0 overflow-hidden rounded-lg md:w-72",
              HEIGHTS[i % HEIGHTS.length],
              i % 2 === 1 && "mt-8"
            )}
            data-cursor="view"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="288px"
              className="object-cover transition-transform duration-cinematic ease-luxury group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-overlay opacity-0 transition-opacity duration-slow group-hover:opacity-100" aria-hidden />
            <span className="absolute bottom-4 left-4 right-4 translate-y-3 font-display text-lg italic text-ivory-50 opacity-0 transition-all duration-slow group-hover:translate-y-0 group-hover:opacity-100">
              {item.title}
            </span>
          </Link>
        ))}
      </div>
      <div className="container-luxe mt-8 text-center">
        <Link
          href="/gallery"
          className="group inline-flex items-center gap-2 font-body text-sm font-medium uppercase tracking-caps text-champagne-700 transition-colors hover:text-champagne-800"
        >
          Browse All Inspiration
          <ArrowRight size={15} className="transition-transform duration-normal group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
