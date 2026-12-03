import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cafés and menu" };

const cafes = [
  {
    name: "Livernois",
    area: "Avenue of Fashion",
    street: "Livernois Ave, Detroit",
    hours: [
      ["Monday to Friday", "6:30 a.m. – 4 p.m."],
      ["Saturday and Sunday", "8 a.m. – 5 p.m."],
    ],
    note: "Our roastery and first café. Watch the Tuesday and Friday roasts through the back window.",
    color: "bg-lilac",
  },
  {
    name: "Corktown",
    area: "Michigan Ave",
    street: "Michigan Ave, Detroit",
    hours: [
      ["Monday to Friday", "7 a.m. – 3 p.m."],
      ["Saturday and Sunday", "8 a.m. – 6 p.m."],
      ["Friday nights", "Records and decaf until 10 p.m."],
    ],
    note: "A listening bar with a wall of records. Bring one in and we'll put it on.",
    color: "bg-rose",
  },
];

const menu: { section: string; items: [string, string, string?][] }[] = [
  {
    section: "Espresso",
    items: [
      ["Espresso", "3.25", "Remix blend, or ask for the single origin"],
      ["Cortado", "4.25"],
      ["Cappuccino", "4.75"],
      ["Latte", "5.25", "Oat, almond or whole milk"],
      ["Mocha", "5.75", "Made with Detroit-made dark chocolate"],
    ],
  },
  {
    section: "Brewed",
    items: [
      ["Drip coffee", "3.00", "Free refill if you stay"],
      ["Pour-over", "5.00", "Any coffee on the shelf"],
      ["Cold brew", "4.75", "Steeped 18 hours"],
    ],
  },
  {
    section: "House drinks",
    items: [
      ["B-side", "6.00", "Cold brew, maple, orange peel, cream"],
      ["Slow Jam latte", "6.25", "Brown sugar, cinnamon, espresso"],
      ["Interlude tonic", "5.50", "Decaf espresso over tonic and lime"],
    ],
  },
];

export default function CafePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14">
      <h1 className="display text-5xl sm:text-6xl">Cafés and menu</h1>
      <p className="mt-4 text-lg text-ink-soft max-w-xl">
        Two cafés, same coffee. Walk-ins only, and the Wi-Fi password is on the
        receipt.
      </p>

      <div className="mt-12 grid md:grid-cols-2 gap-8">
        {cafes.map((c) => (
          <article key={c.name} className="border-2 border-ink">
            <div className={`${c.color} p-6 sm:p-8 border-b-2 border-ink`}>
              <p className="condensed">{c.area}</p>
              <h2 className="display text-4xl mt-1">{c.name}</h2>
            </div>
            <div className="p-6 sm:p-8">
              <p>{c.note}</p>
              <p className="mt-4 font-semibold">{c.street}</p>
              <dl className="mt-5 space-y-2">
                {c.hours.map(([d, h]) => (
                  <div key={d} className="flex justify-between gap-4 border-b border-ink/20 pb-2">
                    <dt>{d}</dt>
                    <dd className="font-medium text-right">{h}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-24">
        <h2 className="display text-4xl sm:text-5xl">Menu</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-10">
          {menu.map((m) => (
            <div key={m.section}>
              <h3 className="text-xl font-bold border-b-2 border-ink pb-2">
                {m.section}
              </h3>
              <ul className="mt-4 space-y-4">
                {m.items.map(([name, price, desc]) => (
                  <li key={name}>
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold">{name}</span>
                      <span className="flex-1 border-b-2 border-dotted border-ink/30 translate-y-[-4px]" aria-hidden />
                      <span className="font-semibold">${price}</span>
                    </div>
                    {desc && <p className="text-sm text-ink-soft mt-0.5">{desc}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
