import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

const contactEmail = "theuntrap@gmail.com";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-card/35" aria-label="Website footer">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 py-12 md:grid-cols-[1.35fr_1fr_1fr_1fr] md:gap-8 md:py-16">
          <div className="max-w-sm">
            <Link to="/" aria-label="UNTRAP home" className="inline-flex">
              <Logo size="lg" showTagline />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A clearer way to understand yourself, explore careers, and take your next step.
            </p>
            <Button asChild className="mt-6 rounded-full">
              <Link to="/auth">
                Start your Future Map
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <FooterColumn title="Explore">
            <FooterLink to="/">Home</FooterLink>
            <FooterLink to="/about">About UNTRAP</FooterLink>
            <FooterLink to="/auth">Discover your path</FooterLink>
          </FooterColumn>

          <FooterColumn title="Get help">
            <FooterLink to="/contact">Contact</FooterLink>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              Email the team
            </a>
          </FooterColumn>

          <FooterColumn title="The details">
            <FooterLink to="/privacy">Privacy</FooterLink>
            <FooterLink to="/terms">Terms of use</FooterLink>
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-3 border-t border-border/80 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} UNTRAP. Made for students who refuse to stay stuck.</p>
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex min-h-11 items-center text-xs font-medium transition-colors hover:text-foreground"
          >
            {contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title} className="flex flex-col items-start gap-1">
      <h2 className="mb-2 font-mono text-xs font-bold uppercase text-foreground">{title}</h2>
      {children}
    </nav>
  );
}

function FooterLink({ to, children }: { to: "/" | "/about" | "/auth" | "/contact" | "/privacy" | "/terms"; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      {children}
    </Link>
  );
}