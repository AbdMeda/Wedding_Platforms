"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { vendors } from "@/data/vendors";
import { VENDOR_CATEGORY_LABELS, type VendorCategory } from "@/types/vendor";
import { useDebounce } from "@/hooks/useFilteredData";
import { staggerContainer } from "@/lib/animations";
import { VendorCard } from "@/components/vendors/VendorCard";
import { SearchBar } from "@/components/ui/SearchBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";

const TABS: { value: VendorCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  ...(Object.entries(VENDOR_CATEGORY_LABELS) as [VendorCategory, string][]).map(([value, label]) => ({
    value,
    label,
  })),
];

const SORTS = [
  { value: "rating", label: "Highest Rated" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "experience", label: "Most Experienced" },
];

export function VendorGrid({ initialCategory }: { initialCategory?: string }) {
  const [category, setCategory] = useState<VendorCategory | "all">(
    TABS.some((t) => t.value === initialCategory) ? (initialCategory as VendorCategory) : "all"
  );
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("rating");
  const debouncedQuery = useDebounce(query, 300);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    let out = vendors.filter((v) => {
      if (category !== "all" && v.category !== category) return false;
      if (q) {
        const haystack = `${v.name} ${v.tagline} ${v.location.city} ${v.tags.join(" ")} ${VENDOR_CATEGORY_LABELS[v.category]}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    switch (sort) {
      case "price-asc":
        out = out.sort((a, b) => a.startingPrice - b.startingPrice);
        break;
      case "price-desc":
        out = out.sort((a, b) => b.startingPrice - a.startingPrice);
        break;
      case "experience":
        out = out.sort((a, b) => b.yearsExperience - a.yearsExperience);
        break;
      default:
        out = out.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    }
    return out;
  }, [category, debouncedQuery, sort]);

  return (
    <div className="container-luxe section-padding !pt-12">
      {/* Category tabs */}
      <div
        className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 no-scrollbar sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
        role="tablist"
        aria-label="Vendor categories"
      >
        {TABS.map((tab) => (
          <button
            key={tab.value}
            role="tab"
            aria-selected={category === tab.value}
            onClick={() => setCategory(tab.value)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm transition-all duration-normal",
              category === tab.value
                ? "border-champagne-500 bg-champagne-500 text-ivory-50 shadow-gold"
                : "border-ivory-400 text-warm-gray hover:border-champagne-400 hover:text-champagne-700"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search vendors by name, craft, city…"
          className="sm:max-w-sm sm:flex-1"
        />
        <div className="flex items-center gap-3">
          <p className="text-sm text-warm-gray" aria-live="polite">
            <span className="font-medium text-soft-black">{filtered.length}</span> artisan{filtered.length === 1 ? "" : "s"}
          </p>
          <label htmlFor="vendor-sort" className="sr-only">Sort vendors</label>
          <Select id="vendor-sort" value={sort} onChange={(e) => setSort(e.target.value)} className="!w-auto !py-2 !text-sm">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </Select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((vendor) => (
              <motion.div key={vendor.id} layout>
                <VendorCard vendor={vendor} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <EmptyState
          headline="No artisans match your search"
          subtext="Try a different craft, city or spelling — our directory spans twelve disciplines across six countries."
          primaryAction={{
            label: "Show All Vendors",
            onClick: () => {
              setCategory("all");
              setQuery("");
            },
          }}
        />
      )}
    </div>
  );
}
