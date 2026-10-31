import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PrivateAccessPopup } from "@/components/marketing/PrivateAccessPopup";
import { getActiveCategories, getUpcomingDrop } from "@/lib/catalog";
import { SITE } from "@/lib/config";
import { getSiteUrl } from "@/lib/env";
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
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s — ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_GB" },
};

export const revalidate = 60;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [drop, categories] = await Promise.all([getUpcomingDrop(), getActiveCategories()]);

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
        <PrivateAccessPopup />
      </body>
    </html>
  );
}
