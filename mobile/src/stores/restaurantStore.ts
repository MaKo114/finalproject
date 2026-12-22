import { create } from "zustand";

import { restaurantService, type Restaurant } from "@/services/restaurantService";

export type RestaurantState = {
  restaurants: Restaurant[];
  selectedRestaurant: Restaurant | null;
  isLoading: boolean;
  error: string | null;
  fetchRestaurants: () => Promise<void>;
  fetchRestaurantById: (id: string) => Promise<void>;
  clearError: () => void;
};

export const useRestaurantStore = create<RestaurantState>((set) => ({
  restaurants: [],
  selectedRestaurant: null,
  isLoading: false,
  error: null,

  fetchRestaurants: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await restaurantService.getRestaurants();

      set({ restaurants: data, isLoading: false });
    } catch (err) {
      console.log("fetchRestaurants error:", err)
      const message =
        err instanceof Error ? err.message : "ไม่สามารถโหลดรายการร้านอาหารได้";
      set({ error: message, isLoading: false });
    }
  },

  fetchRestaurantById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const data = await restaurantService.getRestaurantById(id);
      set({ selectedRestaurant: data, isLoading: false });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "ไม่สามารถโหลดข้อมูลร้านอาหารได้";
      set({ error: message, isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));