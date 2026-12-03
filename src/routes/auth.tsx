import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { errorText, field, label } from "@/components/admin/styles";
import { Logo } from "@/components/site/Logo";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin sign in — Aadorique" },
      { name: "description", content: "Sign in to the Aadorique admin panel." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "forgot";

const titles: Record<Mode, string> = {
  signin: "Admin sign in",
  signup: "Create the admin account",
  forgot: "Reset your password",
};

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  // Already signed in: go straight to the panel.
  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => {
      if (data.user) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  const switchMode = (next: Mode) => {
    setMode(next);
    setError("");
    setSent("");
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setSent("");
    try {
      if (mode === "signin") {
        const { error: failure } = await supabase.auth.signInWithPassword({ email, password });
        if (failure) {
          setError(
            failure.message.toLowerCase().includes("confirm")
              ? "Please confirm your email first: open the link we sent you."
              : "That email or password is not right.",
          );
          return;
        }
        await navigate({ to: "/admin", replace: true });
      } else if (mode === "signup") {
        const { data, error: failure } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth` },
        });
        if (failure) {
          setError(failure.message);
          return;
        }
        if (data.session) await navigate({ to: "/admin", replace: true });
        else setSent("Check your email and open the link to confirm, then sign in here.");
      } else {
        const { error: failure } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (failure) {
          setError(failure.message);
          return;
        }
        setSent("If that email has an account, a reset link is on its way.");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 py-12">
      <Link to="/" aria-label="Aadorique home">
        <Logo tone="maroon" className="h-8" />
      </Link>
      <form
        onSubmit={(event) => void submit(event)}
        className="mt-10 w-full max-w-[400px] border border-hairline bg-ivory p-7 sm:p-9"
      >
        <h1 className="font-serif text-[30px] leading-tight font-medium">{titles[mode]}</h1>

        <div className="mt-7">
          <label htmlFor="auth-email" className={label}>
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={field}
          />
        </div>

        {mode !== "forgot" ? (
          <div className="mt-5">
            <label htmlFor="auth-password" className={label}>
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              required
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={field}
            />
          </div>
        ) : null}

        {error ? (
          <p role="alert" className={errorText}>
            {error}
          </p>
        ) : null}
        {sent ? (
          <p role="status" className="mt-4 border border-hairline px-3 py-2.5 text-[14px]">
            {sent}
          </p>
        ) : null}

        <button type="submit" disabled={busy} className="btn btn-solid mt-7 w-full disabled:opacity-60">
          {mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
        </button>

        <div className="mt-6 flex flex-col items-start gap-1 text-[14px] text-burgundy">
          {mode !== "signin" ? (
            <button type="button" onClick={() => switchMode("signin")} className="min-h-9 underline underline-offset-4">
              Back to sign in
            </button>
          ) : (
            <>
              <button type="button" onClick={() => switchMode("forgot")} className="min-h-9 underline underline-offset-4">
                Forgot password?
              </button>
              <button type="button" onClick={() => switchMode("signup")} className="min-h-9 underline underline-offset-4">
                First time? Create the admin account
              </button>
            </>
          )}
        </div>
      </form>
    </section>
  );
}
