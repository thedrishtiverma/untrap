import { Link, useRouterState } from "@tanstack/react-router";
import { Compass, FileText, Home, Map, MessageCircle, MoreHorizontal, User, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const primaryItems = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/assessment-v2", label: "Discover", icon: Compass },
  { to: "/roadmap", label: "Plan", icon: Map },
  { to: "/chat", label: "Saarthi", icon: MessageCircle },
] as const;

const moreItems = [
  { to: "/report", label: "Career report", icon: FileText },
  { to: "/vocational", label: "Vocational", icon: Wrench },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const isActive = (to: string) => path === to || (to !== "/dashboard" && path.startsWith(to));
  const moreIsActive = moreItems.some(({ to }) => isActive(to));

  return (
    <div className="min-h-screen bg-background transition-colors duration-200">
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/dashboard" aria-label="UNTRAP home" className="shrink-0">
            <Logo size="sm" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {primaryItems.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive(to)
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {label}
              </Link>
            ))}
            <MoreMenu active={moreIsActive} />
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="md:hidden">
              <MoreMenu active={moreIsActive} mobile />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 pb-28 pt-6 md:max-w-5xl md:pb-12">
        {children}
      </main>

      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur md:hidden">
        <ul className="mx-auto grid max-w-xl grid-cols-4 px-2 py-1.5">
          {primaryItems.map(({ to, label, icon: Icon }) => {
            const active = isActive(to);
            return (
              <li key={to}>
                <Link
                  to={to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-md text-[11px] font-medium transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

function MoreMenu({ active, mobile = false }: { active: boolean; mobile?: boolean }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          aria-label="More pages"
          className={cn(
            mobile
              ? "h-auto min-h-11 flex-col gap-0.5 px-3 py-1 text-[11px] font-medium"
              : "min-h-10 gap-2 px-3 text-sm font-medium",
            active ? "bg-secondary text-foreground" : "text-muted-foreground",
          )}
        >
          <MoreHorizontal className="h-[18px] w-[18px]" aria-hidden="true" />
          <span>More</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side={mobile ? "top" : "bottom"} className="w-48">
        <DropdownMenuLabel>More</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {moreItems.map(({ to, label, icon: Icon }) => (
          <DropdownMenuItem key={to} asChild>
            <Link to={to} className="flex items-center gap-2">
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}