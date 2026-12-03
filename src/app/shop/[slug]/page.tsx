import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Record } from "@/components/Record";
import { getProduct, products } from "@/lib/products";
import { AddToCart } from "./AddToCart";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product ? product.name : "Coffee not found" };
}

export default async function ProductPage({
  params,
}: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const onSleeve = product.text === "light" ? "text-paper" : "text-ink";
  const labelText =
    product.label === "#2b1a30" || product.label === "#1d6863"
      ? "light"
      : "dark";

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10">
      <Link
        href="/shop"
        className="font-medium underline underline-offset-4 decoration-2"
      >
        Back to all coffees
      </Link>
      <div className="mt-8 grid md:grid-cols-2 gap-12 md:gap-16">
        <div className="relative max-w-lg w-full" style={{ aspectRatio: "100 / 72" }}>
          <Record
            label={product.label}
            labelText={labelText}
            title={product.name}
            subtitle={product.origin}
            className="absolute top-1/2 -translate-y-1/2 right-0 w-[70%]"
          />
          <div
            className={`absolute inset-y-0 left-0 w-[72%] p-6 flex flex-col justify-end shadow-[8px_8px_0_0_rgba(43,26,48,0.9)] ${onSleeve}`}
            style={{ backgroundColor: product.sleeve }}
          >
            <p className="display text-2xl">{product.roast}</p>
          </div>
        </div>

        <div>
          <p className="condensed text-lg text-teal">{product.origin}</p>
          <h1 className="display text-5xl sm:text-6xl mt-2">{product.name}</h1>
          <p className="mt-5 text-lg text-ink-soft max-w-prose">
            {product.description}
          </p>

          <dl className="mt-8 grid grid-cols-3 border-y-2 border-ink">
            <div className="py-4 pr-3">
              <dt className="condensed text-sm text-ink-soft">Tastes like</dt>
              <dd className="mt-1 font-semibold">{product.notes.join(", ")}</dd>
            </div>
            <div className="py-4 px-3 border-x-2 border-ink">
              <dt className="condensed text-sm text-ink-soft">Process</dt>
              <dd className="mt-1 font-semibold">{product.process}</dd>
            </div>
            <div className="py-4 pl-3">
              <dt className="condensed text-sm text-ink-soft">Grown at</dt>
              <dd className="mt-1 font-semibold">{product.elevation}</dd>
            </div>
          </dl>

          <AddToCart product={product} />
        </div>
      </div>
    </div>
  );
}
