"use client";

import type { MockTrip, TripGenerationInput } from "@/types/trip";

const GUEST_TRIP_KEY = "travelpartner.guestTrip";
const GUEST_INPUT_KEY = "travelpartner.guestTripInput";
const GUEST_TRIP_READY_KEY = "travelpartner.guestTripReady";

export function saveGuestTrip(trip: MockTrip, input: TripGenerationInput) {
  window.localStorage.setItem(GUEST_TRIP_KEY, JSON.stringify(trip));
  window.localStorage.setItem(GUEST_INPUT_KEY, JSON.stringify(input));
  window.localStorage.setItem(GUEST_TRIP_READY_KEY, "false");
}

export function getGuestTrip(): MockTrip | null {
  const rawTrip = window.localStorage.getItem(GUEST_TRIP_KEY);

  if (!rawTrip) {
    return null;
  }

  try {
    return JSON.parse(rawTrip) as MockTrip;
  } catch {
    window.localStorage.removeItem(GUEST_TRIP_KEY);
    return null;
  }
}

export function getGuestTripInput(): TripGenerationInput | null {
  const rawInput = window.localStorage.getItem(GUEST_INPUT_KEY);

  if (!rawInput) {
    return null;
  }

  try {
    return JSON.parse(rawInput) as TripGenerationInput;
  } catch {
    window.localStorage.removeItem(GUEST_INPUT_KEY);
    return null;
  }
}

export function markGuestTripReady() {
  window.localStorage.setItem(GUEST_TRIP_READY_KEY, "true");
}

export function isGuestTripReady() {
  return window.localStorage.getItem(GUEST_TRIP_READY_KEY) === "true";
}
