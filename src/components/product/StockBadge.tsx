import { formatDropDate } from "@/lib/format";
import type { Availability } from "@/lib/stock";

const STYLES = {
  dark: "bg-charcoal text-cream",
  light: "bg-white text-charcoal",
  muted: "bg-stone text-white",
  moss: "bg-moss text-white",
  outline: "border border-charcoal bg-cream text-charcoal",
};

function badgeFor(availability: Availability): { label: string; style: keyof typeof STYLES } | null {
  switch (availability.kind) {
    case "coming_soon":
      return { label: "Coming soon", style: "light" };
    case "upcoming_drop":
      return { label: `Drops ${formatDropDate(availability.startsAt)}`, style: "dark" };
    case "sold_out":
      return { label: "Sold out", style: "muted" };
    case "available":
      if (availability.badge === "preorder") return { label: "Pre order", style: "dark" };
      if (availability.badge === "restocked") return { label: "Restocked", style: "moss" };
      if (availability.badge === "low_stock") return { label: "Low stock", style: "outline" };
      return null;
  }
}

export function StockBadge({ availability }: { availability: Availability }) {
  const badge = badgeFor(availability);
  if (!badge) return null;
  return (
    <span
      className={`inline-block px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.14em] ${STYLES[badge.style]}`}
    >
      {badge.label}
    </span>
  );
}
