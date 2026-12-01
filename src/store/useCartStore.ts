import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CartItem, Product, SelectedCustomization } from "@/types";
import { RESTAURANT_INFO } from "@/data/mock-data";

interface CartState {
  items: CartItem[];
  hasHydrated: boolean;
  addItem: (
    product: Product,
    quantity?: number,
    specialInstructions?: string,
    selectedCustomizations?: SelectedCustomization[]
  ) => void;
  removeItem: (itemIndex: number) => void;
  updateQuantity: (itemIndex: number, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getDeliveryFee: () => number;
  getTotal: () => number;
  getTotalItemsCount: () => number;
  setHasHydrated: (state: boolean) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      hasHydrated: false,

      setHasHydrated: (state: boolean) => set({ hasHydrated: state }),

      addItem: (
        product: Product,
        quantity = 1,
        specialInstructions = "",
        selectedCustomizations = []
      ) => {
        set((state) => {
          const extrasTotal = selectedCustomizations.reduce(
            (sum, c) => sum + c.price,
            0
          );
          const unitPrice = product.price + extrasTotal;

          // Check if an identical product with the same customizations exists
          const customKey = (list?: SelectedCustomization[]) =>
            (list || [])
              .map((c) => `${c.groupName}:${c.optionName}`)
              .sort()
              .join("|");

          const targetKey = customKey(selectedCustomizations);

          const existingIndex = state.items.findIndex(
            (item) =>
              item.product.id === product.id &&
              customKey(item.selectedCustomizations) === targetKey
          );

          if (existingIndex > -1) {
            const updated = [...state.items];
            updated[existingIndex].quantity += quantity;
            if (specialInstructions) {
              updated[existingIndex].specialInstructions = specialInstructions;
            }
            return { items: updated };
          }

          return {
            items: [
              ...state.items,
              {
                product,
                quantity,
                specialInstructions,
                selectedCustomizations,
                unitPrice,
              },
            ],
          };
        });
      },

      removeItem: (itemIndex: number) => {
        set((state) => ({
          items: state.items.filter((_, idx) => idx !== itemIndex),
        }));
      },

      updateQuantity: (itemIndex: number, quantity: number) => {
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((_, idx) => idx !== itemIndex),
            };
          }
          return {
            items: state.items.map((item, idx) =>
              idx === itemIndex ? { ...item, quantity } : item
            ),
          };
        });
      },

      clearCart: () => {
        set({ items: [] });
      },

      getSubtotal: () => {
        return get().items.reduce(
          (sum, item) => sum + (item.unitPrice || item.product.price) * item.quantity,
          0
        );
      },

      getDeliveryFee: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        return subtotal >= RESTAURANT_INFO.freeDeliveryThreshold
          ? 0
          : RESTAURANT_INFO.deliveryFee;
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        return subtotal + get().getDeliveryFee();
      },

      getTotalItemsCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: "bvc_cart_storage",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
