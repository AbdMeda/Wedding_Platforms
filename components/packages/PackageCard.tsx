"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles, Heart, Crown, Castle, Feather, Check, Minus, Plus,
  MapPin, UserCheck, UtensilsCrossed, Camera, Video, Flower2, Palette, Music,
  Cake, Mail, Car, Lightbulb, Sparkle, Gem, Users, ClipboardCheck, Moon, Hotel,
  Globe, Shield, Wine, Plane, Infinity as InfinityIcon,
} from "lucide-react";
import type { WeddingPackage } from "@/types/package";
import { staggerItem } from "@/lib/animations";
import { PriceTag } from "@/components/ui/PriceTag";
import { Button } from "@/components/ui/Button";
import { BookingModal } from "@/components/ui/BookingModal";
import { cn } from "@/lib/utils";

const ICONS: Record<string, typeof Sparkles> = {
  Sparkles, Heart, Crown, Castle, Feather, MapPin, UserCheck, UtensilsCrossed,
  Camera, Video, Flower2, Palette, Music, Cake, Mail, Car, Lightbulb, Sparkle,
  Gem, Users, ClipboardCheck, Moon, Hotel, Globe, Shield, Wine, Plane,
  Infinity: InfinityIcon,
};

export function PackageCard({ pkg }: { pkg: WeddingPackage }) {
  const [enquireOpen, setEnquireOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const TierIcon = ICONS[pkg.icon] ?? Sparkles;
  const services = expanded ? pkg.includedServices : pkg.includedServices.slice(0, 8);

  return (
    <>
      <motion.article
        variants={staggerItem}
        className={cn(
          "relative flex h-full flex-col rounded-xl bg-pearl p-8 shadow-warm transition-shadow duration-slow hover:shadow-warm-lg md:p-10",
          pkg.popular && "border-[1.5px] border-champagne-400/70 !shadow-gold-lg",
          pkg.exclusive && "bg-soft-black text-ivory-100"
        )}
      >
        {pkg.popular && (
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-gold px-5 py-1 text-xs font-medium uppercase tracking-caps text-ivory-50 shadow-gold">
            Most Chosen
          </span>
        )}

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={cn("eyebrow", pkg.exclusive && "!text-champagne-400")}>
              {pkg.guestRange} · {pkg.duration}
            </p>
            <h3 className={cn("mt-2 font-display text-3xl font-semibold", pkg.exclusive ? "text-ivory-50" : "text-soft-black")}>
              {pkg.name}
            </h3>
            <p className={cn("mt-1 font-accent text-base italic", pkg.exclusive ? "text-ivory-400" : "text-warm-gray")}>
              {pkg.tagline}
            </p>
          </div>
          <span
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
              pkg.exclusive ? "bg-champagne-500/20 text-champagne-400" : "bg-champagne-100 text-champagne-700"
            )}
          >
            <TierIcon size={20} aria-hidden />
          </span>
        </div>

        <div className="mt-6">
          <PriceTag amount={pkg.price.startingFrom} size="lg" />
        </div>
        <p className={cn("mt-3 text-sm font-light", pkg.exclusive ? "text-ivory-400" : "text-warm-gray")}>
          <span className={cn("font-medium", pkg.exclusive ? "text-ivory-200" : "text-charcoal")}>Best for: </span>
          {pkg.bestFor}
        </p>

        <div className={cn("my-6 h-px", pkg.exclusive ? "bg-champagne-500/30" : "bg-gradient-to-r from-champagne-400/60 to-transparent")} aria-hidden />

        <ul className="grid flex-1 content-start gap-2.5 sm:grid-cols-2">
          {services.map((s) => {
            const Icon = ICONS[s.icon] ?? Check;
            return (
              <li key={s.label} className={cn("flex items-start gap-2.5 text-sm", pkg.exclusive ? "text-ivory-300" : "text-warm-gray")}>
                <Icon size={15} className={cn("mt-0.5 shrink-0", pkg.exclusive ? "text-champagne-400" : "text-champagne-600")} aria-hidden />
                {s.label}
              </li>
            );
          })}
        </ul>

        {pkg.includedServices.length > 8 && (
          <button
            onClick={() => setExpanded((e) => !e)}
            className={cn(
              "mt-4 inline-flex items-center gap-1.5 self-start text-xs font-medium tracking-caps",
              pkg.exclusive ? "text-champagne-400 hover:text-champagne-300" : "text-champagne-700 hover:text-champagne-800"
            )}
            aria-expanded={expanded}
          >
            {expanded ? <Minus size={12} aria-hidden /> : <Plus size={12} aria-hidden />}
            {expanded ? "Show fewer inclusions" : `Show all ${pkg.includedServices.length} inclusions`}
          </button>
        )}

        {pkg.notIncluded.length > 0 && (
          <div className="mt-6">
            <p className={cn("text-xs font-medium tracking-caps", pkg.exclusive ? "text-ivory-500" : "text-muted-stone")}>
              Not included
            </p>
            <ul className={cn("mt-2 space-y-1 text-xs", pkg.exclusive ? "text-ivory-500" : "text-muted-stone")}>
              {pkg.notIncluded.map((n) => (
                <li key={n} className="flex items-start gap-2">
                  <Minus size={11} className="mt-0.5 shrink-0" aria-hidden /> {n}
                </li>
              ))}
            </ul>
          </div>
        )}

        {pkg.addOns.length > 0 && (
          <div className="mt-5">
            <p className={cn("text-xs font-medium tracking-caps", pkg.exclusive ? "text-ivory-500" : "text-muted-stone")}>
              Popular add-ons
            </p>
            <ul className="mt-2 space-y-1 text-xs">
              {pkg.addOns.map((a) => (
                <li key={a.name} className={cn("flex justify-between gap-4", pkg.exclusive ? "text-ivory-400" : "text-warm-gray")}>
                  <span>{a.name}</span>
                  <span className="shrink-0 text-champagne-600">{a.price}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Button
          variant={pkg.popular ? "luxury" : pkg.exclusive ? "secondary" : "primary"}
          size="lg"
          className={cn("mt-8 w-full", pkg.exclusive && "!border-champagne-500 !text-champagne-400 hover:!bg-champagne-500/10")}
          onClick={() => setEnquireOpen(true)}
        >
          Enquire About This Package
        </Button>
      </motion.article>

      <BookingModal open={enquireOpen} onClose={() => setEnquireOpen(false)} contextName={pkg.name} />
    </>
  );
}
