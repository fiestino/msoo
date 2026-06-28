import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, FoodItem } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (food: FoodItem, quantity?: number, instructions?: string) => void;
  removeItem: (foodId: string) => void;
  updateQuantity: (foodId: string, quantity: number) => void;
  updateInstructions: (foodId: string, instructions: string) => void;
  clearCart: () => void;
  getTotal: () => number;
  getSubtotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (food, quantity = 1, instructions) => {
        const items = get().items;
        const existing = items.find((item) => item.food.id === food.id);
        if (existing) {
          set({
            items: items.map((item) =>
              item.food.id === food.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            items: [...items, { food, quantity, specialInstructions: instructions }],
          });
        }
      },
      removeItem: (foodId) =>
        set({ items: get().items.filter((item) => item.food.id !== foodId) }),
      updateQuantity: (foodId, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((item) => item.food.id !== foodId) });
        } else {
          set({
            items: get().items.map((item) =>
              item.food.id === foodId ? { ...item, quantity } : item
            ),
          });
        }
      },
      updateInstructions: (foodId, instructions) =>
        set({
          items: get().items.map((item) =>
            item.food.id === foodId
              ? { ...item, specialInstructions: instructions }
              : item
          ),
        }),
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        const subtotal = get().getSubtotal();
        return subtotal + 2500; // delivery fee
      },
      getSubtotal: () =>
        get().items.reduce(
          (total, item) => total + item.food.price * item.quantity,
          0
        ),
      getItemCount: () =>
        get().items.reduce((count, item) => count + item.quantity, 0),
    }),
    { name: 'msosi-cart' }
  )
);
