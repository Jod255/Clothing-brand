"use client";

import { useId } from "react";
import { DiscountCode } from "./DiscountCode";
import { useSubscribe } from "./useSubscribe";

export function NewsletterForm() {
  const { state, subscribe } = useSubscribe("footer");
  const id = useId();

  if (state.status === "success") {
    return (
      <div className="space-y-3">
        <p className="text-sm">You&apos;re on the list.</p>
        {state.code && <DiscountCode code={state.code} tone="dark" />}
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const email = new FormData(e.currentTarget).get("email");
        if (typeof email === "string") subscribe(email);
      }}
    >
      <label htmlFor={id} className="sr-only">
        Email
      </label>
      <div className="flex max-w-sm border border-cream/40 focus-within:border-cream">
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email"
          className="h-12 min-w-0 flex-1 bg-transparent px-4 text-sm text-cream outline-none placeholder:text-cream/50"
        />
        <button
          type="submit"
          disabled={state.status === "loading"}
          aria-label="Sign up"
          className="px-4 text-lg hover:text-white disabled:opacity-50"
        >
          →
        </button>
      </div>
      {state.status === "error" && (
        <p className="mt-2 text-xs" role="alert">
          {state.message}
        </p>
      )}
    </form>
  );
}
