"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { ProductCard, type ProductCardData } from "./product-card";

export type FinderItem = ProductCardData & { category: string; search: string };

export function ProductFinder({ items, categories }: { items: FinderItem[]; categories: { value: string; label: string }[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const searchId = useId();
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = items.filter((i) => (category === "all" || i.category === category) && words.every((w) => i.search.includes(w)));

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="w-full lg:max-w-md">
          <label htmlFor={searchId} className="field-label">
            Search the range
          </label>
          <input
            id={searchId}
            type="search"
            className="field-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="For example: spiral slide, air walker, bench"
            autoComplete="off"
          />
        </div>
        <div role="group" aria-label="Show products in" className="flex flex-wrap gap-2">
          {[{ value: "all", label: "All products" }, ...categories].map((c) => (
            <button
              key={c.value}
              type="button"
              aria-pressed={category === c.value}
              onClick={() => setCategory(c.value)}
              className="chip"
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-slate" aria-live="polite">
        {visible.length === items.length ? `${items.length} products` : `${visible.length} of ${items.length} products`}
      </p>
      {visible.length ? (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {/* Keyed by slug: cards that come back into the list after a filter change fade in, the rest stay put. */}
          {visible.map((i) => (
            <li key={i.slug} className="fade-in">
              <ProductCard product={i} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="fade-in mt-4 rounded-[var(--radius-card)] border border-mist bg-spray p-6">
          <p className="font-semibold">No products match your search.</p>
          <p className="mt-1 text-slate">
            Try a different word, or{" "}
            <Link href="/contact?type=other" className="link font-semibold">
              describe what you need
            </Link>{" "}
            and we will tell you what we can make.
          </p>
        </div>
      )}
    </div>
  );
}
