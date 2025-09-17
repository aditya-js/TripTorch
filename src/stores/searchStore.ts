import { create } from "zustand";
import type { SearchFilters, Location } from "../types";

interface SearchState {
  filters: SearchFilters;
  currentLocation: Location | null;
  searchQuery: string;
  setFilters: (filters: Partial<SearchFilters>) => void;
  setCurrentLocation: (location: Location) => void;
  setSearchQuery: (query: string) => void;
  clearFilters: () => void;
}

export const useSearchStore = create<SearchState>((set, get) => ({
  filters: {},
  currentLocation: null,
  searchQuery: "",
  setFilters: (newFilters) =>
    set({ filters: { ...get().filters, ...newFilters } }),
  setCurrentLocation: (location) => set({ currentLocation: location }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  clearFilters: () => set({ filters: {}, searchQuery: "" }),
}));
