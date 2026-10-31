import Link from "next/link";
import type { Category } from "@/lib/types";
import type { NavCategory } from "../layout/nav";

export function CategoryTabs({ categories, active }: { categories: NavCategory[]; active?: Category }) {
  const tabs = [
    { href: "/shop", label: "All", slug: undefined },
    ...categories.map((c) => ({ href: `/collections/${c.slug}`, label: c.label, slug: c.slug })),
  ];
  return (
    <nav aria-label="Categories" className="mb-10 flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const current = tab.slug === active;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={current ? "page" : undefined}
            className={`border px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
              current ? "border-charcoal bg-charcoal text-cream" : "border-line hover:border-charcoal"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
