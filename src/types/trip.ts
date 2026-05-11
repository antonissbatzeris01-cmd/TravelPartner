export type TravelStyle =
  | "Relaxed"
  | "Adventure"
  | "Culture"
  | "Food"
  | "Nightlife"
  | "Luxury"
  | "Budget"
  | "Family-friendly"
  | "Nature";

export type BudgetType = "daily" | "total";

export type GroupType = "solo" | "couple" | "friends" | "family";

export type TripGenerationInput = {
  destinations: string[];
  startDate?: string;
  endDate?: string;
  durationDays: number;
  travelers: {
    adults: number;
    children: number;
    groupType: GroupType;
  };
  budget: {
    type: BudgetType;
    amount: number;
    currency: "EUR" | "USD" | "GBP";
  };
  styles: TravelStyle[];
  notes?: string;
};

export type DashboardSectionId =
  | "overview"
  | "weather-budget"
  | "transport"
  | "where-to-stay"
  | "food"
  | "attractions"
  | "itinerary"
  | "multi-destination"
  | "safety-packing"
  | "save-trip";

export type DashboardSection = {
  id: DashboardSectionId;
  label: string;
  description: string;
};

export type DestinationFact = {
  label: string;
  value: string;
};

export type BudgetCategory = {
  name: string;
  amount: number;
  color: string;
};

export type TransportOption = {
  name: string;
  estimate: string;
  bestFor: string;
  pros: string[];
  cons: string[];
};

export type Neighborhood = {
  name: string;
  description: string;
  bestFor: string[];
  safetyLevel: "Moderate" | "Good" | "Excellent";
  priceRange: string;
  nearbyAttractions: string[];
};

export type Attraction = {
  name: string;
  category: string;
  description: string;
  duration: string;
  estimatedPrice: string;
  bestTime: string;
};

export type FoodSuggestion = {
  name: string;
  type: string;
  description: string;
  priceRange: string;
};

export type ItineraryItem = {
  id: string;
  timeBlock: "Morning" | "Lunch" | "Afternoon" | "Dinner" | "Evening";
  title: string;
  description: string;
  estimatedCost: number;
  isFavorite: boolean;
  notes?: string;
};

export type ItineraryDay = {
  id: string;
  dayNumber: number;
  title: string;
  summary: string;
  estimatedCost: number;
  items: ItineraryItem[];
};

export type RouteStop = {
  city: string;
  country: string;
  days: number;
  transportToNext?: string;
  estimatedTransferCost?: string;
};

export type MockTrip = {
  id: string;
  title: string;
  destination: {
    city: string;
    country: string;
    description: string;
    imageAlt: string;
    facts: DestinationFact[];
  };
  input: TripGenerationInput;
  weatherBudget: {
    bestTimeToVisit: string;
    averageTemperature: string;
    liveTemperature: string;
    seasonAdvice: string;
    dailyEstimate: number;
    totalEstimate: number;
    categories: BudgetCategory[];
    savingTips: string[];
  };
  transport: TransportOption[];
  neighborhoods: Neighborhood[];
  food: FoodSuggestion[];
  attractions: Attraction[];
  itinerary: ItineraryDay[];
  route: RouteStop[];
  safetyPacking: {
    safetyNotes: string[];
    packingChecklist: string[];
  };
};
