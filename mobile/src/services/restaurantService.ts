const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8080";

export type Restaurant = {
  ID: string;
  Name: string;
  Image: string;
  Description: string;
  IsOpen: boolean;
  OpenTime: string;
  CloseTime: string;
  CreatedAt: string;
  UpdatedAt: string;
};

type ApiResponse<T> = {
  data: T;
  error?: string;
};

async function requestJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { Accept: "application/json" },
  });

  const payload = (await res.json().catch(() => null)) as ApiResponse<T> | null;

  if (!res.ok) {
    throw new Error(payload?.error ?? `Request failed with status ${res.status}`);
  }

  if (!payload || payload.data === undefined) {
    throw new Error("Invalid response format");
  }

  return payload.data;
}

export const restaurantService = {
  getRestaurants: () => requestJson<Restaurant[]>("/restaurants"),
  getRestaurantById: (id: string) =>
    requestJson<Restaurant>(`/restaurants/${encodeURIComponent(id)}`),
};
