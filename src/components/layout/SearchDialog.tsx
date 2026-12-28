"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useUI } from "@/lib/ui";
import { useDialog } from "../ui/useDialog";

export interface SearchEntry {
  href: string;
  title: string;
  detail: string;
  /** Extra text to match on that isn't shown. */
  keywords: string;
}

function search(entries: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return entries.filter((e) => {
    const text = `${e.title} ${e.detail} ${e.keywords}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

/** Site search over products, guides and help pages. The index is small, so it filters in the browser. */
export function SearchDialog({ entries }: { entries: SearchEntry[] }) {
  const open = useUI((s) => s.searchOpen);
  const setSearchOpen = useUI((s) => s.setSearchOpen);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const close = useCallback(() => {
    setSearchOpen(false);
    setQuery("");
  }, [setSearchOpen]);
  const ref = useDialog(open, close);
  const results = search(entries, query);

  return (
    <dialog
      ref={ref}
      aria-label="Search"
      className="mx-0 mb-auto mt-0 max-h-dvh w-full max-w-none bg-cream p-0 text-charcoal backdrop:bg-charcoal/40"
    >
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <form
          role="search"
          className="flex items-center gap-4 border-b border-charcoal"
          onSubmit={(e) => {
            e.preventDefault();
            if (!results[0]) return;
            close();
            router.push(results[0].href);
          }}
        >
          <input
            type="search"
            aria-label="Search the store"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-14 min-w-0 flex-1 bg-transparent font-display text-xl font-bold outline-none placeholder:text-stone/60"
          />
          <button
            type="button"
            onClick={close}
            className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] hover:text-stone"
          >
            Close
          </button>
        </form>

        <p className="sr-only" role="status">
          {query ? `${results.length} results` : ""}
        </p>
        {results.length === 0 ? (
          <p className="py-8 text-sm text-stone">Nothing found for &quot;{query}&quot;.</p>
        ) : (
          <ul className="max-h-[60dvh] divide-y divide-line overflow-y-auto">
            {results.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  onClick={close}
                  className="flex items-baseline justify-between gap-4 py-4 hover:text-stone"
                >
                  <span className="font-display text-sm font-bold uppercase tracking-[0.04em]">{r.title}</span>
                  <span className="shrink-0 text-xs text-stone">{r.detail}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
