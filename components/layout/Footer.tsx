"use client";

import { useState } from "react";
import Link from "next/link";
import { Instagram, Facebook, Linkedin, MessageCircle, ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { VENUE_CATEGORIES } from "@/data/venues";
import { VENDOR_CATEGORY_LABELS } from "@/types/vendor";
import { useToast } from "@/components/ui/Toaster";
import { GoldDivider } from "@/components/ui/GoldDivider";

export function Footer() {
  const toast = useToast();
  const [email, setEmail] = useState("");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast("error", "Please enter a valid email address.");
      return;
    }
    toast("success", "Welcome to the Maison. Inspiration is on its way.");
    setEmail("");
  };

  return (
    <footer className="relative border-t border-ivory-400/50 bg-ivory-200">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden />
      <div className="container-luxe relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-display text-2xl font-semibold tracking-caps text-soft-black">
              MAISON <span className="text-[9px] text-champagne-500 align-middle">◆</span>
            </p>
            <p className="font-body text-xs font-light tracking-wide3 text-charcoal">ÉTERNEL</p>
            <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-warm-gray">
              The Middle East&apos;s curated house for luxury weddings — premier venues, verified
              artisans, and concierge planning under one roof.
            </p>
            <p className="mt-4 font-script text-2xl text-champagne-600">{BRAND.est}</p>
            <div className="mt-4 flex gap-4 text-warm-gray">
              <a href="https://instagram.com" aria-label="Instagram" className="transition-colors hover:text-champagne-600"><Instagram size={18} aria-hidden /></a>
              <a href="https://facebook.com" aria-label="Facebook" className="transition-colors hover:text-champagne-600"><Facebook size={18} aria-hidden /></a>
              <a href="https://pinterest.com" aria-label="Pinterest" className="transition-colors hover:text-champagne-600">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.3 9.3-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.5 1.9 1.9 0 3.3-2 3.3-4.8 0-2.5-1.8-4.3-4.4-4.3-3 0-4.7 2.2-4.7 4.5 0 .9.3 1.9.8 2.4.1.1.1.2.1.3l-.3 1.1c0 .2-.2.2-.4.1-1.3-.6-2.1-2.5-2.1-4C5.2 8 7.7 5 12.4 5c3.8 0 6.7 2.7 6.7 6.3 0 3.8-2.4 6.8-5.7 6.8-1.1 0-2.2-.6-2.5-1.3l-.7 2.6c-.2.9-.9 2.1-1.3 2.8.9.3 1.9.4 3 .4 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" className="transition-colors hover:text-champagne-600"><Linkedin size={18} aria-hidden /></a>
              <a href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, "")}`} aria-label="WhatsApp" className="transition-colors hover:text-champagne-600"><MessageCircle size={18} aria-hidden /></a>
            </div>
          </div>

          {/* Venues */}
          <nav aria-label="Venues">
            <p className="eyebrow mb-5">Venues</p>
            <ul className="space-y-2.5">
              {VENUE_CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.value}>
                  <Link href={`/venues?category=${c.value}`} className="text-sm text-warm-gray transition-colors hover:text-champagne-700">
                    {c.label} Venues
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <p className="eyebrow mb-5">Services</p>
            <ul className="space-y-2.5">
              {(["photography", "catering", "decoration", "music", "flowers", "planning"] as const).map((c) => (
                <li key={c}>
                  <Link href={`/vendors?category=${c}`} className="text-sm text-warm-gray transition-colors hover:text-champagne-700">
                    {VENDOR_CATEGORY_LABELS[c]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <p className="eyebrow mb-5">Company</p>
            <ul className="space-y-2.5">
              {[
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Packages", href: "/packages" },
                { label: "Planning Tools", href: "/planning" },
                { label: "Careers", href: "/about" },
                { label: "Press", href: "/about" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-warm-gray transition-colors hover:text-champagne-700">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter */}
          <div>
            <p className="eyebrow mb-5">Stay Inspired</p>
            <p className="text-sm font-light text-warm-gray">
              A monthly letter of venues, palettes and real celebrations. No noise, only beauty.
            </p>
            <form onSubmit={subscribe} className="mt-4 flex gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full min-w-0 rounded-lg border-[1.5px] border-ivory-400 bg-ivory-100 px-4 py-2.5 text-sm placeholder:text-muted-stone focus:border-champagne-400 focus:outline-none focus:ring-2 focus:ring-champagne-400/20"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-champagne-500 text-ivory-50 shadow-gold transition-all hover:bg-champagne-600 hover:shadow-gold-lg"
              >
                <ArrowRight size={16} aria-hidden />
              </button>
            </form>
          </div>
        </div>

        <GoldDivider className="mt-16" />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-muted-stone md:flex-row">
          <p>© 2026 {BRAND.name} · All rights reserved</p>
          <div className="flex gap-6">
            <Link href="/about" className="transition-colors hover:text-champagne-700">Privacy Policy</Link>
            <Link href="/about" className="transition-colors hover:text-champagne-700">Terms</Link>
            <Link href="/about" className="transition-colors hover:text-champagne-700">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
