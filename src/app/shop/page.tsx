import type { Metadata } from "next";
import { ShopGrid } from "./ShopGrid";

export const metadata: Metadata = { title: "Shop coffee" };

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14">
      <h1 className="display text-5xl sm:text-6xl">Shop coffee</h1>
      <p className="mt-4 text-lg text-ink-soft max-w-xl">
        Six coffees, roasted to order. Choose a size and grind on each
        coffee&apos;s page.
      </p>
      <ShopGrid />
    </div>
  );
}
