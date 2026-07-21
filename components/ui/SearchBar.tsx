"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search…", className }: SearchBarProps) {
  return (
    <div className={cn("relative", className)}>
      <Search
        size={16}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-stone"
        aria-hidden
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") onChange("");
        }}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-lg border-[1.5px] border-ivory-400 bg-ivory-100 py-3 pl-11 pr-10 font-body text-base text-soft-black placeholder:text-muted-stone transition-[border-color,box-shadow] duration-200 focus:border-champagne-400 focus:outline-none focus:ring-2 focus:ring-champagne-400/20 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-stone transition-colors hover:bg-ivory-300 hover:text-soft-black"
        >
          <X size={13} aria-hidden />
        </button>
      )}
    </div>
  );
}
