"use client";

import { useState } from "react";
import { Sleeve } from "@/components/Sleeve";
import { products, type Roast } from "@/lib/products";

const filters: ("All" | Roast)[] = [
  "All",
  "Light",
  "Medium",
  "Dark",
  "Espresso",
  "Decaf",
  "Sampler",
];

export function ShopGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown =
    filter === "All" ? products : products.filter((p) => p.roast === filter);

  return (
    <>
      <div
        className="mt-10 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by roast"
      >
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className="h-10 px-4 border-2 border-ink font-medium aria-pressed:bg-ink aria-pressed:text-paper hover:bg-paper-deep aria-pressed:hover:bg-ink"
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "coffee" : "coffees"}
      </p>
      <div className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Sleeve key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
