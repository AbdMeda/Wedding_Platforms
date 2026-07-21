"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Gem, Star, CircleDollarSign, ChevronDown } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { img } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { BookingModal } from "@/components/ui/BookingModal";

const HEADLINE_LINES = ["Craft Moments That", "Echo Through", "Eternity"];

const TRUST_BADGES = [
  { icon: Gem, label: "62 Premium Venues" },
  { icon: Star, label: "184 Verified Vendors" },
  { icon: CircleDollarSign, label: "2,400+ Celebrations" },
];

/** 24 deterministic gold particles (SSR-safe — no Math.random at render). */
const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 41) % 97 + 1.5}%`,
  top: `${(i * 61) % 88 + 6}%`,
  size: 2 + ((i * 7) % 4),
  duration: 4 + ((i * 13) % 50) / 10,
  delay: ((i * 17) % 30) / 10,
  opacity: 0.15 + ((i * 11) % 25) / 100,
}));

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Phase 1–4: atmosphere assembles
      tl.fromTo(".hero-overlay", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
        .fromTo(".hero-shape-1", { opacity: 0, x: -80 }, { opacity: 0.6, x: 0, duration: 0.6 }, 0.2)
        .fromTo(".hero-shape-2", { opacity: 0, x: 80 }, { opacity: 0.4, x: 0, duration: 0.6 }, 0.4)
        .fromTo(".hero-bg", { scale: 1.08 }, { scale: 1, duration: 0.9, ease: "power2.out" }, 0.4)
        .fromTo(".hero-frame", { opacity: 0, y: 40, rotate: 2 }, { opacity: 1, y: 0, rotate: 0, duration: 0.9 }, 0.5)
        .fromTo(".hero-portrait", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8 }, 0.7)
        // Phase 5: eyebrow line + label
        .fromTo(".hero-line", { scaleX: 0 }, { scaleX: 1, duration: 0.6, transformOrigin: "left center" }, 0.8)
        .fromTo(".hero-eyebrow", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6 }, 0.9)
        // Phase 6: headline words cascade
        .fromTo(
          ".hero-word",
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: "power4.out" },
          1.0
        )
        // Phase 7–9: supporting content
        .fromTo(".hero-sub", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 1.5)
        .fromTo(".hero-cta", { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1 }, 1.7)
        .fromTo(".hero-trust", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 2.0)
        .fromTo(".hero-scroll", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 2.2);

      // Phase 10: ambient float — never stops
      gsap.to(".hero-shape-1", { y: -20, x: 10, rotation: 5, duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".hero-shape-2", { y: 15, x: -8, rotation: -3, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1 });
      gsap.utils.toArray<HTMLElement>(".hero-particle").forEach((p, i) => {
        gsap.to(p, {
          y: gsap.utils.random(-28, -12),
          x: gsap.utils.random(-14, 14),
          duration: PARTICLES[i % PARTICLES.length].duration,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: PARTICLES[i % PARTICLES.length].delay,
        });
      });

      // Parallax (desktop feel — scrub tied to Lenis via ScrollTrigger)
      gsap.to(".hero-bg", {
        yPercent: -15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1.5 },
      });
      gsap.to(".hero-frame", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1.5 },
      });

      // Scroll indicator fades once the journey begins
      ScrollTrigger.create({
        start: 100,
        onEnter: () => gsap.to(".hero-scroll", { opacity: 0, duration: 0.4 }),
        onLeaveBack: () => gsap.to(".hero-scroll", { opacity: 1, duration: 0.4 }),
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="hero-section relative flex min-h-screen items-center overflow-hidden bg-gradient-hero"
      aria-label="Welcome"
    >
      {/* Layered image composition */}
      <div className="hero-bg absolute inset-0 will-change-transform">
        <Image
          src={img("ballroom", 0, 2000)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40 blur-[2px]"
        />
      </div>
      <div className="hero-overlay absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(26,23,20,0.4)_0%,rgba(26,23,20,0.75)_100%)]" aria-hidden />

      {/* Middle framed image */}
      <div className="hero-frame absolute right-[8%] top-1/2 hidden aspect-[3/4] w-[26vw] max-w-[420px] -translate-y-1/2 will-change-transform lg:block" aria-hidden>
        <div className="absolute -inset-3 rounded-xl border border-champagne-500/40" />
        <div className="relative h-full w-full overflow-hidden rounded-lg shadow-warm-xl">
          <Image src={img("wedding", 0, 900)} alt="" fill sizes="26vw" className="object-cover" />
        </div>
      </div>
      {/* Foreground portrait */}
      <div className="hero-portrait absolute bottom-[12%] right-[28%] hidden aspect-[4/5] w-[13vw] max-w-[220px] overflow-hidden rounded-lg shadow-warm-xl will-change-transform xl:block" aria-hidden>
        <Image src={img("wedding", 4, 500)} alt="" fill sizes="13vw" className="object-cover" />
        <div className="absolute inset-0 ring-1 ring-inset ring-champagne-400/30" />
      </div>

      {/* Decorative gold arc */}
      <svg
        className="hero-shape-1 absolute -right-24 top-16 h-[420px] w-[420px] text-champagne-500/30 will-change-transform"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
        <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="0.75" />
      </svg>
      {/* Dot grid */}
      <svg className="hero-shape-2 absolute left-10 top-28 h-40 w-40 opacity-[0.08] will-change-transform" viewBox="0 0 120 120" aria-hidden>
        {Array.from({ length: 36 }, (_, i) => (
          <circle key={i} cx={(i % 6) * 22 + 4} cy={Math.floor(i / 6) * 22 + 4} r="1.6" fill="#FDFCF8" />
        ))}
      </svg>

      {/* Gold particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="hero-particle absolute rounded-full bg-champagne-400 will-change-transform"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, opacity: p.opacity, contain: "layout" }}
          aria-hidden
        />
      ))}

      {/* Content */}
      <div className="container-luxe relative z-10 pb-24 pt-36 md:pb-28">
        <p className="flex items-center gap-4">
          <span className="hero-line inline-block h-px w-10 bg-champagne-400" aria-hidden />
          <span className="hero-eyebrow font-body text-xs uppercase tracking-wide2 text-champagne-400">
            Luxury Weddings &amp; Celebrations
          </span>
        </p>

        <h1 className="mt-8 font-display text-[13vw] font-light italic leading-[1.02] text-ivory-50 sm:text-6xl md:text-7xl xl:text-8xl">
          {HEADLINE_LINES.map((line) => (
            <span key={line} className="block overflow-hidden pb-1">
              {line.split(" ").map((word, wi) => (
                <span key={wi} className="hero-word inline-block whitespace-pre will-change-transform">
                  {word}{" "}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="hero-sub mt-8 max-w-xl text-lg font-light leading-relaxed text-ivory-300 md:text-xl">
          Where premier venues, curated vendors, and seamless planning converge into one
          unforgettable luxury experience across the Middle East.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <span className="hero-cta">
            <Button variant="luxury" size="lg" href="/venues" className="w-full sm:w-auto">
              Discover Our Venues
            </Button>
          </span>
          <span className="hero-cta">
            <Button
              variant="secondary"
              size="lg"
              className="w-full !border-ivory-400/40 !text-ivory-200 hover:!border-champagne-400 hover:!bg-ivory-50/5 sm:w-auto"
              onClick={() => setBookingOpen(true)}
            >
              Book a Consultation
            </Button>
          </span>
        </div>

        <ul className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4">
          {TRUST_BADGES.map(({ icon: Icon, label }, i) => (
            <li key={label} className="hero-trust flex items-center gap-2.5 text-sm text-ivory-300">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-champagne-500/40 text-champagne-400">
                <Icon size={14} aria-hidden />
              </span>
              {label}
              {i < TRUST_BADGES.length - 1 && (
                <span className="ml-5 hidden text-[8px] text-champagne-600 sm:inline" aria-hidden>◆</span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 text-center" aria-hidden>
        <p className="text-xs tracking-widest text-ivory-400">SCROLL TO EXPLORE</p>
        <ChevronDown size={18} className="mx-auto mt-2 animate-scroll-bounce text-champagne-400" />
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </section>
  );
}
