import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SiteFooter } from "@/components/SiteFooter";

interface PublicPageLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function PublicPageLayout({ eyebrow, title, description, children }: PublicPageLayoutProps) {
  return (
    <div className="page-chrome min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-7">
        <Link to="/" aria-label="UNTRAP home" className="shrink-0">
          <Logo size="md" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          <Link to="/about" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            About
          </Link>
          <Link to="/contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="rounded-full px-4">
            <Link to="/auth">Start</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-16">
        <header className="max-w-3xl border-b border-border/80 pb-10 sm:pb-12">
          <p className="section-kicker">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-foreground sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        </header>
        <div className="max-w-4xl">{children}</div>
      </main>

      <SiteFooter />
    </div>
  );
}