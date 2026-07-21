"use client";

import type { Dispatch } from "react";
import { Star } from "lucide-react";
import { REGIONS } from "@/lib/constants";
import { VENUE_CATEGORIES } from "@/data/venues";
import { SearchBar } from "@/components/ui/SearchBar";
import { cn } from "@/lib/utils";

export interface VenueFilterState {
  query: string;
  priceMin: number;
  priceMax: number;
  capacity: number;
  categories: string[];
  countries: string[];
  features: string[];
  minRating: number | null;
  availableOnly: boolean;
  sort: string;
}

export type VenueFilterAction =
  | { type: "query"; value: string }
  | { type: "price"; min: number; max: number }
  | { type: "capacity"; value: number }
  | { type: "toggleCategory"; value: string }
  | { type: "toggleCountry"; value: string }
  | { type: "toggleFeature"; value: string }
  | { type: "rating"; value: number | null }
  | { type: "availableOnly"; value: boolean }
  | { type: "sort"; value: string }
  | { type: "clear" };

export const initialVenueFilters: VenueFilterState = {
  query: "",
  priceMin: 0,
  priceMax: 100000,
  capacity: 0,
  categories: [],
  countries: [],
  features: [],
  minRating: null,
  availableOnly: false,
  sort: "popular",
};

export function venueFilterReducer(state: VenueFilterState, action: VenueFilterAction): VenueFilterState {
  switch (action.type) {
    case "query":
      return { ...state, query: action.value };
    case "price":
      return { ...state, priceMin: action.min, priceMax: action.max };
    case "capacity":
      return { ...state, capacity: action.value };
    case "toggleCategory":
      return {
        ...state,
        categories: state.categories.includes(action.value)
          ? state.categories.filter((c) => c !== action.value)
          : [...state.categories, action.value],
      };
    case "toggleCountry":
      return {
        ...state,
        countries: state.countries.includes(action.value)
          ? state.countries.filter((c) => c !== action.value)
          : [...state.countries, action.value],
      };
    case "toggleFeature":
      return {
        ...state,
        features: state.features.includes(action.value)
          ? state.features.filter((f) => f !== action.value)
          : [...state.features, action.value],
      };
    case "rating":
      return { ...state, minRating: action.value };
    case "availableOnly":
      return { ...state, availableOnly: action.value };
    case "sort":
      return { ...state, sort: action.value };
    case "clear":
      return { ...initialVenueFilters, sort: state.sort };
    default:
      return state;
  }
}

const FEATURES = [
  { value: "indoor", label: "Indoor" },
  { value: "outdoor", label: "Outdoor" },
  { value: "accommodation", label: "Accommodation" },
  { value: "parking", label: "Parking" },
];

const COUNTRY_MAP: Record<string, string> = {
  UAE: "UAE",
  "Saudi Arabia": "Saudi Arabia",
  Qatar: "Qatar",
  Kuwait: "Kuwait",
  Oman: "Oman",
  Bahrain: "Bahrain",
};

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-ivory-300 py-5 first:pt-0 last:border-0">
      <legend className="mb-3 font-body text-sm font-medium tracking-caps text-charcoal">{title}</legend>
      {children}
    </fieldset>
  );
}

