import { create } from "zustand";
import type { Itinerary } from "../types";

interface ItineraryState {
  itineraries: Itinerary[];
  currentItinerary: Itinerary | null;
  addItinerary: (itinerary: Itinerary) => void;
  updateItinerary: (id: string, updates: Partial<Itinerary>) => void;
  deleteItinerary: (id: string) => void;
  setCurrentItinerary: (itinerary: Itinerary | null) => void;
}

export const useItineraryStore = create<ItineraryState>((set, get) => ({
  itineraries: [],
  currentItinerary: null,
  addItinerary: (itinerary) =>
    set({ itineraries: [...get().itineraries, itinerary] }),
  updateItinerary: (id, updates) =>
    set({
      itineraries: get().itineraries.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }),
  deleteItinerary: (id) =>
    set({
      itineraries: get().itineraries.filter((item) => item.id !== id),
    }),
  setCurrentItinerary: (itinerary) => set({ currentItinerary: itinerary }),
}));
