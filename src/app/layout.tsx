import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConceptBanner } from "@/components/ConceptBanner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Halfstep Coffee Roasters",
    template: "%s | Halfstep Coffee Roasters",
  },
  description:
    "Small-batch coffee roasted in Detroit. Shop beans online or visit our two cafés. (Concept project.)",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-ink text-paper px-3 py-2 z-50"
          >
            Skip to content
          </a>
          <ConceptBanner />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
