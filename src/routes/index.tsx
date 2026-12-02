import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Compass, Map, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UNTRAP — Find your next step" },
      {
        name: "description",
        content: "A clear, practical place for students to understand themselves, explore career options, and choose a next step.",
      },
      { property: "og:title", content: "UNTRAP — Find your next step" },
      {
        property: "og:description",
        content: "Understand yourself, explore your options, and choose a next step that feels possible.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "UNTRAP — Find your next step" },
      {
        name: "twitter:description",
        content: "Understand yourself, explore your options, and choose a next step that feels possible.",
      },
    ],
    links: [{ rel: "canonical", href: "https://untrap.lovable.app/" }],
  }),
  component: Landing,
});

const startingPoints = [
  {
    title: "I’m not sure what fits me",
    description: "Start by understanding how you think and what matters to you.",
    to: "/assessment-v2",
    icon: Compass,
  },
  {
    title: "I’m exploring vocational options",
    description: "Look through practical careers, training, and next steps.",
    to: "/vocational",
    icon: BookOpen,
  },
  {
    title: "My family is part of this decision",
    description: "Make space for everyone’s priorities in one conversation.",
    to: "/vocational/family",
    icon: Users,
  },
  {
    title: "I want a plan I can follow",
    description: "Turn a direction into manageable actions.",
    to: "/roadmap",
    icon: Map,
  },
] as const;

function Landing() {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowSticky(window.scrollY > 420);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link to="/" aria-label="UNTRAP home" className="shrink-0">
          <Logo size="sm" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 sm:flex">
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            How it works
          </a>
          <Link to="/auth" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Sign in
          </Link>
          <ThemeToggle />
          <Button asChild className="min-h-11 bg-accent px-5 text-accent-foreground hover:bg-accent/90">
            <Link to="/auth">Get started</Link>
          </Button>
        </nav>
        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />
          <Link to="/auth" className="px-2 text-sm font-medium text-muted-foreground">Sign in</Link>
          <Button asChild size="sm" className="min-h-11 bg-accent px-4 text-accent-foreground hover:bg-accent/90">
            <Link to="/auth">Start</Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-accent">For students figuring out what’s next</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              You don’t need your whole future figured out.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Start with what feels unclear. Get a better sense of yourself, explore options, and choose one next step that feels possible.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="min-h-12 bg-accent px-6 text-accent-foreground hover:bg-accent/90">
                <Link to="/auth">Find my next step</Link>
              </Button>
              <a href="#how-it-works" className="inline-flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-foreground hover:text-accent">
                See how it works <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="starting-points" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="border-t border-border pt-6">
            <h2 id="starting-points" className="text-2xl font-bold">What’s on your mind?</h2>
            <p className="mt-2 text-sm text-muted-foreground">Choose a place to begin. You can change direction any time.</p>
          </div>
          <div className="mt-5 grid gap-x-10 sm:grid-cols-2">
            {startingPoints.map(({ title, description, to, icon: Icon }) => (
              <Link
                key={title}
                to={to}
                className="group flex min-h-20 items-center gap-4 border-b border-border py-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-foreground">{title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{description}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-secondary/60">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            <h2 className="text-2xl font-bold sm:text-3xl">A simple way forward</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              {[
                { number: "01", title: "Know yourself", text: "Notice your interests, strengths, and what matters in your life." },
                { number: "02", title: "Explore options", text: "Compare paths with your real circumstances in mind." },
                { number: "03", title: "Take one step", text: "Make a plan you can adjust as life changes." },
              ].map((step) => (
                <div key={step.number} className="border-t border-border pt-4">
                  <p className="text-sm font-semibold text-accent">{step.number}</p>
                  <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Your future is yours to decide. UNTRAP helps you look at the options and work out what to do next.
            </p>
            <Button asChild className="mt-5 min-h-11 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/auth">Get started</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Logo size="sm" />
        <div className="flex items-center gap-5">
          <Link to="/auth" className="hover:text-foreground">Sign in</Link>
          <a href="#how-it-works" className="hover:text-foreground">How it works</a>
        </div>
        <p>Made for students finding their way.</p>
      </footer>

      <div
        aria-hidden={!showSticky}
        inert={!showSticky}
        className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 transition-all duration-200 sm:hidden ${showSticky ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"}`}
      >
        <div className="mx-auto max-w-md">
          <Button asChild className="min-h-12 w-full bg-accent text-accent-foreground shadow-soft hover:bg-accent/90">
            <Link to="/auth">Find my next step</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
