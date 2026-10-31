import { NextResponse } from "next/server";
import { z } from "zod";
import { env } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";

const Body = z.object({
  email: z.email().max(254),
  source: z.enum(["popup", "footer"]).default("popup"),
});

/**
 * Private Access sign-up. Stores the email and returns the shared first-order discount code,
 * which must exist as a Stripe promotion code (customers enter it at checkout).
 */
export async function POST(request: Request) {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  const { email, source } = parsed.data;
  const code = env.privateAccessCode || null;

  if (!env.supabaseUrl || !env.supabaseSecretKey) {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Sign-ups aren't open yet." }, { status: 503 });
    }
    console.warn(`[subscribe] Supabase not configured; not saving ${email}.`);
    return NextResponse.json({ code });
  }

  const { error } = await createAdminClient()
    .from("subscribers")
    .upsert({ email: email.toLowerCase(), source }, { onConflict: "email", ignoreDuplicates: true });
  if (error) {
    console.error("[subscribe]", error.message);
    return NextResponse.json({ error: "Couldn't sign you up. Try again." }, { status: 500 });
  }

  return NextResponse.json({ code });
}
