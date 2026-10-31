type Variant = "solid" | "outline" | "light";

const BASE =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal disabled:cursor-not-allowed disabled:opacity-50";

const VARIANTS: Record<Variant, string> = {
  solid: "bg-charcoal text-cream hover:bg-stone",
  outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream",
  light: "bg-white text-charcoal hover:bg-cream-deep",
};

/** Class string for buttons and button-styled links, so both stay consistent. */
export function buttonClass(variant: Variant = "solid", extra = "") {
  return `${BASE} ${VARIANTS[variant]} ${extra}`.trim();
}
