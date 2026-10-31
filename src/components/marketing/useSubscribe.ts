"use client";

import { useState } from "react";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; code: string | null }
  | { status: "error"; message: string };

export function useSubscribe(source: "popup" | "footer") {
  const [state, setState] = useState<State>({ status: "idle" });

  async function subscribe(email: string) {
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = (await res.json()) as { code?: string | null; error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Try again.");
      setState({ status: "success", code: data.code ?? null });
    } catch (err) {
      setState({ status: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return { state, subscribe };
}
