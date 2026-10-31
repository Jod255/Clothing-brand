import { SITE } from "@/lib/config";

/** Text wordmark. Swap for the logo file once the brand supplies one. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display font-extrabold uppercase tracking-[var(--tracking-brand)] whitespace-nowrap ${className}`}
      style={{ fontStretch: "112%" }}
    >
      {SITE.name}
    </span>
  );
}
