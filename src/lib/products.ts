export type Roast = "Light" | "Medium" | "Dark" | "Espresso" | "Decaf" | "Sampler";

export type Product = {
  slug: string;
  name: string;
  roast: Roast;
  origin: string;
  notes: string[];
  price: number; // 12 oz bag, USD
  sleeve: string; // sleeve background color
  label: string; // record label color
  text: "light" | "dark"; // text color on the sleeve
  description: string;
  process: string;
  elevation: string;
};

export const products: Product[] = [
  {
    slug: "morning-session",
    name: "Morning Session",
    roast: "Light",
    origin: "Guji, Ethiopia",
    notes: ["Bergamot", "White peach", "Black tea"],
    price: 19,
    sleeve: "#b9a6d3",
    label: "#dda02b",
    text: "dark",
    description:
      "Bright and floral, like the first record you put on with the windows open. Best as a pour-over, a little cooler than you think.",
    process: "Washed",
    elevation: "1,900–2,200 m",
  },
  {
    slug: "slow-jam",
    name: "Slow Jam",
    roast: "Medium",
    origin: "Huila, Colombia",
    notes: ["Caramel", "Red apple", "Cocoa"],
    price: 18,
    sleeve: "#dda02b",
    label: "#2b1a30",
    text: "dark",
    description:
      "Our everyday coffee. Sweet, round and easy to love in a drip machine, a French press or a thermos on the way to work.",
    process: "Washed",
    elevation: "1,600–1,800 m",
  },
  {
    slug: "low-end",
    name: "Low End",
    roast: "Dark",
    origin: "Aceh, Sumatra",
    notes: ["Dark chocolate", "Cedar", "Molasses"],
    price: 17,
    sleeve: "#1d6863",
    label: "#e58e78",
    text: "light",
    description:
      "Heavy body and a long finish. Stands up to milk and sugar, and still tastes like coffee when you drink it black.",
    process: "Wet-hulled",
    elevation: "1,400–1,600 m",
  },
  {
    slug: "remix",
    name: "Remix",
    roast: "Espresso",
    origin: "Brazil and Guatemala",
    notes: ["Hazelnut", "Brown sugar", "Cherry"],
    price: 18,
    sleeve: "#e58e78",
    label: "#1d6863",
    text: "dark",
    description:
      "The blend behind the bar at both cafés. Built for espresso and milk drinks, forgiving on a home machine.",
    process: "Natural and washed",
    elevation: "1,100–1,700 m",
  },
  {
    slug: "interlude",
    name: "Interlude",
    roast: "Decaf",
    origin: "Chiapas, Mexico",
    notes: ["Milk chocolate", "Almond", "Raisin"],
    price: 18,
    sleeve: "#8fa383",
    label: "#b9a6d3",
    text: "dark",
    description:
      "Swiss Water decaf that doesn't taste like a compromise. For the 9 p.m. cup and the friends who can't do caffeine.",
    process: "Swiss Water decaf",
    elevation: "1,300–1,500 m",
  },
  {
    slug: "liner-notes",
    name: "Liner Notes",
    roast: "Sampler",
    origin: "Three rotating origins",
    notes: ["A light", "a medium", "a dark"],
    price: 24,
    sleeve: "#2b1a30",
    label: "#dda02b",
    text: "light",
    description:
      "Three 4 oz bags from this month's roasts, with a card on each one. The easiest way to find your favorite.",
    process: "Varies",
    elevation: "Varies",
  },
];

export const sizes = [
  { id: "12oz", label: "12 oz", multiplier: 1 },
  { id: "2lb", label: "2 lb", multiplier: 2.4 },
] as const;

export const grinds = [
  "Whole bean",
  "Drip",
  "Pour-over",
  "Espresso",
  "French press",
] as const;

export type SizeId = (typeof sizes)[number]["id"];
export type Grind = (typeof grinds)[number];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function priceFor(product: Product, size: SizeId) {
  if (product.roast === "Sampler") return product.price;
  const s = sizes.find((x) => x.id === size)!;
  return Math.round(product.price * s.multiplier);
}

export function formatPrice(n: number) {
  return `$${n.toFixed(2)}`;
}
