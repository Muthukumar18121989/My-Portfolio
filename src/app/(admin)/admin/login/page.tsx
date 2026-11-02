import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

// Supabase auth error codes → plain-language reasons. Unknown codes fall back
// to the generic message rather than echoing raw error text into the page.
const LINK_ERROR_MESSAGES: Record<string, string> = {
  otp_expired:
    "That link has expired or was already used — only the newest email works. Request a new one below.",
  "missing-token":
    "That link had no sign-in token. If this keeps happening, the Supabase Magic Link email template must point to /auth/confirm with {{ .TokenHash }}.",
};
const DEFAULT_LINK_ERROR = "That link is invalid or expired — request a new one below.";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; reason?: string }>;
}) {
  const { error, reason } = await searchParams;
  const linkErrorMessage = (reason && LINK_ERROR_MESSAGES[reason]) || DEFAULT_LINK_ERROR;

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-10 px-6 py-20">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-meta text-accent">Admin</span>
          <h1 className="text-display-lg text-fg">Sign in</h1>
          <p className="text-sm text-fg-muted">
            A sign-in link will be emailed to the admin address.
          </p>
        </div>
        {error === "invalid-link" && (
          <p className="text-xs text-danger" role="alert">
            {linkErrorMessage}
          </p>
        )}
        <LoginForm />
      </div>
    </div>
  );
}
