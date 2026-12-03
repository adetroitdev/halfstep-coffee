"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

const nav = [
  { href: "/shop", label: "Shop coffee" },
  { href: "/cafe", label: "Cafés and menu" },
];

export function Header() {
  const { count, ready } = useCart();
  const pathname = usePathname();
  return (
    <header className="border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="display text-xl sm:text-2xl tracking-tight">
          Halfstep
        </Link>
        <nav className="flex items-center gap-5 sm:gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              className="hidden sm:inline font-medium underline-offset-4 decoration-2 hover:underline aria-[current=page]:underline"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/cart"
            className="relative inline-flex items-center gap-2 font-medium"
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <ShoppingBag className="size-5" aria-hidden />
            <span className="hidden sm:inline">Cart</span>
            {ready && count > 0 && (
              <span className="min-w-6 h-6 px-1.5 rounded-full bg-mustard text-ink text-sm font-bold grid place-items-center">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
      <nav className="sm:hidden border-t border-ink/20 flex">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex-1 text-center py-2.5 text-sm font-medium aria-[current=page]:bg-ink aria-[current=page]:text-paper"
            aria-current={pathname.startsWith(item.href) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
