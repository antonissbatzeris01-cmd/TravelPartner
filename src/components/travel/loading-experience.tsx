"use client";

import { motion } from "framer-motion";
import {
  Bot,
  CalendarCheck,
  CloudSun,
  Hotel,
  LoaderCircle,
  MapPinned,
  PiggyBank,
  Utensils,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { getGuestTrip, markGuestTripReady } from "@/lib/mock/guest-trip-storage";

const loadingSteps = [
  { label: "Searching best travel options...", icon: MapPinned },
  { label: "Checking weather and season...", icon: CloudSun },
  { label: "Finding local food and attractions...", icon: Utensils },
  { label: "Creating your day-by-day itinerary...", icon: CalendarCheck },
  { label: "Optimizing your budget...", icon: PiggyBank },
  { label: "Finalizing your TravelPartner dashboard...", icon: Hotel },
];

export function LoadingExperience() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const trip = useMemo(() => {
    if (typeof window === "undefined") {
      return null;
    }

    return getGuestTrip();
  }, []);

  useEffect(() => {
    if (!trip) {
      router.replace("/");
      return;
    }

    const stepTimer = window.setInterval(() => {
      setActiveStep((current) => Math.min(current + 1, loadingSteps.length - 1));
    }, 750);
    const routeTimer = window.setTimeout(() => {
      markGuestTripReady();
      router.replace("/trip/preview");
    }, 5_100);

    return () => {
      window.clearInterval(stepTimer);
      window.clearTimeout(routeTimer);
    };
  }, [router, trip]);

  const progress = ((activeStep + 1) / loadingSteps.length) * 100;

  return (
    <AppShell>
      <section className="relative mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/25"
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            animate={{ x: [0, 80, -40, 0], y: [0, -24, 32, 0] }}
            className="absolute right-[14%] top-[18%] rounded-3xl bg-white/80 p-4 shadow-xl"
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <MapPinned className="size-7 text-primary" aria-hidden="true" />
          </motion.div>
          <motion.div
            animate={{ x: [0, -70, 20, 0], y: [0, 32, -18, 0] }}
            className="absolute bottom-[18%] left-[12%] rounded-3xl bg-white/80 p-4 shadow-xl"
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Utensils className="size-7 text-sunset" aria-hidden="true" />
          </motion.div>
        </div>

        <div className="relative mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[0.8fr_1fr]">
          <div className="glass-panel flex min-h-96 flex-col items-center justify-center rounded-[2rem] p-8 text-center">
            <motion.div
              animate={{ scale: [1, 1.06, 1], y: [0, -8, 0] }}
              className="flex size-28 items-center justify-center rounded-[2rem] bg-gradient-to-br from-primary to-sky text-white shadow-2xl shadow-primary/30"
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <Bot className="size-14" aria-hidden="true" />
            </motion.div>
            <h1 className="mt-8 text-4xl font-bold text-navy">
              Building your trip dashboard
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
              Your AI travel agent is comparing routes, pacing the itinerary,
              and preparing a dashboard for {trip?.destination.city ?? "your destination"}.
            </p>
            <div className="mt-8 h-3 w-full overflow-hidden rounded-full bg-white">
              <motion.div
                animate={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-primary via-sky to-tropical"
              />
            </div>
            <p className="mt-3 text-sm font-semibold text-primary">
              {Math.round(progress)}% prepared
            </p>
          </div>

          <div className="grid gap-3">
            {loadingSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeStep;
              const isDone = index < activeStep;

              return (
                <motion.div
                  animate={{ opacity: 1, x: 0 }}
                  className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-sm"
                  initial={{ opacity: 0, x: 20 }}
                  key={step.label}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex size-12 items-center justify-center rounded-2xl ${
                        isDone || isActive
                          ? "bg-primary text-white"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {isActive ? (
                        <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Icon className="size-5" aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <p className="font-semibold text-navy">{step.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {isDone ? "Done" : isActive ? "Working now" : "Queued"}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
