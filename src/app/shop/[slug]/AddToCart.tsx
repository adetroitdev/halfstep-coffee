"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Minus, Plus } from "lucide-react";
import { useCart } from "@/lib/cart";
import {
  formatPrice,
  grinds,
  priceFor,
  sizes,
  type Grind,
  type Product,
  type SizeId,
} from "@/lib/products";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState<SizeId>("12oz");
  const [grind, setGrind] = useState<Grind>("Whole bean");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const isSampler = product.roast === "Sampler";
  const unit = priceFor(product, size);

  function handleAdd() {
    add({ slug: product.slug, size, grind, qty });
    setAdded(true);
  }

  return (
    <div className="mt-8 space-y-7">
      {!isSampler && (
        <fieldset>
          <legend className="font-semibold">Size</legend>
          <div className="mt-3 flex gap-2">
            {sizes.map((s) => (
              <label
                key={s.id}
                className="cursor-pointer h-11 px-5 border-2 border-ink grid place-items-center font-medium has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-teal has-focus-visible:outline-offset-2"
              >
                <input
                  type="radio"
                  name="size"
                  value={s.id}
                  checked={size === s.id}
                  onChange={() => {
                    setSize(s.id);
                    setAdded(false);
                  }}
                  className="sr-only"
                />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div>
        <label htmlFor="grind" className="font-semibold block">
          Grind
        </label>
        <select
          id="grind"
          value={grind}
          onChange={(e) => {
            setGrind(e.target.value as Grind);
            setAdded(false);
          }}
          className="mt-3 h-11 w-full max-w-xs border-2 border-ink bg-paper px-3 font-medium"
        >
          {grinds.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center border-2 border-ink h-13">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-11 h-full grid place-items-center hover:bg-paper-deep"
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <span className="w-10 text-center font-semibold" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="w-11 h-full grid place-items-center hover:bg-paper-deep"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="h-13 px-7 bg-ink text-paper font-semibold shadow-[5px_5px_0_0_#dda02b] active:shadow-none active:translate-x-[5px] active:translate-y-[5px] transition-all"
        >
          Add to cart, {formatPrice(unit * qty)}
        </button>
      </div>

      <p role="status" className="min-h-6">
        {added && (
          <span className="inline-flex items-center gap-2 font-medium text-teal">
            <Check className="size-5" aria-hidden />
            Added to cart.{" "}
            <Link href="/cart" className="underline underline-offset-4">
              View cart
            </Link>
          </span>
        )}
      </p>
    </div>
  );
}
