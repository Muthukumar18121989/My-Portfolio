import type { Metadata } from "next";
import Link from "next/link";
import { confirmSignIn } from "./actions";
import { ConfirmButton } from "./confirm-button";

export const metadata: Metadata = {
  title: "Confirm sign in",
  robots: { index: false, follow: false },
};

// The magic-link email points here. Opening this page deliberately does NOT
// sign anyone in — it only renders a button. The one-time token is spent when
// the button's Server Action runs (a POST). Email security scanners (Outlook /
// Hotmail Safe Links, Gmail, corporate gateways) pre-fetch links with a GET, so
// if a plain GET consumed the token, it would already be gone by the time the
// real person clicked. Supabase documents this pattern for exactly that reason.
export default async function ConfirmSignInPage({
  searchParams,
}: {
  searchParams: Promise<{ token_hash?: string; type?: string; code?: string }>;
}) {
  const { token_hash, type, code } = await searchParams;
  const hasToken = Boolean((token_hash && type) || code);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-10 px-6 py-20">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-meta text-accent">Admin</span>
          <h1 className="text-display-lg text-fg">Confirm sign in</h1>
          <p className="text-sm text-fg-muted">
            One more click to finish signing in. This step stops email security scanners from using
            up your link before you do.
          </p>
        </div>

        {hasToken ? (
          <form action={confirmSignIn} className="flex flex-col gap-5">
            {token_hash && <input type="hidden" name="token_hash" value={token_hash} />}
            {type && <input type="hidden" name="type" value={type} />}
            {code && <input type="hidden" name="code" value={code} />}
            <ConfirmButton />
          </form>
        ) : (
          <p className="text-sm text-fg-muted" role="alert">
            This link is missing its sign-in token.{" "}
            <Link href="/admin/login" className="text-accent hover:underline">
              Request a new one
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
