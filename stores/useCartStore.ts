import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Cart } from '../models'; // Pastikan CartItem di-import dari model lokal Anda
import type { OrderItem } from '@/models/order.model';

interface CartStore extends Cart {
  addItem: (item: OrderItem) => void;
  removeItem: (id: string, color: string, size: string) => void;
  updateQuantity: (id: string, color: string, size: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  calculateTotals: () => void;
}

// Fungsi kalkulasi bekerja langsung menggunakan array OrderItem[] milik state.items
const calculateTotals = (items: OrderItem[]): { subtotal: number; discount: number; total: number } => {
  // 1. Original Subtotal: Total harga sebelum diskon (menggunakan originalPrice)
  const originalSubtotal = items.reduce((sum, item) => {
    const basePrice = item.originalPrice || item.price;
    return sum + basePrice * item.quantity;
  }, 0);

  // 2. Total Net: Total harga riil setelah diskon yang wajib dibayar user (menggunakan item.price)
  const subtotalNet = items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  // 3. Nominal potongan diskon murni
  const discount = originalSubtotal - subtotalNet;

  return { 
    subtotal: originalSubtotal, 
    discount, 
    total: subtotalNet 
  };
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      subtotal: 0,
      discount: 0,

      addItem: (newItem: OrderItem) => {
        set((state) => {
          // Cari data di dalam state.items (yang bertipe OrderItem)
          const existingItem = state.items.find(
            (item) => item.id === newItem.id && item.color === newItem.color && item.size === newItem.size,
          );

          let updatedItems: OrderItem[];

          if (existingItem) {
            updatedItems = state.items.map((item) =>
              item.id === newItem.id && item.color === newItem.color && item.size === newItem.size
                ? { ...item, quantity: item.quantity + newItem.quantity } // Batasi kuantitas di komponen UI via newItem jika perlu
                : item,
            );
          } else {
            // Konversi dari bentuk 'CartItem' ke bentuk 'OrderItem' agar sesuai dengan tipe state.items
            const orderItemFormat: OrderItem = {
              id: newItem.id,
              productId: newItem.id, // Memetakan slug atau custom ID ke productId
              name: newItem.name,
              image: newItem.image,
              size: newItem.size,
              color: newItem.color,
              price: newItem.price,
              originalPrice: newItem.price, // Harga asli sebelum didiskon
              quantity: newItem.quantity
            };
            updatedItems = [...state.items, orderItemFormat];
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
              ? { ...item, quantity: Math.max(quantity, 1) }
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