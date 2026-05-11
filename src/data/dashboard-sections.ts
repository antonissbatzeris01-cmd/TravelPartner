import type { DashboardSection } from "@/types/trip";

export const dashboardSections: DashboardSection[] = [
  {
    id: "overview",
    label: "Overview",
    description: "Destination summary, dates, travelers, facts, and trip budget.",
  },
  {
    id: "weather-budget",
    label: "Weather & Budget",
    description: "Season guidance, temperatures, budget breakdown, and savings tips.",
  },
  {
    id: "transport",
    label: "Transport",
    description: "Airport transfer, city mobility, passes, walking, and SIM notes.",
  },
  {
    id: "where-to-stay",
    label: "Where to Stay",
    description: "Neighborhood suggestions by style, budget, safety, and proximity.",
  },
  {
    id: "food",
    label: "Food & Cuisine",
    description: "Local dishes, markets, restaurant ideas, and food safety notes.",
  },
  {
    id: "attractions",
    label: "Attractions",
    description: "Popular sights, hidden gems, free options, and cultural activities.",
  },
  {
    id: "itinerary",
    label: "Itinerary",
    description: "Editable day-by-day schedule with activity cards and cost totals.",
  },
  {
    id: "multi-destination",
    label: "Multi-Destination Planner",
    description: "Connected city routes, day splits, transfer notes, and budget splits.",
  },
  {
    id: "safety-packing",
    label: "Safety & Packing",
    description: "Safety notes, local etiquette, documents, and weather-aware packing.",
  },
  {
    id: "save-trip",
    label: "Save Trip",
    description: "Guest-first save flow that asks for an account only after preview.",
  },
];
