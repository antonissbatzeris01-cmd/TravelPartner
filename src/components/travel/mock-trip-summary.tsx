import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MockTrip } from "@/types/trip";

type MockTripSummaryProps = {
  trip: MockTrip;
};

export function MockTripSummary({ trip }: MockTripSummaryProps) {
  return (
    <Card id="mock-data" className="overflow-hidden border-white/80 bg-white/90 shadow-2xl shadow-navy/10">
      <CardHeader className="gap-3 border-b bg-white/70">
        <div className="flex flex-wrap gap-2">
          {trip.input.styles.map((style) => (
            <Badge className="rounded-full" key={style} variant="secondary">
              {style}
            </Badge>
          ))}
        </div>
        <CardTitle className="text-2xl text-navy">{trip.title}</CardTitle>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
          {trip.destination.description}
        </p>
      </CardHeader>
      <CardContent className="grid gap-6 p-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Mock itinerary sample
          </h3>
          <div className="grid gap-3">
            {trip.itinerary.map((day) => (
              <div className="rounded-2xl border bg-cloud p-4" key={day.id}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-primary">
                      Day {day.dayNumber}
                    </p>
                    <h4 className="mt-1 font-semibold text-navy">{day.title}</h4>
                  </div>
                  <span className="rounded-full bg-tropical/15 px-3 py-1 text-sm font-semibold text-tropical">
                    EUR {day.estimatedCost}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {day.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Route starter
          </h3>
          <div className="space-y-3">
            {trip.route.map((stop, index) => (
              <div className="rounded-2xl bg-secondary p-4" key={`${stop.city}-${index}`}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-navy">{stop.city}</p>
                    <p className="text-sm text-muted-foreground">
                      {stop.country} · {stop.days} days
                    </p>
                  </div>
                  <Badge className="rounded-full bg-white text-primary" variant="secondary">
                    Stop {index + 1}
                  </Badge>
                </div>
                {stop.transportToNext ? (
                  <p className="mt-3 text-sm text-muted-foreground">
                    Next: {stop.transportToNext} · {stop.estimatedTransferCost}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
