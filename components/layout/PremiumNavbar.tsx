"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Instagram, Facebook, Linkedin, Phone, Mail, ArrowRight } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { VENUE_CATEGORIES, featuredVenues } from "@/data/venues";
import { useScrolledPast } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";
import { EASE_SMOOTH } from "@/lib/animations";
import { Button } from "@/components/ui/Button";
import { BookingModal } from "@/components/ui/BookingModal";

function Wordmark({ condensed = false }: { condensed?: boolean }) {
  return (
    <Link href="/" className="group flex flex-col items-start leading-none" aria-label="Maison Éternel — home">
      <span className="flex items-baseline gap-1.5">
        <span className="font-display text-xl font-semibold tracking-[0.08em] text-soft-black md:text-2xl">
          MAISON
        </span>
        <span className="text-[8px] text-champagne-500 transition-transform duration-slow group-hover:rotate-45" aria-hidden>
          ◆
        </span>
        {condensed && (
          <span className="font-body text-xl font-light tracking-wide3 text-charcoal md:text-2xl">É</span>
        )}
      </span>
      {!condensed && (
        <span className="mt-0.5 font-body text-[10px] font-light tracking-wide3 text-charcoal md:text-xs">
          ÉTERNEL
        </span>
      )}
    </Link>
  );
}

export function PremiumNavbar() {
  const pathname = usePathname();
  const scrolled = useScrolledPast(80);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const featured = featuredVenues[0];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[130] rounded bg-champagne-500 px-4 py-2 text-ivory-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-slow ease-smooth",
          scrolled ? "glass-navbar shadow-warm-sm" : "bg-transparent"
        )}
      >
        <nav className="container-luxe flex h-16 items-center justify-between md:h-20" aria-label="Main">
          <Wordmark />

          {/* Desktop nav */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname?.startsWith(link.href + "/");
              const isVenues = link.label === "Venues";
              return (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => isVenues && setMegaOpen(true)}
                  onMouseLeave={() => isVenues && setMegaOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "relative py-2 font-body text-sm tracking-caps transition-colors duration-normal",
                      active ? "text-champagne-600" : "text-charcoal hover:text-champagne-600"
                    )}
                  >
                    {link.label}
                    {active && (
                      <span
                        className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-champagne-500"
                        aria-hidden
                      />
                    )}
                  </Link>

                  {/* Venues mega menu */}
                  {isVenues && (
                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_SMOOTH } }}
                          exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
                          className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4"
                        >
                          <div className="glass-light grid grid-cols-[1fr,220px] gap-6 rounded-xl p-6 shadow-warm-xl">
                            <div>
                              <p className="eyebrow mb-4">Browse by style</p>
                              <ul className="grid grid-cols-2 gap-1">
                                {VENUE_CATEGORIES.slice(0, 8).map((cat) => (
                                  <li key={cat.value}>
                                    <Link
                                      href={`/venues?category=${cat.value}`}
                                      className="block rounded-md px-3 py-2 text-sm text-charcoal transition-colors hover:bg-champagne-50 hover:text-champagne-700"
                                    >
                                      {cat.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <Link
                                href="/venues"
                                className="mt-3 inline-flex items-center gap-1.5 px-3 text-sm font-medium text-champagne-600 hover:text-champagne-700"
                              >
                                Explore all venues <ArrowRight size={13} aria-hidden />
                              </Link>
                            </div>
                            {featured && (
                              <Link
                                href={`/venues/${featured.slug}`}
                                className="group relative overflow-hidden rounded-lg"
                              >
                                <Image
                                  src={featured.thumbnailImage}
                                  alt={featured.name}
                                  fill
                                  sizes="220px"
                                  className="object-cover transition-transform duration-slower group-hover:scale-105"
                                />
                                <span className="absolute inset-0 bg-gradient-overlay" aria-hidden />
                                <span className="absolute bottom-3 left-3 right-3">
                                  <span className="eyebrow !text-champagne-300">Featured</span>
                                  <span className="mt-1 block font-display text-base font-medium text-ivory-50">
                                    {featured.name}
                                  </span>
                                </span>
                              </Link>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="ghost" size="sm" href="/gallery">
              Explore
            </Button>
            <Button variant="primary" size="md" onClick={() => setBookingOpen(true)}>
              Book Consultation
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-soft-black lg:hidden"
          >
            <Menu size={22} aria-hidden />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[90] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-soft-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0, transition: { duration: 0.45, ease: EASE_SMOOTH } }}
              exit={{ x: "100%", transition: { duration: 0.3 } }}
              className="absolute inset-y-0 right-0 flex w-[min(380px,90vw)] flex-col bg-ivory-50 p-8 shadow-warm-xl"
            >
              <div className="flex items-center justify-between">
                <Wordmark condensed />
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory-200 text-charcoal"
                >
                  <X size={18} aria-hidden />
                </button>
              </div>

              <ul className="mt-12 space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: 0.15 + i * 0.06, duration: 0.45, ease: EASE_SMOOTH } }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block py-3 font-display text-3xl font-medium transition-colors",
                        pathname?.startsWith(link.href) ? "text-champagne-600" : "text-soft-black hover:text-champagne-600"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto space-y-4 border-t border-ivory-300 pt-6">
                <Button
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    setBookingOpen(true);
                  }}
                >
                  Book Consultation
                </Button>
                <div className="space-y-2 text-sm text-warm-gray">
                  <p className="flex items-center gap-2">
                    <Phone size={13} className="text-champagne-600" aria-hidden /> {BRAND.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail size={13} className="text-champagne-600" aria-hidden /> {BRAND.email}
                  </p>
                </div>
                <div className="flex gap-4 text-warm-gray">
                  <a href="https://instagram.com" aria-label="Instagram" className="hover:text-champagne-600">
                    <Instagram size={18} aria-hidden />
                  </a>
                  <a href="https://facebook.com" aria-label="Facebook" className="hover:text-champagne-600">
                    <Facebook size={18} aria-hidden />
                  </a>
                  <a href="https://linkedin.com" aria-label="LinkedIn" className="hover:text-champagne-600">
                    <Linkedin size={18} aria-hidden />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
