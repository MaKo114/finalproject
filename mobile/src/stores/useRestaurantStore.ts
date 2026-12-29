import restaurants, { RestaurantItems } from "@/mocks/restaurants";
import { create } from "zustand";

type RestaurantState = {
  restaurants: RestaurantItems[];
};

export const useRestaurantStore = create<RestaurantState>()((set) => ({
  restaurants: restaurants,
}));
