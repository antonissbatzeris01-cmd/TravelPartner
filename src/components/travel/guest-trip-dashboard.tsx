"use client";

import {
  DndContext,
  type DragEndEvent,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowDown,
  ArrowUp,
  BedDouble,
  CalendarDays,
  Check,
  CloudSun,
  GripVertical,
  Heart,
  Map,
  MapPin,
  NotebookPen,
  PiggyBank,
  Plane,
  Plus,
  RefreshCw,
  Route,
  ShieldCheck,
  Trash2,
  Utensils,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { dashboardSections } from "@/data/dashboard-sections";
import { getGuestTrip, isGuestTripReady } from "@/lib/mock/guest-trip-storage";
import { cn } from "@/lib/utils";
import type {
  DashboardSectionId,
  ItineraryDay,
  ItineraryItem,
  MockTrip,
  RouteStop,
} from "@/types/trip";

const sectionIcons: Record<DashboardSectionId, LucideIcon> = {
  overview: Map,
  "weather-budget": CloudSun,
  transport: Plane,
  "where-to-stay": BedDouble,
  food: Utensils,
  attractions: MapPin,
  itinerary: CalendarDays,
  "multi-destination": Route,
  "safety-packing": ShieldCheck,
  "save-trip": Heart,
};

const dashboardNav = dashboardSections.map((section) => ({
  ...section,
  icon: sectionIcons[section.id],
}));

function loadGuestTrip() {
  if (typeof window === "undefined") {
    return null;
  }

  return getGuestTrip();
}

function loadGuestTripReady() {
  if (typeof window === "undefined") {
    return false;
  }

  return isGuestTripReady();
}

function findItemDay(days: ItineraryDay[], itemId: string) {
  return days.find((day) => day.items.some((item) => item.id === itemId));
}

function updateItem(
  days: ItineraryDay[],
  itemId: string,
  updater: (item: ItineraryItem) => ItineraryItem,
) {
  return days.map((day) => ({
    ...day,
    items: day.items.map((item) => (item.id === itemId ? updater(item) : item)),
  }));
}

function removeItem(days: ItineraryDay[], itemId: string) {
  return days.map((day) => ({
    ...day,
    items: day.items.filter((item) => item.id !== itemId),
  }));
}

function moveItem(days: ItineraryDay[], itemId: string, targetDayId: string) {
  const sourceDay = findItemDay(days, itemId);
  const item = sourceDay?.items.find((candidate) => candidate.id === itemId);

  if (!sourceDay || !item || sourceDay.id === targetDayId) {
    return days;
  }

  return days.map((day) => {
    if (day.id === sourceDay.id) {
      return { ...day, items: day.items.filter((candidate) => candidate.id !== itemId) };
    }

    if (day.id === targetDayId) {
      return { ...day, items: [...day.items, item] };
    }

    return day;
  });
}

function ActivityCard({
  dayId,
  days,
  item,
  onAddNote,
  onFavorite,
  onMove,
  onRemove,
}: {
  dayId: string;
  days: ItineraryDay[];
  item: ItineraryItem;
  onAddNote: (itemId: string, note: string) => void;
  onFavorite: (itemId: string) => void;
  onMove: (itemId: string, targetDayId: string) => void;
  onRemove: (itemId: string) => void;
}) {
  const [note, setNote] = useState(item.notes ?? "");
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: item.id,
    data: { dayId },
  });

  return (
    <div
      className="rounded-2xl border border-white/80 bg-white p-4 shadow-sm"
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform) }}
    >
      <div className="flex items-start gap-3">
        <button
          className="mt-1 rounded-xl bg-secondary p-2 text-muted-foreground transition hover:text-primary"
          type="button"
          {...listeners}
          {...attributes}
          aria-label={`Drag ${item.title}`}
        >
          <GripVertical className="size-4" aria-hidden="true" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="rounded-full bg-secondary text-primary">
              {item.timeBlock}
            </Badge>
            <span className="text-sm font-semibold text-muted-foreground">
              EUR {item.estimatedCost}
            </span>
          </div>
          <h4 className="mt-2 font-bold text-navy">{item.title}</h4>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {item.description}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-2">
        <Textarea
          className="min-h-20 rounded-2xl bg-cloud"
          onChange={(event) => setNote(event.target.value)}
          placeholder="Add a note for this activity"
          value={note}
        />
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-full" onClick={() => onAddNote(item.id, note)} size="sm">
            <NotebookPen className="mr-1 size-4" aria-hidden="true" />
            Save note
          </Button>
          <Button
            className="rounded-full"
            onClick={() => onFavorite(item.id)}
            size="sm"
            variant={item.isFavorite ? "default" : "outline"}
          >
            <Heart className="mr-1 size-4" aria-hidden="true" />
            {item.isFavorite ? "Favorited" : "Favorite"}
          </Button>
          <Button
            className="rounded-full"
            onClick={() => onRemove(item.id)}
            size="sm"
            variant="outline"
          >
            <Trash2 className="mr-1 size-4" aria-hidden="true" />
            Remove
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Move to
          </span>
          {days.map((day) => (
            <button
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition",
                day.id === dayId
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-white text-muted-foreground hover:text-primary",
              )}
              disabled={day.id === dayId}
              key={day.id}
              onClick={() => onMove(item.id, day.id)}
              type="button"
            >
              Day {day.dayNumber}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ItinerarySection({
  currency,
  days,
  onAddNote,
  onAddRest,
  onDragEnd,
  onFavorite,
  onMove,
  onRegenerate,
  onRemove,
}: {
  currency: string;
  days: ItineraryDay[];
  onAddNote: (itemId: string, note: string) => void;
  onAddRest: (dayId: string) => void;
  onDragEnd: (event: DragEndEvent) => void;
  onFavorite: (itemId: string) => void;
  onMove: (itemId: string, targetDayId: string) => void;
  onRegenerate: (dayId: string) => void;
  onRemove: (itemId: string) => void;
}) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  return (
    <DndContext onDragEnd={onDragEnd} sensors={sensors}>
      <div className="grid gap-4">
        {days.map((day) => (
          <ItineraryDayColumn
            currency={currency}
            day={day}
            days={days}
            key={day.id}
            onAddNote={onAddNote}
            onAddRest={onAddRest}
            onFavorite={onFavorite}
            onMove={onMove}
            onRegenerate={onRegenerate}
            onRemove={onRemove}
          />
        ))}
      </div>
    </DndContext>
  );
}

