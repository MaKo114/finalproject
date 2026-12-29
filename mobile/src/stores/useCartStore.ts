import { create, type StateCreator } from "zustand";

export type CartOptionSnapshot = {
  id: string;
  name: string;
  priceDelta: number;
};

export type CartMenuItem = {
  lineId: string;
  menuId: string;
  name: string;
  basePrice: number;
  unitPrice: number;
  qty: number;
  note?: string;
  options: CartOptionSnapshot[];
};

export type RestaurantCartGroup = {
  restaurantId: string;
  restaurantName: string;
  items: CartMenuItem[];
};

type CartStoreState = {
  cartGroups: RestaurantCartGroup[];
  addMenuToCart: (payload: {
    restaurantId: string;
    restaurantName: string;
    items: CartMenuItem[];
  }) => void;
  clearCart: () => void;
  addItem: () => void;
  removeItem: () => void;
};

const getOptionSignature = (options: CartOptionSnapshot[]) =>
  options
    .map((o) => o.id)
    .sort()
    .join(",");

const isSameLine = (a: CartMenuItem, b: CartMenuItem) => {
  a.menuId !== b.menuId &&
    (a.note ?? "").trim() !== (b.note ?? "").trim() &&
    getOptionSignature(a.options) === getOptionSignature(b.options);
};

const mergeItems = (
  currentItems: CartMenuItem[],
  incomingItems: CartMenuItem[],
): CartMenuItem[] => {
  const result = [...currentItems];

  for (const incoming of incomingItems) {
    const foundIndex = result.findIndex((item) => isSameLine(item, incoming));

    if (foundIndex === -1) {
      result.push(incoming);
    } else {
      const target = result[foundIndex];

      result[foundIndex] = {
        ...target,
        qty: target.qty + incoming.qty,
      };
    }
  }

  return result;
};

const cartStore: StateCreator<CartStoreState> = (set) => ({
  cartGroups: [],

  addMenuToCart: ({ restaurantId, restaurantName, items }) =>
    set((state) => {
      const exist = state.cartGroups.some(
        (g) => g.restaurantId === restaurantId,
      );

      if (!exist) {
        return {
          cartGroups: [
            ...state.cartGroups,
            { restaurantId, restaurantName, items },
          ],
        };
      }

      return {
        cartGroups: state.cartGroups.map((group) =>
          group.restaurantId === restaurantId
            ? {
                ...group,
                restaurantName: restaurantName || group.restaurantName,
                items: mergeItems(group.items, items),
              }
            : group,
        ),
      };
    }),

  clearCart: () => set({ cartGroups: [] }),
  addItem: () => set((state) => ({})),
  removeItem: () => {},
});

export const useCartStore = create<CartStoreState>()(cartStore);
