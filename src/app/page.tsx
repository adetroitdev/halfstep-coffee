import Link from "next/link";
import { Record } from "@/components/Record";
import { Sleeve } from "@/components/Sleeve";
import { products } from "@/lib/products";

export default function Home() {
  const featured = products.slice(0, 3);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-ink">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-28 grid md:grid-cols-[1.4fr_1fr] items-center gap-12">
          <div className="relative z-10">
            <h1 className="display text-[clamp(2.5rem,6.2vw,5.25rem)]">
              Small‑batch coffee, pressed twice a week in Detroit.
            </h1>
            <p className="mt-7 text-lg max-w-[34rem] text-ink-soft">
              We roast on Tuesdays and Fridays and ship the same day. Every bag
              is named like a track, so you can find your favorite again.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center h-13 px-7 bg-ink text-paper font-semibold shadow-[5px_5px_0_0_#dda02b] hover:shadow-[2px_2px_0_0_#dda02b] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                Shop this week&apos;s roasts
              </Link>
              <Link
                href="/cafe"
                className="inline-flex items-center h-13 px-7 border-2 border-ink font-semibold hover:bg-ink hover:text-paper transition-colors"
              >
                Find a café
              </Link>
            </div>
          </div>
          <div className="relative h-72 sm:h-96 md:h-[30rem]">
            <div
              className="absolute top-1/2 -translate-y-1/2 left-0 md:left-[-8%] w-[78%] aspect-square bg-mustard"
              aria-hidden
            />
            <Record
              label="#e58e78"
              labelText="dark"
              title="Slow Jam"
              subtitle="Huila, Colombia"
              className="spin-in absolute top-1/2 -translate-y-1/2 left-[22%] w-[88%] md:w-[105%] max-w-none"
            />
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-4xl sm:text-5xl">On the turntable</h2>
          <Link
            href="/shop"
            className="font-semibold underline underline-offset-4 decoration-2"
          >
            See all six coffees
          </Link>
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <Sleeve key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Roast schedule: a real sequence, so it gets steps */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-24">
        <h2 className="display text-4xl sm:text-5xl max-w-2xl">
          From the roaster to your door in three days
        </h2>
        <ol className="mt-12 grid sm:grid-cols-3 border-t-2 border-ink">
          {[
            {
              day: "Order by Monday or Thursday",
              body: "Orders placed before midnight go into the next roast.",
            },
            {
              day: "Roasted Tuesday or Friday",
              body: "Fifteen-pound batches on a restored 1987 drum roaster.",
            },
            {
              day: "Shipped the same afternoon",
              body: "Free shipping on orders over $40, anywhere in the US.",
            },
          ].map((step, i) => (
            <li
              key={step.day}
              className="pt-6 pb-2 sm:pr-8 sm:border-r-2 last:border-r-0 border-ink sm:[&:not(:first-child)]:pl-8 border-b-2 sm:border-b-0 last:border-b-0"
            >
              <span className="condensed text-teal text-lg">Step {i + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{step.day}</h3>
              <p className="mt-2 text-ink-soft pb-6">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Subscription band */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-24">
        <div className="bg-teal text-paper p-8 sm:p-14 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
          <div>
            <h2 className="display text-4xl sm:text-5xl">
              Never run out on a Monday.
            </h2>
            <p className="mt-5 text-paper/85 max-w-lg text-lg">
              Pick a coffee and how often you want it. Skip, swap or cancel from
              your account at any time.
            </p>
          </div>
          <div className="md:justify-self-end">
            <Link
              href="/shop/liner-notes"
              className="inline-flex items-center h-13 px-7 bg-paper text-ink font-semibold shadow-[5px_5px_0_0_#2b1a30]"
            >
              Start with the sampler
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
