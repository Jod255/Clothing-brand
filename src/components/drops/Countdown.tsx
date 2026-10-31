"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getTimeParts } from "@/lib/format";

interface CountdownProps {
  target: string;
  /** "compact" for the announcement bar, "blocks" for large displays. */
  variant?: "compact" | "blocks";
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Counts down to a drop. Renders placeholders until mounted so server and client HTML match,
 * and refreshes the page at zero so the server re-checks what's purchasable.
 */
export function Countdown({ target, variant = "compact", className = "" }: CountdownProps) {
  const router = useRouter();
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const end = new Date(target).getTime();
    let refreshed = false;
    const tick = () => {
      const ms = end - Date.now();
      setRemaining(Math.max(0, ms));
      if (ms <= 0 && !refreshed) {
        refreshed = true;
        router.refresh();
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target, router]);

  const parts = remaining === null ? null : getTimeParts(remaining);
  const units = [
    { label: "Days", short: "d", value: parts?.days },
    { label: "Hours", short: "h", value: parts?.hours },
    { label: "Minutes", short: "m", value: parts?.minutes },
    { label: "Seconds", short: "s", value: parts?.seconds },
  ];

  if (variant === "compact") {
    return (
      <span className={`font-display tabular-nums ${className}`} role="timer" aria-live="off">
        {units.map((u) => `${u.value === undefined ? "--" : pad(u.value)}${u.short}`).join(" ")}
      </span>
    );
  }

  return (
    <div className={`flex gap-2 sm:gap-3 ${className}`} role="timer" aria-live="off">
      {units.map((u) => (
        <div key={u.label} className="min-w-16 border border-line bg-white/60 px-3 py-3 text-center sm:min-w-20">
          <div className="font-display text-2xl font-bold tabular-nums sm:text-3xl">
            {u.value === undefined ? "--" : pad(u.value)}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-stone">{u.label}</div>
        </div>
      ))}
    </div>
  );
}
