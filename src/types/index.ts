import React from "react";

export type LucideIcon = React.ComponentType<any>;

export interface SearchResult {
  id: string;
  name: string;
  type: "restaurant" | "hotel" | "attraction" | "cafe" | "shopping";
  image: string;
  rating: number;
  reviews: number;
  price: string;
  priceLevel: number; // 1-4 ($-$$$$)
  distance: string;
  description: string;
  location: string;
  phone: string;
  website: string;
  openNow: boolean;
  features: string[];
  coordinates: [number, number];
}

export interface FilterState {
  priceRange: [number, number];
  rating: number;
  distance: number;
  categories: string[];
  openNow: boolean;
}

export interface Category {
  name: string;
  icon: LucideIcon;
  count: number;
}
