/**
 * Cart Store
 * Manages cart state using Zustand with localStorage persistence
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Cart } from '../models';

interface CartStore extends Cart {
  addItem: (item: CartItem) => void;
  removeItem: (id: string, color: string, size: string) => void;
  updateQuantity: (id: string, color: string, size: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  calculateTotals: () => void;
}

const calculateTotals = (items: CartItem[]): { subtotal: number; discount: number; total: number } => {
  const subtotal = items.reduce((sum, item) => {
    const price = item.discountPrice || item.price;
    return sum + price * item.quantity;
  }, 0);

  const originalSubtotal = items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const discount = originalSubtotal - subtotal;

  return { subtotal, discount, total: subtotal };
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      subtotal: 0,
      discount: 0,

      addItem: (newItem: CartItem) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.id === newItem.id && item.color === newItem.color && item.size === newItem.size,
          );

          let updatedItems;
          if (existingItem) {
            updatedItems = state.items.map((item) =>
              item.id === newItem.id && item.color === newItem.color && item.size === newItem.size
                ? { ...item, quantity: Math.min(item.quantity + newItem.quantity, item.maxStock) }
                : item,
            );
          } else {
            updatedItems = [...state.items, newItem];
          }

          const { subtotal, discount, total } = calculateTotals(updatedItems);

          return {
            items: updatedItems,
            subtotal,
            discount,
            total,
          };
        });
      },

      removeItem: (id: string, color: string, size: string) => {
        set((state) => {
          const updatedItems = state.items.filter(
            (item) => !(item.id === id && item.color === color && item.size === size),
          );

          const { subtotal, discount, total } = calculateTotals(updatedItems);

          return {
            items: updatedItems,
            subtotal,
            discount,
            total,
          };
        });
      },

      updateQuantity: (id: string, color: string, size: string, quantity: number) => {
        set((state) => {
          const updatedItems = state.items.map((item) =>
            item.id === id && item.color === color && item.size === size
              ? { ...item, quantity: Math.min(Math.max(quantity, 1), item.maxStock) }
              : item,
          );

          const { subtotal, discount, total } = calculateTotals(updatedItems);

          return {
            items: updatedItems,
            subtotal,
            discount,
            total,
          };
        });
      },

      clearCart: () => {
        set({
          items: [],
          total: 0,
          subtotal: 0,
          discount: 0,
        });
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      calculateTotals: () => {
        set((state) => {
          const { subtotal, discount, total } = calculateTotals(state.items);
          return { subtotal, discount, total };
        });
      },
    }),
    {
      name: 'cart-store',
    },
  ),
);
