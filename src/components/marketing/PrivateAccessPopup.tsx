"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId } from "react";
import { useUI } from "@/lib/ui";
import { Silhouette } from "../product/Silhouette";
import { buttonClass } from "../ui/button";
import { useDialog } from "../ui/useDialog";
import { DiscountCode } from "./DiscountCode";
import { useSubscribe } from "./useSubscribe";

const SEEN_KEY = "ss-private-access-seen";
const AUTO_OPEN_DELAY_MS = 8000;
const NO_AUTO_OPEN = ["/account", "/checkout", "/auth"];

function hasSeen() {
  try {
    return localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage blocked: the popup may show again next visit, which is acceptable.
  }
}

/** Khair-style S&S Club popup: email sign-up for 10% off and early drop access. */
export function PrivateAccessPopup() {
  const open = useUI((s) => s.privateAccessOpen);
  const setOpen = useUI((s) => s.setPrivateAccessOpen);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), [setOpen]);
  const ref = useDialog(open, close);
  const { state, subscribe } = useSubscribe("popup");
  const titleId = useId();

  // Show once per browser, a few seconds into the first visit.
  useEffect(() => {
    if (hasSeen() || NO_AUTO_OPEN.some((p) => pathname.startsWith(p))) return;
    const id = window.setTimeout(() => {
      // Never cover an open basket, search or menu. It gets another chance on the next page.
      if (document.querySelector("dialog[open]")) return;
      markSeen();
      setOpen(true);
    }, AUTO_OPEN_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [pathname, setOpen]);

  useEffect(() => {
    if (open) markSeen();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2rem)] max-w-3xl bg-white p-0 text-charcoal backdrop:bg-charcoal/50"
    >
      <div className="grid sm:grid-cols-2">
        <div className="relative hidden aspect-[4/5] items-center justify-center bg-stone p-10 sm:flex">
          <Silhouette kind="hoodie" className="h-full w-full text-charcoal" />
        </div>

        <div className="relative flex flex-col justify-center px-6 py-12 sm:px-10">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 h-8 w-8 text-xl leading-none hover:text-stone"
          >
            ×
          </button>

          <h2 id={titleId} className="text-center font-display text-2xl font-extrabold uppercase leading-tight">
            Join S&amp;S Club
          </h2>

          {state.status === "success" ? (
            <div className="mt-6 space-y-4 text-center">
              <p className="text-sm">You&apos;re in. We&apos;ll email you before every drop.</p>
              {state.code && (
                <>
                  <p className="text-sm text-stone">Your 10% code for your first order:</p>
                  <DiscountCode code={state.code} />
                </>
              )}
              <button type="button" onClick={close} className={buttonClass("solid", "w-full")}>
                Continue
              </button>
            </div>
          ) : (
            <>
              <p className="mt-3 text-center text-sm leading-relaxed text-stone">
                Get 10% off your first order, plus early access to new drops and limited releases.
              </p>
              <form
                className="mt-6 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const email = new FormData(e.currentTarget).get("email");
                  if (typeof email === "string") subscribe(email);
                }}
              >
                <label className="sr-only" htmlFor={`${titleId}-email`}>
                  Email
                </label>
                <input
                  id={`${titleId}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email"
                  className="h-12 w-full border border-line bg-white px-4 text-sm outline-none focus:border-charcoal"
                />
                <button
                  type="submit"
                  disabled={state.status === "loading"}
                  className={buttonClass("solid", "w-full")}
                >
                  {state.status === "loading" ? "Joining…" : "Unlock 10% off"}
                </button>
                {state.status === "error" && (
                  <p className="text-center text-xs" role="alert">
                    {state.message}
                  </p>
                )}
              </form>
              <p className="mt-4 text-center text-[11px] leading-relaxed text-stone">
                By signing up you agree to receive marketing emails. See our{" "}
                <Link href="/info/privacy" onClick={close} className="underline underline-offset-2">
                  privacy policy
                </Link>
                .
              </p>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
