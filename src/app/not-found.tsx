import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-20">
      <h1 className="display text-5xl sm:text-6xl">This page skipped.</h1>
      <p className="mt-5 text-lg text-ink-soft">
        We couldn&apos;t find that page. It may have moved, or the link has a
        typo.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex items-center h-12 px-6 bg-ink text-paper font-semibold"
      >
        Go to the shop
      </Link>
    </div>
  );
}
