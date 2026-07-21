"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { EASE_SMOOTH } from "@/lib/animations";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  eyebrow: string;
  subtitle?: string;
  image: string;
  crumbs: Crumb[];
}

/** ~400px parallax-toned page header used on all inner listing pages. */
export function PageHero({ title, eyebrow, subtitle, image, crumbs }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[400px] items-end overflow-hidden bg-soft-black pb-14 pt-36">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1, transition: { duration: 1.6, ease: EASE_SMOOTH } }}
        className="absolute inset-0"
      >
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-50" />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-soft-black via-soft-black/50 to-soft-black/30"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-soft-black/80 to-transparent"
        aria-hidden
      />

      <div className="container-luxe relative">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }}
        >
          <ol className="flex items-center gap-1.5 text-xs tracking-caps text-ivory-400">
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={11} aria-hidden />}
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-champagne-400">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-champagne-400">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.p
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0, transition: { duration: 0.7, delay: 0.35, ease: EASE_SMOOTH } }}
          className="mt-6 flex items-center gap-3"
        >
          <span className="gold-line" aria-hidden />
          <span className="eyebrow !text-champagne-400">{eyebrow}</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.45, ease: EASE_SMOOTH } }}
          className="mt-3 font-display text-5xl font-light italic text-ivory-50 md:text-7xl"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.65, ease: EASE_SMOOTH } }}
            className="mt-4 max-w-xl text-lg font-light text-ivory-300"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
