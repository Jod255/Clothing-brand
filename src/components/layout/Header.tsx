"use client";

import Link from "next/link";
import { cartCount, useCart } from "@/lib/cart";
import { SITE } from "@/lib/config";
import { useUI } from "@/lib/ui";
import { primaryNav, type NavCategory } from "./nav";
import { Wordmark } from "./Wordmark";

const UTILITY =
  "whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.14em] hover:text-stone";

export function Header({ categories }: { categories: NavCategory[] }) {
  const count = useCart((s) => cartCount(s.items));
  const setCartOpen = useUI((s) => s.setCartOpen);
  const setMenuOpen = useUI((s) => s.setMenuOpen);
  const setSearchOpen = useUI((s) => s.setSearchOpen);
  const setPrivateAccessOpen = useUI((s) => s.setPrivateAccessOpen);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6">
        <nav aria-label="Main" className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={`${UTILITY} xl:hidden`}
            aria-label="Open menu"
          >
            Menu
          </button>
          <ul className="hidden items-center gap-4 xl:flex 2xl:gap-7">
            {primaryNav(categories)
              .filter((item) => item.href !== "/#about")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={UTILITY}>
                    {item.label}
                  </Link>
                </li>
              ))}
            <li>
              <button type="button" onClick={() => setPrivateAccessOpen(true)} className={UTILITY}>
                S&amp;S Club
              </button>
            </li>
          </ul>
        </nav>

        <Link href="/" aria-label={`${SITE.name} home`} className="justify-self-center">
          <Wordmark className="text-sm sm:text-base" />
        </Link>

        <div className="flex items-center justify-end gap-5 sm:gap-6">
          <button type="button" onClick={() => setSearchOpen(true)} className={`${UTILITY} hidden sm:inline`}>
            Search
          </button>
          <Link href="/account" className={`${UTILITY} hidden sm:inline`}>
            Account
          </Link>
          <button type="button" onClick={() => setCartOpen(true)} className={UTILITY}>
            Basket{count > 0 && <span className="tabular-nums"> ({count})</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
