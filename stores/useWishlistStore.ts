import { create } from 'zustand';
import { persist } from 'zustand/middleware';


interface WishlistStore {
  items: string[]; // product ids
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (productId: string) => {
        set((state) => {
          if (!state.items.includes(productId)) {
            return { items: [...state.items, productId] };
          }
          return state;
        });
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((id) => id !== productId),
        }));
      },
    }),
    {
      name: 'wishlist-store',
    },
  ),
);
