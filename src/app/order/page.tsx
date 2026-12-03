"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Record } from "@/components/Record";
import { formatPrice } from "@/lib/products";

type Order = { id: string; name: string; email: string; total: number };

function readOrder(): string | null {
  try {
    return sessionStorage.getItem("halfstep-order");
  } catch {
    return null;
  }
}

const subscribe = () => () => {};

export default function OrderPage() {
  const raw = useSyncExternalStore(subscribe, readOrder, () => null);
  const order: Order | null = raw ? JSON.parse(raw) : null;

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
      <div>
        <h1 className="display text-5xl sm:text-6xl">
          {order ? `Thanks, ${order.name}. Order placed.` : "Order placed."}
        </h1>
        {order ? (
          <p className="mt-6 text-lg text-ink-soft max-w-lg">
            Order {order.id} for {formatPrice(order.total)} goes into the next
            roast. In a live store, a confirmation would be on its way to{" "}
            {order.email}.
          </p>
        ) : (
          <p className="mt-6 text-lg text-ink-soft max-w-lg">
            Your order goes into the next roast.
          </p>
        )}
        <p className="mt-4 text-ink-soft">
          This is a demo, so nothing was charged or shipped.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex items-center h-13 px-7 bg-ink text-paper font-semibold shadow-[5px_5px_0_0_#dda02b]"
        >
          Keep shopping
        </Link>
      </div>
      <Record
        label="#1d6863"
        title="Thank you"
        className="spin-in w-full max-w-sm justify-self-center"
      />
    </div>
  );
}
