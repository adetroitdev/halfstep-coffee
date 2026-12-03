import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 grid gap-10 sm:grid-cols-3">
        <div>
          <p className="display text-3xl">Halfstep</p>
          <p className="mt-3 text-paper/75 max-w-xs">
            Coffee roasted in small batches on Detroit&apos;s west side, every
            Tuesday and Friday.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/shop" className="hover:underline underline-offset-4">
            Shop coffee
          </Link>
          <Link href="/cafe" className="hover:underline underline-offset-4">
            Cafés and menu
          </Link>
          <Link href="/cart" className="hover:underline underline-offset-4">
            Cart
          </Link>
        </div>
        <p className="text-sm text-paper/70 sm:text-right self-end">
          Halfstep is a fictional business. This site is a concept project for
          a web development portfolio; no orders are processed.
        </p>
      </div>
    </footer>
  );
}
