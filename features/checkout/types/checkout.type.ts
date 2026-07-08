import { Address, Order, ShippingMethod } from '@/models';


export interface CheckoutState {
  step: 'address' | 'shipping' | 'payment' | 'confirmation';
  address?: Address;
  shippingMethod?: ShippingMethod;
  paymentMethod?: 'VA' | 'QRIS';
  order?: Order;
}