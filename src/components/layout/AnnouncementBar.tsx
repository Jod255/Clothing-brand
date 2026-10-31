"use client";

import { SHIPPING } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import type { Drop } from "@/lib/types";
import { useUI } from "@/lib/ui";
import { Countdown } from "../drops/Countdown";

export function AnnouncementBar({ drop }: { drop: Drop | null }) {
  const setPrivateAccessOpen = useUI((s) => s.setPrivateAccessOpen);

  return (
    <div className="bg-charcoal px-4 py-2 text-center font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-cream sm:text-[11px]">
      {drop ? (
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>{drop.name}</span>
          <Countdown target={drop.startsAt} className="text-white" />
          <button
            type="button"
            onClick={() => setPrivateAccessOpen(true)}
            className="underline underline-offset-4 hover:text-white"
          >
            Get early access
          </button>
        </p>
      ) : (
        <p>Free UK shipping on orders over {formatPrice(SHIPPING.freeOverPence)}</p>
      )}
    </div>
  );
}
