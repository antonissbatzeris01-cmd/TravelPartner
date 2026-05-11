import type { MockTrip, TripGenerationInput } from "@/types/trip";

export const defaultTripInput: TripGenerationInput = {
  destinations: ["Barcelona", "Madrid", "Seville"],
  startDate: "2026-06-08",
  endDate: "2026-06-15",
  durationDays: 8,
  travelers: {
    adults: 2,
    children: 0,
    groupType: "couple",
  },
  budget: {
    type: "total",
    amount: 2200,
    currency: "EUR",
  },
  styles: ["Culture", "Food", "Budget", "Nature"],
  notes: "Prefer walkable neighborhoods, local markets, and a balanced pace.",
};

export const mockTrip: MockTrip = {
  id: "mock-spain-rail-2026",
  title: "Spain by Rail: Barcelona, Madrid & Seville",
  destination: {
    city: "Barcelona",
    country: "Spain",
    description:
      "A colorful Mediterranean starting point with modernist architecture, beach walks, market lunches, and easy rail connections across Spain.",
    imageAlt:
      "Barcelona skyline with warm sunset light, sea in the distance, and architectural landmarks.",
    facts: [
      { label: "Language", value: "Spanish, Catalan" },
      { label: "Timezone", value: "Central European Time" },
      { label: "Currency", value: "Euro" },
      { label: "Visa", value: "Schengen rules apply" },
      { label: "Emergency", value: "112" },
      { label: "Etiquette", value: "Dinner often starts later than in Northern Europe." },
    ],
  },
  input: defaultTripInput,
  weatherBudget: {
    bestTimeToVisit: "Late spring and early autumn",
    averageTemperature: "18-28 C",
    liveTemperature: "Mock: 24 C and sunny",
    seasonAdvice:
      "June is warm and lively. Plan major outdoor sights early, then use shaded markets and museums in the afternoon.",
    dailyEstimate: 265,
    totalEstimate: 2120,
    categories: [
      { name: "Accommodation", amount: 920, color: "#1E88E5" },
      { name: "Food", amount: 440, color: "#FF8A3D" },
      { name: "Transport", amount: 310, color: "#4FC3F7" },
      { name: "Attractions", amount: 250, color: "#2ECC71" },
      { name: "Extras", amount: 200, color: "#102A43" },
    ],
    savingTips: [
      "Use rail tickets booked in advance for intercity transfers.",
      "Build lunches around local markets and casual tapas bars.",
      "Mix paid landmarks with free neighborhood walks and parks.",
      "Use metro passes in Barcelona and Madrid instead of taxis.",
    ],
  },
  transport: [
    {
      name: "Metro",
      estimate: "EUR 2.40 single ride",
      bestFor: "Fast city hops and airport links",
      pros: ["Frequent", "Affordable", "Easy to combine with walking"],
      cons: ["Crowded at peak times", "Less scenic"],
    },
    {
      name: "High-speed rail",
      estimate: "EUR 35-90 per segment",
      bestFor: "Barcelona to Madrid to Seville route",
      pros: ["City-center stations", "Comfortable", "Lower stress than flights"],
      cons: ["Best prices need early booking", "Luggage space varies"],
    },
    {
      name: "Walking",
      estimate: "Free",
      bestFor: "Historic centers and food exploration",
      pros: ["Flexible", "Great for discovery", "Budget friendly"],
      cons: ["Heat can be tiring", "Requires pacing"],
    },
  ],
  neighborhoods: [
    {
      name: "Eixample",
      description:
        "Central, elegant, and well-connected with many modernist landmarks nearby.",
      bestFor: ["First-time visitors", "Architecture", "Couples"],
      safetyLevel: "Excellent",
      priceRange: "EUR 130-220/night",
      nearbyAttractions: ["Casa Batllo", "La Pedrera", "Passeig de Gracia"],
    },
    {
      name: "Gracia",
      description:
        "Village-like streets, lively plazas, independent shops, and a local feel.",
      bestFor: ["Food", "Local atmosphere", "Longer stays"],
      safetyLevel: "Good",
      priceRange: "EUR 100-170/night",
      nearbyAttractions: ["Park Guell", "Placa del Sol", "Casa Vicens"],
    },
    {
      name: "Poble-sec",
      description:
        "Good value near Montjuic with tapas streets and practical metro access.",
      bestFor: ["Budget", "Nightlife", "Food"],
      safetyLevel: "Good",
      priceRange: "EUR 90-150/night",
      nearbyAttractions: ["Montjuic", "Poble Espanyol", "Parallel"],
    },
  ],
  food: [
    {
      name: "Pa amb tomaquet",
      type: "Local staple",
      description: "Toasted bread rubbed with tomato, olive oil, and salt.",
      priceRange: "EUR 3-6",
    },
    {
      name: "Mercat de Santa Caterina",
      type: "Market",
      description: "A colorful market for produce, tapas, and casual lunches.",
      priceRange: "EUR 10-18",
    },
    {
      name: "Menu del dia",
      type: "Lunch strategy",
      description: "Fixed-price weekday lunch menus that stretch the budget well.",
      priceRange: "EUR 13-20",
    },
  ],
  attractions: [
    {
      name: "Sagrada Familia",
      category: "Culture",
      description: "Gaudi's landmark basilica and Barcelona's signature sight.",
      duration: "2 hours",
      estimatedPrice: "EUR 26+",
      bestTime: "Morning",
    },
    {
      name: "Gothic Quarter walk",
      category: "Free",
      description: "A self-guided wander through medieval lanes, plazas, and cafes.",
      duration: "2-3 hours",
      estimatedPrice: "Free",
      bestTime: "Late afternoon",
    },
    {
      name: "Montjuic sunset",
      category: "Nature",
      description: "Gardens, viewpoints, museums, and sunset over the city.",
      duration: "3 hours",
      estimatedPrice: "Free-EUR 12",
      bestTime: "Evening",
    },
  ],
  itinerary: [
    {
      id: "day-1",
      dayNumber: 1,
      title: "Barcelona arrival and easy neighborhoods",
      summary: "Settle in, explore Eixample, and keep dinner relaxed.",
      estimatedCost: 185,
      items: [
        {
          id: "day-1-morning",
          timeBlock: "Morning",
          title: "Arrive and transfer by metro or Aerobus",
          description: "Check in, drop bags, and buy a transport card.",
          estimatedCost: 18,
          isFavorite: false,
        },
        {
          id: "day-1-afternoon",
          timeBlock: "Afternoon",
          title: "Passeig de Gracia architecture walk",
          description: "See modernist facades without overloading the first day.",
          estimatedCost: 0,
          isFavorite: true,
        },
        {
          id: "day-1-dinner",
          timeBlock: "Dinner",
          title: "Tapas in Gracia",
          description: "Choose casual plates and keep the evening flexible.",
          estimatedCost: 42,
          isFavorite: false,
        },
      ],
    },
    {
      id: "day-2",
      dayNumber: 2,
      title: "Gaudi, market lunch, and Gothic lanes",
      summary: "Anchor the day with Sagrada Familia, then slow down in the old city.",
      estimatedCost: 210,
      items: [
        {
          id: "day-2-morning",
          timeBlock: "Morning",
          title: "Sagrada Familia timed visit",
          description: "Book the first available slot for calmer interiors.",
          estimatedCost: 56,
          isFavorite: true,
        },
        {
          id: "day-2-lunch",
          timeBlock: "Lunch",
          title: "Santa Caterina market lunch",
          description: "Use the market for a good-value local lunch.",
          estimatedCost: 28,
          isFavorite: false,
        },
        {
          id: "day-2-evening",
          timeBlock: "Evening",
          title: "Gothic Quarter golden-hour walk",
          description: "Leave time for plazas, street music, and a low-cost dinner.",
          estimatedCost: 36,
          isFavorite: false,
        },
      ],
    },
  ],
  route: [
    {
      city: "Barcelona",
      country: "Spain",
      days: 3,
      transportToNext: "High-speed train to Madrid",
      estimatedTransferCost: "EUR 45-75",
    },
    {
      city: "Madrid",
      country: "Spain",
      days: 2,
      transportToNext: "High-speed train to Seville",
      estimatedTransferCost: "EUR 35-65",
    },
    {
      city: "Seville",
      country: "Spain",
      days: 3,
    },
  ],
  safetyPacking: {
    safetyNotes: [
      "Watch bags in busy metro stations and around major landmarks.",
      "Carry a copy of your passport separately from the original.",
      "Hydrate and schedule shaded breaks during warm afternoons.",
    ],
    packingChecklist: [
      "Passport or ID",
      "Travel insurance details",
      "Comfortable walking shoes",
      "Light layers",
      "Reusable water bottle",
      "EU power adapter if needed",
      "Card plus small amount of cash",
    ],
  },
};

