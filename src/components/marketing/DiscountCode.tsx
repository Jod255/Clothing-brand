"use client";

import { useState } from "react";

export function DiscountCode({ code, tone = "light" }: { code: string; tone?: "light" | "dark" }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the code is still visible to copy by hand.
    }
  }

  const border = tone === "light" ? "border-charcoal" : "border-cream/40";
  return (
    <div className={`flex items-stretch border border-dashed ${border}`}>
      <span className="flex-1 px-4 py-3 font-display text-sm font-bold tracking-[0.2em]">{code}</span>
      <button
        type="button"
        onClick={copy}
        className={`border-l border-dashed ${border} px-4 font-display text-[11px] font-semibold uppercase tracking-[0.14em]`}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
