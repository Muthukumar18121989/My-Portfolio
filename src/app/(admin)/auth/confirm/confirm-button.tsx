"use client";

import { useFormStatus } from "react-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Disables itself while the Server Action runs — a double-click would send a
// second verifyOtp with an already-spent token and bounce to the error page.
function ConfirmButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" className="self-start" loading={pending}>
      {pending ? "Signing in..." : "Continue to admin"}
      {!pending && <ArrowRight className="size-4" aria-hidden="true" />}
    </Button>
  );
}

export { ConfirmButton };
