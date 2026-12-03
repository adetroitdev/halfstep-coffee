# Halfstep Coffee Roasters

A storefront and café site for a fictional small-batch coffee roaster in Detroit, built with Next.js, React and Tailwind CSS.

> **Concept project.** Halfstep is not a real business. This site was built as a web development portfolio piece; no orders are processed and no payment is taken.

![Home page](public/screenshot-home.png)

## What it shows

- **Brand-led design system.** Each coffee is presented as a record sleeve, with the record's label color identifying the roast. The record artwork is drawn in SVG, so there are no image assets to load.
- **Working shopping cart.** Built with React context, saved to `localStorage`, and merges duplicate lines. It handles size and grind variants, quantity limits, and a free-shipping threshold.
- **Checkout with validation.** Field-level errors with `aria-invalid` and `aria-describedby`, focus moves to the first invalid field, and a confirmation page reads the order from `sessionStorage`.
- **Static generation.** Product pages are pre-rendered with `generateStaticParams`, and metadata is set for each page.
- **Accessibility.** Skip link, visible focus styles, labelled controls, `aria-pressed` filter buttons, a live region for filter results, and support for `prefers-reduced-motion`.
- **Responsive.** Layouts are designed for both mobile and desktop.

| Product page | Cart |
| --- | --- |
| ![Product page](public/screenshot-product.png) | ![Cart](public/screenshot-cart.png) |

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, featured coffees, roast schedule, subscription call to action |
| `/shop` | All coffees with roast filters |
| `/shop/[slug]` | Product detail with size, grind and quantity |
| `/cart` | Editable cart and order summary |
| `/checkout` | Validated shipping form (demo, no payment) |
| `/order` | Order confirmation |
| `/cafe` | Café locations, hours and menu |

## Tech

- Next.js 16 (App Router, Turbopack)
- React 19 and TypeScript
- Tailwind CSS 4
- Archivo variable font (self-hosted via Fontsource, using its width axis)
- lucide-react icons

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

The project deploys to Vercel with no configuration: import the repository and click **Deploy**.