function ItineraryDayColumn({
  currency,
  day,
  days,
  onAddNote,
  onAddRest,
  onFavorite,
  onMove,
  onRegenerate,
  onRemove,
}: {
  currency: string;
  day: ItineraryDay;
  days: ItineraryDay[];
  onAddNote: (itemId: string, note: string) => void;
  onAddRest: (dayId: string) => void;
  onFavorite: (itemId: string) => void;
  onMove: (itemId: string, targetDayId: string) => void;
  onRegenerate: (dayId: string) => void;
  onRemove: (itemId: string) => void;
}) {
  const { isOver, setNodeRef } = useDroppable({ id: day.id });

  return (
    <div
      className={cn(
        "rounded-3xl border border-white/80 bg-cloud p-4 transition",
        isOver ? "ring-3 ring-primary/35" : "",
      )}
      ref={setNodeRef}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-primary">Day {day.dayNumber}</p>
          <h3 className="text-xl font-bold text-navy">{day.title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{day.summary}</p>
        </div>
        <Badge className="rounded-full bg-white text-primary">
          {currency} {day.estimatedCost}
        </Badge>
      </div>
      <div className="mt-4 grid gap-3">
        {day.items.map((item) => (
          <ActivityCard
            dayId={day.id}
            days={days}
            item={item}
            key={item.id}
            onAddNote={onAddNote}
            onFavorite={onFavorite}
            onMove={onMove}
            onRemove={onRemove}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button className="rounded-full" onClick={() => onAddRest(day.id)} size="sm" variant="outline">
          <Plus className="mr-1 size-4" aria-hidden="true" />
          Add rest time
        </Button>
        <Button className="rounded-full" onClick={() => onRegenerate(day.id)} size="sm" variant="outline">
          <RefreshCw className="mr-1 size-4" aria-hidden="true" />
          Regenerate day
        </Button>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  tone = "blue",
  value,
}: {
  label: string;
  tone?: "blue" | "green" | "orange";
  value: string;
}) {
  const toneClass = {
    blue: "bg-primary/10 text-primary",
    green: "bg-tropical/15 text-tropical",
    orange: "bg-sunset/15 text-sunset",
  }[tone];

  return (
    <div className="rounded-3xl border border-white/80 bg-white p-5 shadow-sm">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={cn("mt-3 w-fit rounded-full px-3 py-1 text-lg font-bold", toneClass)}>
        {value}
      </p>
    </div>
  );
}

export function GuestTripDashboard() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<DashboardSectionId>("overview");
  const [notesChecked, setNotesChecked] = useState<string[]>([]);
  const [newDestination, setNewDestination] = useState("");
  const [trip] = useState<MockTrip | null>(() => loadGuestTrip());
  const [tripReady] = useState(() => loadGuestTripReady());
  const [itineraryDays, setItineraryDays] = useState<ItineraryDay[]>(
    () => loadGuestTrip()?.itinerary ?? [],
  );
  const [routeStops, setRouteStops] = useState<RouteStop[]>(
    () => loadGuestTrip()?.route ?? [],
  );

  useEffect(() => {
    if (!trip) {
      router.replace("/");
      return;
    }

    if (!tripReady) {
      router.replace("/loading");
    }
  }, [router, trip, tripReady]);

  if (!trip || !tripReady) {
    return null;
  }

  const activeMeta =
    dashboardNav.find((section) => section.id === activeSection) ?? dashboardNav[0];
  const ActiveIcon = activeMeta.icon;

  function toggleFavorite(itemId: string) {
    setItineraryDays((days) =>
      updateItem(days, itemId, (item) => ({ ...item, isFavorite: !item.isFavorite })),
    );
  }

  function addNote(itemId: string, note: string) {
    setItineraryDays((days) => updateItem(days, itemId, (item) => ({ ...item, notes: note })));
  }

  function addRest(dayId: string) {
    setItineraryDays((days) =>
      days.map((day) =>
        day.id === dayId
          ? {
              ...day,
              items: [
                ...day.items,
                {
                  id: `${dayId}-rest-${Date.now()}`,
                  timeBlock: "Afternoon",
                  title: "Rest time",
                  description: "A flexible pause for coffee, hotel downtime, or a slower walk.",
                  estimatedCost: 0,
                  isFavorite: false,
                },
              ],
            }
          : day,
      ),
    );
  }

  function regenerateDay(dayId: string) {
    setItineraryDays((days) =>
      days.map((day) =>
        day.id === dayId
          ? {
              ...day,
              summary: "Refreshed with a lighter pace and one local discovery.",
              items: day.items.map((item, index) =>
                index === 0
                  ? {
                      ...item,
                      title: "Refreshed local highlight",
                      description:
                        "A newly suggested activity based on your travel style and budget.",
                    }
                  : item,
              ),
            }
          : day,
      ),
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    const itemId = String(event.active.id);
    const targetDayId = event.over?.id ? String(event.over.id) : null;

    if (!targetDayId) {
      return;
    }

    setItineraryDays((days) => moveItem(days, itemId, targetDayId));
  }

function addDestination() {
    if (!trip) {
      return;
    }

    const city = newDestination.trim() || `New Stop ${routeStops.length + 1}`;

    setRouteStops((stops) => [
      ...stops,
      {
        city,
        country: "Suggested stop",
        days: 2,
        transportToNext: undefined,
        estimatedTransferCost: `${trip.input.budget.currency} 40-95`,
      },
    ]);
    setNewDestination("");
  }

  function moveRouteStop(index: number, direction: -1 | 1) {
    setRouteStops((stops) => {
      const nextIndex = index + direction;

      if (nextIndex < 0 || nextIndex >= stops.length) {
        return stops;
      }

      const nextStops = [...stops];
      const [stop] = nextStops.splice(index, 1);
      nextStops.splice(nextIndex, 0, stop);
      return nextStops;
    });
  }

  const currency = trip.input.budget.currency;

  return (
    <AppShell>
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[18rem_1fr] lg:px-8">
        <aside className="h-fit rounded-[2rem] border border-white/80 bg-white/90 p-3 shadow-sm lg:sticky lg:top-24">
          <div className="p-3">
            <p className="text-sm font-semibold text-primary">Guest preview</p>
            <h1 className="mt-1 text-xl font-bold text-navy">{trip.title}</h1>
          </div>
          <select
            className="mb-3 h-12 w-full rounded-2xl border border-border bg-cloud px-3 text-sm font-semibold text-navy lg:hidden"
            onChange={(event) => setActiveSection(event.target.value as DashboardSectionId)}
            value={activeSection}
          >
            {dashboardNav.map((section) => (
              <option key={section.id} value={section.id}>
                {section.label}
              </option>
            ))}
          </select>
          <nav className="hidden gap-1 lg:grid">
            {dashboardNav.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;

              return (
                <button
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-semibold transition",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "text-muted-foreground hover:bg-secondary hover:text-navy",
                  )}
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
                  Your travel plan is ready
                </Badge>
                <h2 className="mt-5 max-w-3xl text-4xl font-bold tracking-normal sm:text-5xl">
                  {trip.destination.city} dashboard
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-white/78">
                  {trip.destination.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {trip.input.styles.map((style) => (
                    <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold" key={style}>
                      {style}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/80 bg-white/90">
            <CardHeader>
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ActiveIcon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <CardTitle className="text-2xl font-bold text-navy">
                    {activeMeta.label}
                  </CardTitle>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {activeMeta.description}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid gap-5">
              {activeSection === "overview" ? (
                <div className="grid gap-5">
                  <div className="grid gap-4 md:grid-cols-4">
                    <MetricCard label="Duration" value={`${trip.input.durationDays} days`} />
                    <MetricCard
                      label="Travelers"
                      value={`${trip.input.travelers.adults + trip.input.travelers.children}`}
                      tone="green"
                    />
                    <MetricCard
                      label="Budget"
                      value={`${currency} ${trip.weatherBudget.totalEstimate}`}
                      tone="orange"
                    />
                    <MetricCard label="Route stops" value={`${routeStops.length}`} />
                  </div>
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
                </div>
              ) : null}

              {activeSection === "weather-budget" ? (
                <div className="grid gap-5">
                  <div className="grid gap-4 md:grid-cols-3">
                    <MetricCard label="Best time" value={trip.weatherBudget.bestTimeToVisit} />
                    <MetricCard label="Average temp" value={trip.weatherBudget.averageTemperature} tone="orange" />
                    <MetricCard label="Live temp" value={trip.weatherBudget.liveTemperature} tone="green" />
                  </div>
                  <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
                    <div className="rounded-3xl bg-secondary p-5">
                      <h3 className="font-bold text-navy">Season guidance</h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {trip.weatherBudget.seasonAdvice}
                      </p>
                      <div className="mt-5 grid gap-3">
                        {trip.weatherBudget.categories.map((category) => (
                          <div key={category.name}>
                            <div className="flex justify-between text-sm font-semibold text-navy">
                              <span>{category.name}</span>
                              <span>{currency} {category.amount}</span>
                            </div>
                            <div className="mt-2 h-2 rounded-full bg-white">
                              <div
                                className="h-2 rounded-full"
                                style={{
                                  background: category.color,
                                  width: `${Math.min(100, (category.amount / trip.weatherBudget.totalEstimate) * 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-3xl bg-navy p-5 text-white">
                      <PiggyBank className="size-7 text-tropical" aria-hidden="true" />
                      <h3 className="mt-4 font-bold">Money-saving tips</h3>
                      <ul className="mt-4 grid gap-3 text-sm text-white/78">
                        {trip.weatherBudget.savingTips.map((tip) => (
                          <li className="flex gap-2" key={tip}>
                            <Check className="mt-0.5 size-4 shrink-0 text-tropical" aria-hidden="true" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : null}

              {activeSection === "transport" ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {trip.transport.map((option) => (
                    <div className="rounded-3xl bg-cloud p-5" key={option.name}>
                      <Plane className="size-6 text-primary" aria-hidden="true" />
                      <h3 className="mt-4 font-bold text-navy">{option.name}</h3>
                      <p className="mt-2 text-sm font-semibold text-primary">{option.estimate}</p>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{option.bestFor}</p>
                      <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                        <p><strong className="text-navy">Pros:</strong> {option.pros.join(", ")}</p>
                        <p><strong className="text-navy">Cons:</strong> {option.cons.join(", ")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {activeSection === "where-to-stay" ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {trip.neighborhoods.map((neighborhood) => (
                    <div className="rounded-3xl bg-cloud p-5" key={neighborhood.name}>
                      <BedDouble className="size-6 text-primary" aria-hidden="true" />
                      <h3 className="mt-4 font-bold text-navy">{neighborhood.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {neighborhood.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {neighborhood.bestFor.map((tag) => (
                          <Badge className="rounded-full bg-white text-primary" key={tag}>
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <p className="mt-4 text-sm font-semibold text-navy">
                        {neighborhood.priceRange} - {neighborhood.safetyLevel} safety
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              {activeSection === "food" ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {trip.food.map((item) => (
                    <div className="rounded-3xl bg-cloud p-5" key={item.name}>
                      <Utensils className="size-6 text-sunset" aria-hidden="true" />
                      <h3 className="mt-4 font-bold text-navy">{item.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-primary">{item.type}</p>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
                      <p className="mt-4 text-sm font-semibold text-navy">{item.priceRange}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              {activeSection === "attractions" ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {trip.attractions.map((item) => (
                    <div className="rounded-3xl bg-cloud p-5" key={item.name}>
                      <MapPin className="size-6 text-primary" aria-hidden="true" />
                      <h3 className="mt-4 font-bold text-navy">{item.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-primary">{item.category}</p>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
                      <div className="mt-4 grid gap-1 text-sm text-muted-foreground">
                        <span>{item.duration}</span>
                        <span>{item.estimatedPrice}</span>
                        <span>Best time: {item.bestTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {activeSection === "itinerary" ? (
                <ItinerarySection
                  currency={currency}
                  days={itineraryDays}
                  onAddNote={addNote}
                  onAddRest={addRest}
                  onDragEnd={handleDragEnd}
                  onFavorite={toggleFavorite}
                  onMove={(itemId, targetDayId) =>
                    setItineraryDays((days) => moveItem(days, itemId, targetDayId))
                  }
                  onRegenerate={regenerateDay}
                  onRemove={(itemId) => setItineraryDays((days) => removeItem(days, itemId))}
                />
              ) : null}

              {activeSection === "multi-destination" ? (
                <div className="grid gap-5">
                  <div className="flex flex-col gap-3 rounded-3xl bg-secondary p-4 sm:flex-row">
                    <Input
                      className="h-11 rounded-2xl bg-white"
                      onChange={(event) => setNewDestination(event.target.value)}
                      placeholder="Add another city"
                      value={newDestination}
                    />
                    <Button className="rounded-full" onClick={addDestination}>
                      <Plus className="mr-1 size-4" aria-hidden="true" />
                      Add destination
                    </Button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-3">
                    {routeStops.map((stop, index) => (
                      <div className="rounded-3xl bg-cloud p-5" key={`${stop.city}-${index}`}>
                        <p className="text-sm font-semibold text-primary">Stop {index + 1}</p>
                        <h3 className="mt-1 font-bold text-navy">{stop.city}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {stop.country} - {stop.days} days
                        </p>
                        <p className="mt-3 text-sm leading-6 text-muted-foreground">
                          {stop.transportToNext ?? "Final stop in this route"}
                        </p>
                        <p className="mt-2 text-sm font-semibold text-navy">
                          Transfer budget: {stop.estimatedTransferCost ?? "Included"}
                        </p>
                        <div className="mt-4 flex gap-2">
                          <Button
                            className="rounded-full"
                            disabled={index === 0}
                            onClick={() => moveRouteStop(index, -1)}
                            size="sm"
                            variant="outline"
                          >
                            <ArrowUp className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            className="rounded-full"
                            disabled={index === routeStops.length - 1}
                            onClick={() => moveRouteStop(index, 1)}
                            size="sm"
                            variant="outline"
                          >
                            <ArrowDown className="size-4" aria-hidden="true" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {activeSection === "safety-packing" ? (
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl bg-cloud p-5">
                    <h3 className="font-bold text-navy">Safety notes</h3>
                    <ul className="mt-4 grid gap-3 text-sm text-muted-foreground">
                      {trip.safetyPacking.safetyNotes.map((note) => (
                        <li className="flex gap-2" key={note}>
                          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-tropical" aria-hidden="true" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-3xl bg-cloud p-5">
                    <h3 className="font-bold text-navy">Packing checklist</h3>
                    <div className="mt-4 grid gap-2">
                      {trip.safetyPacking.packingChecklist.map((item) => {
                        const checked = notesChecked.includes(item);

                        return (
                          <button
                            className={cn(
                              "flex items-center gap-3 rounded-2xl border p-3 text-left text-sm transition",
                              checked
                                ? "border-tropical bg-tropical/10 text-navy"
                                : "border-white bg-white text-muted-foreground",
                            )}
                            key={item}
                            onClick={() =>
                              setNotesChecked((current) =>
                                checked
                                  ? current.filter((value) => value !== item)
                                  : [...current, item],
                              )
                            }
                            type="button"
                          >
                            <span className="flex size-5 items-center justify-center rounded-md border border-current">
                              {checked ? <Check className="size-3" aria-hidden="true" /> : null}
                            </span>
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}

              {activeSection === "save-trip" ? (
                <div className="rounded-3xl bg-accent p-6">
                  <h3 className="text-xl font-bold text-navy">Your trip is ready to save</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Create a free account to keep this plan, reopen it later,
                    and continue customizing your itinerary.
                  </p>
                  <Dialog>
                    <DialogTrigger
                      className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20"
                    >
                      Save this trip
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create a free account to save this trip.</DialogTitle>
                        <DialogDescription>
                          Account creation and permanent saved trips are coming next.
                          For now, this preview stays available in this browser.
                        </DialogDescription>
                      </DialogHeader>
                    </DialogContent>
                  </Dialog>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </main>
      </section>
    </AppShell>
  );
}
