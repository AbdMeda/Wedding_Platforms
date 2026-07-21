"use client";

import { useEffect, useMemo, useState } from "react";

/** Debounce any changing value — used for search inputs (300ms per spec). */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

/**
 * Generic client-side filter pipeline: debounced text search plus
 * arbitrary predicate filters, memoised against the source list.
 */
export function useFilteredData<T>(
  data: T[],
  query: string,
  searchFields: (item: T) => string,
  predicates: Array<(item: T) => boolean>
): T[] {
  const debouncedQuery = useDebounce(query, 300);

  return useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return data.filter((item) => {
      if (q && !searchFields(item).toLowerCase().includes(q)) return false;
      return predicates.every((p) => p(item));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, debouncedQuery, predicates]);
}
