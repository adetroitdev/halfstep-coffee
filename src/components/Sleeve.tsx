import Link from "next/link";
import { Record } from "./Record";
import { formatPrice, type Product } from "@/lib/products";

/** Product card drawn as a record sleeve with the record half pulled out. */
export function Sleeve({ product }: { product: Product }) {
  const onSleeve = product.text === "light" ? "text-paper" : "text-ink";
  const labelText =
    product.label === "#2b1a30" || product.label === "#1d6863"
      ? "light"
      : "dark";
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block focus-visible:outline-offset-8"
    >
      <div className="relative" style={{ aspectRatio: "100 / 86" }}>
        <Record
          label={product.label}
          labelText={labelText}
          title={product.roast}
          className="absolute top-1/2 -translate-y-1/2 right-0 w-[78%] transition-transform duration-500 ease-out group-hover:translate-x-[8%] group-hover:rotate-45"
        />
        <div
          className={`absolute inset-y-0 left-0 w-[86%] flex flex-col justify-between p-5 sm:p-6 shadow-[6px_6px_0_0_rgba(43,26,48,0.9)] ${onSleeve}`}
          style={{ backgroundColor: product.sleeve }}
        >
          <p className="condensed text-sm opacity-80">{product.origin}</p>
          <div>
            <h3 className="display text-3xl sm:text-4xl">{product.name}</h3>
            <p className="mt-2 text-sm opacity-85">{product.notes.join(", ")}</p>
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-baseline justify-between w-[86%]">
        <span className="condensed text-ink-soft">
          {product.roast === "Sampler" ? "Sampler pack" : `${product.roast} roast`}
        </span>
        <span className="font-semibold">{formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}
