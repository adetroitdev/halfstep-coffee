"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { Record } from "@/components/Record";
import { FREE_SHIPPING_AT, shippingFor, useCart } from "@/lib/cart";
import { formatPrice, getProduct, priceFor, sizes } from "@/lib/products";

export default function CartPage() {
  const { lines, subtotal, ready, setQty, remove } = useCart();
  const shipping = shippingFor(subtotal);
  const toFree = FREE_SHIPPING_AT - subtotal;

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14">
      <h1 className="display text-5xl sm:text-6xl">Your cart</h1>

      {!ready ? (
        <p className="mt-10 text-ink-soft">Loading your cart…</p>
      ) : lines.length === 0 ? (
        <div className="mt-12 border-2 border-ink p-10 sm:p-14 grid sm:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold">Your cart is empty</h2>
            <p className="mt-2 text-ink-soft">
              Pick a coffee to get started. Orders placed by Monday or Thursday
              ship with the next roast.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center h-12 px-6 bg-ink text-paper font-semibold"
            >
              Shop coffee
            </Link>
          </div>
          <Record label="#dda02b" className="w-32 sm:w-40 opacity-90" />
        </div>
      ) : (
        <div className="mt-10 grid lg:grid-cols-[1fr_22rem] gap-12 items-start">
          <ul className="border-t-2 border-ink">
            {lines.map((line, i) => {
              const p = getProduct(line.slug);
              if (!p) return null;
              const unit = priceFor(p, line.size);
              const sizeLabel =
                p.roast === "Sampler"
                  ? "3 × 4 oz"
                  : sizes.find((s) => s.id === line.size)?.label;
              return (
                <li
                  key={`${line.slug}-${line.size}-${line.grind}`}
                  className="py-6 border-b-2 border-ink grid grid-cols-[4.5rem_1fr_auto] sm:grid-cols-[6rem_1fr_auto] gap-4 sm:gap-6 items-center"
                >
                  <div
                    className="aspect-square"
                    style={{ backgroundColor: p.sleeve }}
                    aria-hidden
                  />
                  <div>
                    <Link
                      href={`/shop/${p.slug}`}
                      className="text-lg font-bold hover:underline underline-offset-4"
                    >
                      {p.name}
                    </Link>
                    <p className="text-ink-soft text-sm">
                      {sizeLabel}, {line.grind.toLowerCase()}
                    </p>
                    <div className="mt-3 inline-flex items-center border-2 border-ink h-10">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${p.name}`}
                        onClick={() => setQty(i, line.qty - 1)}
                        className="w-9 h-full grid place-items-center hover:bg-paper-deep"
                      >
                        <Minus className="size-4" aria-hidden />
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${p.name}`}
                        onClick={() => setQty(i, line.qty + 1)}
                        className="w-9 h-full grid place-items-center hover:bg-paper-deep"
                      >
                        <Plus className="size-4" aria-hidden />
                      </button>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-3">
                    <span className="font-semibold">
                      {formatPrice(unit * line.qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => remove(i)}
                      className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-ink underline underline-offset-4"
                    >
                      <X className="size-4" aria-hidden />
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="bg-paper-deep p-6 sm:p-8 lg:sticky lg:top-8">
            <h2 className="text-xl font-bold">Order summary</h2>
            <dl className="mt-5 space-y-3">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-semibold">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd className="font-semibold">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t-2 border-ink pt-3 text-lg">
                <dt className="font-bold">Total</dt>
                <dd className="font-bold">{formatPrice(subtotal + shipping)}</dd>
              </div>
            </dl>
            {toFree > 0 && (
              <p className="mt-4 text-sm text-ink-soft">
                Add {formatPrice(toFree)} more for free shipping.
              </p>
            )}
            <Link
              href="/checkout"
              className="mt-6 w-full inline-flex justify-center items-center h-13 bg-ink text-paper font-semibold shadow-[5px_5px_0_0_#dda02b]"
            >
              Check out
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