export function VenueFilters({
  state,
  dispatch,
}: {
  state: VenueFilterState;
  dispatch: Dispatch<VenueFilterAction>;
}) {
  return (
    <div>
      <FilterSection title="Search">
        <SearchBar
          value={state.query}
          onChange={(v) => dispatch({ type: "query", value: v })}
          placeholder="Search venues by name, style…"
        />
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="px-1">
          <div className="flex justify-between text-xs text-warm-gray">
            <span>${state.priceMin.toLocaleString()}</span>
            <span>${state.priceMax.toLocaleString()}{state.priceMax === 100000 ? "+" : ""}</span>
          </div>
          <div className="relative mt-3 h-5">
            <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-ivory-300" />
            <div
              className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-champagne-500"
              style={{
                left: `${(state.priceMin / 100000) * 100}%`,
                right: `${100 - (state.priceMax / 100000) * 100}%`,
              }}
            />
            <input
              type="range"
              min={0}
              max={100000}
              step={1000}
              value={state.priceMin}
              aria-label="Minimum price"
              onChange={(e) =>
                dispatch({ type: "price", min: Math.min(+e.target.value, state.priceMax - 1000), max: state.priceMax })
              }
              className="dual-range pointer-events-none absolute top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-champagne-500 [&::-webkit-slider-thumb]:bg-ivory-50 [&::-webkit-slider-thumb]:shadow-warm-sm [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-champagne-500 [&::-moz-range-thumb]:bg-ivory-50"
            />
            <input
              type="range"
              min={0}
              max={100000}
              step={1000}
              value={state.priceMax}
              aria-label="Maximum price"
              onChange={(e) =>
                dispatch({ type: "price", min: state.priceMin, max: Math.max(+e.target.value, state.priceMin + 1000) })
              }
              className="dual-range pointer-events-none absolute top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-champagne-500 [&::-webkit-slider-thumb]:bg-ivory-50 [&::-webkit-slider-thumb]:shadow-warm-sm [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-champagne-500 [&::-moz-range-thumb]:bg-ivory-50"
            />
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Guest Capacity">
        <div className="px-1">
          <div className="flex justify-between text-xs text-warm-gray">
            <span>At least {state.capacity} guests</span>
            <span>1,500</span>
          </div>
          <input
            type="range"
            min={0}
            max={1500}
            step={50}
            value={state.capacity}
            aria-label="Minimum guest capacity"
            onChange={(e) => dispatch({ type: "capacity", value: +e.target.value })}
            className="mt-2 h-1 w-full appearance-none rounded-full bg-ivory-300 accent-champagne-500 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-champagne-500 [&::-webkit-slider-thumb]:bg-ivory-50 [&::-webkit-slider-thumb]:shadow-warm-sm"
          />
        </div>
      </FilterSection>

      <FilterSection title="Venue Style">
        <div className="space-y-2">
          {VENUE_CATEGORIES.map((cat) => (
            <label key={cat.value} className="flex cursor-pointer items-center gap-2.5 text-sm text-warm-gray transition-colors hover:text-soft-black">
              <input
                type="checkbox"
                checked={state.categories.includes(cat.value)}
                onChange={() => dispatch({ type: "toggleCategory", value: cat.value })}
                className="h-4 w-4 rounded border-ivory-400 accent-champagne-500"
              />
              {cat.label}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Location">
        <div className="flex flex-wrap gap-2">
          {Object.keys(COUNTRY_MAP).map((c) => (
            <button
              key={c}
              onClick={() => dispatch({ type: "toggleCountry", value: c })}
              aria-pressed={state.countries.includes(c)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs transition-all duration-fast",
                state.countries.includes(c)
                  ? "border-champagne-500 bg-champagne-500 text-ivory-50 shadow-gold"
                  : "border-ivory-400 text-warm-gray hover:border-champagne-400 hover:text-champagne-700"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Features">
        <div className="flex flex-wrap gap-2">
          {FEATURES.map((f) => (
            <button
              key={f.value}
              onClick={() => dispatch({ type: "toggleFeature", value: f.value })}
              aria-pressed={state.features.includes(f.value)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs transition-all duration-fast",
                state.features.includes(f.value)
                  ? "border-champagne-500 bg-champagne-500 text-ivory-50 shadow-gold"
                  : "border-ivory-400 text-warm-gray hover:border-champagne-400 hover:text-champagne-700"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Rating">
        <div className="flex gap-2">
          {[4.5, 4.0, 3.5].map((r) => (
            <button
              key={r}
              onClick={() => dispatch({ type: "rating", value: state.minRating === r ? null : r })}
              aria-pressed={state.minRating === r}
              className={cn(
                "flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs transition-all",
                state.minRating === r
                  ? "border-champagne-500 bg-champagne-500 text-ivory-50"
                  : "border-ivory-400 text-warm-gray hover:border-champagne-400"
              )}
            >
              <Star size={11} className={state.minRating === r ? "fill-ivory-50" : "fill-champagne-500 text-champagne-500"} aria-hidden />
              {r}+
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Availability">
        <label className="flex cursor-pointer items-center justify-between text-sm text-warm-gray">
          Accepting bookings only
          <span
            role="switch"
            aria-checked={state.availableOnly}
            tabIndex={0}
            onClick={() => dispatch({ type: "availableOnly", value: !state.availableOnly })}
            onKeyDown={(e) => e.key === "Enter" && dispatch({ type: "availableOnly", value: !state.availableOnly })}
            className={cn(
              "relative h-6 w-11 rounded-full transition-colors duration-normal",
              state.availableOnly ? "bg-champagne-500" : "bg-ivory-400"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-5 w-5 rounded-full bg-ivory-50 shadow-warm-sm transition-all duration-normal",
                state.availableOnly ? "left-[22px]" : "left-0.5"
              )}
            />
          </span>
        </label>
      </FilterSection>
    </div>
  );
}
