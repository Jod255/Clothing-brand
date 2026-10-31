"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { buttonClass } from "../ui/button";

export function SignInForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setStatus("sending");
    const { error } = await createSupabaseBrowserClient().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/account` },
    });
    if (error) {
      setStatus("error");
      setMessage(error.message);
      return;
    }
    setStatus("sent");
    setMessage(email);
  }

  if (status === "sent") {
    return (
      <p className="border border-line bg-white/60 px-4 py-5 text-sm leading-relaxed">
        Check <strong>{message}</strong> for your sign-in link. You can close this tab.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label htmlFor="login-email" className="font-display text-[11px] font-bold uppercase tracking-[0.14em]">
        Email
      </label>
      <input
        id="login-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        className="h-12 w-full border border-line bg-white px-4 text-sm outline-none focus:border-charcoal"
      />
      <button type="submit" disabled={status === "sending"} className={buttonClass("solid", "w-full")}>
        {status === "sending" ? "Sending…" : "Send sign-in link"}
      </button>
      {status === "error" && (
        <p className="text-xs" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
