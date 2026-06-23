/**
 * Checkout Store
 * Manages checkout flow state using Zustand
 */

import { create } from 'zustand';
import type { CheckoutState, Address, ShippingMethod, Order } from '../models';

interface CheckoutStore extends CheckoutState {
  setStep: (step: CheckoutState['step']) => void;
  setAddress: (address: Address) => void;
  setShippingMethod: (shippingMethod: ShippingMethod) => void;
  setPaymentMethod: (paymentMethod: 'VA' | 'QRIS') => void;
  setOrder: (order: Order) => void;
  resetCheckout: () => void;
}

const initialState: CheckoutState = {
  step: 'address',
  address: undefined,
  shippingMethod: undefined,
  paymentMethod: undefined,
  order: undefined,
};

export const useCheckoutStore = create<CheckoutStore>((set) => ({
  ...initialState,

  setStep: (step: CheckoutState['step']) => {
    set({ step });
  },

  setAddress: (address: Address) => {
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
