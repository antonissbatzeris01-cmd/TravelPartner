import { Compass, Map, Sparkles } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

type AppShellProps = {
  children: React.ReactNode;
};

const navItems = [
  { href: "#foundation", label: "Foundation" },
  { href: "#sections", label: "MVP Sections" },
  { href: "#mock-data", label: "Mock Data" },
];

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col travel-gradient">
      <header className="sticky top-0 z-40 border-b border-white/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link className="flex items-center gap-3" href="/">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <Compass className="size-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight text-navy">
              TravelPartner
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            {navItems.map((item) => (
              <a className="transition-colors hover:text-foreground" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <Button className="hidden gap-2 rounded-full shadow-lg shadow-primary/20 sm:inline-flex">
            <Sparkles className="size-4" aria-hidden="true" />
            Phase 1
          </Button>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-white/70 bg-white/70">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>TravelPartner foundation: mock data first, APIs later.</span>
          <span className="flex items-center gap-2">
            <Map className="size-4 text-primary" aria-hidden="true" />
            Built for Supabase + Vercel in later phases.
          </span>
        </div>
      </footer>
    </div>
  );
}