export function generateMockTrip(input: TripGenerationInput = defaultTripInput): MockTrip {
  const destinations =
    input.destinations.length > 0 ? input.destinations : defaultTripInput.destinations;
  const primaryDestination = destinations[0] ?? mockTrip.destination.city;
  const currency = input.budget.currency;
  const totalEstimate =
    input.budget.type === "daily"
      ? input.budget.amount * input.durationDays
      : input.budget.amount;
  const dailyEstimate = Math.round(totalEstimate / Math.max(input.durationDays, 1));
  const route = destinations.map((city, index) => ({
    city,
    country: index === 0 ? mockTrip.destination.country : "Mock route stop",
    days: Math.max(1, Math.round(input.durationDays / destinations.length)),
    transportToNext:
      index < destinations.length - 1 ? "Suggested train or short-haul transfer" : undefined,
    estimatedTransferCost:
      index < destinations.length - 1 ? `${currency} 35-90` : undefined,
  }));

  return {
    ...mockTrip,
    id: `guest-${Date.now()}`,
    input,
    destination: {
      ...mockTrip.destination,
      city: primaryDestination,
      description:
        destinations.length > 1
          ? `A mock multi-destination plan connecting ${destinations.join(", ")} with a balanced pace, local food, practical transfers, and budget-aware daily ideas.`
          : `A mock personalized plan for ${primaryDestination} with practical neighborhoods, food ideas, attractions, and a day-by-day itinerary starter.`,
    },
    weatherBudget: {
      ...mockTrip.weatherBudget,
      dailyEstimate,
      totalEstimate,
      categories: mockTrip.weatherBudget.categories.map((category) => ({
        ...category,
        amount: Math.round(totalEstimate * (category.amount / mockTrip.weatherBudget.totalEstimate)),
      })),
    },
    route,
    title:
      destinations.length > 1
        ? `${destinations.join(", ")} Adventure`
        : `${primaryDestination} TravelPartner Plan`,
  };
}
