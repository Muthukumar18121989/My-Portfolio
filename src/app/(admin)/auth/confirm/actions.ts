"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Only the two OTP types a magic-link email can carry. Anything else (e.g. a
// hand-edited type=recovery) is rejected rather than passed to verifyOtp.
const ALLOWED_TYPES = ["email", "magiclink"] as const;
type AllowedType = (typeof ALLOWED_TYPES)[number];

function isAllowedType(value: string): value is AllowedType {
  return (ALLOWED_TYPES as readonly string[]).includes(value);
}

export async function confirmSignIn(formData: FormData) {
  const tokenHash = String(formData.get("token_hash") ?? "");
  const type = String(formData.get("type") ?? "");
  const code = String(formData.get("code") ?? "");

  const supabase = await createClient();
  let failure: string | null = null;

  if (tokenHash && isAllowedType(type)) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (error) failure = error.code ?? "verify-failed";
  } else if (code) {
    // Fallback for a link built from Supabase's default {{ .ConfirmationURL }}
    // template, which comes back with a PKCE ?code= instead of a token_hash.
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) failure = error.code ?? "verify-failed";
  } else {
    failure = "missing-token";
  }

  // redirect() throws, so it stays outside any try/catch.
  if (failure) {
    redirect(`/admin/login?error=invalid-link&reason=${encodeURIComponent(failure)}`);
  }
  redirect("/admin");
}
