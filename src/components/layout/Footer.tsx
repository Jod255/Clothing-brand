import Link from "next/link";
import { SITE } from "@/lib/config";
import { GUIDES } from "@/lib/guides";
import { NewsletterForm } from "../marketing/NewsletterForm";
import type { NavCategory } from "./nav";
import { Wordmark } from "./Wordmark";

const columns = (categories: NavCategory[]) => [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All products" },
      ...categories.map((c) => ({ href: `/collections/${c.slug}`, label: c.label })),
    ],
  },
  {
    title: "Customer care",
    links: [
      { href: "/account", label: "My account" },
      { href: "/info/shipping", label: "Shipping" },
      { href: "/info/returns", label: "Returns & exchanges" },
      { href: "/info/size-guide", label: "Size guide" },
      { href: "/info/contact", label: "Contact" },
    ],
  },
  {
    title: "Brand",
    links: [
      { href: "/#about", label: "About" },
      { href: "/#faq", label: "FAQs" },
      { href: "/info/terms", label: "Terms & conditions" },
      { href: "/info/privacy", label: "Privacy policy" },
    ],
  },
  {
    title: "Guides",
    links: GUIDES.map((g) => ({ href: `/guides/${g.slug}`, label: g.navLabel })),
  },
];

// Methods Stripe Checkout can offer. Enable the matching ones in the Stripe dashboard.
const PAYMENT_METHODS = ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay", "Klarna"];

const HEADING = "font-display text-[11px] font-bold uppercase tracking-[0.16em] text-white";

export function Footer({ categories }: { categories: NavCategory[] }) {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_2fr]">
        <div className="space-y-6">
          <Wordmark className="text-lg text-white" />
          <p className="max-w-xs text-sm leading-relaxed text-cream/70">
            {SITE.tagline} Sign up for drop alerts and 10% off your first order.
          </p>
          <NewsletterForm />
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/70">
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">
                  {s.label} <span className="text-cream/50">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns(categories).map((col) => (
            <div key={col.title}>
              <h2 className={HEADING}>{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-cream/70 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className={HEADING}>Get in touch</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
              <li>
                <a href={`mailto:${SITE.contactEmail}`} className="hover:text-white">
                  {SITE.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 py-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {SITE.name} · United Kingdom
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Accepted payment methods">
            {PAYMENT_METHODS.map((m) => (
              <li key={m} className="border border-cream/20 px-2 py-1 text-[10px] uppercase tracking-[0.1em]">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
