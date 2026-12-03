import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { errorText, field, label } from "@/components/admin/styles";
import { Logo } from "@/components/site/Logo";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set a new password — Aadorique" },
      { name: "description", content: "Set a new password for the Aadorique admin panel." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    const { error: failure } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (failure) {
      setError("This reset link has expired or was already used. Ask for a new one from the sign-in page.");
      return;
    }
    await navigate({ to: "/admin", replace: true });
  };

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 py-12">
      <Logo tone="maroon" className="h-8" />
      <form
        onSubmit={(event) => void submit(event)}
        className="mt-10 w-full max-w-[400px] border border-hairline bg-ivory p-7 sm:p-9"
      >
        <h1 className="font-serif text-[30px] leading-tight font-medium">Set a new password</h1>
        <div className="mt-7">
          <label htmlFor="new-password" className={label}>
            New password
          </label>
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={field}
          />
        </div>
        {error ? (
          <p role="alert" className={errorText}>
            {error}
          </p>
        ) : null}
        <button type="submit" disabled={busy} className="btn btn-solid mt-7 w-full disabled:opacity-60">
          Save password
        </button>
      </form>
    </section>
  );
}
