"use client";

import Link from "next/link";
import { useCallback } from "react";
import { useUI } from "@/lib/ui";
import { useDialog } from "../ui/useDialog";
import { primaryNav, type NavCategory } from "./nav";
import { Wordmark } from "./Wordmark";

const LINK = "block py-3 font-display text-2xl font-bold uppercase tracking-[0.04em]";

export function MobileMenu({ categories }: { categories: NavCategory[] }) {
  const open = useUI((s) => s.menuOpen);
  const setMenuOpen = useUI((s) => s.setMenuOpen);
  const setSearchOpen = useUI((s) => s.setSearchOpen);
  const setPrivateAccessOpen = useUI((s) => s.setPrivateAccessOpen);
  const close = useCallback(() => setMenuOpen(false), [setMenuOpen]);
  const ref = useDialog(open, close);

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      className="m-0 h-dvh max-h-none w-full max-w-sm bg-cream p-0 text-charcoal backdrop:bg-charcoal/40"
    >
      <div className="flex h-full flex-col px-6 py-5">
        <div className="flex items-center justify-between">
          <Wordmark className="text-sm" />
          <button
            type="button"
            onClick={close}
            className="font-display text-[11px] font-semibold uppercase tracking-[0.14em]"
          >
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-10">
          <ul>
            <li className="border-b border-line">
              <button type="button" onClick={() => setSearchOpen(true)} className={`${LINK} w-full text-left`}>
                Search
              </button>
            </li>
            {primaryNav(categories).map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} onClick={close} className={LINK}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="border-b border-line">
              <button type="button" onClick={() => setPrivateAccessOpen(true)} className={`${LINK} w-full text-left`}>
                S&amp;S Club
              </button>
            </li>
            <li className="border-b border-line">
              <Link href="/account" onClick={close} className={LINK}>
                Account
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </dialog>
  );
}
