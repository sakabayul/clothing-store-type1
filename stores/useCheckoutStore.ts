import { create } from 'zustand';
import { UserAddress } from '@/models/user.model';
import { CheckoutState, ShippingMethod, Order } from '@/models/order.model';

interface CheckoutStore extends CheckoutState {
  setStep: (step: CheckoutState['step']) => void;
  // Perubahan: Hilangkan tanda [] agar menjadi objek tunggal
  setAddress: (address: UserAddress) => void; 
  setShippingMethod: (shippingMethod: ShippingMethod) => void;
  setPaymentMethod: (paymentMethod: 'VA' | 'QRIS') => void;
  setOrder: (order: Order) => void;
  resetCheckout: () => void;
}

const initialState: CheckoutState = {
  step: 'address',
  address: undefined, // Pastikan di model CheckoutState, tipenya adalah UserAddress | undefined
  shippingMethod: undefined,
  paymentMethod: undefined,
  order: undefined,
};

export const useCheckoutStore = create<CheckoutStore>((set) => ({
  ...initialState,

  setStep: (step: CheckoutState['step']) => {
    set({ step });
  },

  // Perubahan: Terima objek tunggal
  setAddress: (address: UserAddress) => {
    set({ address });
  },

  setShippingMethod: (shippingMethod: ShippingMethod) => {
    set({ shippingMethod });
  },

  setPaymentMethod: (paymentMethod: 'VA' | 'QRIS') => {
    set({ paymentMethod });
  },

  setOrder: (order: Order) => {
    set({ order });
  },

  resetCheckout: () => {
    set(initialState);
  },
}));