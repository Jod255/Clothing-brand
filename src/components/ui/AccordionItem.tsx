"use client";

import { useId, useState } from "react";

const VARIANTS = {
  faq: {
    trigger: "py-5 font-display text-sm font-bold uppercase tracking-[0.04em]",
    icon: "text-lg",
    body: "max-w-2xl pb-6 leading-relaxed text-stone",
  },
  compact: {
    trigger: "py-4 font-display text-[11px] font-bold uppercase tracking-[0.14em]",
    icon: "text-base",
    body: "pb-5 text-sm leading-relaxed text-stone",
  },
};

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  variant?: keyof typeof VARIANTS;
  headingLevel?: 2 | 3;
}

/**
 * Animated disclosure. The panel stays in the DOM (so search engines still read it) and
 * opens by transitioning its grid row from 0fr to 1fr, which animates to the content's natural height.
 */
export function AccordionItem({
  title,
  children,
  defaultOpen = false,
  variant = "faq",
  headingLevel = 3,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const styles = VARIANTS[variant];
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div>
      <Heading>
        <button
          type="button"
          id={`${id}-trigger`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((o) => !o)}
          className={`flex w-full cursor-pointer items-center justify-between gap-6 text-left ${styles.trigger}`}
        >
          {title}
          <span
            aria-hidden
            className={`${styles.icon} transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? "rotate-45" : ""}`}
          >
            +
          </span>
        </button>
      </Heading>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className={styles.body}>{children}</div>
        </div>
      </div>
    </div>
  );
}
