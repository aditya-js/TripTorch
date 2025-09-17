import React from "react";

export type LucideIcon = React.ComponentType<any>;

export interface ItineraryItem {
  id: string;
  name: string;
  type: "restaurant" | "attraction" | "hotel" | "activity" | "transport";
  category: string;
  time: string;
  duration: string;
  location: string;
  address: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  price: string;
  priceLevel: number;
  coordinates: [number, number];
  features: string[];
  tips: string[];
  bookingRequired: boolean;
  website?: string;
  phone?: string;
}

export interface ItineraryDay {
  date: string;
  dayNumber: number;
  items: ItineraryItem[];
  totalCost: string;
  totalDuration: string;
  walkingDistance: string;
  highlights: string[];
}

export interface ItineraryPlan {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  travelers: number;
  budget: string;
  preferences: string[];
  days: ItineraryDay[];
  totalEstimatedCost: string;
  createdBy: "AI" | "User";
  lastUpdated: string;
}

export interface ItineraryFilters {
  showTypes: string[];
  timeFilter: "all" | "morning" | "afternoon" | "evening";
  priceRange: [number, number];
  includeBookingRequired: boolean;
}
