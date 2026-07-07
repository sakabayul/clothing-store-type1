// Di ambil di luar feature
import { create } from 'zustand';
import { ShippingMethod, Order } from '@/models/order.model';
import { UserAddress } from "@/models/user.model";

// Support milik features checkout sendiri
import { CheckoutState } from '../types/checkout.type';


interface CheckoutStore extends CheckoutState {
  setStep: (step: CheckoutState['step']) => void;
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