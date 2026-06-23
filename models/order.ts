/**
 * Order Model
 * Defines order and checkout-related types and interfaces
 */

import type { CartItem } from './cart';

export interface Address {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  province: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  price: number;
}

export interface Order {
  id: string;
  status: 'PENDING_PAYMENT' | 'SUCCESS' | 'FAILED' | 'CANCELLED';
  items: CartItem[];
  address: Address;
  shippingMethod: ShippingMethod;
  shippingCost: number;
  total: number;
  paymentMethod: 'VA' | 'QRIS';
  paymentInstruction?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CheckoutState {
  step: 'address' | 'shipping' | 'payment' | 'confirmation';
  address?: Address;
  shippingMethod?: ShippingMethod;
  paymentMethod?: 'VA' | 'QRIS';
  order?: Order;
}
