"use client";

import { useMemo, useReducer, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { venues } from "@/data/venues";
import type { Venue } from "@/types/venue";
import { useDebounce } from "@/hooks/useFilteredData";
import { staggerContainer } from "@/lib/animations";
import { VenueCard } from "@/components/venues/VenueCard";
import {
  VenueFilters,
  venueFilterReducer,
  initialVenueFilters,
  type VenueFilterState,
} from "@/components/venues/VenueFilters";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterDrawer } from "@/components/ui/FilterDrawer";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/FormField";

const SORTS = [
  { value: "popular", label: "Most Popular" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "capacity", label: "Capacity: Largest First" },
  { value: "newest", label: "Newest" },
];

const PAGE_SIZE = 9;

function applyFilters(list: Venue[], f: VenueFilterState, query: string): Venue[] {
  const q = query.trim().toLowerCase();
  let out = list.filter((v) => {
    if (q) {
      const haystack = `${v.name} ${v.tagline} ${v.style.join(" ")} ${v.location.city} ${v.location.country} ${v.category}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (v.pricing.startingFrom < f.priceMin) return false;
    if (f.priceMax < 100000 && v.pricing.startingFrom > f.priceMax) return false;
    if (f.capacity > 0 && v.capacity.max < f.capacity) return false;
    if (f.categories.length && !f.categories.includes(v.category)) return false;
    if (f.countries.length && !f.countries.includes(v.location.country)) return false;
    for (const feat of f.features) {
      if (feat === "indoor" && !v.indoor) return false;
      if (feat === "outdoor" && !v.outdoor) return false;
      if (feat === "parking" && !v.hasParking) return false;
      if (feat === "accommodation" && !v.hasAccommodation) return false;
    }
    if (f.minRating !== null && v.rating < f.minRating) return false;
    if (f.availableOnly && v.availability.status !== "available") return false;
    return true;
  });

  switch (f.sort) {
    case "price-asc":
      out = out.sort((a, b) => a.pricing.startingFrom - b.pricing.startingFrom);
      break;
    case "price-desc":
      out = out.sort((a, b) => b.pricing.startingFrom - a.pricing.startingFrom);
      break;
    case "rating":
      out = out.sort((a, b) => b.rating - a.rating);
      break;
    case "capacity":
      out = out.sort((a, b) => b.capacity.max - a.capacity.max);
      break;
    case "newest":
      out = out.sort((a, b) => (b.badge === "New" ? 1 : 0) - (a.badge === "New" ? 1 : 0));
      break;
    default:
      out = out.sort((a, b) => b.reviewCount - a.reviewCount);
  }
  return out;
}

export function VenueGrid({ initialCategory }: { initialCategory?: string }) {
  const [state, dispatch] = useReducer(venueFilterReducer, {
    ...initialVenueFilters,
    categories: initialCategory ? [initialCategory] : [],
  });
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const debouncedQuery = useDebounce(state.query, 300);

  const filtered = useMemo(() => applyFilters(venues, state, debouncedQuery), [state, debouncedQuery]);
  const shown = filtered.slice(0, visible);

  const activePills: { label: string; onRemove: () => void }[] = [
    ...state.categories.map((c) => ({
      label: c.charAt(0).toUpperCase() + c.slice(1),
      onRemove: () => dispatch({ type: "toggleCategory", value: c }),
    })),
    ...state.countries.map((c) => ({ label: c, onRemove: () => dispatch({ type: "toggleCountry", value: c }) })),
    ...state.features.map((f) => ({
      label: f.charAt(0).toUpperCase() + f.slice(1),
      onRemove: () => dispatch({ type: "toggleFeature", value: f }),
    })),
    ...(state.minRating !== null
      ? [{ label: `${state.minRating}★+`, onRemove: () => dispatch({ type: "rating", value: null }) }]
      : []),
    ...(state.availableOnly
      ? [{ label: "Accepting bookings", onRemove: () => dispatch({ type: "availableOnly", value: false }) }]
      : []),
  ];

  return (
    <div className="container-luxe section-padding !pt-12">
      <div className="lg:grid lg:grid-cols-[280px,1fr] lg:gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block" aria-label="Venue filters">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-xl bg-pearl p-6 shadow-warm-sm">
            <VenueFilters state={state} dispatch={dispatch} />
          </div>
        </aside>

        <div>
          {/* Toolbar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-warm-gray" aria-live="polite">
              Showing <span className="font-medium text-soft-black">{shown.length}</span> of{" "}
              <span className="font-medium text-soft-black">{filtered.length}</span> venues
            </p>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setDrawerOpen(true)}>
                <SlidersHorizontal size={14} aria-hidden /> Filters
                {activePills.length > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-champagne-500 text-[10px] text-ivory-50">
                    {activePills.length}
                  </span>
                )}
              </Button>
              <label htmlFor="venue-sort" className="sr-only">
                Sort venues
              </label>
              <Select
                id="venue-sort"
                value={state.sort}
                onChange={(e) => dispatch({ type: "sort", value: e.target.value })}
                className="!w-auto !py-2 !text-sm"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Active filter pills */}
          <AnimatePresence>
            {activePills.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 flex flex-wrap items-center gap-2 overflow-hidden"
              >
                {activePills.map((pill) => (
                  <motion.button
                    key={pill.label}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    onClick={pill.onRemove}
                    className="flex items-center gap-1.5 rounded-full bg-champagne-100 px-3 py-1.5 text-xs text-champagne-800 transition-colors hover:bg-champagne-200"
                  >
                    {pill.label} <X size={11} aria-hidden />
                  </motion.button>
                ))}
                <button
                  onClick={() => dispatch({ type: "clear" })}
                  className="text-xs text-warm-gray underline-offset-2 hover:underline"
                >
                  Clear all
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid */}
          {shown.length > 0 ? (
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {shown.map((venue) => (
                  <motion.div key={venue.id} layout>
                    <VenueCard venue={venue} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <EmptyState
              headline="No venues match your current filters"
              subtext="Try adjusting your search or removing some filters to discover more venues from the collection."
              primaryAction={{ label: "Clear All Filters", onClick: () => dispatch({ type: "clear" }) }}
            />
          )}

          {/* Load more */}
          {visible < filtered.length && (
            <div className="mt-14 text-center">
              <Button variant="secondary" size="lg" onClick={() => setVisible((v) => v + 6)}>
                Load More Venues
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onClear={() => dispatch({ type: "clear" })}
        resultCount={filtered.length}
      >
        <VenueFilters state={state} dispatch={dispatch} />
      </FilterDrawer>
    </div>
  );
}
