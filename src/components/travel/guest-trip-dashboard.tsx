"use client";

import {
  BedDouble,
  CalendarDays,
  CloudSun,
  Heart,
  Map,
  PiggyBank,
  Plane,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardSections } from "@/data/dashboard-sections";
import { getGuestTrip } from "@/lib/mock/guest-trip-storage";
import type { DashboardSectionId, MockTrip } from "@/types/trip";

const sectionIcons: Partial<Record<DashboardSectionId, typeof Map>> = {
  overview: Map,
  "weather-budget": CloudSun,
  transport: Plane,
  "where-to-stay": BedDouble,
  food: Utensils,
  itinerary: CalendarDays,
  "multi-destination": Sparkles,
  "safety-packing": ShieldCheck,
  "save-trip": Heart,
};

function OverviewCards({ trip }: { trip: MockTrip }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {trip.destination.facts.map((fact) => (
        <div className="rounded-2xl bg-cloud p-4" key={fact.label}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {fact.label}
          </p>
          <p className="mt-2 font-semibold text-navy">{fact.value}</p>
        </div>
      ))}
    </div>
  );
}

export function GuestTripDashboard() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<DashboardSectionId>("overview");
  const trip = useMemo(() => {
    if (typeof window === "undefined") {
      return null;
    }

    return getGuestTrip();
  }, []);

  useEffect(() => {
    if (!trip) {
      router.replace("/");
    }
  }, [router, trip]);

  if (!trip) {
    return null;
  }

  return (
    <AppShell>
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[18rem_1fr] lg:px-8">
        <aside className="h-fit rounded-[2rem] border border-white/80 bg-white/85 p-3 shadow-sm lg:sticky lg:top-24">
          <div className="p-3">
            <p className="text-sm font-semibold text-primary">Guest preview</p>
            <h1 className="mt-1 text-xl font-bold text-navy">{trip.title}</h1>
          </div>
          <nav className="mt-2 grid gap-1">
            {dashboardSections.map((section) => {
              const Icon = sectionIcons[section.id] ?? Map;
              const isActive = activeSection === section.id;

              return (
                <button
                  className={`flex items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-semibold transition ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "text-muted-foreground hover:bg-secondary hover:text-navy"
                  }`}
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  type="button"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {section.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="grid gap-6">
          <Card className="overflow-hidden rounded-[2rem] border-white/80 bg-white/90 shadow-xl shadow-navy/5">
            <CardContent className="p-0">
              <div className="bg-gradient-to-br from-navy via-primary to-sky p-8 text-white sm:p-10">
                <Badge className="rounded-full bg-white/15 text-white">
                  Mock trip generated locally
                </Badge>
                <h2 className="mt-5 max-w-3xl text-4xl font-bold tracking-normal sm:text-5xl">
                  {trip.destination.city} is ready.
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-white/78">
                  {trip.destination.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {trip.input.styles.map((style) => (
                    <span
                      className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold"
                      key={style}
                    >
                      {style}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
            <div className="grid gap-6">
              <Card className="rounded-[2rem] border-white/80 bg-white/90">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-navy">
                    {dashboardSections.find((section) => section.id === activeSection)?.label}
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-5">
                  {activeSection === "overview" ? <OverviewCards trip={trip} /> : null}

                  {activeSection === "weather-budget" ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-3xl bg-secondary p-5">
                        <CloudSun className="size-6 text-primary" aria-hidden="true" />
                        <h3 className="mt-4 font-bold text-navy">Weather starter</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {trip.weatherBudget.seasonAdvice}
                        </p>
                      </div>
                      <div className="rounded-3xl bg-navy p-5 text-white">
                        <PiggyBank className="size-6 text-tropical" aria-hidden="true" />
                        <h3 className="mt-4 font-bold">Budget estimate</h3>
                        <p className="mt-2 text-3xl font-bold">
                          {trip.input.budget.currency} {trip.weatherBudget.totalEstimate}
                        </p>
                        <p className="text-sm text-white/70">
                          About {trip.input.budget.currency}{" "}
                          {trip.weatherBudget.dailyEstimate} per day
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {activeSection === "transport" ? (
                    <div className="grid gap-3 md:grid-cols-3">
                      {trip.transport.map((option) => (
                        <div className="rounded-3xl bg-cloud p-5" key={option.name}>
                          <h3 className="font-bold text-navy">{option.name}</h3>
                          <p className="mt-2 text-sm text-primary">{option.estimate}</p>
                          <p className="mt-3 text-sm leading-6 text-muted-foreground">
                            {option.bestFor}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {activeSection === "where-to-stay" ? (
                    <div className="grid gap-3 md:grid-cols-3">
                      {trip.neighborhoods.map((neighborhood) => (
                        <div className="rounded-3xl bg-cloud p-5" key={neighborhood.name}>
                          <h3 className="font-bold text-navy">{neighborhood.name}</h3>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {neighborhood.description}
                          </p>
                          <p className="mt-3 text-sm font-semibold text-primary">
                            {neighborhood.priceRange}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {activeSection === "food" ? (
                    <div className="grid gap-3 md:grid-cols-3">
                      {trip.food.map((item) => (
                        <div className="rounded-3xl bg-cloud p-5" key={item.name}>
                          <h3 className="font-bold text-navy">{item.name}</h3>
                          <p className="mt-1 text-sm text-primary">{item.type}</p>
                          <p className="mt-3 text-sm leading-6 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {activeSection === "attractions" ? (
                    <div className="grid gap-3 md:grid-cols-3">
                      {trip.attractions.map((item) => (
                        <div className="rounded-3xl bg-cloud p-5" key={item.name}>
                          <h3 className="font-bold text-navy">{item.name}</h3>
                          <p className="mt-1 text-sm text-primary">{item.category}</p>
                          <p className="mt-3 text-sm leading-6 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {activeSection === "itinerary" ? (
                    <div className="grid gap-3">
                      {trip.itinerary.map((day) => (
                        <div className="rounded-3xl bg-cloud p-5" key={day.id}>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-primary">
                                Day {day.dayNumber}
                              </p>
                              <h3 className="font-bold text-navy">{day.title}</h3>
                            </div>
                            <Badge className="rounded-full bg-white text-primary">
                              {trip.input.budget.currency} {day.estimatedCost}
                            </Badge>
                          </div>
                          <p className="mt-3 text-sm leading-6 text-muted-foreground">
                            {day.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {activeSection === "multi-destination" ? (
                    <div className="grid gap-3 md:grid-cols-3">
                      {trip.route.map((stop, index) => (
                        <div className="rounded-3xl bg-secondary p-5" key={`${stop.city}-${index}`}>
                          <p className="text-sm font-semibold text-primary">Stop {index + 1}</p>
                          <h3 className="mt-1 font-bold text-navy">{stop.city}</h3>
                          <p className="mt-2 text-sm text-muted-foreground">
                            {stop.days} days
                          </p>
                          {stop.transportToNext ? (
                            <p className="mt-3 text-sm leading-6 text-muted-foreground">
                              Next: {stop.transportToNext}
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {activeSection === "safety-packing" ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-3xl bg-cloud p-5">
                        <h3 className="font-bold text-navy">Safety notes</h3>
                        <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                          {trip.safetyPacking.safetyNotes.map((note) => (
                            <li key={note}>{note}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-3xl bg-cloud p-5">
                        <h3 className="font-bold text-navy">Packing checklist</h3>
                        <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                          {trip.safetyPacking.packingChecklist.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : null}

                  {activeSection === "save-trip" ? (
                    <div className="rounded-3xl bg-accent p-6">
                      <h3 className="text-xl font-bold text-navy">Save flow comes next</h3>
                      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                        This mock trip is preserved in browser storage for the guest
                        session. Supabase auth and real saved trips begin in Phase 4.
                      </p>
                      <Button className="mt-5 rounded-full" disabled>
                        Save this trip in Phase 4
                      </Button>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            </div>

            <Card className="h-fit rounded-[2rem] border-white/80 bg-white/90">
              <CardHeader>
                <CardTitle className="font-bold text-navy">Trip summary</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="rounded-2xl bg-cloud p-4">
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="mt-1 font-bold text-navy">
                    {trip.input.durationDays} days
                  </p>
                </div>
                <div className="rounded-2xl bg-cloud p-4">
                  <p className="text-sm text-muted-foreground">Travelers</p>
                  <p className="mt-1 font-bold text-navy">
                    {trip.input.travelers.adults} adults
                    {trip.input.travelers.children
                      ? `, ${trip.input.travelers.children} children`
                      : ""}
                  </p>
                </div>
                <Button className="rounded-full" onClick={() => router.push("/")}>
                  Plan another trip
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </section>
    </AppShell>
  );
}
