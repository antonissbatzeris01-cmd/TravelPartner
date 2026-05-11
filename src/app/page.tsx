import {
  BedDouble,
  CloudSun,
  Compass,
  Landmark,
  Luggage,
  Map,
  MapPinned,
  Plane,
  Route,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/travel/section-card";
import { TripSearchForm } from "@/components/travel/trip-search-form";
import { Badge } from "@/components/ui/badge";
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
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-80">
          <div className="absolute left-1/2 top-16 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full border border-primary/15 bg-sky/10 shadow-[0_0_120px_rgba(79,195,247,0.24)]" />
          <div className="absolute right-[8%] top-24 size-20 rounded-full bg-sunset/20 blur-xl" />
          <div className="absolute bottom-16 left-[6%] size-24 rounded-full bg-tropical/20 blur-xl" />
          <div className="absolute inset-x-0 top-20 mx-auto h-[26rem] max-w-5xl rounded-[50%] border border-dashed border-primary/20" />
          <div className="absolute inset-x-12 top-36 h-px rotate-[-8deg] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="absolute inset-x-20 top-56 h-px rotate-[7deg] bg-gradient-to-r from-transparent via-sunset/35 to-transparent" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-20">
          <div className="relative flex flex-col justify-center">
            <Badge className="mb-6 w-fit rounded-full border-primary/20 bg-white/80 px-4 py-2 text-primary">
              Mock-first AI travel planning
            </Badge>
            <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-normal text-navy sm:text-6xl">
              Your AI travel partner for unforgettable trips.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Choose your destination, dates, travelers, budget, and travel
              style. TravelPartner builds a complete mock trip plan in seconds.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["3D map mood", "World-map-inspired hero with route energy."],
                ["Guest first", "Generate before account creation."],
                ["Local data", "No real APIs or Supabase auth yet."],
              ].map(([title, description]) => (
                <div
                  className="rounded-3xl border border-white/80 bg-white/75 p-4 shadow-sm backdrop-blur"
                  key={title}
                >
                  <p className="text-sm font-bold text-navy">{title}</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <Card className="mt-8 max-w-xl border-white/80 bg-white/75 shadow-xl shadow-navy/5">
              <CardContent className="flex items-center gap-4 p-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sunset/15 text-sunset">
                  <Plane className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-navy">
                    Try a multi-city search
                  </p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Use commas or arrows, like Barcelona, Madrid, Seville.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="relative">
            <div className="absolute -left-4 top-8 hidden rounded-3xl bg-white/85 p-4 shadow-xl shadow-navy/10 lg:block">
              <div className="flex items-center gap-3">
                <Sparkles className="size-5 text-sunset" aria-hidden="true" />
                <span className="text-sm font-semibold text-navy">
                  Agent mode
                </span>
              </div>
            </div>
            <TripSearchForm />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8" id="sections">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Result dashboard preview
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Generated trips route into the guest dashboard structure.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Phase 2 stores the generated mock trip in browser storage, shows the
            animated loading experience, then opens the guest preview route.
          </p>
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
        <div className="rounded-[2rem] border border-white/80 bg-white/80 p-6 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Mock data source
              </p>
              <h2 className="mt-3 text-2xl font-bold text-navy">
                Starting dataset: {mockTrip.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                The generator reshapes this local dataset around the form input,
                so the flow feels real while staying API-free.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {mockTrip.route.map((stop, index) => (
                <div className="rounded-2xl bg-cloud p-4" key={`${stop.city}-${index}`}>
                  <p className="text-sm font-semibold text-navy">{stop.city}</p>
                  <p className="text-xs text-muted-foreground">{stop.days} days</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
