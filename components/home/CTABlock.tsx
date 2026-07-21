"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { img } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { BookingModal } from "@/components/ui/BookingModal";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { EASE_SMOOTH } from "@/lib/animations";

export function CTABlock() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <section className="relative overflow-hidden py-28 md:py-40" aria-label="Begin your journey">
      <Image src={img("wedding", 11, 2000)} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-soft-black/80" aria-hidden />

      {/* Floating gold ring */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute -left-20 top-1/2 h-96 w-96 -translate-y-1/2 text-champagne-500/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        aria-hidden
      >
        <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 6" />
        <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="0.75" />
      </motion.svg>

      <div className="container-luxe relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_SMOOTH } }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <GoldDivider />
          <h2 className="mx-auto mt-8 max-w-3xl font-display text-5xl font-light italic text-ivory-50 text-balance md:text-6xl">
            Your Perfect Day Begins Here
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg font-light text-ivory-300">
            One conversation with our concierge, and the celebration you&apos;ve imagined starts
            taking shape. The date is waiting. So are we.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="luxury" size="lg" onClick={() => setBookingOpen(true)}>
              Request Your Consultation
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="/venues"
              className="!border-ivory-400/40 !text-ivory-200 hover:!border-champagne-400 hover:!bg-ivory-50/5"
            >
              Discover Your Venue
            </Button>
          </div>
        </motion.div>
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </section>
  );
}
