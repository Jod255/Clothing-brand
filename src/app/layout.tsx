import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchDialog, type SearchEntry } from "@/components/layout/SearchDialog";
import { PrivateAccessPopup } from "@/components/marketing/PrivateAccessPopup";
import { getActiveCategories, getProducts, getUpcomingDrop } from "@/lib/catalog";
import { SITE } from "@/lib/config";
import { INFO_PAGES } from "@/lib/content";
import { getSiteUrl } from "@/lib/env";
import { formatPrice } from "@/lib/format";
import { GUIDES } from "@/lib/guides";
import type { Product } from "@/lib/types";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: `${SITE.name} | Oversized Heavyweight Hoodies UK`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_GB" },
};

export const revalidate = 60;

function searchEntries(products: Product[]): SearchEntry[] {
  return [
    ...products.map((p) => ({
      href: `/products/${p.slug}`,
      title: p.name,
      detail: formatPrice(p.pricePence),
      keywords: `${p.colour} ${p.category} ${p.description}`,
    })),
    ...GUIDES.map((g) => ({
      href: `/guides/${g.slug}`,
      title: g.navLabel,
      detail: "Guide",
      keywords: `${g.title} ${g.description}`,
    })),
    ...Object.entries(INFO_PAGES).map(([slug, page]) => ({
      href: `/info/${slug}`,
      title: page.title,
      detail: "Help",
      keywords: page.sections.map((s) => `${s.heading} ${s.body}`).join(" "),
    })),
    { href: "/#faq", title: "FAQs", detail: "Help", keywords: "questions delivery returns refunds sizing" },
  ];
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [drop, categories, products] = await Promise.all([
    getUpcomingDrop(),
    getActiveCategories(),
    getProducts(),
  ]);

  return (
    <html lang="en-GB" className={`${archivo.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only z-50 bg-charcoal px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <AnnouncementBar drop={drop} />
        <Header categories={categories} />
        <main id="main">{children}</main>
        <Footer categories={categories} />
        <CartDrawer />
        <MobileMenu categories={categories} />
        <SearchDialog entries={searchEntries(products)} />
        <PrivateAccessPopup />
      </body>
    </html>
  );
}
