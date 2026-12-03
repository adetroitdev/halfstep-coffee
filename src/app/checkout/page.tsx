"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { shippingFor, useCart } from "@/lib/cart";
import { formatPrice, getProduct } from "@/lib/products";

type Fields = {
  email: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
};

const empty: Fields = {
  email: "",
  name: "",
  address: "",
  city: "",
  state: "",
  zip: "",
};

function validate(f: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!/^\S+@\S+\.\S+$/.test(f.email))
    errors.email = "Enter an email address like name@example.com.";
  if (f.name.trim().length < 2) errors.name = "Enter the name for delivery.";
  if (f.address.trim().length < 4) errors.address = "Enter a street address.";
  if (!f.city.trim()) errors.city = "Enter a city.";
  if (!/^[A-Za-z]{2}$/.test(f.state.trim()))
    errors.state = "Use 2 letters, like MI.";
  if (!/^\d{5}$/.test(f.zip.trim())) errors.zip = "Enter 5 digits.";
  return errors;
}

export default function CheckoutPage() {
  const { lines, subtotal, ready, clear } = useCart();
  const router = useRouter();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [submitting, setSubmitting] = useState(false);
  const shipping = shippingFor(subtotal);

  function update(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setSubmitting(true);
    const order = {
      id: `HS-${Math.floor(100000 + Math.random() * 900000)}`,
      name: fields.name.trim().split(" ")[0],
      email: fields.email.trim(),
      total: subtotal + shipping,
    };
    try {
      sessionStorage.setItem("halfstep-order", JSON.stringify(order));
    } catch {
      // Confirmation page falls back to a generic message.
    }
    clear();
    router.push("/order");
  }

  if (ready && lines.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14">
        <h1 className="display text-5xl">Checkout</h1>
        <p className="mt-6 text-lg">
          There&apos;s nothing in your cart yet.{" "}
          <Link href="/shop" className="underline underline-offset-4 font-semibold">
            Shop coffee
          </Link>
        </p>
      </div>
    );
  }

  const field = (
    key: keyof Fields,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div>
      <label htmlFor={key} className="block font-semibold">
        {label}
      </label>
      <input
        id={key}
        value={fields[key]}
        onChange={(e) => update(key, e.target.value)}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        className="mt-2 h-12 w-full border-2 border-ink bg-paper px-3 aria-invalid:border-rose aria-invalid:bg-rose/10"
        {...props}
      />
      {errors[key] && (
        <p id={`${key}-error`} className="mt-1.5 text-sm font-medium text-[#a8432c]">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14">
      <h1 className="display text-5xl sm:text-6xl">Checkout</h1>
      <div className="mt-10 grid lg:grid-cols-[1fr_22rem] gap-12 items-start">
        <form onSubmit={handleSubmit} noValidate className="space-y-8 max-w-xl">
          <fieldset className="space-y-5">
            <legend className="text-xl font-bold mb-4">Contact</legend>
            {field("email", "Email", { type: "email", autoComplete: "email" })}
          </fieldset>
          <fieldset className="space-y-5">
            <legend className="text-xl font-bold mb-4">Shipping address</legend>
            {field("name", "Full name", { autoComplete: "name" })}
            {field("address", "Street address", {
              autoComplete: "street-address",
            })}
            <div className="grid grid-cols-[1fr_5rem_7rem] gap-4">
              {field("city", "City", { autoComplete: "address-level2" })}
              {field("state", "State", {
                autoComplete: "address-level1",
                maxLength: 2,
              })}
              {field("zip", "ZIP", {
                autoComplete: "postal-code",
                inputMode: "numeric",
                maxLength: 5,
              })}
            </div>
          </fieldset>
          <div className="border-2 border-dashed border-ink p-5">
            <h2 className="font-bold">Payment</h2>
            <p className="mt-1 text-ink-soft">
              This is a demo store, so no payment is taken. In production this
              step hands off to Stripe Checkout.
            </p>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="h-13 px-8 bg-ink text-paper font-semibold shadow-[5px_5px_0_0_#dda02b] disabled:opacity-60"
          >
            {submitting ? "Placing order…" : "Place demo order"}
          </button>
        </form>

        <aside className="bg-paper-deep p-6 sm:p-8">
          <h2 className="text-xl font-bold">In your order</h2>
          <ul className="mt-4 space-y-3">
            {lines.map((l) => {
              const p = getProduct(l.slug);
              if (!p) return null;
              return (
                <li key={`${l.slug}-${l.size}-${l.grind}`} className="flex justify-between gap-4">
                  <span>
                    {l.qty} × {p.name}
                  </span>
                </li>
              );
            })}
          </ul>
          <dl className="mt-5 pt-4 border-t-2 border-ink space-y-2">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <dt>Total</dt>
              <dd>{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
