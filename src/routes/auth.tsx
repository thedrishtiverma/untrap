import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Logo } from "@/components/Logo";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { SignalMap } from "@/components/SignalMap";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in · UNTRAP" },
      { name: "description", content: "Sign in or create your free UNTRAP account to discover your strengths and design a career path built around you." },
      { property: "og:title", content: "Sign in · UNTRAP" },
      { property: "og:description", content: "Sign in or create your free UNTRAP account to start your career clarity journey." },
      { property: "og:url", content: "https://untrap.lovable.app/auth" },
    ],
    links: [{ rel: "canonical", href: "https://untrap.lovable.app/auth" }],
  }),
  validateSearch: (s: Record<string, unknown>): { next?: string } => {
    const next =
      typeof s.next === "string" && s.next.startsWith("/") && !s.next.startsWith("//")
        ? s.next
        : undefined;
    return next ? { next } : {};
  },
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const nextPath = search.next ?? "/dashboard";
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);

  // Already signed in (OAuth return, refresh): move onward instead of
  // showing the sign-in form again. The route guard handles onboarding.
  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      if (nextPath.startsWith("/.lovable/")) {
        window.location.href = nextPath;
      } else {
        navigate({ to: nextPath, replace: true });
      }
    })();
    // Run once on mount; nextPath is stable for the page's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function continueAfterAuth() {
    // Use full navigation for consent path so route state hydrates cleanly.
    if (nextPath.startsWith("/.lovable/")) {
      window.location.href = nextPath;
    } else {
      navigate({ to: nextPath });
    }
  }

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email, password,
          options: { data: { name }, emailRedirectTo: window.location.origin + nextPath },
        });
        if (error) throw error;
        // No session means email confirmation is required — don't navigate
        // into the protected app until the user confirms.
        if (!data.session) {
          setAwaitingConfirmation(true);
          toast.success("Check your email to confirm your account");
          return;
        }
        toast.success("Welcome! Let's set up your profile.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back");
      }
      continueAfterAuth();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + nextPath });
    if (result.error) { toast.error("Google sign-in failed"); setLoading(false); return; }
    if (result.redirected) return;
    continueAfterAuth();
  }

  return (
    <div className="page-chrome min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-md flex-col px-5 py-8">
        <Link to="/"><Logo size="md" /></Link>

        <SignalMap compact className="mt-8 opacity-80" />

        <div className="mt-8 animate-break-up">
          <p className="section-kicker">Your next coordinate</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
            {mode === "signup" ? (
              <>Start <span className="font-serif italic font-light">discovering</span> yourself.</>
            ) : (
              <>Welcome <span className="font-serif italic font-light">back</span>.</>
            )}
          </h1>
          <p className="mt-3 text-base text-foreground/60">
            {mode === "signup" ? "Your AI career companion is one minute away." : "Sign in to continue where you left off."}
          </p>
        </div>

        {awaitingConfirmation ? (
          <div className="mt-8 rounded-2xl border border-border bg-card p-5 text-sm">
            <p className="font-semibold">Confirm your email</p>
            <p className="mt-1 text-muted-foreground">
              We sent a confirmation link to <span className="font-medium text-foreground">{email}</span>. Open it, then come back and sign in.
            </p>
            <button
              type="button"
              onClick={() => { setAwaitingConfirmation(false); setMode("login"); }}
              className="mt-3 text-sm font-semibold text-accent hover:underline"
            >
              I&apos;ve confirmed — sign in
            </button>
          </div>
        ) : (
          <>
            <button
              onClick={handleGoogle}
              disabled={loading}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-semibold shadow-sm transition hover:bg-secondary disabled:opacity-60"
            >
              <GoogleIcon /> Continue with Google
            </button>

            <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="h-px flex-1 bg-border" /> or email <span className="h-px flex-1 bg-border" />
            </div>

            <form onSubmit={handleEmail} className="space-y-3">
              {mode === "signup" && (
                <Field label="Name">
                  <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name" className={inputCls} />
                </Field>
              )}
              <Field label="Email">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" className={inputCls} />
              </Field>
              <Field label="Password">
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} placeholder="At least 6 characters" className={inputCls} />
              </Field>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3.5 text-sm font-semibold text-accent-foreground orange-glow transition hover:translate-y-[-1px] disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {mode === "signup" ? "Start discovering" : "Sign in"}
              </button>
            </form>
          </>
        )}

        <button
          type="button"
          onClick={() => setMode(mode === "signup" ? "login" : "signup")}
          className="mt-6 text-center text-sm text-muted-foreground hover:text-foreground"
        >
          {mode === "signup" ? "Already have an account? Sign in" : "New here? Create an account"}
        </button>
      </div>
    </div>
  );
}

const inputCls = "w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-brand";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.17-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.88 2.69-6.62Z"/>
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.8.54-1.84.86-3.05.86-2.34 0-4.33-1.58-5.04-3.71H.92v2.33A9 9 0 0 0 9 18Z"/>
      <path fill="#FBBC05" d="M3.96 10.71A5.4 5.4 0 0 1 3.68 9c0-.59.1-1.17.28-1.71V4.96H.92A9 9 0 0 0 0 9c0 1.45.35 2.83.92 4.04l3.04-2.33Z"/>
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.46 3.44 1.35l2.58-2.58A9 9 0 0 0 9 0 9 9 0 0 0 .92 4.96l3.04 2.33C4.67 5.16 6.66 3.58 9 3.58Z"/>
    </svg>
  );
}
