import {
  BedDouble,
  CloudSun,
  Compass,
  Landmark,
  Luggage,
  Map,
  MapPinned,
  PiggyBank,
  Route,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { MockTripSummary } from "@/components/travel/mock-trip-summary";
import { SectionCard } from "@/components/travel/section-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { dashboardSections } from "@/data/dashboard-sections";
import { mockTrip } from "@/data/mock-trip";

const sectionIcons = [
  Compass,
  CloudSun,
  Route,
  BedDouble,
  Utensils,
  Landmark,
  MapPinned,
  Map,
  ShieldCheck,
  Luggage,
];

const accentCycle = ["blue", "cyan", "orange", "green"] as const;

export default function Home() {
  return (
    <AppShell>
      <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <Badge className="mb-6 w-fit rounded-full border-primary/20 bg-white/80 px-4 py-2 text-primary">
            Phase 1 foundation
          </Badge>
          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-normal text-navy sm:text-6xl">
            TravelPartner is ready for mock-first trip planning.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            This foundation sets up the Next.js app, TravelPartner theme,
            reusable UI structure, and typed local trip data before any real
            travel APIs or Supabase schema work begins.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="h-12 rounded-full px-6 shadow-xl shadow-primary/20">
              <Sparkles className="mr-2 size-4" aria-hidden="true" />
              Generate My Trip soon
            </Button>
            <Button className="h-12 rounded-full bg-white/80 px-6" variant="outline">
              View MVP sections
            </Button>
          </div>
        </div>

        <Card className="glass-panel overflow-hidden rounded-[2rem] border-white/70">
          <CardContent className="p-6">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-primary via-sky to-tropical p-1">
              <div className="rounded-[1.35rem] bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-primary">Mock preview</p>
                    <h2 className="mt-1 text-2xl font-bold text-navy">
                      {mockTrip.destination.city}, {mockTrip.destination.country}
                    </h2>
                  </div>
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-sunset/15 text-sunset">
                    <MapPinned className="size-6" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {mockTrip.destination.facts.slice(0, 4).map((fact) => (
                    <div className="rounded-2xl bg-cloud p-4" key={fact.label}>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {fact.label}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-navy">{fact.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-3xl bg-navy p-5 text-white">
                  <div className="flex items-center gap-3">
                    <PiggyBank className="size-5 text-tropical" aria-hidden="true" />
                    <div>
                      <p className="text-sm text-white/70">Mock total budget</p>
                      <p className="text-2xl font-bold">
                        EUR {mockTrip.weatherBudget.totalEstimate}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8" id="foundation">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Next.js App Router", "TypeScript, Tailwind CSS, shadcn/ui, and reusable app shell are in place."],
            ["Mock data first", "Trip generation is represented by local typed data and a mock generator function."],
            ["Supabase later", "Client packages are installed, but schema, RLS, auth, and persistence wait for Phase 4."],
          ].map(([title, description]) => (
            <div className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-sm" key={title}>
              <h2 className="text-lg font-bold text-navy">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8" id="sections">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            MVP dashboard structure
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Every approved dashboard section has a foundation slot.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {dashboardSections.map((section, index) => {
            const Icon = sectionIcons[index] ?? Compass;

            return (
              <SectionCard
                accent={accentCycle[index % accentCycle.length]}
                description={section.description}
                icon={Icon}
                key={section.id}
                title={section.label}
              />
            );
          })}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <MockTripSummary trip={mockTrip} />
      </section>
    </AppShell>
  );
}
