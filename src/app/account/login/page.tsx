import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignInForm } from "@/components/account/SignInForm";
import { PageHeading } from "@/components/layout/PageHeading";
import { isSupabaseConfigured } from "@/lib/env";
import { getCurrentUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await getCurrentUser()) redirect("/account");
  const { error } = await searchParams;

  return (
    <div className="mx-auto max-w-md px-4 py-20 sm:px-6">
      <PageHeading eyebrow="Account" title="Sign in">
        <p className="mt-4 text-sm leading-relaxed text-stone">
          Enter your email and we&apos;ll send you a sign-in link. No password needed. New here? The same link
          creates your account.
        </p>
      </PageHeading>
      {error && (
        <p className="mb-6 border border-charcoal px-4 py-3 text-sm" role="alert">
          That sign-in link has expired or was already used. Request a new one.
        </p>
      )}
      {isSupabaseConfigured ? (
        <SignInForm />
      ) : (
        <p className="text-sm text-stone">Accounts aren&apos;t switched on yet.</p>
      )}
    </div>
  );
}
