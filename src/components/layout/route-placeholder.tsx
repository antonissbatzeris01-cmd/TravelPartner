import Link from "next/link";

import { AppShell } from "@/components/layout/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type RoutePlaceholderProps = {
  title: string;
  description: string;
  phase: string;
};

export function RoutePlaceholder({
  title,
  description,
  phase,
}: RoutePlaceholderProps) {
  return (
    <AppShell>
      <section className="mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-4xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-[2rem] p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            {phase}
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-normal text-navy sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
            {description}
          </p>
          <Link
            className={cn(buttonVariants(), "mt-8 rounded-full")}
            href="/"
          >
            Back to foundation
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
